// api/proxy.js
const axios = require('axios');

module.exports = async (req, res) => {
  const { endpoint } = req.query;

  const urls = {
    pickups: 'https://rest.livo.ma/pickups',
    orders: 'https://rest.livo.ma/orders'
  };

  const url = urls[endpoint];
  if (!url) {
    return res.status(400).json({ error: 'Missing or invalid endpoint. Use ?endpoint=pickups or orders' });
  }

  try {
    const response = await axios.get(url, {
      params: req.query,
      headers: {
        'User-Agent': req.headers['user-agent'] || 'Vercel-Proxy',
        'Accept': req.headers.accept || '*/*',
        'Referer': 'https://my.livo.ma/',
        'Origin': 'https://my.livo.ma'
      }
    });

    // Forward success response
    res.status(200).json(response.data);
  } catch (error) {
    console.error('Proxy Error:', error.message);
    console.error('Status:', error.response?.status);
    console.error('Data:', error.response?.data);

    res.status(error.response?.status || 500).json({
      error: 'Proxy failed',
      status: error.response?.status,
      message: error.message
    });
  }
};