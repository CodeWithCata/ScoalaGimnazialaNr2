// pages/documente.tsx
import type { Metadata } from "next";
import { FileText, Download, CalendarCheck, ClipboardList, BookOpen, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "Documente Școlare - Liceul Nr. 2 Cernavodă",
  description: "Accesează toate documentele școlare importante: regulamente, formulare, planuri și ghiduri pentru elevi și părinți.",
};

const documents = [
  {
    title: "Regulament Școlar 2025",
    url: "/documents/regulament.pdf",
    description: "Regulament actualizat pentru anul școlar 2025.",
    icon: <FileText />,
    badge: "Actualizat",
  },
  {
    title: "Plan de Școlarizare 2025-2026",
    url: "/documents/plan_scolarizare.pdf",
    description: "Planul oficial de școlarizare pentru clasele 0-8.",
    icon: <CalendarCheck />,
    badge: "Important",
  },
  {
    title: "Formular Înscriere",
    url: "/documents/inscriere.pdf",
    description: "Formular pentru înscrierea elevilor noi.",
    icon: <ClipboardList />,
    badge: "Nou",
  },
  {
    title: "Ghid Elev 2025",
    url: "/documents/ghid_elev.pdf",
    description: "Ghid complet pentru elevii Școlii Nr. 2.",
    icon: <BookOpen />,
  },
  {
    title: "Premii și Distincții",
    url: "/documents/premii.pdf",
    description: "Lista cu premii și distincții obținute de elevi.",
    icon: <Award />,
  },
];

export default function Documente() {
  return (
    <div className="bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50 min-h-screen py-20 px-6">
      <h1 className="text-5xl md:text-6xl font-extrabold text-center text-blue-900 mb-12 drop-shadow-md">
        Documente Școlare
      </h1>

      <p className="max-w-4xl mx-auto text-center text-gray-700 text-lg md:text-xl mb-16 leading-relaxed">
        Aici poți găsi toate documentele importante pentru elevi și părinți, actualizate și organizate pe categorii. Descoperă regulamente, planuri, formulare și ghiduri pentru fiecare nivel școlar.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {documents.map((doc, idx) => (
          <div
            key={idx}
            className="bg-gradient-to-r from-white via-blue-50 to-white p-6 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
                {doc.icon}
              </div>
              <h2 className="text-xl font-semibold text-gray-800">{doc.title}</h2>
              {doc.badge && (
                <span className="ml-auto text-xs font-semibold bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full">
                  {doc.badge}
                </span>
              )}
            </div>

            <p className="text-gray-600 text-sm mb-4">{doc.description}</p>

            <a
              href={doc.url}
              download
              className="mt-auto inline-flex items-center gap-2 justify-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl hover:bg-blue-700 transition-colors duration-300"
            >
              Descarcă <Download className="w-5 h-5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
