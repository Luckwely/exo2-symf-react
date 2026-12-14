import type { ReactNode } from "react"

type Props = {
  title: string,
  children: ReactNode
}

export default function AuthForm({title, children}: Props) {
  return (
    <main className="mx-auto w-full max-w-sm px-6 py-16">
      <h1 className="mb-8 text-3xl font-extrabold">{title}</h1>
      <form className="space-y-4">
        {children}
        <button type="submit" className="w-full cursor-pointer rounded-md bg-green-600 py-2 font-semibold text-white hover:bg-green-700">
          submit
        </button>
      </form>
      <div className="mt-6 text-center text-sm text-gray-600">footer</div>
    </main>
  )
}
