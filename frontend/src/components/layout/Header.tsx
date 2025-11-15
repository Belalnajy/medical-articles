import { Link } from "react-router-dom";
import logo from "@/assets/images/medivault logo.png";
import { Globe } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function Header() {
  const navItems = [
    { name: `Home`, path: `/` },
    { name: `Categories`, path: `/categories` },
    { name: `Articles`, path: `/articles` },
    { name: `About`, path: `/about` },
  ];

  const navItemsElements = navItems.map(function (item) {
    return (
      <li key={item.name}>
        <Link to={item.path}>{item.name}</Link>
      </li>
    );
  });
  return (
    <header className="flex flex-row items-center justify-start py-2 fixed top-0 z-10 w-full bg-white">
      <Link to={"/"} className="mx-5 w-30">
        <img src={logo} alt="Medivault" className="w-full" />
      </Link>
      <ul className="flex flex-row gap-4 mx-4 font-semibold">
        {navItemsElements}
      </ul>

      <div className="flex items-center gap-2 ms-auto">
        <Globe color="#000" size={20} />
        <Select defaultValue="en">
          <SelectTrigger className="w-[100px] border-none shadow-none focus-visible:outline-none cursor-pointer">
            <SelectValue placeholder="Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="es">Español</SelectItem>
            <SelectItem value="fr">Français</SelectItem>
            <SelectItem value="ar">العربية</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </header>
  );
}
