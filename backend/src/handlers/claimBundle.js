import { UpdateCommand, GetCommand } from "@aws-sdk/lib-dynamodb";
import { docClient, BUNDLES_TABLE } from "../utils/dynamo.js";
import { ok, badRequest, notFound, conflict, serverError, parseBody, getPathParam } from "../utils/http.js";

/**
 * POST /bundles/{bundleId}/claim
 * Body: { shelterId, claimDurationHours? }
 * Atomically claims an AVAILABLE bundle using ConditionExpression.
 * Returns 409 Conflict if bundle is not AVAILABLE.
 */
export const claimBundleHandler = async (event) => {
  const bundleId = getPathParam(event, "bundleId");
  if (!bundleId) return badRequest("Missing bundleId");

  const body = parseBody(event);
  if (!body?.shelterId) return badRequest("Missing shelterId in body");

  const { shelterId, claimDurationHours = 24 } = body;
  const now = new Date().toISOString();
  const expiresAt = new Date(Date.now() + claimDurationHours * 60 * 60 * 1000).toISOString();

  try {
    const result = await docClient.send(new UpdateCommand({
      TableName: BUNDLES_TABLE,
      Key: { bundleId },
      UpdateExpression: "SET #status = :claimed, claimedBy = :shelterId, claimedAt = :now, claimExpiresAt = :expires, targetShelterId = :shelterId",
      ConditionExpression: "#status = :available",
      ExpressionAttributeNames: { "#status": "status" },
      ExpressionAttributeValues: {
        ":claimed": "CLAIMED",
        ":available": "AVAILABLE",
        ":shelterId": shelterId,
        ":now": now,
        ":expires": expiresAt
      },
      ReturnValues: "ALL_NEW"
    }));
    return ok(result.Attributes);
  } catch (err) {
    console.error("claimBundle error:", err);
    if (err.name === "ConditionalCheckFailedException") {
      const current = await docClient.send(new GetCommand({ TableName: BUNDLES_TABLE, Key: { bundleId } }));
      if (!current.Item) return notFound("Bundle not found");
      return conflict(`Bundle is not available for claim (current status: ${current.Item.status})`);
    }
    return serverError("Failed to claim bundle");
  }
};