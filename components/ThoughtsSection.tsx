
"use client";
import React from "react";
import Image from "next/image";
import { Quote, Star } from "lucide-react";
import {motion} from "framer-motion"
interface Thought {
  name: string;
  role: string;
  image?: string;
  review: string;
}

const thoughts: Thought[] = [
  {
    name: "Andrei Popescu",
    role: "Elev clasa a 10-a",
    review: "Îmi place foarte mult liceul nostru. Profesorii sunt dedicați și materiile sunt interesante!",
    image: "/teacher.jpg",
  },
  {
    name: "Maria Ionescu",
    role: "Părinte",
    review: "Scoala 2 mi a schimbat viata,nu exista niciun loc pe pamant ca acesta. Recomand cu încredere!",
    image: "/teacher.jpg",
  },
  {
    name: "Daniel Georgescu",
    role: "Elev clasa a 12-a",
    review: "Laboratoarele moderne și activitățile extrașcolare m-au ajutat să cresc și să învăț mult mai bine.",
    image: "/teacher.jpg",
  },
];

const ThoughtsSection: React.FC = () => {
  return (
    <div className="w-full py-24 bg-gray-50 max-w-[2000px] mx-auto">
     <Quote className="mx-auto w-20 h-20 fill-black"></Quote>

      <div className="flex flex-col gap-12 px-4 sm:px-12 pt-30">
        {thoughts.map((thought, index) => (
          <motion.div  
            key={index}
            className={`flex items-center gap-6 w-full ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`
           }

        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.9 }}
        transition={{ duration: 0.5, ease: "easeOut" }}

          >

            {thought.image && (
              <div className="flex-shrink-0 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 relative rounded-full overflow-hidden shadow-md">
                <Image
                src={thought.image}
              alt={thought.name}
              fill
            className="object-cover w-full h-full"
                />
  </div>
            )}
            <div className="flex-1 bg-white shadow-xl rounded-3xl p-6 sm:p-8 relative w-full md:max-w-2xl">
              <Quote className="absolute top-2 left-4 w-6 h-6 text-gray-300 fill-gray-300" />
              <Quote className="absolute bottom-4 right-4 w-6 h-6 text-gray-300 fill-gray-300" />

              <p className="text-gray-700 text-base sm:text-lg italic mb-4 mt-2">
                {thought.review}
              </p>
              <div className="flex items-center gap-1 sm:gap-2 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 sm:w-5 h-4 sm:h-5 text-yellow-400 fill-amber-200" />
                ))}
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900">{thought.name}</h3>
              <p className="text-gray-500 text-sm sm:text-base">{thought.role}</p>

            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ThoughtsSection;
