import dotenv from 'dotenv';
dotenv.config();

const config =  {
        PORT: process.env.PORT,
        GROQ_API_KEY: process.env.GROQ_API_KEY,
        TAVILY_SEARCH_API:process.env.TAVILY_SEARCH_API
    }

export default config;