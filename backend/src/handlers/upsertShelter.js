import { PutCommand, UpdateCommand, GetCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";
import { docClient, REQUESTS_TABLE } from "../utils/dynamo.js";
import { ok, created, badRequest, conflict, notFound, serverError, parseBody, getPathParam } from "../utils/http.js";

const ALLOWED_FIELDS = ["shelterName", "address", "itemType", "neededQty", "fulfilledQty", "urgency", "status"];
const VALID_URGENCY = ["NORMAL", "URGENT"];
const VALID_STATUS = ["OPEN", "FULFILLED"];

/**
 * POST /shelters
 * Body: { shelterName, address, itemType, neededQty, urgency?, status? }
 * Creates a new shelter request
 */
export const createShelterHandler = async (event) => {
  const body = parseBody(event);
  if (!body) return badRequest("Invalid JSON body");

  const { shelterName, address, itemType, neededQty, urgency = "NORMAL", status = "OPEN" } = body;

  if (!shelterName || !address || !itemType || neededQty === undefined) {
    return badRequest("Missing required fields: shelterName, address, itemType, neededQty");
  }
  if (!Number.isInteger(neededQty) || neededQty < 0) {
    return badRequest("neededQty must be a non-negative integer");
  }
  if (!VALID_URGENCY.includes(urgency)) {
    return badRequest(`urgency must be one of: ${VALID_URGENCY.join(", ")}`);
  }
  if (!VALID_STATUS.includes(status)) {
    return badRequest(`status must be one of: ${VALID_STATUS.join(", ")}`);
  }

  const now = new Date().toISOString();
  const shelter = {
    shelterId: `shelter-${uuidv4().slice(0, 8)}`,
    shelterName,
    address,
    itemType,
    neededQty,
    fulfilledQty: 0,
    urgency,
    status,
    updatedAt: now
  };

  try {
    await docClient.send(new PutCommand({
      TableName: REQUESTS_TABLE,
      Item: shelter,
      ConditionExpression: "attribute_not_exists(shelterId)"
    }));
    return created(shelter);
  } catch (err) {
    console.error("createShelter error:", err);
    if (err.name === "ConditionalCheckFailedException") {
      return conflict("Shelter ID collision, retry");
    }
    return serverError("Failed to create shelter");
  }
};

/**
 * PATCH /shelters/{shelterId}
 * Body: partial update of allowed fields
 * Updates a shelter request
 */
export const updateShelterHandler = async (event) => {
  const shelterId = getPathParam(event, "shelterId");
  if (!shelterId) return badRequest("Missing shelterId");

  const body = parseBody(event);
  if (!body) return badRequest("Invalid JSON body");

  const updates = {};
  const exprNames = {};
  const exprValues = {};

  for (const [key, value] of Object.entries(body)) {
    if (!ALLOWED_FIELDS.includes(key)) continue;
    if (key === "urgency" && !VALID_URGENCY.includes(value)) {
      return badRequest(`urgency must be one of: ${VALID_URGENCY.join(", ")}`);
    }
    if (key === "status" && !VALID_STATUS.includes(value)) {
      return badRequest(`status must be one of: ${VALID_STATUS.join(", ")}`);
    }
    if ((key === "neededQty" || key === "fulfilledQty") && (!Number.isInteger(value) || value < 0)) {
      return badRequest(`${key} must be a non-negative integer`);
    }
    updates[`#${key}`] = `:${key}`;
    exprNames[`#${key}`] = key;
    exprValues[`:${key}`] = value;
  }

  if (Object.keys(updates).length === 0) {
    return badRequest("No valid fields to update");
  }

  updates["#updatedAt"] = ":updatedAt";
  exprNames["#updatedAt"] = "updatedAt";
  exprValues[":updatedAt"] = new Date().toISOString();

  const updateExpr = "SET " + Object.entries(updates).map(([k, v]) => `${k} = ${v}`).join(", ");

  try {
    const result = await docClient.send(new UpdateCommand({
      TableName: REQUESTS_TABLE,
      Key: { shelterId },
      UpdateExpression: updateExpr,
      ExpressionAttributeNames: exprNames,
      ExpressionAttributeValues: exprValues,
      ConditionExpression: "attribute_exists(shelterId)",
      ReturnValues: "ALL_NEW"
    }));
    return ok(result.Attributes);
  } catch (err) {
    console.error("updateShelter error:", err);
    if (err.name === "ConditionalCheckFailedException") {
      return notFound("Shelter not found");
    }
    return serverError("Failed to update shelter");
  }
};

/**
 * GET /shelters/{shelterId}
 * Returns a single shelter request
 */
export const getShelterHandler = async (event) => {
  const shelterId = getPathParam(event, "shelterId");
  if (!shelterId) return badRequest("Missing shelterId");

  try {
    const result = await docClient.send(new GetCommand({
      TableName: REQUESTS_TABLE,
      Key: { shelterId }
    }));
    if (!result.Item) return notFound("Shelter not found");
    return ok(result.Item);
  } catch (err) {
    console.error("getShelter error:", err);
    return serverError("Failed to fetch shelter");
  }
};