import Link from "next/link";
import Image from "next/image";
import HeroAnimatedText from "./smallComponents/HeroAnimatedText";
export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-indigo-900 via-gray-500 to-black text-white overflow-hidden min-h-screen flex items-center">
      
      {/* Decorative Shapes */}
      <svg className="absolute -top-20 -left-40 w-96 h-96 rotate-45" viewBox="0 0 384 384" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="192" cy="192" r="192" fill="#065f46" fillOpacity="0.4" />
</svg>

<svg className="absolute -bottom-32 -right-20 w-96 h-96 rotate-12" viewBox="0 0 384 384" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="192" cy="192" r="192" fill="#4338ca" fillOpacity="0.2" />
</svg>

<svg className="absolute top-42 right-10 w-96 h-96 rotate-12" viewBox="0 0 384 384" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="192" cy="192" r="192" fill="#4338ca" fillOpacity="0.1 " />
</svg>



      <div className="container mx-auto px-6 relative z-10 flex flex-col-reverse md:flex-row items-center gap-12">
        
        {/* Text Content */}
        <div className="md:w-1/2 space-y-8 text-center md:text-left">
         < HeroAnimatedText />
          <div className="flex justify-center md:justify-start gap-4 mt-6">
            <Link
              href="/despre"
              className="bg-blue-700 hover:bg-blue-800 px-6 py-4 rounded-xl font-semibold shadow-lg transition transform hover:scale-105"
            >
              Afla mai multe
            </Link>
            <Link
              href="/contact"
              className="border border-white/40 hover:border-emerald-400 px-6 py-4 rounded-xl transition hover:bg-white/10"
            >
              Contactează-ne
            </Link>
          </div>
        </div>

        {/* Illustration */}
        <div className="md:w-1/2 flex justify-center relative">


<Image
  src="/Hero.jpg"
  alt="Hero Illustration"
  width={1283}   // largest width it will display
  height={853}   // maintain aspect ratio
  priority={true}
  fetchPriority="high"
  quality={80}
sizes="100vw"
  className="w-full h-auto rounded-2xl shadow-2xl"
/>



        </div>

      </div>
    </section>
  );
}
