import ArticleCard from "../components/articleCard";
import PageHeader from "../components/pageHeader";

export default function HomePage() {
  return (
    <>
      <PageHeader title="Read something good today" subtitle="Short, practical articles on code, design, food, travel and more." />
      <h1 className="mt-8 mx-auto px-6 text-3xl font-bold max-w-7xl">New articles</h1>
      <main className="mx-auto grid max-w-7xl gap-6 px-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <ArticleCard title="Getting started with React" description="Components, props and state explained with small examples." category="Development" image="https://picsum.photos/seed/article1/600/400" />
        <ArticleCard title="Designing with a grid" description="How columns and spacing bring order to a layout." category="Design" image="https://picsum.photos/seed/article2/600/400" />
        <ArticleCard title="A week of simple cooking" description="Five quick dinners made from everyday ingredients." category="Food" image="https://picsum.photos/seed/article3/600/400" />
        <ArticleCard title="Walking the highlands" description="What to pack and where to stop on a two-day hike." category="Travel" image="https://picsum.photos/seed/article4/600/400" />
      </main>
    </>
  )
}
