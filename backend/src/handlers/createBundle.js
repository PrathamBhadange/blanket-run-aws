import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";
import { docClient, BUNDLES_TABLE } from "../utils/dynamo.js";
import { created, badRequest, conflict, serverError, parseBody } from "../utils/http.js";

/**
 * POST /bundles
 * Body: { itemType, quantity, hubName, hubAddress }
 * Creates a new donation bundle with status AVAILABLE
 */
export const createBundleHandler = async (event) => {
  const body = parseBody(event);
  if (!body) return badRequest("Invalid JSON body");

  const { itemType, quantity, hubName, hubAddress } = body;
  if (!itemType || !quantity || !hubName || !hubAddress) {
    return badRequest("Missing required fields: itemType, quantity, hubName, hubAddress");
  }
  if (!Number.isInteger(quantity) || quantity <= 0) {
    return badRequest("quantity must be a positive integer");
  }

  const now = new Date().toISOString();
  const bundle = {
    bundleId: `bundle-${uuidv4().slice(0, 8)}`,
    itemType,
    quantity,
    hubName,
    hubAddress,
    status: "AVAILABLE",
    claimedBy: null,
    claimedAt: null,
    claimExpiresAt: null,
    targetShelterId: null,
    createdAt: now
  };

  try {
    await docClient.send(new PutCommand({
      TableName: BUNDLES_TABLE,
      Item: bundle,
      ConditionExpression: "attribute_not_exists(bundleId)"
    }));
    return created(bundle);
  } catch (err) {
    console.error("createBundle error:", err);
    if (err.name === "ConditionalCheckFailedException") {
      return conflict("Bundle ID collision, retry");
    }
    return serverError("Failed to create bundle");
  }
};