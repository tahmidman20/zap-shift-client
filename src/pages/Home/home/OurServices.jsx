import React from "react";
import { Package } from "lucide-react";

const OurServices = () => {
  const services = [
    {
      title: "Express & Standard Delivery",
      text: "We deliver parcels within 24–72 hours in Dhaka, Chattogram, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
      highlight: false,
    },
    {
      title: "Nationwide Delivery",
      text: "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
      highlight: false,
    },
    {
      title: "Fulfillment Solution",
      text: "We also offer customized service with inventory management support, online order processing, packaging, and after sales support.",
      highlight: false,
    },
    {
      title: "Cash on Home Delivery",
      text: "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
      highlight: false,
    },
    {
      title: "Corporate Service / Contract In Logistics",
      text: "Customized corporate services which include warehouse and inventory management support.",
      highlight: false,
    },
    {
      title: "Parcel Return",
      text: "Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.",
      highlight: false,
    },
  ];

  return (
    <section className="py-20 bg-teal-900 text-white rounded-3xl mx-4 md:mx-10 my-10">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Our Services</h2>
        <p className="text-gray-200 max-w-3xl mx-auto mb-12">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 shadow-md transition transform hover:-translate-y-1 hover:bg-primary hover:shadow-xl hover:bg-p duration-300 cursor-pointer
                ${
                  service.highlight
                    ? "bg-lime-300 text-black"
                    : "bg-white text-gray-800"
                }
              `}
            >
              <div className="flex justify-center mb-4">
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center shadow-md
                    ${service.highlight ? "bg-white" : "bg-teal-100"}
                  `}
                >
                  <Package className="w-8 h-8 text-teal-700" />
                </div>
              </div>

              <h3 className="text-lg font-semibold mb-3 text-center">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-center">
                {service.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
