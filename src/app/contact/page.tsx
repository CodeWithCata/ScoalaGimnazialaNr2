import Form from '../../../components/Form'
import { Facebook, Instagram, Mail, MapPin, Phone,Copy  , LucideIcon} from "lucide-react";
import ExternalOption from '../../../components/smallComponents/ExternalOption';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scoala 2 Cernavoda Contact",
  description: "Contact scoala gimnaziala nr 2 Cernavoda!",
};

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


export default function Contact() {
  return (
    <>
    <h1 className=' flex gap-x-4 items-center justify-center  text-gray-700 text-4xl md:text-5xl pt-25 font-extrabold '>Contact <Phone className="h-10 w-10 text-green-600 fill-gray-50 mt-2" /></h1>
      <ul className="space-y-3 bg-blue flex-col mx-auto max-w-3xl py-10 bg-gray-50 px-10">
        
                  {contactOptions.map((option,i)=>
                  (<li key={i} className="flex items-center gap-3 bg-blue-900 rounded-3xl">
                    {<ExternalOption options={option} />}
                    </li>))}
                  
              
                </ul>
      <Form></Form> 
      
    </>
  );
}
