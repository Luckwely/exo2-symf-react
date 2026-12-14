

export default function Pagination() {

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap justify-center gap-2">
      <button className="border-gray-300">
        Previous
      </button>
      <button>1</button>
      <button>2</button>
      <button className="border-gray-300">
        Next
      </button>
    </nav>
  )
}
