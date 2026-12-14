import ArticleCard from '../components/articleCard'
import PageHeader from '../components/pageHeader'
import Pagination from '../components/pagination'

export default function ArticlePage() {

  return (
    <>
      <PageHeader title="Articles" subtitle="Search, filter and sort everything we have published." />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row">
          <input
            type="search"
            placeholder="Search by title or description"
            className='px-4 py-2 border rounded-md'
          />
          <select>
            <option value="" selected>All categories</option>
            <option>Development</option>
            <option>Design</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Health</option>
            <option>Business</option>
            <option>Science</option>
            <option>Sport</option>
            <option>Music</option>
            <option>Books</option>
            <option>Cinema</option>
            <option>Nature</option>
          </select>
          <select>
            <option value="asc">Title A to Z (asc)</option>
            <option value="desc">Title Z to A (desc)</option>
          </select>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ArticleCard title="Getting started with React" description="Components, props and state explained with small examples." category="Development" image="https://picsum.photos/seed/article1/600/400" />
          <ArticleCard title="Designing with a grid" description="How columns and spacing bring order to a layout." category="Design" image="https://picsum.photos/seed/article2/600/400" />
          <ArticleCard title="A week of simple cooking" description="Five quick dinners made from everyday ingredients." category="Food" image="https://picsum.photos/seed/article3/600/400" />
          <ArticleCard title="Walking the highlands" description="What to pack and where to stop on a two-day hike." category="Travel" image="https://picsum.photos/seed/article4/600/400" />
          <ArticleCard title="TypeScript without fear" description="The few types you need to catch most mistakes." category="Development" image="https://picsum.photos/seed/article5/600/400" />
          <ArticleCard title="Choosing a color palette" description="Start with one accent and build the rest around it." category="Design" image="https://picsum.photos/seed/article6/600/400" />
          <ArticleCard title="Better sleep habits" description="Small evening changes that make mornings easier." category="Health" image="https://picsum.photos/seed/article7/600/400" />
          <ArticleCard title="Money for beginners" description="Build a monthly budget you can actually keep." category="Business" image="https://picsum.photos/seed/article8/600/400" />
          <ArticleCard title="Tailwind in practice" description="Style a full page using utility classes only." category="Development" image="https://picsum.photos/seed/article9/600/400" />
        </div>
        <Pagination />
      </main>
    </>
  )
}
