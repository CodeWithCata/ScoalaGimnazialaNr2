"use client";
import React, { useEffect } from "react";
import dynamic from "next/dynamic";

// Lazy-load Slider JS only
const Slider = dynamic(() => import("react-slick"), { ssr: false });

interface CarouselProps {
  slidesToShow?: number;
  children: React.ReactNode;
}

const Carousel = ({ children, slidesToShow = 1  }: CarouselProps) => {

  // Dynamically load slick-carousel CSS on the client
  useEffect(() => {
    const slickCss = document.createElement("link");
    slickCss.rel = "stylesheet";
    slickCss.href = "https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css";
    slickCss.media = "print"; // load asynchronously
    slickCss.onload = () => { slickCss.media = "all"; }; // apply after load
    document.head.appendChild(slickCss);

    const slickThemeCss = document.createElement("link");
    slickThemeCss.rel = "stylesheet";
    slickThemeCss.href = "https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick-theme.css";
    slickThemeCss.media = "print";
    slickThemeCss.onload = () => { slickThemeCss.media = "all"; };
    document.head.appendChild(slickThemeCss);
  }, []);

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow, // <- just the number
  slidesToScroll: 1,
}; 

  return (
    <div className="py-12 px-0 sm:px-6">
      <Slider {...settings}>
        {React.Children.map(children, (child, idx) => (
          <div key={idx} className="px-2">
            {child}
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Carousel;
