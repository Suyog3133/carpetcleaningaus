// src/pages/Commercial.jsx

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaUserTie, FaLeaf, FaClock, FaDollarSign, FaStar, FaHeartbeat, FaSmile } from "react-icons/fa";

import heroImage from "../assets/herosectioncleaning.jpg";
import officeImg from "../assets/officecleaning.jpg";
import supermarketImg from "../assets/supermarketcleaning.png";
import schoolImg from "../assets/schoolcleaning.jpg";
import hotelImg from "../assets/hotelcleaning.jpg";
import cafeImg from "../assets/cafecleaning.jpg";
import communityImg from "../assets/communitycleaning.jpg";

const Commercial = () => {
  useEffect(() => { AOS.init({ duration: 800, once: true }); }, []);

  const industries = [
    { img: officeImg, title: "Office Buildings" },
    { img: supermarketImg, title: "Retail & Supermarkets" },
    { img: schoolImg, title: "Schools & Universities" },
    { img: hotelImg, title: "Hotels & Motels" },
    { img: cafeImg, title: "Restaurants & Bars" },
    { img: communityImg, title: "Community Spaces" },
  ];

  const benefits = [
    { icon: <FaStar className="inline text-[#4977E5] mr-2" />, text: "Boost Workplace Productivity" },
    { icon: <FaHeartbeat className="inline text-[#4977E5] mr-2" />, text: "Ensure Health & Safety Standards" },
    { icon: <FaSmile className="inline text-[#4977E5] mr-2" />, text: "Create a Lasting First Impression" },
    { icon: <FaDollarSign className="inline text-[#4977E5] mr-2" />, text: "Long-Term Cost Savings" },
  ];

  return (
    <div className="bg-[#4977E5] text-white">

      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[65vh] flex items-center justify-center text-center overflow-hidden px-4 md:px-0" data-aos="fade-up">
        <img src={heroImage} alt="Commercial Cleaning" className="absolute w-full h-full object-cover brightness-75" loading="lazy" />
        <div className="relative z-10 bg-black bg-opacity-50 p-6 md:p-12 rounded-2xl max-w-3xl mx-auto flex flex-col items-center space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">Commercial Cleaning Services</h1>
          <p className="text-md sm:text-lg md:text-xl text-white">Keeping your business spaces spotless and welcoming.</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm sm:text-base justify-items-center">
            <li>• Office Buildings</li>
            <li>• Retail Spaces</li>
            <li>• Hotels & Motels</li>
            <li>• Community Spaces</li>
            <li>• Schools & Universities</li>
            <li>• Restaurants & Bars</li>
          </ul>
          <button className="bg-[#4977E5] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#335cc0] transition">Get a Free Quote</button>
        </div>
      </section>

      {/* Why Choose Us - Interactive Flip Cards */}
<section className="py-12 md:py-16 bg-white text-gray-900">
  <div className="max-w-6xl mx-auto px-6 text-center">
    <h2 className="text-3xl font-bold mb-10" data-aos="fade-up">
      Why Choose Us?
    </h2>
    <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
      {/* Card 1 */}
      <div
        className="group perspective"
        data-aos="fade-up"
        data-aos-delay="0"
      >
        <div className="relative w-full h-64 transition-transform duration-700 transform-style-preserve-3d group-hover:rotate-y-180">
          {/* Front */}
          <div className="absolute w-full h-full bg-[#f1f5f9] rounded-2xl shadow-lg flex flex-col items-center justify-center p-6 backface-hidden">
            <FaUserTie className="text-[#4977E5] text-4xl mb-4" />
            <h3 className="font-semibold text-lg">Professional Staff</h3>
          </div>
          {/* Back */}
          <div className="absolute w-full h-full bg-[#4977E5] text-white rounded-2xl shadow-lg flex flex-col items-center justify-center p-6 rotate-y-180 backface-hidden">
            <p className="text-sm mb-2">
              Our cleaners are fully trained, insured, and reliable.
            </p>
            <span className="text-lg font-bold">100+ Staff</span>
          </div>
        </div>
      </div>

      {/* Card 2 */}
      <div
        className="group perspective"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <div className="relative w-full h-64 transition-transform duration-700 transform-style-preserve-3d group-hover:rotate-y-180">
          {/* Front */}
          <div className="absolute w-full h-full bg-[#f1f5f9] rounded-2xl shadow-lg flex flex-col items-center justify-center p-6 backface-hidden">
            <FaLeaf className="text-[#4977E5] text-4xl mb-4" />
            <h3 className="font-semibold text-lg">Eco-Friendly Products</h3>
          </div>
          {/* Back */}
          <div className="absolute w-full h-full bg-[#4977E5] text-white rounded-2xl shadow-lg flex flex-col items-center justify-center p-6 rotate-y-180 backface-hidden">
            <p className="text-sm mb-2">
              Safe cleaning solutions that protect people and environment.
            </p>
            <span className="text-lg font-bold">90% Biodegradable</span>
          </div>
        </div>
      </div>

      {/* Card 3 */}
      <div
        className="group perspective"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <div className="relative w-full h-64 transition-transform duration-700 transform-style-preserve-3d group-hover:rotate-y-180">
          {/* Front */}
          <div className="absolute w-full h-full bg-[#f1f5f9] rounded-2xl shadow-lg flex flex-col items-center justify-center p-6 backface-hidden">
            <FaClock className="text-[#4977E5] text-4xl mb-4" />
            <h3 className="font-semibold text-lg">Flexible Scheduling</h3>
          </div>
          {/* Back */}
          <div className="absolute w-full h-full bg-[#4977E5] text-white rounded-2xl shadow-lg flex flex-col items-center justify-center p-6 rotate-y-180 backface-hidden">
            <p className="text-sm mb-2">
              We work around your hours to minimize disruption.
            </p>
            <span className="text-lg font-bold">24/7 Availability</span>
          </div>
        </div>
      </div>

      {/* Card 4 */}
      <div
        className="group perspective"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <div className="relative w-full h-64 transition-transform duration-700 transform-style-preserve-3d group-hover:rotate-y-180">
          {/* Front */}
          <div className="absolute w-full h-full bg-[#f1f5f9] rounded-2xl shadow-lg flex flex-col items-center justify-center p-6 backface-hidden">
            <FaDollarSign className="text-[#4977E5] text-4xl mb-4" />
            <h3 className="font-semibold text-lg">Affordable Pricing</h3>
          </div>
          {/* Back */}
          <div className="absolute w-full h-full bg-[#4977E5] text-white rounded-2xl shadow-lg flex flex-col items-center justify-center p-6 rotate-y-180 backface-hidden">
            <p className="text-sm mb-2">
              High-quality cleaning that fits your budget.
            </p>
            <span className="text-lg font-bold">Save Up to 30%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


      {/* Industries We Serve */}
      <section className="py-12 md:py-16 bg-white text-gray-900">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8 md:mb-10" data-aos="fade-up">Industries We Serve</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {industries.map((ind, index) => (
              <div key={index} className="bg-white p-4 md:p-6 rounded-2xl shadow" data-aos="fade-up" data-aos-delay={index * 80}>
                <img src={ind.img} alt={ind.title} className="rounded-xl mb-3 h-36 md:h-40 w-full object-cover" loading="lazy" />
                <h3 className="font-semibold text-center">{ind.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section - Infographic Cards */}
<section className="py-12 md:py-16 bg-white text-black">
  <div className="max-w-6xl mx-auto px-6 text-center">
    <h2 className="text-3xl font-bold mb-10">Benefits of Our Services</h2>
    <div className="grid md:grid-cols-2 gap-8">
      {benefits.map((b, idx) => {
        let icon;
        let description;

        switch (b.text) {
          case "Boost Workplace Productivity":
            icon = <FaUserTie className="text-[#4977E5] text-4xl" />;
            description =
              "A clean and organized environment helps employees stay focused, motivated, and efficient throughout the day.";
            break;
          case "Ensure Health & Safety Standards":
            icon = <FaHeartbeat className="text-[#4977E5] text-4xl" />;
            description =
              "Regular sanitation reduces germs, allergens, and hazards, ensuring a safe and healthy workspace for everyone.";
            break;
          case "Create a Lasting First Impression":
            icon = <FaSmile className="text-[#4977E5] text-4xl" />;
            description =
              "Impress clients, visitors, and employees with spotless facilities that reflect professionalism and care.";
            break;
          case "Long-Term Cost Savings":
            icon = <FaDollarSign className="text-[#4977E5] text-4xl" />;
            description =
              "Preventative maintenance and consistent cleaning reduce long-term repair costs and extend the life of your assets.";
            break;
          default:
            icon = <FaStar className="text-[#4977E5] text-4xl" />;
            description = "Professional cleaning services that improve your workspace, safety, and reputation.";
        }

        return (
          <div
            key={idx}
            className="flex items-start bg-white p-6 rounded-2xl shadow-lg space-x-4"
            data-aos="fade-up"
            data-aos-delay={idx * 100}
          >
            <div>{icon}</div>
            <div className="text-left">
              <h3 className="font-semibold text-lg">{b.text}</h3>
              <p className="text-sm mt-1">{description}</p>
            </div>
          </div>
        );
      })}
    </div>
  </div>
</section>





      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-[#4977E5] text-center text-white" data-aos="zoom-in">
        <h2 className="text-3xl sm:text-4xl md:text-4xl font-bold mb-4 md:mb-6">Ready to Make Your Commercial Space Shine?</h2>
        <p className="mb-6 md:mb-8 text-base md:text-lg">Contact us today for a free consultation and customized cleaning plan.</p>
        <button className="bg-white text-black px-6 md:px-8 py-3 md:py-4 rounded-lg font-semibold hover:bg-[#335cc0] transition">Request a Quote</button>
      </section>

    </div>
  );
};

export default Commercial;
