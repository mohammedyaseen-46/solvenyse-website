import { MongoClient } from "mongodb";

/**
 * MongoDB connection helper.
 *
 * Reads the connection string from MONGODB_URI (set it in .env.local —
 * see README.md "Contact form backend setup" for how to get one from
 * MongoDB Atlas's free tier).
 *
 * The connection is cached so we don't open a new one on every request
 * (and, in dev, on every hot reload).
 */

let cachedClientPromise: Promise<MongoClient> | null = null;

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

export function getMongoClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error(
      "MONGODB_URI is not set. Add it to a .env.local file at the project root — see README.md's 'Contact form backend setup' section."
    );
  }

  if (process.env.NODE_ENV === "development") {
    // Reuse the same client across hot reloads instead of opening a new
    // connection every time this module is re-imported.
    if (!global._mongoClientPromise) {
      global._mongoClientPromise = new MongoClient(uri).connect();
    }
    return global._mongoClientPromise;
  }

  if (!cachedClientPromise) {
    cachedClientPromise = new MongoClient(uri).connect();
  }
  return cachedClientPromise;
}
