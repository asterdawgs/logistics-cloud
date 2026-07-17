const express=require("express"); const axios=require("axios"); const client=require("prom-client");
const app=express(); app.use(express.json()); client.collectDefaultMetrics();
const url=process.env.N8N_WEBHOOK_URL||'';
app.get('/health',(_q,r)=>r.json({service:'dispatch-service',status:'ok',aiAutomationConfigured:Boolean(url)}));
app.post('/dispatch',async(q,r)=>{if(!url)return r.json({recommendation:'Notify the customer, review traffic, and update ETA.',input:q.body});try{const x=await axios.post(url,q.body,{timeout:180000});r.json({automation:'n8n',aiProvider:'Ollama',insight:x.data})}catch(e){r.status(502).json({error:'AI automation request failed',detail:e.message})}});
app.get('/metrics',async(_q,r)=>{r.set('Content-Type',client.register.contentType);r.end(await client.register.metrics())});
app.listen(Number(process.env.PORT||3003),'0.0.0.0',()=>console.log('Dispatch service running'));
