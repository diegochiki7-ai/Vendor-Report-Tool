export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'POST') { res.status(405).end(); return; }

  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const { username, password } = JSON.parse(Buffer.concat(chunks).toString());

  if (
    username === process.env.AUTH_USERNAME &&
    password === process.env.AUTH_PASSWORD
  ) {
    res.status(200).json({ token: process.env.AUTH_TOKEN });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
}
