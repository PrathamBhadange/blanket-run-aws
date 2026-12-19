import { QueryCommand, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { docClient, REQUESTS_TABLE } from "../utils/dynamo.js";
import { ok, badRequest, serverError, getQueryParam } from "../utils/http.js";

/**
 * GET /shelters
 * Query params: urgency, status, limit
 * Returns list of shelter requests with optional filtering via GSI
 */
export const getSheltersHandler = async (event) => {
  const urgency = getQueryParam(event, "urgency");
  const status = getQueryParam(event, "status");
  const limit = parseInt(getQueryParam(event, "limit") || "50", 10);

  try {
    if (urgency && status) {
      const result = await docClient.send(new QueryCommand({
        TableName: REQUESTS_TABLE,
        IndexName: "urgency-status-index",
        KeyConditionExpression: "#urgency = :urgency AND #status = :status",
        ExpressionAttributeNames: { "#urgency": "urgency", "#status": "status" },
        ExpressionAttributeValues: { ":urgency": urgency, ":status": status },
        Limit: limit
      }));
      return ok(result.Items || []);
    }

    if (urgency) {
      const result = await docClient.send(new QueryCommand({
        TableName: REQUESTS_TABLE,
        IndexName: "urgency-status-index",
        KeyConditionExpression: "#urgency = :urgency",
        ExpressionAttributeNames: { "#urgency": "urgency" },
        ExpressionAttributeValues: { ":urgency": urgency },
        Limit: limit
      }));
      return ok(result.Items || []);
    }

    const result = await docClient.send(new ScanCommand({
      TableName: REQUESTS_TABLE,
      Limit: limit
    }));
    return ok(result.Items || []);
  } catch (err) {
    console.error("getShelters error:", err);
    return serverError("Failed to fetch shelters");
  }
};