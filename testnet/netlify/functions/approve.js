const axios = require('axios');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
  
  const { paymentId } = JSON.parse(event.body);
  const keys = [
    process.env.PI_API_KEY,
    process.env.PI_API_KEY_APPSTUDIO,
    process.env.PI_API_KEY_DEVELOPER
  ].filter(Boolean);

  for (const key of keys) {
    try {
      const response = await axios.post(`https://api.minepi.com/v2/payments/${paymentId}/approve`, {}, {
        headers: { 'Authorization': `Key ${key}` }
      });
      return { statusCode: 200, body: JSON.stringify(response.data) };
    } catch (error) {
      console.error('Approval failed:', error.response?.data || error.message);
    }
  }

  return { statusCode: 500, body: JSON.stringify({ error: 'All keys failed for approval' }) };
};
