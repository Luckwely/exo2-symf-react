import { useEffect, useState } from "react";
import ArticleCard from "../../components/articleCard";
import PageHeader from "../../components/pageHeader";
import Pagination from "../../components/pagination";
import { getAllArticleApi } from "../../lib/services/articles/getAllArticleApi";
import type { Article } from "../../types/Article";
import { getAllCategoryApi } from "../../lib/services/categories/getAllCategorieApi";
import type { Category } from "../../types/Category";

export default function ArticlePage() {
  const [articleList, setArticleList] = useState([]);
  const [categoryList, setCategoryList] = useState([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  async function fetchAllArticles() {
    const { articles } = await getAllArticleApi();
    const { categories } = await getAllCategoryApi();

    setArticleList(articles);
    setCategoryList(categories);
    setIsLoading(false);
  }

  useEffect(() => {
    setIsLoading(true);
    fetchAllArticles();
  }, []);

  return (
    <>
      <PageHeader
        title="Articles"
        subtitle="Search, filter and sort everything we have published."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row">
          <input
            type="search"
            placeholder="Search by title or description"
            className="px-4 py-2 border rounded-md"
          />
          <select>
            <option value="" selected>
              All categories
            </option>
            {categoryList.map((category: Category) => (
              <option>{category.title}</option>
            ))}
          </select>
          <select>
            <option value="asc">ASC</option>
            <option value="desc">DESC</option>
          </select>
        </div>

        {isLoading ? (
          <div className="text-center">Loading...</div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articleList.map((article: Article) => (
              <ArticleCard
                title={article.title}
                description={article.description}
                category={article.category?.title ?? "N/A"}
                image="https://picsum.photos/seed/article1/600/400"
              />
            ))}
          </div>
        )}

        <Pagination />
      </main>
    </>
  );
}
