import { tavily } from "@tavily/core";
import config from "../config.js";

export async function searchTool(query) {
const tvly = tavily({ apiKey: config.TAVILY_SEARCH_API });
const response = await tvly.search(query);
return response?.results;
}