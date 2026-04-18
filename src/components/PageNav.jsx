import { Link, useLocation } from "react-router-dom";
import GetStart from "../utils/GetStart";
import Logo from "../utils/Logo";
import { HashLink } from "react-router-hash-link";

function PageNav() {
  const location = useLocation();

  const getStartProps = () => {
    switch (location.pathname) {
      case "/":
        return {
          title: "Welcome to ZigZag Ethihad",
          description: "Efficient, Reliable, and Scalable Logistics Solutions",
          url: "/service#servicesList",
        };
      case "/service":
        return {
          title: "Our Services",
          description: "Explore the wide range of logistics services we offer.",
          url: "/service#servicesList",
        };
      case "/order":
        return {
          title: "Place Your Order",
          description:
            "Fast and secure order placement for all your logistics needs.",
          url: "/service#servicesList",
        };
      case "/about":
        return {
          title: "About ZigZag Ethihad",
          description: "Learn about our mission, vision, and team.",
          url: "/about#companyInfo",
        };
      case "/contact":
        return {
          title: "Get in Touch",
          description: "We’re here to help. Contact us today.",
          url: "/contact#contactForm",
        };
      default:
        return null;
    }
  };

  const getStartData = getStartProps();

  return (
    <div className="min-h-screen bg-[url('../logo/5.jpg')] bg-cover bg-center bg-no-repeat">
      {/* Navigation Bar */}
      <nav className="flex flex-col sm:flex-row justify-between items-center px-6 py-4 bg-black/70 text-white">
        <div className="mb-4 sm:mb-0">
          <Logo />
        </div>
        <ul className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-sm sm:text-base font-medium">
          <li>
            <HashLink smooth to="/#" className="hover:text-yellow-400">
              Home
            </HashLink>
          </li>
          <li>
            <Link to="/service" className="hover:text-yellow-400">
              Services
            </Link>
          </li>
          <li>
            <Link to="/order" className="hover:text-yellow-400">
              Order
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-yellow-400">
              About Us
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-yellow-400">
              Contact Us
            </Link>
          </li>
        </ul>
      </nav>

      {/* GetStart Content (No background, transparent) */}
      {getStartData && (
        <div className="mt-10 max-w-3xl mx-auto px-4 sm:px-6">
          <GetStart
            title={getStartData.title}
            description={getStartData.description}
            url={getStartData.url}
          />
        </div>
      )}
    </div>
  );
}

export default PageNav;
