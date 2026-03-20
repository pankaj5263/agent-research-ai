import express from 'express';
import config from './config.js';
import cors from 'cors';
import {runWorkflow} from './services/workflow.js';

const PORT = config.PORT;
const app = new express();

app.use(cors())
app.use(express.json());


app.post("/", async (req, res)=>{
    const data = await runWorkflow(req?.body?.query);
    return res.send(data)
});


app.listen(PORT, (error)=>{
  console.log("server on running", PORT)
});




