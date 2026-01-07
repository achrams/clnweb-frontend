import React from "react";
import Slider from "react-slick";
import { cp1, cp2, cp3, cp4, cp5, cp6, cp7 } from "../assets/index";

export default function HomeCarousel() {
  const images = [cp1, cp2, cp3, cp4, cp5, cp6, cp7];

  return (
    <div className="px-4 lg:px-24">
      <Slider
        dots
        infinite
        autoplay
        autoplaySpeed={3000}
        cssEase="linear"
        speed={1000}
        slidesToShow={3}
        slidesToScroll={1}
        centerMode
        draggable
      >
        {images.map((img) => (
          <>
            <div className="h-28 lg:h-52 grid place-items-center mx-10">
              <img
                src={img}
                alt="-"
                className=""
                style={{
                  objectFit: "unset",
                }}
              />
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
