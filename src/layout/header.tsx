import { ModeToggle } from "@/components/mode-toggle"


export function Header (){
  return (
    <header className="bg-gray-500 flex justify-between items-center p-4">
      <div>

      </div>

      <div>
        <ModeToggle/>
      </div>

    </header>
  )
}