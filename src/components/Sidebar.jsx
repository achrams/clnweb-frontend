import { isCookie, NavLink } from "react-router-dom";
import { logo_ladara } from "../assets";
import { adminRoute } from "../routers";
import { useDispatch } from "react-redux";
import { authLogout } from "../pages/auth/client/action";

export default function SidebarAdmin() {
  const dispatch = useDispatch();
  const handleLogout = () => {
    dispatch(authLogout());
    window.location.reload();
  };

  const renderRouter = (routes) => {
    return routes.map((route) => {
      if (route.hidden) return null;
      return (
        <NavLink
          to={route.path}
          key={route.name}
          className={({ isActive }) => {
            let baseClass =
              "py-2 px-3  inline-block transition-all text-lg font-semibold hover:cursor-pointer hover:text-black hover:bg-slate-50 w-full rounded-tl-xl rounded-bl-xl";
            if (isActive) {
              baseClass += " text-black bg-slate-50";
              console.log("active");
            } else {
              baseClass += " text-white";
            }
            console.log({ baseClass });
            return baseClass;
          }}
        >
          {route.name}
        </NavLink>
      );
    });
  };
  return (
    <aside className="bg-slate-500 h-full flex flex-col">
      <div className="grid place-items-center py-3 space-y-2 flex-none">
        <img src={logo_ladara} alt="Logo" className="size-14" />
        <h1 className="text-center text-lg font-bold truncate">
          Ladara <br />
          Admin Panel
        </h1>
      </div>
      <div className="w-full grow">{renderRouter(adminRoute)}</div>
      <div className="flex-none px-2 py-3 border-t border-black">
        <button
          onClick={handleLogout}
          className="bg-red-400 rounded-md cursor-pointer w-full py-2 hover:scale-105 text-white font-semibold"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
