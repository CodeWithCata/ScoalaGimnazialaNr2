"use client";
import React from "react";
import Image from "next/image";
import Carousel from "./smallComponents/Carousel";
import {motion} from "framer-motion";
type StatutProfesor = "DIRIGINTA" | "DIRIGINTE" | "PROFESOR" | "DIRECTOR";

interface Teacher {
  name: string;
  subject: string;
  image: string;
  statut?: StatutProfesor;
}

const teachers: Teacher[] = [
  { name: "Branza Arabela Adriana", subject: "Matematică", image: "/teacher.jpg", statut: "DIRECTOR" },
  { name: "Doamna Dunaev", subject: "Fizică", image: "/teacher.jpg", statut: "PROFESOR" },
  { name: "Dumitrescu Mirela", subject: "Limba Română", image: "/teacher.jpg", statut: "DIRIGINTA" },
  { name: "Mandru Ciprian", subject: "Educație Fizică", image: "/teacher.jpg", statut: "PROFESOR" },
  { name: "Alexe Alina", subject: "Informatică", image: "/teacher.jpg", statut: "DIRIGINTA" },
];

const TeachersSection: React.FC = () => {
  return (
    <div className="mx-auto py-24 px-6 max-w-6xl">
      <h2 className="text-5xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-gray-800 via-gray-900 to-black drop-shadow-lg">
        Profesorii Noștri
      </h2>

      <Carousel slidesToShow={1}>
        {teachers.map((teacher, idx) => (
          <div
            key={idx}
            className="bg-white shadow-xl rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-4 h-145"
          >
            <motion.div className="relative w-full h-100"  
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
  whileInView={{ opacity: 1, y: 0, scale: 1 }}
  viewport={{ once: true, amount: 0.9 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Image
                src={teacher.image}
                alt={teacher.name}
                fill
                
                className="object-cover object-center"
              />
            </motion.div>
            <div className="p-6 text-center flex flex-col gap-4">
              <h3 className="text-2xl font-semibold text-gray-900">{teacher.name}</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {teacher.statut && (
                  <span className="bg-white text-black font-bold uppercase py-1 px-5 rounded-full shadow-md">
                    {teacher.statut}
                  </span>
                )}
                <span className="bg-white text-black font-bold uppercase py-1 px-5 rounded-full shadow-md">
                  {teacher.subject}
                </span>
              </div>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default TeachersSection;
