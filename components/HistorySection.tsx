"use client";

import React, { useRef, useState, useEffect } from "react";

interface HistoryItem {
  year: string;
  event: string;
}

const historyData: HistoryItem[] = [
  { year: "1990", event: "Scoala a fost înființata." },
  { year: "2000", event: "Scoala se modernizeaza usor usor." },
  { year: "2010", event: "Modernizarea laboratoarelor." },
  { year: "2025", event: "Apar casti VR si Tablete grafice" },
];

const ScrollTimeline: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [timelineHeight, setTimelineHeight] = useState(700);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      if (timelineRef.current) {
        setTimelineHeight(timelineRef.current.getBoundingClientRect().height);
      }
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!timelineRef.current) return;

      const rect = timelineRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      let scrollProgress = windowHeight - rect.top;
      if (scrollProgress < 0) scrollProgress = 0;
      if (scrollProgress > rect.height + windowHeight)
        scrollProgress = rect.height + windowHeight;

      const y = (scrollProgress / (rect.height + windowHeight)) * timelineHeight * 1.05;
      setScrollY(y);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
      }
    };

    onScroll(); // update on mount
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [timelineHeight]);

  return (
    <div className="container mx-auto py-12 pb-40 flex flex-col items-center relative">
      {/* Shapes */}
      <div className="absolute top-[5%] right-[5%] sm:h-32 sm:w-32 h-24 w-24 bg-green-300 rounded-[50%_20%_70%_30%] shadow-lg"></div>
      <div className="absolute top-[60%] left-[5%] sm:h-40 sm:w-40 h-28 w-28 bg-black rounded-[50%_20%_70%_30%] shadow-lg rotate-12"></div>

      {/* Title */}
      <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-12 sm:mb-16 text-center relative z-10">
        Istoricul Școlii
      </h2>

      {/* Timeline */}
      <div className="relative w-2 h-[800px] sm:h-[600px]">
        <div
          ref={timelineRef}
          className="absolute left-1/2 transform -translate-x-1/2 w-2 h-full bg-blue-300 rounded-full"
        />

        {/* Dot */}
        <div
          className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-500 rounded-full shadow-lg absolute left-1/2 transform -translate-x-1/2 z-10"
          style={{ top: scrollY }}
        />

        {/* Events */}
        {historyData.map((item, idx) => {
          const maxPosition = timelineHeight * 0.8; // ultimul event la 90% din timeline
          const eventPosition = (idx / (historyData.length - 1)) * maxPosition;

          const isVisible = scrollY >= eventPosition;

          return (
            <div
              key={idx}
              className={`absolute w-max max-w-[90vw] transition-opacity  duration-500 ${
                isVisible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-5 pointer-events-none"
              }`}
              style={{
                top: eventPosition - 32,
                left: "50%",
                transform: "translateX(-50%)",
              }}
            >
              <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg max-w-xs sm:max-w-sm text-center sm:text-left">
                <h3 className="text-lg sm:text-xl font-bold text-blue-700">{item.year}</h3>
                <p className="text-gray-700 mt-2 text-sm sm:text-base">{item.event}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ScrollTimeline;
