// Makes the finished practice project (Project A) in the student's own app, all at once.
// Run it inside the ollow-plan folder: node <course>\site\scripts\project.mjs
// It only adds: a project of the same name is left as it is.
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, join } from "node:path";
import { pathToFileURL } from "node:url";

function stop(message) {
  console.error(message);
  process.exit(1);
}

if (basename(process.cwd()).toLowerCase() !== "ollow-plan" || !existsSync("scripts/account.mjs")) {
  stop("Run this inside your ollow-plan folder: the line in the terminal must end with ollow-plan>");
}
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

// The database and the question come from the student's own app.
const { ask, connect } = await import(pathToFileURL(join(process.cwd(), "scripts/account.mjs")));
const { ObjectId } = createRequire(join(process.cwd(), "package.json"))("mongodb");
const data = JSON.parse(readFileSync(new URL("./project-a.json", import.meta.url), "utf8"));

const { client, db } = await connect();
try {
  // Without sign in the app keeps its records under "local"; with sign in, under the account.
  let userId = "local";
  if (process.env.DEV_SKIP_LOGIN !== "1") {
    const email = (await ask("Your account email: ")).trim().toLowerCase();
    const user = await db.collection("users").findOne({ email });
    if (!user) throw new Error("No account has that email.");
    userId = user._id.toHexString();
  }

  const projects = db.collection("projects");
  if (await projects.countDocuments({ userId, nameKey: data.project.nameKey })) {
    throw new Error(`You already have "${data.project.name}". Nothing was changed.`);
  }

  // The two workers the project adds to the built in ones; one that is there is used as it is.
  const settings = await db.collection("settings").findOne({ userId });
  const workers = [...(settings?.workers ?? [])];
  let text = JSON.stringify(data.project);
  for (const wanted of data.workers) {
    const have = workers.find((w) => w.name.toLowerCase() === wanted.name.toLowerCase());
    if (have) text = text.replaceAll(wanted.id, have.id);
    else workers.push(wanted);
  }
  if (workers.length !== (settings?.workers ?? []).length) {
    await db.collection("settings").updateOne(
      { userId },
      {
        $set: { workers, updatedAt: new Date() },
        $inc: { revision: 1 },
        $setOnInsert: { units: [] },
      },
      { upsert: true },
    );
  }

  const now = new Date();
  await projects.insertOne({
    ...JSON.parse(text),
    _id: new ObjectId(),
    userId,
    revision: 1,
    createdAt: now,
    updatedAt: now,
  });
  console.log(`Made "${data.project.name}". Refresh the Projects page of your app.`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await client.close();
}
