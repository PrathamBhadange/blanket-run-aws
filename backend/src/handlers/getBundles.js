import { QueryCommand, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { docClient, BUNDLES_TABLE } from "../utils/dynamo.js";
import { ok, badRequest, serverError, getQueryParam } from "../utils/http.js";

/**
 * GET /bundles
 * Query params: status, itemType, claimedBy, limit
 * Returns list of bundles with optional filtering via GSI
 */
export const getBundlesHandler = async (event) => {
  const status = getQueryParam(event, "status");
  const itemType = getQueryParam(event, "itemType");
  const claimedBy = getQueryParam(event, "claimedBy");
  const limit = parseInt(getQueryParam(event, "limit") || "50", 10);

  try {
    if (status && itemType) {
      const result = await docClient.send(new QueryCommand({
        TableName: BUNDLES_TABLE,
        IndexName: "status-itemType-index",
        KeyConditionExpression: "#status = :status AND #itemType = :itemType",
        ExpressionAttributeNames: { "#status": "status", "#itemType": "itemType" },
        ExpressionAttributeValues: { ":status": status, ":itemType": itemType },
        Limit: limit
      }));
      return ok(result.Items || []);
    }

    if (status) {
      const result = await docClient.send(new QueryCommand({
        TableName: BUNDLES_TABLE,
        IndexName: "status-itemType-index",
        KeyConditionExpression: "#status = :status",
        ExpressionAttributeNames: { "#status": "status" },
        ExpressionAttributeValues: { ":status": status },
        Limit: limit
      }));
      return ok(result.Items || []);
    }

    // Handle claimedBy filter with Scan + FilterExpression
    if (claimedBy) {
      const result = await docClient.send(new ScanCommand({
        TableName: BUNDLES_TABLE,
        FilterExpression: "claimedBy = :claimedBy",
        ExpressionAttributeValues: { ":claimedBy": claimedBy },
        Limit: limit
      }));
      return ok(result.Items || []);
    }

    const result = await docClient.send(new ScanCommand({
      TableName: BUNDLES_TABLE,
      Limit: limit
    }));
    return ok(result.Items || []);
  } catch (err) {
    console.error("getBundles error:", err);
    return serverError("Failed to fetch bundles");
  }
};