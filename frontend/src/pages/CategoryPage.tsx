import { NavLink } from "react-router";
import PageHeader from "../components/pageHeader";
import Pagination from "../components/pagination";

export default function CategoryPage() {
  return (
    <>
      <PageHeader title="Categories" subtitle="Pick a topic and see its articles." />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <NavLink to="/articles?category=Development"  >
              <h2 className="text-xl font-bold">Development</h2>
              <p className="mt-1 text-sm text-gray-600">Code, tools and good practices.</p>
            </NavLink>
            <NavLink to="/articles?category=Design"  >
              <h2 className="text-xl font-bold">Design</h2>
              <p className="mt-1 text-sm text-gray-600">Layout, color and typography.</p>
            </NavLink>
            <NavLink to="/articles?category=Food"  >
              <h2 className="text-xl font-bold">Food</h2>
              <p className="mt-1 text-sm text-gray-600">Recipes and kitchen basics.</p>
            </NavLink>
            <NavLink to="/articles?category=Travel"  >
              <h2 className="text-xl font-bold">Travel</h2>
              <p className="mt-1 text-sm text-gray-600">Routes, places and packing.</p>
            </NavLink>
            <NavLink to="/articles?category=Health"  >
              <h2 className="text-xl font-bold">Health</h2>
              <p className="mt-1 text-sm text-gray-600">Sleep, movement and habits.</p>
            </NavLink>
            <NavLink to="/articles?category=Business"  >
              <h2 className="text-xl font-bold">Business</h2>
              <p className="mt-1 text-sm text-gray-600">Money, clients and projects.</p>
            </NavLink>
        </div>
        <Pagination />
      </main>
    </>
  )
}
