import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

import { Client } from "pg";

const SEEDS_DIR = path.resolve(process.cwd(), "db/seeds");

async function main() {
  const url = process.env.POSTGRES_URL;
  if (!url) {throw new Error("POSTGRES_URL is not set")}

  const files = (await readdir(SEEDS_DIR))
    .filter((f) => f.endsWith(".sql"))
    .sort();

  if (files.length === 0) {
    console.log("No seed files found in", SEEDS_DIR);
    return;
  }

  const client = new Client({ connectionString: url });
  await client.connect();

  try {
    await client.query("BEGIN");
    for (const file of files) {
      const sql = await readFile(path.join(SEEDS_DIR, file), "utf8");
      console.log(`Seeding: ${file}`);
      await client.query(sql);
    }
    await client.query("COMMIT");
    console.log(`Done: ${files.length} file(s)`);
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
})
