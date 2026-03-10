import Link from "next/link"

export default function NavBar() {
  return (

    <header>
      <div className="flex  p-6 justify-between">
        <Link href={"/"}>
          <div className="flex flex-col">
            <h1 className="font-bold text-xl">Matt<span className="text-gray-700 font-light">hew</span> Fowler</h1>
          </div>
        </Link>

        <div className="flex flex-row justify-around gap-4">
          <h2>About</h2>
          <h2>Projects</h2>
        </div>
      </div>
    </header >
  )

}
