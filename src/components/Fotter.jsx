import { Link } from "react-router-dom";

function Fotter() {
  return (
    <>
      <section className="bg-gray-900 text-white px-6 py-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 items-start">
          {/* Logo */}
          <div>
            <img src="./logo/t.png" alt="Logo" className="h-12 w-auto" />
          </div>

          {/* Address */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Address</h3>
            <p className="text-sm">Taimani, Opposite of Azizi Bank</p>
            <p className="text-sm">Kabul, Afghanistan</p>
            <p className="text-sm mt-2">(+93) 780388870</p>
            <p className="text-sm">(+93) 728011110</p>
            <p className="text-sm break-words">
              zigzagetihadgroup.coltd@gmail.com
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-yellow-400">
                  Home
                </Link>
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
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Follow Us</h3>
            <div className="flex space-x-4">
              <Link to="/">
                <img
                  src="./icon/Facebook.png"
                  alt="Facebook"
                  className="h-6 w-6"
                />
              </Link>
              <Link to="/">
                <img
                  src="./icon/Instagram.png"
                  alt="Instagram"
                  className="h-6 w-6"
                />
              </Link>
              <Link to="/">
                <img
                  src="./icon/LinkedIn.png"
                  alt="LinkedIn"
                  className="h-6 w-6"
                />
              </Link>
              <Link to="/">
                <img
                  src="./icon/twitter.png"
                  alt="Twitter"
                  className="h-6 w-6"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-gray-800 text-gray-300 text-center text-sm py-4">
        &copy; {new Date().getFullYear()} Zigzag Ettihad Logistics. All rights
        reserved.
      </div>
    </>
  );
}

export default Fotter;

// import { Link } from "react-router-dom";
// import styles from "./Fotter.module.css";

// function Fotter() {
//   return (
//     <>
//       <section className={styles.fotter}>
//         <div>
//           <img src="./logo/t.png" alt="" className=" h-10 w-20" />
//         </div>

//         <div className={styles.address}>
//           <strong>Address</strong>
//           <strong>Taimani, Opposite of Azizi Bank </strong>
//           <strong>Kabul Afghanistan</strong>

//           <strong>(+93) 780388870</strong>
//           <strong>(+93) 728011110 </strong>
//           <strong>zigzagetihadgroup.coltd@gmail.com </strong>
//         </div>

//         <div className={styles.feature}>
//           <ul>
//             {/* the Link is used to show which
//           element is visited */}

//             <li>
//               <Link to="/" className={styles.fotter_Link}>
//                 Home
//               </Link>
//             </li>
//             <li>
//               <Link to="/service" className={styles.fotter_Link}>
//                 Services
//               </Link>
//             </li>
//             <li>
//               <Link to="/order" className={styles.fotter_Link}>
//                 Order
//               </Link>
//             </li>
//             <li>
//               <Link to="/about" className={styles.fotter_Link}>
//                 About US
//               </Link>
//             </li>

//             <li>
//               <Link to="/contact" className={styles.fotter_Link}>
//                 Contact Us
//               </Link>
//             </li>
//           </ul>
//         </div>

//         <div className={styles.follows}>
//           <Link to="/">
//             <img src="./icon/Facebook.png" alt="" />
//           </Link>
//           <Link to="/">
//             <img src="./icon/Instagram.png" alt="" />
//           </Link>
//           <Link to="/">
//             <img src="./icon/LinkedIn.png" alt="" />
//           </Link>
//           <Link to="/">
//             <img src="./icon/twitter.png" alt="" />
//           </Link>
//         </div>
//       </section>
//       <div className={styles.fotterEnd}>
//         <p className="text-sm">
//           &copy; {new Date().getFullYear()} Zigzag Ettihad Logistics. All rights
//           reserved.
//         </p>
//       </div>
//     </>
//   );
// }

// export default Fotter;
