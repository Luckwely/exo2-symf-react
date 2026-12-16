import { useEffect, useState } from "react";
import CategoryItem from "./components/categoryItem";
import { getAllCategoryApi } from "../../lib/services/categories/getAllCategorieApi";
import PageHeader from "../../components/pageHeader";
import Pagination from "../../components/pagination";
import type { Category } from "../../types/Category";

export default function CategoryPage() {
  const [categoryList, setCategoryList] = useState([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  async function fetchAllCategories() {
    const { categories } = await getAllCategoryApi();
    console.log(categories);

    setCategoryList(categories);
    setIsLoading(false);
  }

  useEffect(() => {
    setIsLoading(true);
    fetchAllCategories();
  }, [])

  return (
    <>
      <PageHeader title="Categories" subtitle="Pick a topic and see its articles." />
      <main className="mx-auto max-w-6xl px-6 py-10">
        {isLoading
          ? <div className="text-center">Loading...</div>
          : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categoryList.map((category: Category)=>(
                <CategoryItem key={category.id} category={category} />
              ))}
            </div>
          )}
        <Pagination />
      </main>
    </>
  )
}
