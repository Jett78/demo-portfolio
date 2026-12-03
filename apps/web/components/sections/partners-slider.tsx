"use client";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import PartnerCard from "../cards/partner-card";
import type { Brand } from "@/types/brand";

const PartnersSlider = ({ brands }: { brands: Brand[] }) => {
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    speed: 1200,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  return (
    <Slider {...settings}>
      {brands.map((brand) => (
        <div key={brand.id} className="px-2.5 py-2">
          <PartnerCard brand={brand} />
        </div>
      ))}
    </Slider>
  );
};

export default PartnersSlider;
