export default async function handler(req, res) {
  const key = (process.env.OPENDEV_API_KEY || '').trim();
  res.status(200).json({
    ok: true,
    liveAiReady: Boolean(key)
  });
}
