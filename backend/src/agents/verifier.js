import  llm  from "../llm.js";

export async function verifierAgent(data) {
  const prompt = `
You are a strict fact-checker.

Remove any incorrect or vague information.

${data}

Return only verified facts.
`;

  const res = await llm.invoke(prompt);

  return res?.content || res;
}