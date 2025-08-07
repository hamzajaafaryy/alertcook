// api/proxy.js
import axios from 'axios';

export default async function handler(req, res) {
  const { endpoint } = req.query;

  const urls = {
    pickups: 'https://rest.livo.ma/pickups',
    orders: 'https://rest.livo.ma/orders'
  };

  const url = urls[endpoint];
  if (!url) {
    return res.status(400).json({ error: 'Invalid endpoint' });
  }

  try {
    const response = await axios.get(url, {
      params: req.query,
      headers: {
        'User-Agent': req.headers['user-agent'] || 'Vercel-Proxy',
        'Accept': req.headers.accept || '*/*'
      }
    });

    res.status(200).json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: 'Failed to fetch data',
      status: error.response?.status
    });
  }
}