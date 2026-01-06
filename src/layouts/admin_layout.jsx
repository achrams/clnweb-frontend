import {Outlet} from "react-router-dom"
import SidebarAdmin from "../components/Sidebar"

export default function AdminLayout(){
    return (
        <main className="grid grid-cols-8 h-dvh bg-orange">
            <div>
                <SidebarAdmin />
            </div>
            <div className="col-span-7 bg-slate-200 p-3">
                <Outlet />
            </div>
        </main>
    )
}