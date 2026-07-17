const express=require("express"); const client=require("prom-client");
const app=express(); app.use(express.json()); client.collectDefaultMetrics();
const drivers=[{id:1,name:'Juan',status:'available'},{id:2,name:'Maria',status:'delivering'}];
app.get('/health',(_q,r)=>r.json({service:'driver-service',status:'ok'}));
app.get('/drivers',(_q,r)=>r.json(drivers));
app.post('/drivers/:id/status',(q,r)=>{const d=drivers.find(x=>x.id===Number(q.params.id));if(!d)return r.status(404).json({error:'driver not found'});d.status=q.body.status||d.status;r.json(d)});
app.get('/metrics',async(_q,r)=>{r.set('Content-Type',client.register.contentType);r.end(await client.register.metrics())});
app.listen(Number(process.env.PORT||3002),'0.0.0.0',()=>console.log('Driver service running'));
