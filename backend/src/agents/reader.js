import llm from "../llm.js";

const readerAgent = async (content) => {
    const promt = ` Extract key insights from the content below
    
    ${content}
    
    return numbered steps only
    `
    const res = await llm.invoke(promt);
    return res.content;

}

export default readerAgent;