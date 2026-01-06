import banner from "../../assets/images/banner.jpg";
import logo from "../../assets/images/logo.png";
import {
  home_image_1,
  bag,
  certificate,
  global,
  lamp,
  money,
  people,
  protection,
  home_image_2,
  left_row,
  banner_sertifikasi,
  num_1,
  num_2,
  check_red,
} from "../../assets/index";
import HomeCarousel from "../../components/HomeCarousel";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Home() {
  const card_list = [
    {
      icon: global,
      title: "Peningkatan Akses Pasar Internasional",
      desc: "Membantu UMKM untuk mengakses pasar Internasional yang lebih luas dan potensial.",
    },
    {
      icon: people,
      title: "Pelatihan dan Pengembangan Keterampilan",
      desc: "Memberikan pelatihan dan pengembangan keterampilan kepada anggotanya agar mampu bersaing di pasar global, termasuk dalam hal pemasaran, manajemen, dan regulasi perdagangan internasional.",
    },
    {
      icon: lamp,
      title: "Pemberdayaan Berbasis Pengetahuan",
      desc: "Mendorong pertukaran pengetahuan dan informasi mengenai pasar, tren, dan kebijakan perdagangan internasional yang relevan bagi UMKM.",
    },
    {
      icon: protection,
      title: "Advokasi dan Perlindungan Kepentingan",
      desc: "Melakukan advokasi di tingkat nasional dan internasional untuk kepentingan UMKM dalam hal regulasi perdagangan, biaya pengiriman, dan kebijakan perdagangan yang adil.",
    },
    {
      icon: global,
      title: "Pengembangan Jaringan dan Kemitraan",
      desc: "Membangun jaringan dengan pihak-pihak terkait seperti lembaga keuangan, perusahaan ekspor besar, dan badan pemerintah untuk mendukung UMKM dalam proses ekspor.",
    },
    {
      icon: certificate,
      title: "Sertifikasi dan Standarisasi",
      desc: "Membantu UMKM untuk memenuhi persyaratan sertifikasi dan standar internasional yang diperlukan untuk masuk ke pasar ekspor.",
    },
    {
      icon: bag,
      title: "Pengembangan Strategi Pemasaran Global",
      desc: "Merancang strategi pemasaran yang efektif untuk produk UMKM di pasar global, termasuk promosi dan branding yang sesuai.",
    },
    {
      icon: money,
      title: "Pembiayaan dan Akses Keuangan",
      desc: "Memfasilitasi akses UMKM ke sumber pembiayaan yang diperlukan untuk mempersiapkan produksi dan distribusi barang ekspor.",
    },
  ];

  const DescriptionSection = () => {
    return (
      <section className="px-3 lg:px-6 mt-10 mb-14">
        <div>
          <img src={logo} alt="Logo" className="w-1/2 lg:w-1/3" />
        </div>
        <div className="flex lg:flex-row flex-col-reverse lg:justify-between gap-10 mx-4 lg:mx-12">
          <div className="[&>p]:text-justify [&>p]:text-xs lg:[&>p]:text-2xl space-y-4 lg:space-y-8 flex-1 w-full lg:w-1/2 transition-all">
            <p>
              Cahaya Ladara Nusantara (CLN) merupakan sebuah perkumpulan yang
              didedikasikan untuk memajukan UMKM di seluruh Indonesia dan
              meningkatkan kemakmuran dan kesejahteraan yang menyeluruh bagi
              rakyat Indonesia.
            </p>
            <p>
              Didirikan dengan visi menjadi kekuatan pendorong dalam memajukan
              UMKM di seluruh Indonesia melalui pemberdayaan dan pendampingan
              serta membangun ekosistem yang berkelanjutan dan menciptakan
              lingkungan di mana setiap UMKM memiliki kesempatan untuk
              berkembang dan berkontrbusi secara maksimal dalam perekonomian
              negara. CLN berkomitmen untuk membantu UMKM mencapai potensi penuh
            </p>
            <p>
              Kami juga menjalin kerjasama dengan berbagai lembaga baik
              pemerintah maupun swasta untuk mengembangkan potensi daerah
              sehingga dapat menciptakan One Village One Product. Dan juga
              menciptakan home industri pembuatan produk UMKM yang bermutu serta
              bersinergi dengan lembaga sertifikasi sehingga standar mutu
              terjamin dan mampu bersaing di dunia global, sekaligus
              memperkenalkan inovasi dan keuangan lokal di pasar internasional.
            </p>
          </div>
          <div className="flex-1 w-full lg:w-1/2 my-3 lg:my-0">
            <img src={home_image_1} alt="" />
          </div>
        </div>
      </section>
    );
  };

  const Card = ({ cardData }) => {
    return (
      <div className="flex flex-col items-center gap-2 lg:gap-5 shadow-2xl border border-slate-100 p-4 rounded-xl">
        <div className="bg-[#DFADAE] p-1 rounded-md">
          <img
            src={cardData.icon}
            alt="Icon"
            className="size-3.75 lg:size-13.25"
          />
        </div>
        <h3 className=" text-center font-normal text-[7px] lg:text-[28px]">
          {cardData.title}
        </h3>
        <p className="text-center font-light text-[7px] lg:text-xl">
          {cardData.desc}
        </p>
      </div>
    );
  };

  const ProgramKerjaSection = () => {
    return (
      <section className="mt-18 mb-14">
        <div className="flex flex-col items-center gap-2 lg:gap-8">
          <h1 className=" text-sm lg:text-5xl font-normal uppercase">
            Program Kerja
          </h1>
          <img src={logo} alt="Logo" className="w-35 lg:w-140.25" />
        </div>
        <div className="relative grid grid-cols-2 gap-2 lg:gap-10 px-3 lg:px-10">
          {card_list.map((card) => (
            <Card cardData={card} />
          ))}
          <div className="absolute left-0 right-0 top-0 bottom-0">
            <div className="flex justify-center flex-col items-center">
              <img src={left_row} alt="Row" className="w-1/4" />
              <img src={left_row} alt="Row" className="w-1/4 rotate-180" />
            </div>
          </div>
        </div>
      </section>
    );
  };

  const PartnerSection = () => {
    return (
      <section className="bg-[#F2DAC080] mb-8 space-y-5">
        <div className="mb-20 lg:mb-16 py-2">
          <h2 className="capitalize text-base lg:text-3xl text-center mt-8">
            Our Partner
          </h2>
          <HomeCarousel />
        </div>
        <div className="">
          <img
            src={banner}
            alt="Banner"
            className="object-cover"
            style={{ height: "inherit", width: "100%" }}
          />
        </div>
      </section>
    );
  };

  const SertifikasiSection = () => {
    
    const FormSertifikat = () => {
      return (
        <form
          action=""
          className="grid grid-cols-2 gap-3 [&_input,&_textarea]:rounded-md"
        >
          <div className="flex flex-col items-start">
            <label htmlFor="">Nama Lengkap</label>
            <input
              type="text"
              placeholder="Nama Lengkap"
              className="w-full bg-[#F2DAC080] px-3 py-2 text-base focus:outline-none focus:border-none"
            />
          </div>
          <div className="flex flex-col items-start">
            <label htmlFor="">
              Tanggal lahir <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              placeholder="Tanggal lahir"
              required
              className="w-full bg-[#F2DAC080] px-3 py-2 text-base focus:outline-none focus:border-none"
            />
          </div>
          <div className="flex flex-col items-start">
            <label htmlFor="">
              No. Hanphone <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="No. Hanphone"
              required
              className="w-full bg-[#F2DAC080] px-3 py-2 text-base focus:outline-none focus:border-none"
            />
          </div>
          <div className="flex flex-col items-start">
            <label htmlFor="">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Email"
              required
              className="w-full bg-[#F2DAC080] px-3 py-2 text-base focus:outline-none focus:border-none"
            />
          </div>
          <div className="flex flex-col items-start">
            <label htmlFor="">
              Sertifikasi <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Sertifikasi"
              required
              className="w-full bg-[#F2DAC080] px-3 py-2 text-base focus:outline-none focus:border-none"
            />
          </div>
          <div className="col-span-2 mt-6">
            <textarea
              name=""
              id=""
              placeholder="Message"
              rows={4}
              className="w-full focus:outline-none focus:border-none px-3 py-2 text-base bg-[#F2DAC080]"
            ></textarea>
          </div>
          <div className="col-span-2">
            <button className="bg-[#C54827] w-full font-semibold text-xl hover:cursor-pointer hover:scale-105 text-white py-1.5 rounded-md">
              Daftar Sekarang
            </button>
          </div>
        </form>
      );
    };

    return (
      <section>
        <div className="">
          <img
            src={banner_sertifikasi}
            alt="Sertifikasi"
            className="w-full h-full object-center object-cover\"
          />
        </div>
        <div className="mt-7 space-y-7">
          <h1 className="text-[#C54827] text-[40px] font-semibold text-center">
            PROGRAM SERTIFIKASI
            <br />
            CAHAYA LADARA NUSANTARA
          </h1>
          <div className="flex justify-between gap-9.5 px-18">
            <div className="bg-[#F2DAC080] rounded-md shadow-sm shadow-black space-y-5 px-12.5 py-9">
              <div className="flex gap-7.75">
                <div className="bg-[#C54827] rounded-md size-10">
                  <img src={num_1} alt="" className="" />
                </div>
                <h1 className="text-2xl font-semibold">
                  Sertifikasi UMKM Go Digital
                </h1>
              </div>
              <p className="text-xl">
                Para pelaku usaha akan diberikan pelatihan dan pendampingan
                secara gratis untuk mentransformasikan bisnisnya menggunakan
                platform digital
              </p>
            </div>
            <div className="bg-[#F2DAC080] rounded-md shadow-sm shadow-black space-y-5 px-12.5 py-9">
              <div className="flex gap-7.75">
                <div className="bg-[#C54827] rounded-md size-10">
                  <img src={num_2} alt="" className="" />
                </div>
                <h1 className="text-2xl font-semibold">
                  Sertifikasi UMKM Go Global
                </h1>
              </div>
              <p className="text-xl">
                Para pelaku usaha akan diberikan pelatihan dan pendampingan
                untuk menjadi Eksportir yang akan membantu para UMKM di
                daerahnya Go Global
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 px-18 my-6">
          <div className="col-span-2">
            <div className="space-y-2.5">
              <h2 className="font-medium text-[40px] text-[#C54827]">
                Materi Sertifikasi
              </h2>
              <h4 className="font-medium text-2xl">
                Materi Sertifikasi UMKM Go Digital
              </h4>
              <ul>
                <li className="flex gap-2 items-center">
                  <img src={check_red} alt="Check" className="size-4" />
                  <span>
                    Membuat Identitas Usaha dan Perizinan Berbasis Digital
                  </span>
                </li>
                <li className="flex gap-2 items-center">
                  <img src={check_red} alt="Check" className="size-4" />
                  <span>Optimasi Penggunaan Sosial Media</span>
                </li>
                <li className="flex gap-2 items-center">
                  <img src={check_red} alt="Check" className="size-4" />
                  <span>Optimasi Penjualan di Pasar Digital</span>
                </li>
                <li className="flex gap-2 items-center">
                  <img src={check_red} alt="Check" className="size-4" />
                  <span>Adaptasi Platform Pencatatan Keuangan Digital</span>
                </li>
              </ul>
            </div>
            <div className="space-y-2.5 mt-2">
              <h4 className="font-medium text-2xl">
                Materi Sertifikasi UMKM Go Global
              </h4>
              <ul>
                <li className="flex gap-2 items-center">
                  <img src={check_red} alt="Check" className="size-4" />
                  <span>
                    Manajemen dan Teknik Ekspor dengan mudah dan legal
                  </span>
                </li>
                <li className="flex gap-2 items-center">
                  <img src={check_red} alt="Check" className="size-4" />
                  <span>
                    Istilah- istilah dalam Transaksi Perdagangan Internasional
                    (INCO-TERM 2020)
                  </span>
                </li>
                <li className="flex gap-2 items-center">
                  <img src={check_red} alt="Check" className="size-4" />
                  <span>
                    Teknik pengangkutan barang Internasional (INTERNATIONAL
                    TRANSPORTATION)
                  </span>
                </li>
                <li className="flex gap-2 items-center">
                  <img src={check_red} alt="Check" className="size-4" />
                  <span>
                    Fasilitas bea masuk terkait perjanjian antara bilateral
                    negara,antara regional
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="space-y-2 text-xl">
            <h2 className="font-medium text-[40px] text-[#C54827]">
              Materi Sertifikasi
            </h2>
            <h5 className="text-xl font-normal">Saatnya UMKM Naik Kelas</h5>
            <FormSertifikat />
          </div>
        </div>
      </section>
    );
  };

  return (
    <main>
      <section>
        <img
          src={banner}
          alt=""
          className="object-cover w-full transition-all"
        />
      </section>
      <DescriptionSection />
      <section className="bg-[#F2DAC0]">
        <div className="mx-4">
          <img src={home_image_2} alt="" />
        </div>
      </section>
      <ProgramKerjaSection />
      <PartnerSection />
      {/* <SertifikasiSection /> */}
    </main>
  );
}
