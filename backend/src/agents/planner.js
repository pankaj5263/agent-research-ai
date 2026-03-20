import llm from "../llm.js";

const plannerAgent = async (query) => {
    const promt = ` you are research planner.
    break the query into steps
    
    Query:${query}
    
    return numbered steps only
    `
    const res = await llm.invoke(promt);
    return res.content;

}

export default plannerAgent;