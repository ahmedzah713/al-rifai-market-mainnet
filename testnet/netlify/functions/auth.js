const axios = require('axios');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
  
  const { accessToken } = JSON.parse(event.body);
  try {
    const response = await axios.get('https://api.minepi.com/v2/me', {
      headers: { 'Authorization': `Bearer ${accessToken}` }
    });
    return { statusCode: 200, body: JSON.stringify({ user: response.data }) };
  } catch (error) {
    return { statusCode: 401, body: JSON.stringify({ error: 'Unauthorized' }) };
  }
};
