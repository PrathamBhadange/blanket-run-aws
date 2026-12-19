import { UpdateCommand, GetCommand } from "@aws-sdk/lib-dynamodb";
import { docClient, BUNDLES_TABLE } from "../utils/dynamo.js";
import { ok, badRequest, notFound, conflict, serverError, parseBody, getPathParam } from "../utils/http.js";

/**
 * POST /bundles/{bundleId}/release
 * Body: { shelterId }
 * Atomically reverts a CLAIMED bundle back to AVAILABLE.
 * Verifies the shelterId matches claimedBy.
 * Clears claimedBy, claimedAt, claimExpiresAt, targetShelterId.
 */
export const releaseBundleHandler = async (event) => {
  const bundleId = getPathParam(event, "bundleId");
  if (!bundleId) return badRequest("Missing bundleId");

  const body = parseBody(event);
  if (!body?.shelterId) return badRequest("Missing shelterId in body");

  const { shelterId } = body;

  try {
    const result = await docClient.send(new UpdateCommand({
      TableName: BUNDLES_TABLE,
      Key: { bundleId },
      UpdateExpression: "SET #status = :available, claimedBy = :null, claimedAt = :null, claimExpiresAt = :null, targetShelterId = :null",
      ConditionExpression: "#status = :claimed AND claimedBy = :shelterId",
      ExpressionAttributeNames: { "#status": "status" },
      ExpressionAttributeValues: {
        ":available": "AVAILABLE",
        ":claimed": "CLAIMED",
        ":shelterId": shelterId,
        ":null": null
      },
      ReturnValues: "ALL_NEW"
    }));
    return ok(result.Attributes);
  } catch (err) {
    console.error("releaseBundle error:", err);
    if (err.name === "ConditionalCheckFailedException") {
      const current = await docClient.send(new GetCommand({ TableName: BUNDLES_TABLE, Key: { bundleId } }));
      if (!current.Item) return notFound("Bundle not found");
      if (current.Item.status !== "CLAIMED") {
        return conflict(`Bundle is not CLAIMED (current: ${current.Item.status})`);
      }
      return conflict(`Bundle claimed by ${current.Item.claimedBy}, not ${shelterId}`);
    }
    return serverError("Failed to release bundle");
  }
};