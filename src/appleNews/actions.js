const fetch = require('node-fetch'); // or native fetch in modern Node.js

async function callAppleNewsApi(method, endpoint, apiKeyId, apiKeySecret) {
  const baseUrl = 'https://news-api.apple.com';
  const url = baseUrl + endpoint;

  const authHeader = generateAuthHeader(method, url, apiKeyId, apiKeySecret);

  const response = await fetch(url, {
    method: method,
    headers: {
      'Authorization': authHeader,
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error(`Error: ${response.status} - ${response.statusText}`);
  }
  return await response.json();
}