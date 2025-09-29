
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galeria Liceului",
  description: "Descoperă momentele și activitățile liceului nostru prin imagini.",
};

const images = [
 "Hero.jpg",
  "Hero.jpg",
   "Hero.jpg",
    "Hero.jpg",
     "Hero.jpg",
];

export default function galerieScolara() {
  return (
    <div className="bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50 min-h-screen py-20 px-6">
      <h1 className="text-5xl md:text-6xl font-extrabold text-center text-blue-900 mb-16 drop-shadow-md">
        Galeria Liceului
      </h1>

      <p className="max-w-3xl mx-auto text-center text-gray-700 text-lg md:text-xl mb-12 leading-relaxed">
        Descoperă momentele speciale din liceul nostru – activități, evenimente, laboratoare și amintiri împreună cu elevii și profesorii noștri.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map((src, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-2xl shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-2xl"
          >
            <img
              src={src}
              alt={`Galerie liceu ${idx + 1}`}
              className="w-full h-64 object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
