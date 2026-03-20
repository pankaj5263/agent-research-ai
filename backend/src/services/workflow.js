import  plannerAgent  from "../agents/planner.js";
import  {searchTool}  from "../tools/searchTool.js";
import  readerAgent  from "../agents/reader.js";
import  {verifierAgent}  from "../agents/verifier.js";
import  {writerAgent}  from "../agents/writer.js";

export async function runWorkflow(query) {
  console.log("STEP 1: Planner");
  const plan = await plannerAgent(query);

  console.log("STEP 2: Search");
  const results = await searchTool(query);

  const combined = results.map(r => r.content || "").join("\n");

  console.log("STEP 3: Reader");
  const insights = await readerAgent(combined);

  console.log("STEP 4: Verifier");
  const verified = await verifierAgent(insights);

  console.log("STEP 5: Writer");
  const report = await writerAgent(verified);

  return {
    plan,
    insights,
    verified,
    report
  };
}