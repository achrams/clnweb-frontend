import logo from "../assets/images/logo.png";
import router from "../routers";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import youtube_logo from "../assets/icons/youtube.png";
import instagram_logo from "../assets/icons/instagram.png";
import tiktok_logo from "../assets/icons/tiktok.png";
import facebook_logo from "../assets/icons/facebook.png";
import burger_menu_icon from "../assets/icons/burger-menu.svg";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [expand, setExpand] = useState(false);
  const [currentRoute, setcurrentRoute] = useState("/");
  const routesName = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about-us" },
    // { name: "Programs", path: "/programs" },
    { name: "News", path: "/news" },
    { name: "Contact Us", path: "/contact-us" },
  ];
  const loc = useLocation();

  useEffect(() => {
    setcurrentRoute(loc.pathname);
  }, [currentRoute]);
  /**
   * @param {import("../routers").RouterType} route
   */
  const handleClick = (route) => {
    setExpand(false);
    if (route.toLowerCase() !== "/programs") {
      navigate(route);
    } else return;
  };

  return (
    <>
      <nav className="flex gap-10 justify-between md:justify-center w-full bg-[#373131] py-2 px-2 h-20 z-50">
        <div className="flex items-center">
          <img src={logo} alt="Logo" className="w-40 md:w-46 h-auto" />
        </div>
        <div className="w-2/5 justify-between items-center md:flex hidden gap-4">
          {routesName.map((route) => (
            <button
              onClick={() => handleClick(route.path)}
              className={({ isActive }) =>
                isActive
                  ? "text-[#F2DB44] cursor-pointer"
                  : "text-white cursor-pointer"
              }
            >
              <span className="font-bold text-white cursor-pointer">
                {route.name}
              </span>
            </button>
          ))}
          <a
            href="https://wa.me/6282249765115?text=Hallo%20Admin,%20Cahaya%20Ladara%20Nusantara,%20Saya%20Mau%20Konsultasi.%20Terima%20Kasih"
            target="_blank"
            className="bg-[#888782] hidden md:inline-block rounded-md text-white py-2 px-3 text-sm md:text-md"
          >
            <span className="font-semibold">Konsultasi</span>
          </a>
        </div>
        <div className="justify-around items-center col-span-2 md:col-span-0 gap-3 flex">
          <div className="flex gap-2">
            <a
              href="https://www.instagram.com/cahayaladaranusantara/"
              target="_blank"
              className="p-2 hidden md:flex items-center rounded-full bg-black"
            >
              <img src={instagram_logo} alt="Instagram Link" className="w-4" />
            </a>
            <a
              href="https://www.tiktok.com/@cahayaladaranusantara.id"
              target="_blank"
              className="hidden md:flex items-center rounded-full p-2 bg-[#888782]"
            >
              <img src={tiktok_logo} alt="Tiktok Link" className="w-4" />
            </a>
            <a
              href="https://www.facebook.com/cahayaladaranusantara"
              target="_blank"
              className="hidden md:inline-block rounded-full p-1.5 bg-[#5BAECA]"
            >
              <img src={facebook_logo} alt="Facebook Link" />
            </a>
            <a
              href="https://www.youtube.com/@cahayaladaranusantara-y9d"
              target="_blank"
              className="hidden md:inline-block rounded-full p-1.5 bg-[#C54827]"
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
        className="absolute w-full right-0 top-0 bottom-0 bg-[#d1cabf] h-fit p-4 pb-12 z-40 transition-all"
        style={{ display: expand ? "inherit" : "none" }}
      >
        <div className="flex justify-between items-center">
          <button
            className="p-2 cursor-pointer"
            onClick={() => setExpand((prev) => !prev)}
          >
            <span>
              <img
                src={burger_menu_icon}
                alt="Menu"
                className="size-8 bg-gray-600 p-1"
              />
            </span>
          </button>
          <a
            href="https://wa.me/6282249765115?text=Hallo%20Admin,%20Cahaya%20Ladara%20Nusantara,%20Saya%20Mau%20Konsultasi.%20Terima%20Kasih"
            target="_blank"
            className="bg-[#888782] rounded-md text-white py-2 px-2 text-sm md:text-md"
          >
            <span className="font-semibold text-md">Konsultasi</span>
          </a>
        </div>
        <div className="grid grid-cols-1 space-y-1.5">
          {routesName.map((route) => (
            <div className="text-center py-2">
              <button
                onClick={() => handleClick(route.path)}
                className={({ isActive }) =>
                  isActive ? "text-gray-800" : "text-gray-900"
                }
              >
                <span className="font-bold">{route.name}</span>
              </button>
            </div>
          ))}
        </div>
        <div>
          <div className="justify-around items-center col-span-2 md:col-span-0 gap-3 flex mt-4">
            <div className="flex gap-2">
              <a
                href="https://www.instagram.com/cahayaladaranusantara/"
                target="_blank"
                className="p-1.5 inline-block rounded-full bg-black"
              >
                <img src={instagram_logo} alt="Instagram Link" />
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
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
