import logo from "../assets/images/logo.png";
import router from "../routers";
import { NavLink, useNavigate } from "react-router-dom";
import youtube_logo from "../assets/icons/youtube.png";
import instagram_logo from "../assets/icons/instagram.png";
import tiktok_logo from "../assets/icons/tiktok.png";
import facebook_logo from "../assets/icons/facebook.png";
import burger_menu_icon from "../assets/icons/burger-menu.svg";
import { useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [expand, setExpand] = useState(false);

  /**
   * @param {import("../routers").RouterType} route
   */
  const handleClick = (route) => {
    setExpand(false);
    navigate(route.path);
  };


  return (
    <>
      <nav className="flex gap-2 justify-between w-full bg-[#373131] p-2">
        <div>
          <img src={logo} alt="Logo" className="w-28 md:w-46" />
        </div>
        <div className="justify-between items-center md:flex hidden gap-4">
          {router.map((route) => (
            <NavLink
              onClick={() => handleClick(route)}
              to={route.path}
              className={({ isActive }) =>
                isActive ? "text-[#F2DB44]" : "text-white"
              }
            >
              <span className="font-bold">{route.name}</span>
            </NavLink>
          ))}
        </div>
        <div className="flex justify-around items-center col-span-2 md:col-span-0 gap-3">
          <a
            href="https://wa.me/6282249765115?text=Hallo%20Admin,%20Cahaya%20Ladara%20Nusantara,%20Saya%20Mau%20Konsultasi.%20Terima%20Kasih"
            target="_blank"
            className="bg-[#888782] inline-block rounded-md text-white p-1.5"
          >
            <span className="font-semibold">Konsultasi</span>
          </a>
          <div className="flex">
            <a
              href="https://www.instagram.com/cahayaladaranusantara/"
              target="_blank"
              className="inline-block rounded-full p-1.5 bg-black"
            >
              <img src={instagram_logo} alt="Instagram Link" className="w-full" />
            </a>
            <a
              href="https://www.tiktok.com/@cahayaladaranusantara.id"
              target="_blank"
              className="inline-block rounded-full p-1.5 bg-[#888782]"
            >
              <img src={tiktok_logo} alt="Tiktok Link" />
            </a>
            <a
              href="https://www.facebook.com/cahayaladaranusantara"
              target="_blank"
              className="inline-block rounded-full p-1.5 bg-[#5BAECA]"
            >
              <img src={facebook_logo} alt="Facebook Link" />
            </a>
            <a
              href="https://www.youtube.com/@cahayaladaranusantara-y9d"
              target="_blank"
              className="inline-block rounded-full p-1.5 bg-[#C54827]"
            >
              <img src={youtube_logo} alt="Youtube Link" />
            </a>
            <button
              className="inline-block md:hidden cursor-pointer"
              onClick={() => setExpand((prev) => !prev)}
            >
              <span>
                <img src={burger_menu_icon} alt="Menu" className="size-8" />
              </span>
            </button>
          </div>
        </div>
      </nav>
      <div
        className="absolute w-3/4 right-0 top-0 bottom-0 bg-slate-600 z-40 transition-all"
        style={{ display: expand ? "inherit" : "none" }}
      >
        <div className="bg-rose-400">
          <button
            className="p-2 cursor-pointer"
            onClick={() => setExpand((prev) => !prev)}
          >
            <span>
              <img src={burger_menu_icon} alt="Menu" className="size-8" />
            </span>
          </button>
        </div>
        <div className="grid grid-cols-1 space-y-1.5">
          {router.map((route) => (
            <div className="text-center hover:bg-purple-400 py-2">
              <NavLink
                onClick={() => handleClick(route)}
                to={route.path}
                className={({ isActive }) =>
                  isActive ? "text-[#F2DB44]" : "text-white"
                }
              >
                <span className="font-bold">{route.name}</span>
              </NavLink>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
