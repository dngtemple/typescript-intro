import { ModeToggle } from "@/components/mode-toggle"
import { cn } from "@/lib/utils";
import notification from "@/assets/icons/notification.svg"
// import { SidebarTrigger } from "@/components/ui/sidebar";
import {useSidebar} from "@/components/ui/sidebar"
import {MenuIcon , Menu} from "lucide-react"

export default function Header (){

 const {toggleSidebar }= useSidebar()

  return (
    <div className="sticky top-0 z-40 bg-white">
      <div className="font-poppins border-b w-full  px-3 md:px-5 lg:px-6 py-4 space-y-3">
        <div className="flex items-center justify-between">
          <div
            className={cn(
              "flex items-center gap-2",
            )}
          >
            <Menu onClick={toggleSidebar} className="md:hidden cursor-pointer" />
          </div>
          <div className="flex items-center gap-2 md:gap-10">
            <div className="cursor-pointer border border-input md:border-none p-2.5 rounded-md">
              <div className="relative w-fit">
                <img
                  src={notification}
                  alt="notification icon"
                  className="w-5 md:w-auto"
                />
                <div className="w-2 h-2 border border-white rounded-full absolute top-0 right-0.5 bg-red-500" />
              </div>
            </div>
            
          </div>
        </div>
        
      </div>
    </div>
  )
}