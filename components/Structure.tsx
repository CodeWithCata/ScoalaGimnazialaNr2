"use client";
import React from "react";
import { School, FlaskConical, Dumbbell, Users, Microscope, Globe } from "lucide-react";
import {motion} from 'framer-motion'
const Structure: React.FC = () => {
  const structureItems = [
    { title: "Clase", value: "12", icon: <School className="w-10 h-10 text-blue-600" />, color: "from-blue-100 to-blue-200" },
    { title: "Laboratoare de biologie", value: "1", icon: <Microscope className="w-10 h-10 text-green-600" />, color: "from-green-100 to-green-200" },
    { title: "Laboratoare de chimie", value: "1", icon: <FlaskConical className="w-10 h-10 text-purple-600" />, color: "from-purple-100 to-purple-200" },
    { title: "Laboratoare de informatică", value: "1", icon: <Globe className="w-10 h-10 text-indigo-600" />, color: "from-indigo-100 to-indigo-200" },
    { title: "Săli de sport", value: "1", icon: <Dumbbell className="w-10 h-10 text-orange-600" />, color: "from-orange-100 to-orange-200" },
    { title: "Profesori", value: "14", icon: <Users className="w-10 h-10 text-pink-600" />, color: "from-pink-100 to-pink-200" },
  ];

  return (
    <div className="w-full py-40 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-6xl font-extrabold text-center text-gray-900 mb-16 drop-shadow-md">
          Structura Școlii
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {structureItems.map((item, idx) => (
            <motion.div  
              key={idx}
              className={`bg-gradient-to-br ${item.color} p-10 rounded-3xl shadow-xl hover:shadow-2xl transform hover:-translate-y-3 transition-all duration-500 flex flex-col items-center text-center`}
            initial={{ opacity: 0, scale: 0.2 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.9 }}
        transition={{ duration: 0.2 , ease: "easeOut" }}
            
            >
              <div className="flex justify-center items-center w-20 h-20 rounded-full bg-white mb-6 shadow-md">
                {item.icon}
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-2">{item.value}</h3>
              <p className="text-gray-700 font-semibold text-lg">{item.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Structure;
