import "dotenv/config";
import { DynamoDBClient, CreateTableCommand, waitUntilTableExists } from "@aws-sdk/client-dynamodb";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const REGION = process.env.APP_REGION || "ap-south-1";
const definitions = JSON.parse(readFileSync(join(__dirname, "table-definitions.json"), "utf-8"));

const client = new DynamoDBClient({ region: REGION });

async function createTable(tableDef) {
  const { TableName, ...params } = tableDef;
  try {
    console.log(`Creating table: ${TableName}...`);
    await client.send(new CreateTableCommand({ TableName, ...params }));
    await waitUntilTableExists({ client, maxWaitTime: 60 }, { TableName });
    console.log(`  ✓ ${TableName} created and active`);
  } catch (err) {
    if (err.name === "ResourceInUseException") {
      console.log(`  ⊘ ${TableName} already exists`);
    } else {
      throw err;
    }
  }
}

async function main() {
  console.log(`Creating tables in ${REGION}...`);
  await createTable(definitions.DonationBundles);
  await createTable(definitions.ShelterRequests);
  console.log("All tables ready.");
}

main().catch((err) => {
  console.error("Failed:", err);
  process.exit(1);
});