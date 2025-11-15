import { Link } from "react-router-dom";

export function Footer() {
  return (
    <>
      <footer className="bg-footer-background flex flex-col items-center">
        <div className="text-secondary py-6">
          <Link to={"/about"} className="px-4 border-r-2">
            About
          </Link>
          <Link to={"/privacy"} className="px-4 border-r-2">
            Privacy
          </Link>
          <Link to={"/contact"} className="px-4">
            Contact
          </Link>
        </div>
        <p className="text-gray-400">© 2025 Medivault. All rights reserved</p>
      </footer>
    </>
  );
}
