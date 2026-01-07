import { banner, banner_2, founder, lamp, target } from "../../assets/index";
import * as people from "../../assets/index";

export default function AboutUs() {
  /**
   * @typedef {object} PeopleType
   * @property {string} image
   * @property {string} name
   * @property {string} title
   */

  /** @type {PeopleType[]} */
  const pengawas_list = [
    {
      image: people.Nannie_Hadi_Tjahjanto,
      name: "Nannie Hadi Tjahjanto",
      title: "PENDIRI & PEMBINA",
    },
    {
      image: people.Dewi_Motik,
      name: "Dewi Motik",
      title: "PENASEHAT",
    },
    {
      image: people.Anita_Ratnasari_Tanjung,
      name: "Anita Ratnasari Tanjung",
      title: "PENASEHAT",
    },
    {
      image: people.Liza_Mustafa_Abubakar,
      name: "Liza Mustafa Abubakar",
      title: "PEMBINA",
    },
    {
      image: people.Wida_Didit,
      name: "Wida Didit",
      title: "PEMBINA",
    },
    {
      image: people.Popy_Rufaidah,
      name: "Poppy Rufaidah",
      title: "PENGAWAS",
    },
    {
      image: people.Wenny_Candra_Mandagie,
      name: "Wenny Candra Mandagie",
      title: "PENGAWAS",
    },
  ];

  /** @type {PeopleType[]} */
  const pengurus_list = [
    {
      image: people.Triana_Wulandari,
      name: "Triana Wulandari",
      title: "KETUA UMUM",
    },
    {
      image: people.Anita_Rusdi,
      name: "Anita Rusdi",
      title: "WAKIL KETUA UMUM 1",
    },
    {
      image: people.Fajarini_Puntodewi,
      name: "Fajarini Puntodewi",
      title: "WAKIL KETUA 2",
    },
    {
      image: people.Riana_Sari,
      name: "Riana Sari",
      title: "KETUA 1",
    },
    {
      image: people.Fajarini_Puntodewi,
      name: "Fajarini Puntodewi",
      title: "KETUA 2",
    },
    {
      image: people.Fajarini_Puntodewi_2,
      name: "Fajarini Puntodewi",
      title: "KETUA 3",
    },
    {
      image: people.Sri_Yeni_Murti,
      name: "Sri Yeni Murti",
      title: "SEKERTARIS 1",
    },
    {
      image: people.Hanica_R_Dara_Ayu,
      name: "Hanica R. Dara Ayu",
      title: "SEKERTARIS 2",
    },
    {
      image: people.Yuni_Sulistyawati,
      name: "Yuni Sulistyawati",
      title: "BENDAHARA",
    },
  ];

  const RoundedFrame = ({ image, name, title, index }) => {
    const isColspan = Boolean(!isNaN(index) && index == 0);
    console.log(isColspan, index);
    return (
      <div
        className="text-center h-1/2 "
        style={{ gridColumn: isColspan ? "span 2 / span 2" : "span 1" }}
      >
        <div className="bg-white grid place-items-center">
          <img
            src={image}
            alt={name}
            className="size-36 md:size-56 rounded-full border border-[#C54827]"
          />
        </div>
        <h3 className="text-base md:text-2xl capitalize mt-5">{name}</h3>
        <p className="text-base md:text-xl italic text-[#C54827] mt-3 uppercase">
          {title}
        </p>
      </div>
    );
  };

  return (
    <main>
      <section>
        <div className="relative w-full h-82.5 bg-black">
          <img
            src={people.banner_about_us}
            alt=""
            className="w-full h-full object-cover object-center opacity-50"
          />
          <h1 className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 text-white text-[32px] md:text-[48px] font-semibold">
            ABOUT US
          </h1>
        </div>
      </section>
      <section className="mx-8 md:mx-20 my-16">
        <div className="grid grid-cols-1 md:grid-cols-4 mb-3">
          <div className="flex flex-col justify-center items-center">
            <img
              src={founder}
              alt="Founder"
              className="h-full object-center w-4/5"
            />
            <h2 className="font-semibold">Nannie Hadi Tjahyanto</h2>
            <div className="w-3/4 text-center">
              <h3 className="font-semibold text-sm">
                Pendiri & Pembina Cahaya Ladara
              </h3>
            </div>
          </div>
          <div className="[&>p]:text-justify space-y-5 md:space-y-10 col-span-3">
            <h2 className="text-xl md:text-[40px] mt-5 md:mt-1 mb-4 md:mb-7">
              Selayang Pandang
            </h2>
            <p>
              Assalamu’alaikum warahmatullahi wabarakatuh , Selamat pagi, Salam
              sejahtera bagi kita semua, Syalom, Oom Swastiastu, Namo Buddhaya,
              Salam kebajikan Pertama-tama, marilah kita panjatkan puji dan
              syukur ke hadirat Allah SWT, Tuhan yang Maha Pengasih dan
              Penyayang, yang telah memberikan kita semua nikmat kehidupan dan
              kesehatan Sebagaimana kita ketahui bersama, UMKM memiliki peran
              yang sangat vital dalam perekonomian Indonesia. Mereka bukan hanya
              pilar ekonomi lokal, tetapi juga berpotensi menjadi motor
              penggerak ekonomi nasional dan membantu menjaga stabilitas sosial.
              Bahkan dalam kondisi Covid, banyak UMKM yang tetap beroperasi dan
              menyediakan pekerjaan bagi Masyarakat. Secara keseluruhan, UMKM
              menjadi garda terdepan dalam menghadapi krisis ekonomi di
              Indonesia karena kemampuan mereka untuk beradaptasi, menciptakan
              lapangan kerja.
            </p>
            <p>
              Cahaya Ladara Nusantara ( CLN ) hadir sebagai wadah yang tidak
              hanya menghimpun, tetapi juga membina UMKM agar siap dan mampu
              bersaing bahkan melakukan ekspor. Melalui program-program
              pelatihan, pendampingan, dan jaringan kerjasama yang luas, CLN
              berkomitmen untuk membantu UMKM meningkatkan kualitas produk,
              memahami regulasi ekspor, dan mengakses pasar global. Kami
              menyadari bahwa perjalanan di pasar internasional tidaklah mudah.
              Namun, dengan semangat gotong royong, inovasi, dan ketekunan, kami
              yakin UMKM Indonesia dapat meraih peluang yang lebih besar di
              kancah global. seperti filosofi sapu lidi, Sapu lidi bukan hanya
              alat pembersih yang efisien, tetapi juga mengandung filosofi
              mendalam tentang pentingnya persatuan dan kerjasama. Seperti sapu
              lidi yang terdiri dari banyak lidi yang diikat bersama, manusia
              juga harus bekerja bersama-sama untuk mencapai tujuan besar. Oleh
              karena itu saya ingin mengajak semua pihak yang hadir di sini
              untuk mendukung dan berpartisipasi aktif dalam berbagai program
              dan kegiatan yang akan dijalankan oleh CLN. Mari kita bersama-sama
              membangun ekosistem yang kondusif bagi perkembangan UMKM, sehingga
              UMKM Indonesia dapat terus tumbuh, berkembang, dan bersaing di
              pasar internasional.
            </p>
          </div>
        </div>
        <div>
          <p>
            Akhir kata, saya ucapkan terima kasih kepada semua pihak yang telah
            berkontribusi dalam terbentuk dan proses berjalannya CLN, Semoga
            Allah SWT senantiasa memberikan bimbingan dan kemudahan dalam setiap
            langkah yang kita ambil untuk memajukan UMKM Indonesia.
            Wassalamu’alaikum warahmatullahi wabarakatuh, Salam sejahtera
          </p>
        </div>
      </section>
      <section className="bg-[#F2DAC080] px-10 md:px-28 space-y-5 md:space-y-10 py-10 md:py-24">
        <div className="text-center text-[#C54827]">
          <h1 className="text-xl md:text-[40px]">
            Visi - Misi <br /> Cahaya Larada Nusantara
          </h1>
        </div>
        <div className="bg-white rounded-lg px-12 py-8 space-y-5">
          <div className="flex flex-col items-center space-y-3">
            <div className="bg-[#DFADAE] rounded-md p-2">
              <img src={lamp} alt="Lamp" className="size-4 md:size-8" />
            </div>
            <h2 className="text-[#DFADAE] text-xs md:text-[32px]">
              Our Vision
            </h2>
          </div>
          <div className="text-xs md:text-base">
            <ul className="[&>li]:list-disc space-y-5">
              <li>
                Menjadi kekuatan pendorong utama dalam memajukan UMKM diseluruh
                wilayah Indonesia, melalui pemberdayaan dan pendampingan.
              </li>
              <li>
                Membangun ekosistem ekonomi yang berkelanjutan dan menciptakan
                suatu lingkungan dimana setiap insan memiliki kesempatan yang
                sama untuk berkembang secara mandiri dan berkontribusi secara
                maksimal dalam perekonomian negara.”
              </li>
            </ul>
          </div>
        </div>
        <div className="bg-white rounded-lg px-12 py-8 space-y-5">
          <div className="flex flex-col items-center">
            <div className="bg-[#DFADAE] p-2 rounded-md">
              <img src={target} alt="target" className="size-4 md:size-8" />
            </div>
            <h2 className="text-[#DFADAE] text-xs md:text-[32px]">
              Our Mission
            </h2>
          </div>
          <div className="text-xs md:text-base">
            <ul className="[&>li]:list-disc space-y-5">
              <li>
                Pemberdayaan dan Pendampingan UMKM : Cahaya Ladara Nusantara
                bertujuan untuk memberdayakan UMKM, dengan memberikan akses ilmu
                pengetahuan, keterampilan, dan sumber daya yang mereka butuhkan
                untuk mengembangkan bisnis UMKM dengan sukses, yang mencakup
                pelatihan, mentoring, dan konseling.
              </li>
              <li>
                Keberlanjutan : Cahaya Ladara Nusantara akan berupaya memastikan
                UMKM memiliki kesempatan untuk mengakses sumber daya dan
                mendapatkan dukungan. Selain itu, organisasi akan bekerja untuk
                membangun ekosistem UMKM yang berkelanjutan.
              </li>
              <li>
                Kolaborasi dan Jaringan : Cahaya Ladara Nusantara akan
                memfasilitasi kolaborasi antara UMKM dan pemangku kepentingan
                lainnya, seperti pemerintah, perusahaan, dan lembaga keuangan
                maupun pihak swasta, untuk menciptakan lingkungan yang mendukung
                pertumbuhan UMKM secara menyeluruh.
              </li>
              <li>
                Pengembangan Potensi Pasar : Membantu UMKM untuk
                mengidentifikasi dan memasuki pasar-pasar baru yang memiliki
                potensi besar untuk produk UMKM, baik itu melalui pameran
                perdagangan, misi dagang luar negeri, platform e-commerce dan
                Ekspor
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section>
        <div>
          <img
            src={banner_2}
            alt="Strukture organisasi"
            className="w-full object-fill"
          />
        </div>
      </section>
      <section>
        <div className="py-16">
          <div className="my-10">
            <h2 className="text-xl md:text-[36px] text-[#C54827] text-center font-medium px-10 md:px-1">
              Jajaran Penasehat, Pembina dan Pengawas
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 place-items-center my-5 md:my-10 space-y-8 md:space-y-16">
            {pengawas_list.map((pengawas) => (
              <RoundedFrame
                image={pengawas.image}
                name={pengawas.name}
                title={pengawas.title}
              />
            ))}
            {/* <RoundedFrame name="widi wati" title="Pembina" /> */}
          </div>
        </div>
        <div className="py-16">
          <div className="my-10">
            <div className="bg-[#934930] h-16 flex justify-center">
              <div className="bg-white w-3/4 h-full grid place-items-center">
                <h2 className="text-xl md:text-[36px] text-[#C54827] text-center font-medium">
                  Jajaran pengurus
                </h2>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 place-items-center my-5 md:my-10 space-y-8 md:space-y-16">
            {pengurus_list.map((pengawas) => (
              <RoundedFrame
                image={pengawas.image}
                name={pengawas.name}
                title={pengawas.title}
              />
            ))}
            {/* <RoundedFrame name="widi wati" title="Pembina" /> */}
          </div>
        </div>
      </section>
      <section>
        <div className="mt-12 md:mt-30">
          <img
            src={people.banner_3}
            alt="banner_3"
            className="w-full object-cover transition-all"
          />
        </div>
      </section>
    </main>
  );
}
