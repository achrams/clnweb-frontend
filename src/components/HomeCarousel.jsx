import React from "react";
import Slider from "react-slick";
import { cahayatama, telkomsel, kominfo } from "../assets/index";

export default function HomeCarousel() {
  const images = [cahayatama, telkomsel, kominfo];

  return (
    <div className="px-4 lg:px-24">
      <Slider
        dots
        infinite
        autoplay
        autoplaySpeed={2000}
        cssEase="linear"
        speed={1000}
        slidesToShow={2}
        slidesToScroll={1}
        centerMode
        draggable
      >
        {images.map((img) => (
            <>
                <div className="h-28 lg:h-52 grid place-items-center mx-10">
                    <img src={img} alt="-" className="" style={{
                        objectFit:"unset"
                    }} />
                </div>
            </>
        ))}
        {/* {images.map((img) => (
            <>
                <div className="h-52 grid place-items-center mx-10">
                    <img src={img} alt="-" className="" style={{
                        objectFit:"scale-down"
                    }} />
                </div>
            </>
        ))} */}
      </Slider>
    </div>
  );
}
