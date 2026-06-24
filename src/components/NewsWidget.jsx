import { useEffect, useState } from "react";
import { Newspaper } from "lucide-react";
import { fallbackNews } from "../data/fallbackData.js";
import { fetchTopHeadlines } from "../services/apiServices.js";

export default function NewsWidget() {
  const [articles, setArticles] = useState(fallbackNews);
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState("Demo headlines");
  const article = articles[index] || fallbackNews[0];

  useEffect(() => {
    fetchTopHeadlines(import.meta.env.VITE_NEWS_API_KEY)
      .then((items) => {
        if (items.length) {
          setArticles(items.slice(0, 8));
          setStatus("Live headlines");
        }
      })
      .catch(() => setStatus("Demo headlines"));
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setIndex((current) => (current + 1) % articles.length);
    }, 2000);
    return () => window.clearInterval(intervalId);
  }, [articles.length]);

  return (
    <section className="widget news-widget">
      <div className="widget-title">
        <Newspaper size={22} />
        <div>
          <p className="eyebrow">{status}</p>
          <h2>Top News</h2>
        </div>
      </div>
      <img src={article.urlToImage || fallbackNews[0].urlToImage} alt="" />
      <h3>{article.title}</h3>
      <p>{article.description || "Open the source for more details on this story."}</p>
      <span>{article.source?.name || "News source"}</span>
    </section>
  );
}
