import {
  banner_contact_us,
  email,
  fb_red,
  ins_red,
  loc_red,
  mail_red,
  phone_red,
  tiko_red,
  yt_red,
} from "../../assets";

const FeedbackForm = () => {
  return (
    <form action="wp-admin/contact" method="post" className="m-5">
      <h1 className="text-center uppercase text-xl md:text-[36px] text-[#DFADAE]">
        send us message
      </h1>
      <div className="grid grid-cols-2 gap-2 md:gap-5 mt-7 text-xs">
        <div className="">
          <label
            htmlFor=""
            className="mb-2 inline-block font-normal md:text-2xl"
          >
            First Name
          </label>
          <input
            type="text"
            placeholder="First Name"
            name="First Name"
            className="w-full inline-block border border-black bg-[#F2DAC080] px-5 md:text-xl py-1.5 rounded-md focus:outline-none"
          />
        </div>
        <div className="">
          <label
            htmlFor=""
            className="mb-2 inline-block font-normal md:text-2xl"
          >
            Last Name
          </label>
          <input
            type="text"
            placeholder="Last Name"
            name="Last Name"
            className="w-full inline-block border border-black bg-[#F2DAC080] px-5 md:text-xl py-1.5 rounded-md focus:outline-none"
          />
        </div>
        <div className="">
          <label
            htmlFor=""
            className="mb-2 inline-block font-normal md:text-2xl"
          >
            Email
          </label>
          <input
            type="email"
            placeholder="Email"
            name="Email"
            className="w-full inline-block border border-black bg-[#F2DAC080] px-5 md:text-xl py-1.5 rounded-md focus:outline-none"
          />
        </div>
        <div className="">
          <label
            htmlFor=""
            className="mb-2 inline-block font-normal md:text-2xl"
          >
            Phone
          </label>
          <input
            type="text"
            placeholder="Phone"
            name="Phone"
            className="w-full inline-block border border-black bg-[#F2DAC080] px-5 md:text-xl py-1.5 rounded-md focus:outline-none"
          />
        </div>
        <div className="col-span-2">
          <label
            htmlFor=""
            className="mb-2 inline-block font-normal md:text-2xl"
          >
            Message
          </label>
          <textarea
            rows={4}
            name="message"
            placeholder="Message"
            className="w-full inline-block border border-black bg-[#F2DAC080] px-5 md:text-xl py-2 rounded-md focus:outline-none"
          ></textarea>
        </div>
        <div className="col-span-2">
          <button
            type="submit"
            className="w-full text-center text-white py-2 md:text-[20px] bg-[#934930] transition-all rounded-md cursor-pointer hover:scale-105"
          >
            Send Message
          </button>
        </div>
      </div>
    </form>
  );
};

