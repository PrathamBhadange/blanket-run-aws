import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const REGION = process.env.APP_REGION || "ap-south-1";
const BUNDLES_TABLE = process.env.DYNAMODB_TABLE_NAME || "blanket-run-bundles";
const REQUESTS_TABLE = (process.env.DYNAMODB_TABLE_NAME || "blanket-run-bundles").replace("bundles", "requests");

const client = new DynamoDBClient({ region: REGION });
export const docClient = DynamoDBDocumentClient.from(client);
export { BUNDLES_TABLE, REQUESTS_TABLE };