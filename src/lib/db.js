import { MongoClient } from "mongodb";

// Reuse one client when Next.js hot-reloads in development.
const globalForMongo = globalThis;

const client =
  globalForMongo.__pizzahubMongoClient ||
  new MongoClient(process.env.MONGODB_URI);

if (process.env.NODE_ENV !== "production") {
  globalForMongo.__pizzahubMongoClient = client;
}

export const db = client.db("pizzahub");
export { client };
