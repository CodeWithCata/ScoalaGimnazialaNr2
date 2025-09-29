import Link from "next/link";
import MobileMenu from "./smallComponents/MobileMenu";
import {PhoneIcon,Image} from "lucide-react";
import ImageNext from "next/image";
const options = [
    { name: <PhoneIcon className="h-8 w-8" />, path: "/contact",sr:'contact' },
  {name:<Image className="h-8 w-8" />,path:"/galerieScolara",sr:'galerieScolara'},
  { name: "Despre", path: "/despre" },

   {name:"Documente",path:"/documente"},
];

export default function Navbar() {
  return (
    <nav className=" fixed w-full z-50 bg-gradient-to-r from-gray-900 via-indigo-900 to-indigo-700 text-white p-4 shadow-lg opacity-85" aria-label="Main Navigation">
      <div className="container mx-auto flex justify-between items-center">
<Link href={'/'} className="flex items-center cursor-pointer">
  <ImageNext
    src={'/logoScoala2.png'}
    alt={'Logo'}
    width={120}  // actual size for optimization
    height={120}
    className="w-12 h-12 md:w-16 md:h-16 object-cover rounded-full shadow-lg transition-transform duration-200 hover:scale-105"
  />
</Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-6 list-none text-xl  ">
          {options.map((option, i) => (
            <li key={i}>
              <Link href={option.path} className="hover:text-emerald-400 transition-colors">
                {option.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu */}
        <MobileMenu options={options} />
      </div>
    </nav>
  );
}
