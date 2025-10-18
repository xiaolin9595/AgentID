#!/usr/bin/env node

const https = require('https');

const options = {
  hostname: 'server.smithery.ai',
  port: 443,
  path: '/exa/mcp',
  method: 'GET',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  }
};

const req = https.request(options, (res) => {
  res.on('data', (d) => {
    process.stdout.write(d);
  });
});

req.on('error', (e) => {
  console.error(`Problem with request: ${e.message}`);
});

req.end();