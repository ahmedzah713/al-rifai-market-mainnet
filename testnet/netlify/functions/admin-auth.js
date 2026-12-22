exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method Not Allowed' }) };
  }

  try {
    const { accessToken } = JSON.parse(event.body || '{}');
    if (!accessToken) {
      return { statusCode: 401, body: JSON.stringify({ authorized: false, error: 'Missing access token' }) };
    }

    const response = await fetch('https://api.minepi.com/v2/me', {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    if (!response.ok) {
      return { statusCode: 401, body: JSON.stringify({ authorized: false, error: 'Invalid Pi session' }) };
    }

    const piUser = await response.json();
    const expectedUsername = String(process.env.ADMIN_PI_USERNAME || 'Ahmedzah71').trim().toLowerCase();
    const actualUsername = String(piUser.username || '').trim().toLowerCase();
    const authorized = Boolean(actualUsername && actualUsername === expectedUsername);

    return {
      statusCode: authorized ? 200 : 403,
      body: JSON.stringify({ authorized, username: piUser.username || null })
    };
  } catch (error) {
    console.error('Admin authorization failed:', error);
    return { statusCode: 400, body: JSON.stringify({ authorized: false, error: 'Invalid request' }) };
  }
};
