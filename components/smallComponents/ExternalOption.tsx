import React from "react";
import { LucideIcon } from "lucide-react";

interface optionsType {
  icon: LucideIcon;
  name: string;
  path?: string;
  sr?: string;
}

interface ExternalOptionProps {
  options: optionsType;
}

export default function ExternalOption({ options }: ExternalOptionProps) {
  return (
    <a
  href={options.path}
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center space-x-2 px-4 group py-2 text-sm text-white hover:bg-blue-600 rounded-full shadow-md transition-transform transform hover:scale-110 hover:shadow-lg w-full"
>
  {options.icon && <options.icon className="w-6 h-6 group-hover:text-blue-400" />}
  {options.name && <span className="font-medium">{options.name}</span>}
  {options.sr && <span className="sr-only">{options.sr}</span>} {/* always render sr */}
</a>
  );
}
