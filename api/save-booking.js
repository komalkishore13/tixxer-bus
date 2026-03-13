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
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const booking = req.body;

    if (!booking || !booking.id || !booking.txHash) {
      return res.status(400).json({ error: 'Missing booking data' });
    }

    const client = await getClient();
    const db = client.db('tixxerbus');
    const collection = db.collection('bookings');

    await collection.insertOne({
      ...booking,
      savedAt: new Date()
    });

    return res.status(200).json({ success: true, bookingId: booking.id });
  } catch (err) {
    console.error('Save booking error:', err);
    return res.status(500).json({ error: 'Failed to save booking' });
  }
};
