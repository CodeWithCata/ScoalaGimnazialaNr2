"use client";
import { ReactNode, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

type Props = {
  options: { name: string | ReactNode; path: string; sr?: string }[];
};

export default function MobileMenu({ options }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Hamburger Button */}
      <button
        className="md:hidden focus:outline-none z-30 relative"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-7 h-7 text-white" /> : <Menu className="w-7 h-7 text-white" />}
      </button>

      {/* Overlay */}
      <div
        className={`fixed inset-0 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Slide-in Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-45 bg-gradient-to-b from-gray-900 via-indigo-900 to-indigo-700 z-30 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } flex flex-col pt-10`}
      >
        <ul className="flex flex-col space-y-6 px-6">
          {options.map((option, i) => (
            <li key={i}>
              <Link
                href={option.path}
                className="text-lg text-white hover:text-emerald-400 transition-colors flex items-center space-x-2"
                onClick={() => setIsOpen(false)} // keep to close menu on click
              >
                {typeof option.name === "string" ? (
                  option.name
                ) : (
                  <>
                    {option.name} {/* the icon */}
                    {option.sr && <span className="sr-only">{option.sr}</span>} {/* screen-reader only */}
                  </>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
