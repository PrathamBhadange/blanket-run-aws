import "dotenv/config";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";

const REGION = process.env.AWS_REGION || "ap-south-1";
const BUNDLES_TABLE = process.env.DYNAMODB_TABLE_NAME || "blanket-run-bundles";
const REQUESTS_TABLE = process.env.DYNAMODB_TABLE_NAME?.replace("bundles", "requests") || "blanket-run-requests";

const client = new DynamoDBClient({ region: REGION });
const docClient = DynamoDBDocumentClient.from(client);

const now = new Date().toISOString();
const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

const bundles = [
  {
    bundleId: "bundle-001",
    itemType: "blankets",
    quantity: 50,
    hubName: "Koramangala Community Center",
    hubAddress: "1st Block, Koramangala, Bengaluru, Karnataka 560034",
    status: "AVAILABLE",
    claimedBy: null,
    claimedAt: null,
    claimExpiresAt: null,
    targetShelterId: null,
    createdAt: now
  },
  {
    bundleId: "bundle-002",
    itemType: "blankets",
    quantity: 30,
    hubName: "Indiranagar Welfare Association",
    hubAddress: "12th Main, Indiranagar, Bengaluru, Karnataka 560038",
    status: "AVAILABLE",
    claimedBy: null,
    claimedAt: null,
    claimExpiresAt: null,
    targetShelterId: null,
    createdAt: now
  },
  {
    bundleId: "bundle-003",
    itemType: "winter_clothing",
    quantity: 25,
    hubName: "Whitefield Volunteer Hub",
    hubAddress: "ITPL Main Road, Whitefield, Bengaluru, Karnataka 560066",
    status: "CLAIMED",
    claimedBy: "shelter-001",
    claimedAt: now,
    claimExpiresAt: tomorrow,
    targetShelterId: "shelter-001",
    createdAt: now
  },
  {
    bundleId: "bundle-004",
    itemType: "blankets",
    quantity: 40,
    hubName: "Jayanagar Relief Point",
    hubAddress: "4th Block, Jayanagar, Bengaluru, Karnataka 560011",
    status: "DELIVERED",
    claimedBy: "shelter-002",
    claimedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    claimExpiresAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    targetShelterId: "shelter-002",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    bundleId: "bundle-005",
    itemType: "sleeping_bags",
    quantity: 15,
    hubName: "HSR Layout Aid Center",
    hubAddress: "Sector 2, HSR Layout, Bengaluru, Karnataka 560102",
    status: "AVAILABLE",
    claimedBy: null,
    claimedAt: null,
    claimExpiresAt: null,
    targetShelterId: null,
    createdAt: now
  }
];

const requests = [
  {
    shelterId: "shelter-001",
    shelterName: "Rainbow Home for Street Children",
    address: "BTM Layout 2nd Stage, Bengaluru, Karnataka 560076",
    itemType: "blankets",
    neededQty: 100,
    fulfilledQty: 30,
    urgency: "URGENT",
    status: "OPEN",
    updatedAt: now
  },
  {
    shelterId: "shelter-002",
    shelterName: "Namma Mane Senior Shelter",
    address: "Rajajinagar 3rd Block, Bengaluru, Karnataka 560010",
    itemType: "blankets",
    neededQty: 60,
    fulfilledQty: 60,
    urgency: "NORMAL",
    status: "FULFILLED",
    updatedAt: now
  },
  {
    shelterId: "shelter-003",
    shelterName: "Ananda Ashram Women's Shelter",
    address: "Malleswaram 15th Cross, Bengaluru, Karnataka 560003",
    itemType: "winter_clothing",
    neededQty: 50,
    fulfilledQty: 10,
    urgency: "URGENT",
    status: "OPEN",
    updatedAt: now
  }
];

async function seed() {
  console.log(`Seeding ${BUNDLES_TABLE} and ${REQUESTS_TABLE} in ${REGION}...`);

  for (const bundle of bundles) {
    await docClient.send(new PutCommand({
      TableName: BUNDLES_TABLE,
      Item: bundle
    }));
    console.log(`  ✓ ${bundle.bundleId} (${bundle.itemType} x${bundle.quantity})`);
  }

  for (const request of requests) {
    await docClient.send(new PutCommand({
      TableName: REQUESTS_TABLE,
      Item: request
    }));
    console.log(`  ✓ ${request.shelterId} (${request.shelterName} - ${request.urgency})`);
  }

  console.log("Seed complete.");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});