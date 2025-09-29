"use client";
import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

// Variants pentru container (stagger)
const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2, // face fiecare text să apară unul după altul
    },
  },
};

// Variants pentru fiecare element animat (fade + slide-up)
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  },
};

const HeroAnimatedText: React.FC = () => {
  return (
    <>
      <motion.div
        className="space-y-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold leading-tight"
          variants={itemVariants}
        >
          Bine ai venit la{" "}
          <span className="text-emerald-400">Școala Gimnaziala Nr 2</span>!
        </motion.h1>
        <motion.p
          className="text-lg md:text-2xl text-gray-200 max-w-xl mx-auto md:mx-0"
          variants={itemVariants}
        >
          Descoperă programele noastre, activitățile și tot ce avem de oferit elevilor.{" "}
          Împreună construim un viitor mai bun.
        </motion.p>
      </motion.div>

      {/* Buttons */}
     
    </>
  );
};

export default HeroAnimatedText;
