import logo from "../assets/images/logo.png";
import youtube_logo from "../assets/icons/youtube.png";
import instagram_logo from "../assets/icons/instagram.png";
import tiktok_logo from "../assets/icons/tiktok.png";
import facebook_logo from "../assets/icons/facebook.png";
import { email, mic_service } from "../assets/index";

export default function Footer() {
  const Address = () => {
    return (
      <div className="grid lg:grid-cols-1 grid-cols-4">
        <div className="space-y-2 col-span-3">
          <div>
            <img src={logo} alt="Logo" className="w-full md:w-2/3 lg:w-full" />
          </div>
          <p className="text-xs lg:text-lg text-justify text-[#934930] py-2">
            EST. Jakarta : Jl. Cililitan Besar No.2, RT.13/RW.1, Makasar, Kota
            Jakarta Timur, Daerah Khusus Ibukota Jakarta 13570
          </p>
          <div className="flex gap-2 md:gap-7 items-end mt-5">
            <a
              href="https://www.instagram.com/cahayaladaranusantara/"
              target="_blank"
              className="inline-block rounded-full p-1.5 bg-black"
            >
              <img
                src={instagram_logo}
                alt="Instagram Link"
                className="size-4 md:size-7"
              />
            </a>
            <a
              href="https://www.tiktok.com/@cahayaladaranusantara.id"
              target="_blank"
              className="inline-block rounded-full p-1.5 bg-[#888782]"
            >
              <img
                src={tiktok_logo}
                alt="Tiktok Link"
                className="size-4 md:size-7"
              />
            </a>
            <a
              href="https://www.facebook.com/cahayaladaranusantara"
              target="_blank"
              className="inline-block rounded-full p-1.5 bg-[#5BAECA]"
            >
              <img
                src={facebook_logo}
                alt="Facebook Link"
                className="size-4 md:size-7"
              />
            </a>
            <a
              href="https://www.youtube.com/@cahayaladaranusantara-y9d"
              target="_blank"
              className="inline-block rounded-full p-1.5 bg-[#C54827]"
            >
              <img
                src={youtube_logo}
                alt="Youtube Link"
                className="size-4 md:size-7"
              />
            </a>
          </div>
        </div>
      </div>
    );
  };

  const GetInTouch = () => {
    return (
      <div className="space-y-4 md:mt-6">
        <h2 className="font-bold">Get in touch</h2>
        <a
          href="https://wa.me/6282249765115?text=Hallo%20Admin,%20Cahaya%20Ladara%20Nusantara,%20Saya%20Mau%20Konsultasi.%20Terima%20Kasih"
          className="flex gap-2 items-center transition-colors"
        >
          <div className="bg-[#934930] hover:bg-[#DBC1BD] rounded-md p-1">
            <img src={mic_service} alt="service" className="size-9" />
          </div>
          <div className="text-[#934930] ">
            <p>Customer Support</p>
            <p>0822-4976-5115</p>
          </div>
        </a>
        <a
          href="mailto:admin@cahayaladaranusantara.com"
          className="flex gap-2 items-center transition-colors"
        >
          <div className="bg-[#934930] hover:bg-[#DBC1BD] rounded-md p-1">
            <img src={email} alt="email" className="size-9" />
          </div>
          <div className="text-[#934930]">
            <p>Gmail Business</p>
            <p>admin@cahayaladaranusantara.com</p>
          </div>
        </a>
      </div>
    );
  };

  const PageLinks = () => {
    return (
      <div className="flex justify-between">
        <div>
          <h2 className="font-bold mt-7">Menu Utama</h2>
          <div className="flex flex-col text-[#934930]">
            <a href="/">Home</a>
            <a href="/about-us">About Us</a>
            <a href="/news">Article & News</a>
          </div>
        </div>
        <div>
          <h2 className="font-bold mt-7">Support Center</h2>
          <div className="flex flex-col text-[#934930]">
            <a href="#">Help Center</a>
            <a href="#">FAQ</a>
            <a href="/contact-us">Contact Us</a>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-18 mx-12">
        <Address />
        <GetInTouch />
        <PageLinks />
      </div>
      <hr className="mt-5" />
      <div className="py-10 text-center">
        <p>
          Copyright &copy; 2024 Cahaya Ladara Nusantara - All Right Reserved
        </p>
      </div>
    </section>
  );
}
