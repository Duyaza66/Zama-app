const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));
let bots = {};
app.get('/', (req,res)=> res.sendFile(__dirname+'/index.html'));
app.post('/api/status', (req,res)=>{
  const m = req.body.mentor || 'ZAMA';
  bots[m] = req.body;
  res.json({ok:true});
});
app.get('/api/status', (req,res)=>{
  const m = req.query.mentor || 'ZAMA';
  res.json(bots[m] || {balance:'0.00', status:'Waiting for MT5...'});
});
app.get('/api/command', (req,res)=>{
  const m = req.query.mentor || 'ZAMA';
  res.json({action: bots[m]?.command || 'RUN'});
});
app.post('/api/command', (req,res)=>{
  const m = req.body.mentor || 'ZAMA';
  if(!bots[m]) bots[m]={};
  bots[m].command = req.body.action;
  res.json({ok:true});
});
app.listen(process.env.PORT || 10000, ()=> console.log('ZAMA running'));
