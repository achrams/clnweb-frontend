import { useLocation, useParams } from "react-router-dom";
import {
  fb_outlined,
  logo_ladara,
  mail_outlined,
  pahlawan,
  printer_outlined,
  tw_outlined,
  uil_schedule,
} from "../../assets";
import AsideNews from "../../components/AsideNews";
import Footer from "../../components/Footer";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import axios from "../../core/axios_config";

export default function NewsDetail() {
  const { slug } = useParams();
  const [detailNews, setDetailNews] = useState(null);
  const [localLoading, setLocalLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const getDetail = async function () {
      setLocalLoading(true);
      try {
        const { data } = await axios.get("/news/".concat(slug));
        console.log(data);
        setDetailNews(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLocalLoading(false);
      }
    };

    if (slug) {
      getDetail();
    }
  }, [slug]);

  const handleShareButton = (type) => {
    const content = window.location.href;
    let urlShare = "";
    if (type == "facebook") {
      urlShare = `https://www.facebook.com/share_channel/?type=reshare&link=${urlShare}&app_id=966242223397117&source_surface=external_reshare&display&hashtag#`;
    } else if (type == "twitter") {
      urlShare = "https://x.com/intent/tweet?text=".concat(content);
    }
    if (!urlShare) {
      alert("failed share, url not valid");
      return;
    }
    const windowFeatures = "popup";
    window.open(urlShare, "_blank", windowFeatures);
  };

  const ShareButton = ({ text, icon, handleClick }) => {
    return (
      <button
        onClick={handleClick}
        className="flex justify-center items-center cursor-pointer gap-1 py-1 md:py-2 px-2 md:px-3 bg-[#934930] rounded-md text-white font-bold"
      >
        <img
          src={icon}
          alt={text}
          className="inline-block size-8 md:size-full"
        />
        <p>{text}</p>
      </button>
    );
  };

  const LoadingComponent = () => {
    return (
      <div className="h-56 grid place-items-center">
        <h1 className="font-semibold animate-pulse text-xl ">Loading</h1>
      </div>
    );
  };

  const BodyNews = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 my-5 mx-5 md:mx-20 gap-4 md:gap-8">
      <div className="md:col-span-2">
        <div id="header" className="space-y-3 my-2">
          <h1 className="font-bold text-3xl md:text-[36px] capitalize">
            {detailNews?.title}
          </h1>
          <div className="flex gap-1 text-[#B3B3B3] text-sm md:text-xl">
            <img src={uil_schedule} alt="" />
            <p>{detailNews?.postDate} </p>
          </div>
          <figure>
            <img src={detailNews?.imgUrl} alt="" />
            <figcaption className="font-normal text-sm md:text-xl italic">
              {detailNews?.imgFigure}
            </figcaption>
          </figure>
        </div>
        <div id="body" className="mt-5 md:mt-10 mb-4 md:mb-8">
          <p className="text-base md:text-xl text-justify text-pretty whitespace-pre-wrap">
            {detailNews?.desc}
          </p>
        </div>
        <div id="footer">
          <p className="text-sm md:text-xl">
            Sumber Berita: &nbsp;
            <a
              className="text-[#C54827] hover:underline"
              target="_blank"
              href={detailNews?.source}
            >
              {detailNews?.source}{" "}
            </a>
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-10 mt-5 md:mt-10 [&_p]:text-xs [&_p]:md:text-base ">
            <ShareButton
              icon={fb_outlined}
              text={"Facebook"}
              handleClick={() => handleShareButton("facebook")}
            />
            <ShareButton
              icon={tw_outlined}
              text={"Twitter"}
              handleClick={() => handleShareButton("twitter")}
            />
            <ShareButton icon={mail_outlined} text={"Email"} />
            <ShareButton icon={printer_outlined} text={"Print"} />
          </div>
          <div className="flex gap-3 my-10">
            <div className="border-4 border-[#888782] rounded-md">
              <img src={logo_ladara} alt="CLN Logo" className="size-19.25" />
            </div>
            <div>
              <h4 className="font-bold text-sm md:text-xl">Admin CLN</h4>
              <p className="font-light text-xs md:text-base">
                Cahaya Ladara Nusantara - Membawa UMKM Indonesia Mendunia
              </p>
            </div>
          </div>
        </div>
      </div>
      <AsideNews />
    </div>
  );

  return (
    <main>
      <section>
        <div className="relative w-full h-[75dhv] md:h-[80dvh]">
          <img
            src={detailNews?.imgUrl ?? pahlawan}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <h1 className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 text-white text-[32px] md:text-[48px] font-semibold">
            NEWS
          </h1>
        </div>
      </section>
      <section>{localLoading ? <LoadingComponent /> : <BodyNews />}</section>
      {/* <Footer /> */}
    </main>
  );
}
