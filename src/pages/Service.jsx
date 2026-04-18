import React from "react";
import { useNavigate } from "react-router-dom";

const services = [
  {
    id: 1,
    title: "Air Freight",
    description:
      "Fast and reliable air transportation for your goods worldwide.",
    image: "../images/air.jpg",
    transfarTime: "Transfar Everything(1)km' in 2 Mint",
    price: "Transfar (1) kg,L,M at 10(afg) ",
  },
  {
    id: 2,
    title: "Sea Freight",
    description:
      "Cost-effective and secure ocean shipping services for large cargos.",
    image: "../images/sea.jpg",
    transfarTime: "Transfar Everything(1)km' in 4 Mint",
    price: "Transfar (1) kg,L,M at 2(afg) ",
  },
  {
    id: 3,
    title: "Road Transport",
    description:
      "Efficient domestic and cross-border road transport solutions.",
    image: "../images/road.jpg",
    transfarTime: "Transfar Everything (1)km' in 10 Mint",
    price: "Transfar (1) kg,L,M at 0.5(afg) ",
  },
  {
    id: 4,
    title: "Warehouse Services",
    description: "Secure and scalable warehousing with inventory management.",
    image: "../images/where.jpg",
    price: "Store (1) kg,L,M at 0.5(afg) ",
  },
];

const Services = () => {
  const navigate = useNavigate();

  const handleClick = (service) => {
    navigate("/customer", { state: { selectedService: service } });
  };

  return (
    <div id="servicesList" className="min-h-screen bg-gray-100 px-4 py-12">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-10">
        Our Services
      </h2>
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map((service) => (
          <div
            key={service.id}
            onClick={() => handleClick(service)}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
              <p className="text-black">{service.transfarTime}</p>
              <p className="text-black">{service.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;

// // Services Component
// import styles from "./Service.module.css";
// import React from "react";
// import ServicePart from "./services/ServicePart";

// function Services() {
//   return (
//     <section className={styles.service_section}>
//       <div className={styles.headerContent}>
//         <h2 className="heading">Our service</h2>
//       </div>
//       <div className={styles.details}>
//         <ServicePart
//           paragraph={`aliquip ex ea commodo consequat  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.Excepteur`}
//           serviceName={`CARGO`}
//           img={`../images/service-1.jpg`}
//         />
//         <ServicePart
//           paragraph={`aliquip ex ea commodo consequat  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.Excepteur`}
//           serviceName={`logistic service`}
//           img={`../images/service-2.jpg`}
//         />

//         <ServicePart
//           paragraph={`aliquip ex ea commodo consequat  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.Excepteur`}
//           serviceName={`storage`}
//           img={`../images/service-3.jpg`}
//         />
//       </div>
//     </section>
//   );
// }

// export default Services;
{
  /* namof and 
   new code for righting
    <section>
      <div>
        <div>
          <h2>Our Services</h2>
        </div>
        <div>
          <div className={styles.main}>
            <div>
              <div>
                <img src="../images/service-1.jpg" alt="" />
                <div>
                  <h3>CARGO</h3>
                </div>
              </div>
              <div>
                <p>
                  aliquip ex ea commodo consequat. Duis aute irure dolor in
                  reprehenderit in voluptate velit esse cillum dolore eu fugiat
                  nulla pariatur.Excepteur
                </p>
                <div>
                  <a href="#">See More</a>
                </div>
              </div>
            </div>
            <div>
              <div>
                <img src="../images/service-2.jpg" alt="" />
                <div>
                  <h3>LOGISTIC SERVICE</h3>
                </div>
              </div>
              <div>
                <p>
                  aliquip ex ea commodo consequat. Duis aute irure dolor in
                  reprehenderit in voluptate velit esse cillum dolore eu fugiat
                  nulla pariatur.Excepteur
                </p>
                <div>
                  <a href="">See More</a>
                </div>
              </div>
            </div>
            <div>
              <div>
                <img src="../images/service-3.jpg" alt="" />
                <div>
                  <h3>STORAGE</h3>
                </div>
              </div>
              <div>
                <p>
                  aliquip ex ea commodo consequat. Duis aute irure dolor in
                  reprehenderit in voluptate velit esse cillum dolore eu fugiat
                  nulla pariatur.Excepteur
                </p>
                <div>
                  <a>See More</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
   






// const services = [
  //   {
  //     name: "Express Delivery",
  //     description: "Fastest delivery within 24 hours",
  //   },
  //   {
  //     name: "Standard Shipping",
  //     description: "Delivery within 3-5 business days",
  //   },
  //   { name: "Freight Services", description: "Bulk and heavy item shipping" },
  // ];


// <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
    //   <div className="bg-white p-6 rounded-lg shadow-lg w-96 text-center">
    //     <h2 className="text-xl font-bold mb-4">Our Services</h2>
    //     <ul>
    //       {services.map((service, index) => (
    //         <li key={index} className="mb-4 p-2 border rounded">
    //           <p>
    //             <strong>{service.name}</strong>
    //           </p>
    //           <p>{service.description}</p>
    //         </li>
    //       ))}
    //     </ul>
    //   </div>
    // </div>
*/
}
