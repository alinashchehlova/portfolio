import { FaGithub } from "react-icons/fa";
import { FiLinkedin } from "react-icons/fi";
import { IoLogoInstagram } from "react-icons/io";
import { SlSocialTwitter } from "react-icons/sl";
import { Link } from "react-router";

export const Footer = () => {
  return (
    <footer>
      <div className="container flex items-center justify-between mx-auto py-10 border-t border-evening-sea-400/20">
        <ul className="flex items-center gap-5">
          <li>
            <Link to="#">
              <FiLinkedin size={30} />
            </Link>
          </li>
          <li>
            <Link to="#">
              <FaGithub size={30} />
            </Link>
          </li>

          <li>
            <Link to="#">
              <SlSocialTwitter size={30} />
            </Link>
          </li>
          <li>
            <Link to="mailto:alinashchehlova@hotmail.com">
              <IoLogoInstagram size={30} />
            </Link>
          </li>
        </ul>
        <p className="text-sm">© 2026 Alina Shchehlova</p>
      </div>
    </footer>
  );
};
