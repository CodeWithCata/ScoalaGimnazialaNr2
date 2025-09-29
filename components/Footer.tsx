"use client";
import dynamic from "next/dynamic";
import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone,Copy  , LucideIcon} from "lucide-react";
import ExternalOption from './smallComponents/ExternalOption'

interface optionsType {
  icon?:LucideIcon
  name:string;
  path?:string;
}

const navigationOptions :optionsType[] = [ {
  name:"Acasă",
  path:"/"

}
,
{
  name:" Despre Noi",
  path:"/despre"
}
,
{
name:"Galerie",
path:"/galerieScolara"
},
{
  name:"Contact",
  path:"/contact"
},

];

const contactOptions = [{
  icon:MapPin,
  name:"Cernavoda,Strada Mihail Sadoveanu,Scoala Gimnaziala Nr2",
  path:"https://maps.app.goo.gl/HrSFCgMkJqQTTtDr9",

}
,{
  icon:Phone,
  name:"+40 7xx xxx xxx",
  path:"tel:+40712345678",

}
,{
  icon:Mail,
  name:"contact@scoalanostra.ro",
  path:"https://mail.google.com/mail/?view=cm&fs=1&to=catalinmocanu116@gmail.com&su=Inscriere&body=Buna%20ziua%20as%20dorii%20sa%20ma%20inscriu%20la%20scoala%20Gimnaziala%20Nr2!%20O%20zi%20frumoasa!"
},
]

const socialMediaOptions = [{
  icon:Instagram,
  name:'',
  path:'/https://www.instagram.com/catalinromanasul/',
  sr:'Instagram'

},
{
  icon:Facebook,
  name:'',
  path:'https://www.facebook.com/mocanu.catalin.184/',
  sr:'Facebook'
}

]

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-900 text-white w-full pt-20">
      {/* Container */}
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* School Info */}
        <div>
          <h2 className="text-2xl font-bold">Școala Noastră</h2>
          <p className="text-blue-100 mt-3 text-sm leading-relaxed">
            Oferim educație de calitate pentru clasele 0-VIII, într-un mediu prietenos
            și modern, cu profesori dedicați și activități extracurriculare variate.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Link-uri rapide</h3>
          <ul className="space-y-2">

            {navigationOptions.map((option,i)=> 
            (<li key={i}>
              <Link href={option.path!} className="hover:text-blue-300 transition-colors">
               {option.name}
              </Link>
            </li>

            )

            )
            }
            
       
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-3">
            {contactOptions.map((option,i)=>
            (<li key={i} className="flex items-center gap-3">
              {<ExternalOption options={option} />}
              </li>))}
            
        
          </ul>

          {/* Social Media */}
          <ul className="flex gap-4 mt-5 flex-wrap">
              
               {socialMediaOptions.map((option,i)=>
            (<li key={i} className="flex items-center gap-3">
              {<ExternalOption options={option} />}
              </li>))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-blue-800 text-center py-4 text-blue-200 text-sm">
        © {new Date().getFullYear()} Catalin Mocanu. Toate drepturile rezervate.
      </div>
    </footer>
  );
};

export default Footer;
