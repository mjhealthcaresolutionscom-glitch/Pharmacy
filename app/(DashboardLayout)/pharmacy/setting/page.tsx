"use client";
import {SettingSidebar} from "./settingSidebar"
export default function Layout ({children}) {
    return(
        <div>
            <aside className={`fixed left-0 top-0 z-40 hidden xl:block h-screen transition-all overflow-hidden duration-300`}>
                <SettingSidebar/>
            </aside>
            
            <main className="flex-1 min-w-0 w-full overflow-y-auto p-6">
                {children}
            </main>
        </div>
    )
}