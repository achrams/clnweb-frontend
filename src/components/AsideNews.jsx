import { useEffect, useState } from "react";
import { pahlawan, search } from "../assets";
import { useDispatch, useSelector } from "react-redux";
import { listNews } from "../pages/admin-wp/news/clients/action";

const PAGE_SIZE = 5;

export default function AsideNews() {
  const dispatch = useDispatch();

  const { list, loading } = useSelector((s) => s.news);
  useEffect(() => {
    if (!list) {
      // console.log("lis kosong");
      dispatch(listNews({ page: 1, limit: PAGE_SIZE }));
    } else {
      // console.log("list ada isinya ");
    }
  }, [list]);

  const SignUpNewsLatterForm = () => {
    const [form, setForm] = useState({});

    const handleChageInput = (e) => {};

    return (
      <form action="" className="space-y-2.5 md:space-y-5 text-base md:text-2xl">
        <div>
          <input
            onChange={handleChageInput}
            className="w-full focus:outline-none border rounded-md  font-semibold px-3 py-2"
            type="text"
            placeholder="Name"
            name="name"
          />
        </div>
        <div>
          <input
            onChange={handleChageInput}
            className="w-full focus:outline-none border rounded-md  font-semibold px-3 py-2"
            type="email"
            placeholder="Email"
            name="email"
          />
        </div>
        <div className="flex justify-center">
          <button className="bg-[#934930] text-center px-20 w-full md:w-[inherit] hover:scale-105 transition-all py-2 rounded-md text-white cursor-pointer">
            Sign Up
          </button>
        </div>
      </form>
    );
  };


  /**
   *
   * @param {object} param0
   * @param {import("../pages/news/news").NewsType} param0.news
   * @returns
   */
  const LatestPostCard = ({ news }) => {
    return (
      <>
        <div className="flex gap-3">
          <div className="size-30.25 flex-none">
            <img
              src={news?.imgUrl}
              alt="News"
              className="w-full h-full inline-block object-cover rounded-xl"
            />
          </div>
          <div className="flex flex-col justify-between grow py-2">
            <a
              href={`/news/${news?.slug}`}
              className="inline-block hover:underline text-base md:text-xl text-[#C54827] truncate text-wrap"
            >
              {news?.title}
            </a>
            <p className="text-sm md:ext-lg text-[#26190E61]">{news?.postDate}</p>
          </div>
        </div>
      </>
    );
  };

  return (
    <aside>
      <section className="flex gap-1 w-full">
        <div className="bg-[#F2DAC0] grow p-2 md:p-3 rounded-tl-xl rounded-bl-xl">
          <input
            className="w-full focus:outline-none focus:border-none text-base md:text-xl font-semibold pl-5 placeholder:text-white"
            type="text"
            placeholder="Search"
          />
        </div>
        <button className="bg-[#934930] flex-none px-3 rounded-tr-xl rounded-br-xl cursor-pointer">
          <img src={search} alt="Search" className="size-8" />
        </button>
      </section>
      <section className="mt-2 space-y-4 md:space-y-5">
        <h1 className="text-3xl md:text-[40px] text-[#C54827]">Newsletter</h1>
        <p className="text-sm md:text-xl text-[#888782]">
          Signup for our newsletter to get updated information, promotion &
          Insight.
        </p>
        <SignUpNewsLatterForm />
      </section>
      <section className="mt-4">
        <h1 className="text-3xl md:text-[40px] text-[#C54827] my-2">Latest Post</h1>
        <div className="space-y-5">
          {list?.map((news) => (
            <LatestPostCard news={news} />
          ))}
        </div>
      </section>
    </aside>
  );
}
