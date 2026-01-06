import { useEffect, useState } from "react";
import {
  arrow_red,
  banner_news,
  banner_news_2,
  pahlawan,
} from "../../assets/index";
import { useNavigate } from "react-router-dom";

import Footer from "../../components/Footer";
import { useDispatch, useSelector } from "react-redux";
import { listNews } from "../admin-wp/news/clients/action";

/**
 * @typedef {object} NewsType
 * @property {string} param0.title
 * @property {string} param0.desc
 * @property {string} param0.imgUrl
 * @property {string} param0.slug
 * @property {string} param0.postDate
 *
 */

const SIZE_PAGE = 10;

export default function News() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { list, pagination, loading } = useSelector((s) => s.news);

  const [page, setPage] = useState(1);
  const total_page = 100; // change to dynamic

  useEffect(() => {
    dispatch(listNews({ page, limit: SIZE_PAGE }));
  }, []);

  /** @param {'prev'|'next'} type */
  const handleChangePage = (type) => {
    let updatedPage = page;
    if (type == "prev" && page > 1) {
      updatedPage -= 1;
    } else if (type == "next" && total_page <= page) {
      updatedPage += 1;
    }

    setPage(updatedPage);
    dispatch(listNews({ page: updatedPage, limit: SIZE_PAGE }));
  };

  /** @param {string} slug */
  const handleClickDetail = (slug) => {
    navigate(slug);
  };

  const Paggination = () => {
    if (pagination == null) {
      return null;
    }
    return (
      <div className="flex justify-center">
        <div className="flex gap-3 justify-center items-center text-sm md:text-base">
          <button
            className="border p-2 cursor-pointer rounded-md"
            onClick={() => handleChangePage("prev")}
          >
            <img src={arrow_red} alt="Prev" className="size-3 md:size-full" />
          </button>
          <p>
            Page {page} dari {pagination?.total_page}
          </p>
          <button
            className="border p-2 cursor-pointer rounded-md"
            onClick={() => handleChangePage("next")}
          >
            <img src={arrow_red} alt="Next" className="rotate-180 size-3 md:size-full" />
          </button>
        </div>
      </div>
    );
  };

  // const dummyNews = {
  //   img: pahlawan,
  //   title: "Hari Pahlawan, Cahaya Ladara Nusantara Gelar Bakti Sosial",
  //   desc: "KBRN, Jakarta: Dalam rangka memperingati Hari Pahlawan, Cahaya Ladara Nusantara (CLN) bersama Wirawati Catur Panca menggelar kegiatan bakti sosial untuk 250",
  //   slug: "hari-pahlawan-cahaya-ladara-nusantasa-gelar-bakti-sosial",
  //   date: "November 15, 2024",
  // };

  /**
   * News
   * @param {object} param0
   * @param {NewsType} param0.news
   * @returns
   */
  const NewsCard = ({ news }) => {
    return (
      <>
        <div
          className="w-80 md:w-101.5 h-130 md:h-150 bg-white hover:shadow-lg shadow-md transition-all shadow-black rounded-xl flex flex-col cursor-pointer"
          onClick={(e) => handleClickDetail(news.slug)}
        >
          <div className="h-67 flex-none">
            <img
              src={news.imgUrl}
              loading="lazy"
              alt=""
              className="h-full w-full object-cover rounded-tl-xl rounded-tr-xl"
            />
          </div>
          <div className="grow flex flex-col">
            <div className="border-b pl-2 pr-2.75 grow">
              <h2 className="text-xl md:text-[28px] py-2 text-[#C54827]">{news.title}</h2>
              <p className="font-light text-sm md:text-lg  line-clamp-8 text-[#888782]">
                {news.desc}
              </p>
            </div>
            <p className="text-xs md:text-base font-normal text-[#26190E61] py-2 md:py-4 px-2">
              {news.postDate}
            </p>
          </div>
        </div>
      </>
    );
  };

  if (loading) {
    return <div>loading</div>;
  }

  return (
    <main>
      <section>
        <div className="relative w-full h-82.5 bg-black">
          <img
            src={banner_news_2}
            alt=""
            className="w-full h-full object-cover object-center opacity-50"
          />
          <h1 className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 text-white text-[32px] md:text-[48px] font-semibold">
            NEWS
          </h1>
        </div>
      </section>
      <section className="mb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20 mx-18 place-items-center py-3  my-20">
          {list?.map((news) => (
            <NewsCard news={news} />
          ))}
          {/* {list?.map((news) => <NewsCard news={news} />)} */}
        </div>
        <Paggination />
      </section>
      {/* <Footer /> */}
    </main>
  );
}
