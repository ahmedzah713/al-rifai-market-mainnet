const axios = require('axios');

const handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };

  const { paymentId, txid } = JSON.parse(event.body || '{}');
  // API keys come from Vercel environment variables only.
  // Never hardcode a Pi API key in this file.
  const keys = [
    process.env.PI_API_KEY,
    process.env.PI_API_KEY_APPSTUDIO,
    process.env.PI_API_KEY_DEVELOPER
  ].filter(Boolean);

  for (const key of keys) {
    try {
      const response = await axios.post(`https://api.minepi.com/v2/payments/${paymentId}/complete`, { txid }, {
        headers: { 'Authorization': `Key ${key}` }
      });
      return { statusCode: 200, body: JSON.stringify(response.data) };
    } catch (error) {
      console.error('Completion failed:', error.response?.data || error.message);
    }
  }

  return { statusCode: 500, body: JSON.stringify({ error: 'All keys failed for completion' }) };
};

// Vercel adapter: convert req/res to the handler event shape.
module.exports = async (req, res) => {
  const event = {
    httpMethod: req.method,
    headers: req.headers || {},
    body: req.method === 'GET' ? '' : (typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {}))
  };
  const result = await handler(event);
  if (result.headers) for (const [k, v] of Object.entries(result.headers)) res.setHeader(k, v);
  res.status(result.statusCode || 200).send(result.body || '');
};
