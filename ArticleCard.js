export default function ArticleCard({ article }) {
  return (
    <div className="bg-gray-800 rounded-2xl p-6 shadow-lg hover:scale-105 transition">
      {article.image && <img src={article.image} alt={article.title} className="rounded-xl mb-4" />}
      <h2 className="text-xl font-semibold mb-2">{article.title}</h2>
      <p className="text-gray-400 mb-4">{article.description}</p>
      <a href={article.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">Read More →</a>
    </div>
  );
}