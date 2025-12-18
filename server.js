const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const clients = require('./client.json');


function isMobile(req) {
  const ua = req.headers['user-agent'] || '';
  return /mobile|android|iphone|ipad/i.test(ua);
}

app.get('/:clientId', (req, res) => {
  const { clientId } = req.params;
  const client = clients[clientId];

  if (!client) {
    return res.status(404).send('Client not found');
  }

  const mobileUser = isMobile(req);

  const mobilePath = path.join(__dirname, 'sites', clientId, 'mobile', 'index.html');
  const desktopPath = path.join(__dirname, 'sites', clientId, 'desktop', 'index.html');


  if (mobileUser && client.hasMobile && fs.existsSync(mobilePath)) {
    return res.sendFile(mobilePath);
  }

  return res.sendFile(desktopPath);
});

app.get("/",(req,res)=>{
    res.send("server is running !")
})

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
