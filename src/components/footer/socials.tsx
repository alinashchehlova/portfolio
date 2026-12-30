import { FaGithub } from "react-icons/fa";
import { FiLinkedin } from "react-icons/fi";
import { IoLogoInstagram } from "react-icons/io";
import { SlSocialTwitter } from "react-icons/sl";
import { Link } from "react-router";

export const Socials = () => {
  return (
    <ul className="flex items-center gap-5">
      <li>
        <Link
          target="_blank"
          rel="noopener noreferrer"
          to="https://www.linkedin.com/in/alinashchehlova/"
        >
          <FiLinkedin size={30} />
        </Link>
      </li>
      <li>
        <Link
          target="_blank"
          rel="noopener noreferrer"
          to="https://github.com/alinashchehlova"
        >
          <FaGithub size={30} />
        </Link>
      </li>

      <li>
        <Link
          target="_blank"
          rel="noopener noreferrer"
          to="https://x.com/alinashchehlova"
        >
          <SlSocialTwitter size={30} />
        </Link>
      </li>
      <li>
        <Link
          target="_blank"
          rel="noopener noreferrer"
          to="https://instagram.com/alina.connects"
        >
          <IoLogoInstagram size={30} />
        </Link>
      </li>
    </ul>
  );
};
