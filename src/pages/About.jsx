import { motion } from "framer-motion";

function About() {
  return (
    <motion.div
      className="px-6 py-12 max-w-6xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      id="companyInfo"
    >
      {/* About Text Section */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-blue-900 mb-4">About Us</h2>
        <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto text-lg">
          ZZEC is striving for success by revolutionizing service delivery and
          transforming Afghan lives through technological advancement. Our
          vision is to be the leading supply chain and telecom service provider,
          offering exceptional quality, innovation, and support throughout the
          region — making a difference in business, society, and communities.
        </p>
      </div>

      {/* Team Members Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-10">
        {/* Team Member 1 */}
        <motion.div
          className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center"
          whileHover={{ scale: 1.05 }}
        >
          <img
            src="/images/member1.jpg" // Replace with actual path
            alt="Team Member 1"
            className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 mb-4"
          />
          <h3 className="text-xl font-semibold text-gray-800">Ahmad Zia</h3>
          <p className="text-blue-600 font-medium mb-2">CEO & Founder</p>
          <p className="text-gray-600 text-sm">
            With over 10 years of experience in logistics and telecom, Ahmad
            leads ZZEC with a clear vision of innovation and nationwide
            connectivity.
          </p>
        </motion.div>

        {/* Team Member 2 */}
        <motion.div
          className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center"
          whileHover={{ scale: 1.05 }}
        >
          <img
            src="/images/member2.jpg" // Replace with actual path
            alt="Team Member 2"
            className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 mb-4"
          />
          <h3 className="text-xl font-semibold text-gray-800">Haroon Afghan</h3>
          <p className="text-blue-600 font-medium mb-2">Operations Manager</p>
          <p className="text-gray-600 text-sm">
            Haroon ensures seamless operations across all projects, maintaining
            our service excellence while managing teams nationwide.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default About;
