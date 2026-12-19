import { TransactWriteCommand, GetCommand } from "@aws-sdk/lib-dynamodb";
import { docClient, BUNDLES_TABLE, REQUESTS_TABLE } from "../utils/dynamo.js";
import { ok, badRequest, notFound, conflict, serverError, parseBody, getPathParam } from "../utils/http.js";

/**
 * POST /bundles/{bundleId}/deliver
 * Body: { shelterId }
 * Uses TransactWriteItems to:
 * 1. Mark bundle as DELIVERED (verify claimedBy matches shelterId)
 * 2. Atomically increment ShelterRequests.fulfilledQty by bundle.quantity
 * If shelter reaches neededQty, status becomes FULFILLED
 */
export const deliverBundleHandler = async (event) => {
  const bundleId = getPathParam(event, "bundleId");
  if (!bundleId) return badRequest("Missing bundleId");

  const body = parseBody(event);
  if (!body?.shelterId) return badRequest("Missing shelterId in body");

  const { shelterId } = body;

  try {
    const bundleResult = await docClient.send(new GetCommand({
      TableName: BUNDLES_TABLE,
      Key: { bundleId }
    }));
    if (!bundleResult.Item) return notFound("Bundle not found");

    const bundle = bundleResult.Item;
    if (bundle.status !== "CLAIMED") {
      return conflict(`Bundle must be CLAIMED to deliver (current: ${bundle.status})`);
    }
    if (bundle.claimedBy !== shelterId) {
      return conflict(`Bundle claimed by ${bundle.claimedBy}, not ${shelterId}`);
    }

    const shelterResult = await docClient.send(new GetCommand({
      TableName: REQUESTS_TABLE,
      Key: { shelterId }
    }));
    if (!shelterResult.Item) return notFound("Shelter not found");

    const shelter = shelterResult.Item;
    const newFulfilled = shelter.fulfilledQty + bundle.quantity;
    const newStatus = newFulfilled >= shelter.neededQty ? "FULFILLED" : shelter.status;

    await docClient.send(new TransactWriteCommand({
      TransactItems: [
        {
          Update: {
            TableName: BUNDLES_TABLE,
            Key: { bundleId },
            UpdateExpression: "SET #status = :delivered, deliveredAt = :now",
            ExpressionAttributeNames: { "#status": "status" },
            ExpressionAttributeValues: { ":delivered": "DELIVERED", ":now": new Date().toISOString(), ":claimed": "CLAIMED", ":shelterId": shelterId },
            ConditionExpression: "#status = :claimed AND claimedBy = :shelterId"
          }
        },
        {
          Update: {
            TableName: REQUESTS_TABLE,
            Key: { shelterId },
            UpdateExpression: "SET fulfilledQty = :newFulfilled, #status = :newStatus, updatedAt = :now",
            ExpressionAttributeNames: { "#status": "status" },
            ExpressionAttributeValues: {
              ":newFulfilled": newFulfilled,
              ":newStatus": newStatus,
              ":now": new Date().toISOString()
            }
          }
        }
      ]
    }));

    // Fetch and return the full updated bundle (consistent with claim/release)
    const updatedBundleResult = await docClient.send(new GetCommand({
      TableName: BUNDLES_TABLE,
      Key: { bundleId }
    }));
    return ok(updatedBundleResult.Item);
  } catch (err) {
    console.error("deliverBundle error:", err);
    if (err.name === "TransactionCanceledException") {
      const reasons = err.CancellationReasons || [];
      if (reasons[0]?.Code === "ConditionalCheckFailed") {
        return conflict("Bundle state changed, cannot deliver");
      }
      return conflict("Transaction failed, bundle or shelter state invalid");
    }
    return serverError("Failed to deliver bundle");
  }
};