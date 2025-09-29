import type { Metadata } from "next";
import { BookOpen, Users, Star,Trophy } from "lucide-react";
import Vision from "../../../components/Viision";
import Mision from "../../../components/Mision";

export const metadata: Metadata = {
  title: "Despre Școala Gimnazială Nr. 2 Cernavodă",
  description: "Școala Gimnazială Nr. 2 Cernavodă oferă educație de calitate pentru clasele 0-8, într-un mediu sigur, prietenos și modern, dedicat dezvoltării armonioase a elevilor.",
};

export default function About() {
  return (
    <div className="bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50 min-h-screen py-20 px-6">
      <div className="max-w-5xl mx-auto space-y-20">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-900 text-center mb-10">
          Despre Școala Gimnazială Nr. 2 Cernavodă
        </h1>

        {/* Primul card modern */}
        <div className="relative bg-gradient-to-r from-blue-200 via-blue-300 to-blue-200 p-10 rounded-3xl shadow-2xl hover:shadow-3xl transition-shadow duration-300 space-y-6">
          
          {/* Icon-uri decorative în colțuri */}
          <BookOpen className="absolute top-4 left-4 w-10 h-10 text-blue-900 opacity-30" />
          <Users className="absolute bottom-4 right-4 w-12 h-12 text-blue-800 opacity-30" />
          <Star className="absolute top-4 right-4 w-8 h-8 text-black opacity-20" />

          <p className="text-2xl md:text-3xl font-bold text-blue-900 leading-snug">
            Bine ați venit la Școala Gimnazială Nr. 2 Cernavodă!
          </p>
          
          <p className="text-lg md:text-xl text-gray-800 leading-relaxed space-y-4">
            Școala noastră are o tradiție de <span className="font-semibold text-blue-800">excelență în educație</span> și se dedică dezvoltării complete a elevilor. 
            <br />
            Fondată pentru a oferi o educație solidă și adaptată secolului XXI, am crescut și ne-am dezvoltat continuu, devenind un reper important în comunitatea locală. 
            <br />
            Aici, fiecare copil găsește oportunități de învățare, prietenie și descoperire.
          </p>
        </div>

        <Vision />
        <Mision />

        {/* Realizări card */}
        <div className="bg-gradient-to-r from-yellow-50 via-yellow-100 to-yellow-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 space-y-4">
          <h2 className="text-2xl md:text-3xl font-semibold text-blue-800 mb-2 flex gap-x-4 items-center">
            Realizări și comunitate
            <Trophy className="text-yellow-400 w-10 h-10" />
          </h2>
          <p className="text-lg text-gray-700 leading-7 md:leading-8">
            Elevii noștri se remarcă în competiții școlare locale și naționale, iar profesorii sunt dedicați și implicați în dezvoltarea fiecărui copil. Școala promovează colaborarea cu părinții și comunitatea, organizând evenimente culturale, târguri și proiecte care încurajează implicarea activă a tuturor.
          </p>
        </div>

        {/* Mesaj card */}
        <div className="bg-gradient-to-r from-blue-50 via-blue-100 to-blue-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 space-y-4">
          <h2 className="text-2xl md:text-3xl font-semibold text-blue-800 mb-2">Un mesaj pentru părinți și elevi</h2>
          <p className="text-lg text-gray-700 leading-7 md:leading-8">
            Vă invităm să descoperiți Școala Gimnazială Nr. 2 Cernavodă – un loc unde educația de calitate se întâlnește cu grija pentru fiecare copil. Ne dorim ca fiecare elev să învețe cu bucurie, să-și descopere pasiunile și să devină o persoană echilibrată și responsabilă. Aici, fiecare zi este o oportunitate de creștere și descoperire!
          </p>
        </div>
      </div>
    </div>
  );
}
