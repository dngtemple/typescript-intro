import Header from "@/layout/header"
import { AppSidebar } from "@/components/app-siderbar"
import { SidebarProvider, } from "@/components/ui/sidebar"

export default function Home (){
  return(
    <SidebarProvider>
      <div className="flex flex-col w-full min-h-screen">
        <main className="flex-1 p-2">
          <div className="flex items-center gap-3 ">
            <h1 className="text-2xl font-bold">Welcome to Dashboard</h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Select an option from the sidebar to get started.
          </p>
        </main>
      </div>
    </SidebarProvider>
  )
}
