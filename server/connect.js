import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const url = process.env.MONGODB_URI;

if (!url) {
  throw new Error("MONGODB_URI is not defined in the environment.");
}

const client = new MongoClient(url);

async function run() {
  try {
    await client.connect();
    console.log("Successfully connected to Atlas");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
  } finally {
    await client.close();
  }
}

run().catch(console.error);