export default function ContactUs() {
  return (
    <main>
      <section>
        <div className="relative w-full h-82.5 bg-black">
          <img
            src={banner_contact_us}
            alt=""
            className="w-full h-full object-cover object-center opacity-50"
          />
          <h1 className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 text-white text-[32px] md:text-[48px] font-semibold">
            CONTACT US
          </h1>
        </div>
      </section>
      <section className="flex justify-center items-center mt-20 mb-14 mx-0 md:mx-36">
        <div className="bg-white rounded-xl border-none md:border md:border-black shadow-xl grid grid-cols-1 md:grid-cols-3 m-5">
          <div className="col-span-2">
            <FeedbackForm />
          </div>
          <div className="bg-[#F2DAC080] px-6 md:px-13.5 py-5 space-y-2 md:space-y-3">
            <h2 className="text-xl md:text-[36px] text-[#DFADAE] uppercase">
              Contact Information
            </h2>
            <div className="border-b border-t border-[#934930] py-4 md:py-8 mt-4 md:mt-8 text-xs">
              <div className="flex gap-5 my-2">
                <div className="bg-[#DFADAE] rounded-md p-2 flex-none size-10">
                  <img src={phone_red} alt="Phone" className="w-full" />
                </div>
                <div className="md:text-xl">
                  <h4 className="text-[#934930] font-normal">Call Us</h4>
                  <p className="font-light">0822-4976-5115</p>
                </div>
              </div>
              <div className="flex gap-5 my-2">
                <div className="bg-[#DFADAE] rounded-md p-2 flex-none size-10">
                  <img src={mail_red} alt="Phone" className="w-full" />
                </div>
                <div className="md:text-xl">
                  <h4 className="text-[#934930] font-normal">Email Us</h4>
                  <p className="font-light text-clip">
                    admin@cahayaladaranusantara.com
                  </p>
                </div>
              </div>
              <div className="flex gap-5 my-2">
                <div className="bg-[#DFADAE] rounded-md p-2 flex-none size-10">
                  <img src={loc_red} alt="Phone" className="w-full" />
                </div>
                <div className="md:text-xl">
                  <h4 className="text-[#934930] font-normal">Visit Us</h4>
                  <p className="font-light">
                    EST. Jakarta : Jl. Cililitan Besar No.2, RT.13/RW.1,
                    Makasar, Kec. Makasar, Kota Jakarta Timur, Daerah Khusus
                    Ibukota Jakarta 13570
                  </p>
                </div>
              </div>
            </div>
            <div className="mx-5 md:mx-10 space-y-5 mt-5 md:mt-7">
              <h3 className="text-center text-[#DFADAE] font-normal text-xl">
                FOLLOW OUR SOCIAL NETWORK
              </h3>
              <div className="flex gap-2 justify-around px-2">
                <a
                  href="https://www.instagram.com/cahayaladaranusantara/"
                  className="inline-block size-12 bg-[#DFADAE] rounded-full p-2 hover:scale-105 transition-all"
                  target="_blank"
                >
                  <img src={ins_red} alt="Instagram" className="w-full" t />
                </a>
                <a
                  href="https://www.tiktok.com/@cahayaladaranusantara.id/"
                  className="inline-block size-12 bg-[#DFADAE] rounded-full p-2 hover:scale-105 transition-all"
                  target="_blank"
                >
                  <img src={tiko_red} alt="Tiktok" className="w-full" t />
                </a>
                <a
                  href="https://www.facebook.com/cahayaladaranusantara"
                  className="inline-block size-12 bg-[#DFADAE] rounded-full p-2 hover:scale-105 transition-all"
                  target="_blank"
                >
                  <img src={fb_red} alt="Facebook" className="w-full" t />
                </a>
                <a
                  href="https://www.youtube.com/@cahayaladaranusantara-y9d"
                  className="inline-block size-12 bg-[#DFADAE] rounded-full p-2 hover:scale-105 transition-all"
                  target="_blank"
                >
                  <img src={yt_red} alt="YouTube" className="w-full" t />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="gap-7 flex flex-col justify-center items-center mb-28">
        <h1 className="text-center text-[36px] text-[#DFADAE] uppercase my-10">
          Location Map
        </h1>
        <div className="shadow-2xl shadow-black">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7157.365564293275!2d106.877406!3d-6.265556000000001!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3c2d838e4fd%3A0x7db1bbafe739321!2sEST%20Jakarta%20-%20Jakarta%20Timur!5e1!3m2!1sid!2sid!4v1767445115837!5m2!1sid!2sid"
            width="349"
            height="450"
            style={{ border: "0" }}
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            className="md:hidden"
          ></iframe>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4880.016461279782!2d106.87506756112606!3d-6.266145662875384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3c2d838e4fd%3A0x7db1bbafe739321!2sEST%20Jakarta%20-%20Jakarta%20Timur!5e1!3m2!1sid!2sid!4v1766638131351!5m2!1sid!2sid"
            width="1285"
            height="507"
            style={{ border: "0" }}
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            className="hidden md:block"
          ></iframe>
        </div>
      </section>
      {/* <Footer /> */}
    </main>
  );
}
