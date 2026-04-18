import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

function GetStart({ title, description, url }) {
  return (
    <motion.div
      className="text-center p-10 mt-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-black">
        {title}
      </h1>
      <p className="text-lg text-white font-bold mb-6">{description}</p>

      <HashLink
        smooth
        // to="/customer#customerForm"
        to={url}
        className="inline-block bg-blue-700 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-800 transition"
      >
        Get Start
      </HashLink>
    </motion.div>
  );
}

export default GetStart;
