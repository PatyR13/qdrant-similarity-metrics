import { QdrantClient } from "@qdrant/js-client-rest";

const { QDRANT_URL, QDRANT_API_KEY } = process.env;
if (!QDRANT_URL || !QDRANT_API_KEY) {
  throw new Error(
    "Missing QDRANT_URL or QDRANT_API_KEY in environment variables",
  );
}

const client = new QdrantClient({
  url: QDRANT_URL,
  apiKey: QDRANT_API_KEY,
});

try {
  const result = await client.getCollections();
  console.log("List of collections:", result.collections);
} catch (err) {
  console.error("Could not get collections:", err);
}
