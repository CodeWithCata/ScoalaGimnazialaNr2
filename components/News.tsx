"use client";

import Carousel from "./smallComponents/Carousel";
import NewsCard from "./smallComponents/NewsCard";
import {motion} from "framer-motion";
const newsData = [
  {
    title: "Excursie la muzeu",
    description: "Elevii clasei a 10-a au vizitat muzeul de istorie locală.",
    imageUrl: "/museum.jpg",
    date: "27 Septembrie 2025",
  },
  {
    title: "Concurs de matematică",
    description: "Elevii au participat la concursul județean de matematică.",
    imageUrl: "/mathOlimpiad.jpg",
    date: "20 Septembrie 2025",
  },
  {
    title: "Ziua porților deschise",
    description: "Părinți și elevi au vizitat liceul pentru a cunoaște oferta educațională.",
    imageUrl: "/openGate.jpg",
    date: "15 Septembrie 2025",
  },
  {
    title: "Competiție Ping Pong",
    description: "Elevii au pornit într-o luptă pentru a lua titlul de campionul la Ping Pong",
    imageUrl: "/PingPongTable.jpg",
    date: "31 Martie 2025",
  },
];

const NewsSection = () => {
  return (
    <motion.div className="container mx-auto  shadow-sm rounded-2xl py-20 max-w-6xl"  initial={{ opacity: 0, scale: 0.2 }}
whileInView={{ opacity: 1, scale: 1 }}
 viewport={{ once: true, amount: 0.2}}
transition={{ duration: 1, ease: "easeOut" }}>
      <h1 className="text-5xl font-extrabold text-center text-gray-900 mb-12 drop-shadow-sm drop-shadow-blue-200">
        Noutati
      </h1>
      <Carousel slidesToShow={2}>
        {newsData.map((item, idx) => (
          <NewsCard key={idx} {...item} />
        ))}
      </Carousel>
    </motion.div>
  );
};

export default NewsSection;
