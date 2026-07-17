const express=require("express");
const {Pool}=require("pg");
const client=require("prom-client");
const app=express(); app.use(express.json()); client.collectDefaultMetrics();
const pool=new Pool({host:process.env.DB_HOST||"localhost",port:Number(process.env.DB_PORT||5432),database:process.env.DB_NAME||"logistics",user:process.env.DB_USER||"logistics",password:process.env.DB_PASSWORD||"logistics123"});
async function init(){await pool.query(`CREATE TABLE IF NOT EXISTS orders(id SERIAL PRIMARY KEY,customer TEXT NOT NULL,destination TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'pending',created_at TIMESTAMPTZ DEFAULT NOW())`)}
app.get('/health',async(_q,r)=>{try{await init();r.json({service:'order-service',status:'ok',database:'connected'})}catch(e){r.status(503).json({status:'degraded',error:e.message})}});
app.get('/orders',async(_q,r)=>{try{await init();const x=await pool.query('SELECT * FROM orders ORDER BY id DESC');r.json(x.rows)}catch(e){r.status(500).json({error:e.message})}});
app.post('/orders',async(q,r)=>{const{customer,destination,status='pending'}=q.body;if(!customer||!destination)return r.status(400).json({error:'customer and destination are required'});try{await init();const x=await pool.query('INSERT INTO orders(customer,destination,status) VALUES($1,$2,$3) RETURNING *',[customer,destination,status]);r.status(201).json(x.rows[0])}catch(e){r.status(500).json({error:e.message})}});
app.get('/metrics',async(_q,r)=>{r.set('Content-Type',client.register.contentType);r.end(await client.register.metrics())});
app.listen(Number(process.env.PORT||3001),'0.0.0.0',()=>console.log('Order service running'));
