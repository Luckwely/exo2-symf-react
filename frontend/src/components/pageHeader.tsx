type Props = { 
  title: string; 
  subtitle: string 
}

export default function PageHeader({ title, subtitle }: Props) {
  return (
    <header className="bg-black mt-14 px-6 pt-10 pb-12 text-white border-b-8 border-green-600 md:px-14">
      <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">{title}</h1>
      <p className="mt-3 max-w-xl text-gray-300">{subtitle}</p>
    </header>
  )
}
