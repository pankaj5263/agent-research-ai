import  llm  from "../llm.js";

export async function writerAgent(data) {
  const prompt = `
Create a structured research report.

${data}

Include:
- Title
- Sections
- Bullet points
`;

  const res = await llm.invoke(prompt);

  return res?.content || res;
}