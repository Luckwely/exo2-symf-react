import { useEffect, useState } from "react";
import ArticleCard from "../components/articleCard";
import PageHeader from "../components/pageHeader";
import { getAllArticleApi } from "../lib/services/articles/getAllArticleApi";
import type { Article } from "../types/Article";

export default function HomePage() {
  const [articleList, setArticleList] = useState([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  async function fetchAllArticles() {
    const {articles} = await getAllArticleApi();

    setArticleList(articles);
    setIsLoading(false);
  }

  useEffect(()=>{
    setIsLoading(true);
    fetchAllArticles();
  }, [])
  return (
    <>
      <PageHeader title="Read something good today" subtitle="Short, practical articles on code, design, food, travel and more." />
      <h1 className="mt-8 mx-auto px-6 text-3xl font-bold max-w-7xl">New articles</h1>
      {isLoading ? <div className="text-center">Loading...</div> : (
        <main className="mx-auto grid max-w-7xl gap-6 px-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {articleList.map((article: Article)=>(
          <ArticleCard key={article.id} title={article.title} description={article.description} category={article.category?.title ?? "N/A"} image="https://picsum.photos/seed/article1/600/400" />
          ))}
        </main>
      )}
    </>
  )
}
