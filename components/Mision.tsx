"use client";
import React from "react";
import { Target,  Users, BellPlusIcon , BookOpen, } from "lucide-react";
import {motion} from "framer-motion"
const Mision: React.FC = () => {
const misionPoints = [
  {
    icon: <BellPlusIcon className="w-6 h-6 text-white" />, 
    text: "Oferirea unei educații de calitate, orientată pe performanță și excelență.",
    bg: "bg-purple-600", // changed from 500 → 600
  },
  {
    icon: <Users className="w-6 h-6 text-white" />,
    text: "Promovarea responsabilității, disciplinei și eticii în rândul elevilor.",
    bg: "bg-purple-700", // 600 → 700
  },
  {
    icon: <BookOpen className="w-6 h-6 text-white" />,
    text: "Susținerea dezvoltării personale și a creativității fiecărui elev.",
    bg: "bg-purple-800", // 700 → 800
  },
];

  return (
    <motion.div className=" mx-auto py-24 px-6 bg-gradient-to-r from-purple-50 to-purple-300 rounded-3xl shadow-2xl max-w-6xl mt-16" 
      initial={{ opacity: 0, y: 50 }}      // Start 50px below and invisible
      whileInView={{ opacity: 1, y: 0 }}   // Move to natural position and visible
      viewport={{ once: true, amount: 0.2 }} // Trigger once when 50% visible
      transition={{ duration: 0.8, ease: "easeOut" }} // Smooth animation
    
    >
      <div className="text-center mb-16">
        <motion.div           
        initial={{ scaleY: 1 }}
  whileInView={{ scaleY: [1, 0.05, 1] }} 
  viewport={{ once: true, amount: 1 }}
  transition={{ duration: 0.9, ease: "easeInOut", delay: 1 }}>
          
        <Target className="w-20 h-20 mx-auto text-purple-500 mb-4 "

        
        />
        </motion.div>
        <h2 className="text-5xl font-extrabold text-purple-900 mb-4">
          Misiunea noastră
        </h2>
        <p className="text-purple-800 text-xl max-w-3xl mx-auto leading-relaxed">
          Ne propunem să dezvoltăm elevi responsabili, creativi și pregătiți să facă față
          provocărilor viitorului, într-un mediu educațional <span className="font-semibold">stimulativ</span> și motivant.
        </p>
      </div>

      {/* Carduri cu punctele misiunii */}
      <div className="grid md:grid-cols-3 gap-8">
        {misionPoints.map((point, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-4 p-6 rounded-xl shadow-lg ${point.bg} text-white transform hover:scale-105 transition-transform`}
          >
            <div className="p-3 rounded-full bg-white/20 flex items-center justify-center">
              {point.icon}
            </div>
            <p className="text-white text-lg">{point.text}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Mision;
