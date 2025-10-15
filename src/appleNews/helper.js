const crypto = require('crypto');

function generateAuthHeader(method, url, apiKeyId, apiKeySecret) {
  // Date/time in format yyyy-MM-ddTHH:mm:ssZ (ISO 8601)
  const date = new Date().toISOString();

  // Create canonical string to sign
  const canonicalRequest = method + url + date;

  // Decode the base64 secret key
  const key = Buffer.from(apiKeySecret, 'base64');

  // Generate HMAC SHA256 signature
  const hmac = crypto.createHmac('sha256', key);
  hmac.update(canonicalRequest);
  const signature = hmac.digest('base64');

  // Format authorization header
  return `HHMAC key=${apiKeyId}; signature=${signature}; date=${date}`;
}
