export default async function handler(req, res) {
  try {
    const response = await fetch(`https://gnews.io/api/v4/search?q=sneakers OR nike OR jordan&lang=en&max=12&token=${process.env.GNEWS_API_KEY}`);
    const data = await response.json();
    if (!response.ok) return res.status(500).json({ error: data });
    res.status(200).json(data.articles);
  } catch (error) { res.status(500).json({ error: "Failed to fetch news" }); }
}