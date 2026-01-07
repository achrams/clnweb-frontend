import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { satu, dua, tiga, empat, lima, enam, tujuh } from "../assets";

export default function EventCarousel() {
  const images = [satu, dua, tiga, empat, lima, enam, tujuh];

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0px",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          dots: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          dots: true,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          dots: true,
          centerMode: false,
        },
      },
    ],
  };

  return (
    <div className="px-4 overflow-hidden">
      <Slider {...settings}>
        {images.map((img, i) => (
          <div key={i} className="px-2">
            <img
              src={img}
              className="w-full object-contain rounded-xl"
              alt=""
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}
