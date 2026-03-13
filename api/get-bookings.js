const { MongoClient } = require('mongodb');

let cachedClient = null;

async function getClient() {
  if (cachedClient) return cachedClient;
  const client = new MongoClient(process.env.MONGODB_URI);
  await client.connect();
  cachedClient = client;
  return client;
}

module.exports = async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const wallet = req.query.wallet;

    const client = await getClient();
    const db = client.db('tixxerbus');
    const collection = db.collection('bookings');

    let query = {};
    if (wallet) {
      query.wallet = { $regex: new RegExp(`^${wallet}$`, 'i') };
    }

    const bookings = await collection
      .find(query)
      .sort({ savedAt: -1 })
      .limit(50)
      .toArray();

    return res.status(200).json({ success: true, bookings });
  } catch (err) {
    console.error('Get bookings error:', err);
    return res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};
