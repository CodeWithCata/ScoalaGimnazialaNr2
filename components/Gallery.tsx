"use client";
import React from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import Link from "next/link";
interface GalleryItem {
  image: string;
  title?: string;
  description?: string;
}

const galleryItems: GalleryItem[] = [
  { image: "/labBiology.jpg", title: "Laborator de Biologie" },
  { image: "/labPotion.jpg", title: "Laboratorul de Chimie" },
  { image: "/labInformation.jpg", title: "Laborator de Informatică" },
];

const Gallery: React.FC = () => {
  return (
    <section className="w-full py-24 bg-gray-50">
      <div className="container mx-auto px-6 flex flex-col items-center">
        <h2 className="text-5xl font-extrabold text-center text-gray-900 mb-12">
          Galerie Școlară
        </h2>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              className="relative group overflow-hidden rounded-3xl shadow-lg cursor-pointer transform transition-all duration-300 hover:scale-105"
            >
              <Image
                src={item.image}
                alt={item.title || `Image ${idx + 1}`}
                width={400}
                height={300}
                className="w-full h-64 object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center">
                <ZoomIn className="w-10 h-10 text-white mb-2" />
                {item.title && (
                  <p className="text-white font-semibold text-lg text-center px-2">
                    {item.title}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <Link href={'/galerieScolara'} className="mt-12 bg-blue-900 hover:bg-blue-800 text-white font-semibold px-8 py-3 rounded-xl shadow-lg transition transform hover:scale-105">
          Vezi toate pozele
        </Link>
      </div>
    </section>
  );
};

export default Gallery;
