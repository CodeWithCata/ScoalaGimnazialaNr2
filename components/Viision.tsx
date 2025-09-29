"use client";

import React from "react";
import { Lightbulb, CheckCircle,Eye } from "lucide-react";
import {motion} from "framer-motion";

const Vision: React.FC = () => {
  return (
    <motion.div className="mx-auto py-24 px-6 bg-gradient-to-r from-blue-50 to-blue-100 rounded-3xl shadow-xl max-w-6xl"        
    
    initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.9 }}
        transition={{ duration: 0.8, ease: "easeOut" }}>
      <div className="flex flex-col md:flex-row items-center gap-12" 

      >
        {/* Icon într-un cerc */}
        <div className="flex-shrink-0 bg-yellow-100 p-8 rounded-full shadow-lg flex items-center justify-center ">
          <Lightbulb  className="w-20 h-20 text-yellow-500" />
        </div>

        {/* Text */}
        <div className="flex-1">
        
          <h2 className="text-5xl font-extrabold text-blue-900 mb-4 flex gap-x-4 items-center justify-start">
            Viziunea noastră   
             <motion.div
  className="inline-block"
  initial={{ scaleY: 1 }}
  whileInView={{ scaleY: [1, 0.05, 1] }} 
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.4, ease: "easeInOut", delay: 1.5 }}
>
  <Eye className="w-16 h-16 text-emerald-600" />
</motion.div>

          </h2>
          <h3 className="text-xl text-blue-800 mb-6">
            Educație de calitate, creativitate și responsabilitate
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            Scopul liceului nostru este să formeze <span className="font-semibold text-blue-700">elevi critici, creativi și responsabili</span>,
            pregătiți pentru provocările viitorului. Ne dorim să oferim un mediu <span className="font-semibold text-blue-700">stimulativ</span>
            în care fiecare elev să își descopere pasiunile și să își atingă <span className="font-semibold text-blue-700">potențialul maxim</span>.
          </p>

          {/* Puncte cheie */}
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
              <span className="text-gray-700 text-lg">
                Dezvoltarea gândirii critice și a creativității.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
              <span className="text-gray-700 text-lg">
                Pregătirea elevilor pentru provocările viitorului.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
              <span className="text-gray-700 text-lg">
                Mediu stimulativ și suport pentru descoperirea pasiunilor.
              </span>
            </li>
          </ul>
        </div>
      </div>

      
    </motion.div>
  );
};

export default Vision;
