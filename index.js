import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import ArticleCard from "../components/ArticleCard";

export default function Home() {
  const [articles, setArticles] = useState([]);
  useEffect(() => {
    fetch("/api/news").then(res => res.json()).then(data => setArticles(data));
  }, []);
  return (
    <Layout>
      <div className="grid md:grid-cols-3 gap-6">
        {articles.map((article, index) => (
          <ArticleCard key={index} article={article} />
        ))}
      </div>
    </Layout>
  );
}