import dynamic from 'next/dynamic';

import Navbar from '../../components/Navbar';
import Hero from '../../components/Hero';
import Statistics from '../../components/Statistics';

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scoala 2 Cernavoda",
  description: "Oferim educatie de calitate pentru clasele 0-8 intr-un mediu prietenos si modern.",
};


// Lazy-load Client Components (no ssr: false needed)
const News = dynamic(() => import('../../components/News'));
const HistorySection = dynamic(() => import('../../components/HistorySection'));
const Vision = dynamic(() => import('../../components/Viision'));
const Mision = dynamic(() => import('../../components/Mision'));
const Structure = dynamic(() => import('../../components/Structure'));
const TeachersSection = dynamic(() => import('../../components/TeachersSection'));
const ThoughtsSection = dynamic(() => import('../../components/ThoughtsSection'));
const Gallery = dynamic(() => import('../../components/Gallery'));
const Form = dynamic(() => import('../../components/Form'));
const Footer = dynamic(() => import('../../components/Footer'));

export default function Home() {
  return (
    <div>
      {/* Critical Server Components */}
      <Hero />
      <Statistics />

      {/* Lazy-loaded Client Components */}
      <News />
      <HistorySection />
      <Vision />
      <Mision />
      <Structure />
      <TeachersSection />
      <ThoughtsSection />
      <Gallery />
      <Form />
    </div>
  );
}
