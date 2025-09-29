"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";

interface StatisticCardProps {
  icon: React.ReactNode;
  number: number;
  title: string;
}

const StatisticCard: React.FC<StatisticCardProps> = ({ icon, number, title }) => {
  const count = useMotionValue(0);
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    const controls = animate(count, number, {
      duration: 3,
      ease: "easeOut",
      delay: 0.25,
      onUpdate: (latest) => setDisplayCount(Math.round(latest)),
    });

    return () => controls.stop(); // cleanup
  }, [number, count]);

  return (
    <motion.div
      className="group bg-white shadow-lg rounded-xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform"
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.9 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div className="text-blue-500 mb-4">{icon}</div>

      <h2 className="text-4xl font-semibold text-blue-700">{displayCount}</h2>

      {/* Decorative Line */}
      <div className="h-1 w-12 bg-blue-300 rounded-full mt-2 mb-4 opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-400 transition-all duration-300 ease-out"></div>

      <p className="text-gray-700 mt-2 text-lg">{title}</p>
    </motion.div>
  );
};

export default StatisticCard;
