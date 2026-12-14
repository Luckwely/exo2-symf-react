type Props = {
  title: string;
  description: string;
  category: string;
  image: string
}

export default function ArticleCard({ title, description, category, image }: Props) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-gray-200">
      <img src={image} alt="" className="aspect-3/2 w-full bg-gray-100 object-cover" />

      <div className="flex flex-1 flex-col items-start gap-2 p-4">
        <span className="text-sm font-semibold text-green-700">{category}</span>
        <h2 className="text-lg font-bold leading-snug">{title}</h2>
        <p className="mb-2 text-sm text-gray-600">{description}</p>

        <button type="button" className="mt-auto cursor-pointer rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-green-700">
          View
        </button>
      </div>

    </article>
  )
}
