import React from "react";
import { Link } from "react-router-dom";
import { FaStar, FaWater, FaCheckCircle } from "react-icons/fa";

import flooddamagerestoration from "../assets/flooddamagerestoration.png";
import flooddamage from "../assets/flooddamage.jpeg";
import flooddamagebeforeafter from "../assets/flooddamagebeforeafter.png";
import flooddamagegallery1 from "../assets/flooddamagegallery1.jpg";
import flooddamagegallery2 from "../assets/flooddamagegallery2.jpg";

const FloodDamageRestoration = () => {
  return (
    <div className="bg-gray-50">
      {/* Breadcrumb Section */}
      <div className="relative bg-blue-900 text-white py-12 px-6 lg:px-20">
        <div className="max-w-7xl mx-auto text-center">
          <nav className="text-sm mb-3 flex justify-center">
            <ol className="flex items-center space-x-2">
              <li>
                <Link to="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li className="text-gray-300">›</li>
              <li>Service</li>
            </ol>
          </nav>
          <h1 className="text-3xl lg:text-4xl font-bold">
            Flood Damage Restoration
          </h1>
          <div className="flex items-center justify-center mt-3 space-x-2">
            <FaStar className="text-yellow-400" />
            <span className="font-medium">4.5</span>
            <span className="text-sm">(12)</span>
          </div>
        </div>
      </div>

      {/* Top Image */}
      <div className="max-w-5xl mx-auto mt-10 px-6">
        <img
          src={flooddamagerestoration}
          alt="Flood Damage Restoration"
          className="w-full rounded-lg shadow-lg"
        />
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-6 lg:px-0 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
          <FaWater className="text-blue-600 mr-2" /> About Flood Damage
          Restoration
        </h2>

        <p className="text-gray-700 leading-relaxed mb-6">
          Flood damage can be devastating, leaving behind waterlogged spaces,
          structural damage, and potential health hazards caused by mold and
          bacteria. Our professional flood damage restoration service is
          designed to respond quickly and effectively, minimizing long-term
          damage and restoring your property to a safe, livable condition.
        </p>

        <p className="text-gray-700 leading-relaxed mb-6">
          Using advanced water extraction, drying, and sanitization methods, we
          eliminate hidden moisture, prevent mold growth, and restore damaged
          areas. Whether it’s your home or business, our trained experts ensure
          a thorough cleanup so you can return to normal life as soon as
          possible.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          Our Flood Damage Restoration service includes:
        </h3>
        <ul className="space-y-2 mb-6">
          <li className="flex items-center text-gray-700">
            <FaCheckCircle className="text-blue-600 mr-2" /> Emergency water
            extraction and removal
          </li>
          <li className="flex items-center text-gray-700">
            <FaCheckCircle className="text-blue-600 mr-2" /> Drying and
            dehumidification of affected areas
          </li>
          <li className="flex items-center text-gray-700">
            <FaCheckCircle className="text-blue-600 mr-2" /> Mold and bacteria
            prevention treatments
          </li>
          <li className="flex items-center text-gray-700">
            <FaCheckCircle className="text-blue-600 mr-2" /> Restoration of
            flooring, walls, and furniture
          </li>
          <li className="flex items-center text-gray-700">
            <FaCheckCircle className="text-blue-600 mr-2" /> Odor removal and
            sanitization
          </li>
        </ul>

        <p className="text-gray-700 leading-relaxed">
          We understand that flood emergencies require fast action. Our team is
          available to provide immediate response and reliable restoration
          solutions. Protect your property and your health with our expert flood
          damage restoration services.
        </p>
      </div>

      {/* Why Choose Us */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Why Choose Us?
          </h3>
          <ul className="space-y-3">
            <li className="flex items-center text-gray-700">
              <FaCheckCircle className="text-blue-600 mr-2" /> Fast emergency
              response 24/7
            </li>
            <li className="flex items-center text-gray-700">
              <FaCheckCircle className="text-blue-600 mr-2" /> Advanced drying
              & water extraction equipment
            </li>
            <li className="flex items-center text-gray-700">
              <FaCheckCircle className="text-blue-600 mr-2" /> Eco-friendly &
              safe sanitization products
            </li>
            <li className="flex items-center text-gray-700">
              <FaCheckCircle className="text-blue-600 mr-2" /> Certified
              restoration specialists
            </li>
          </ul>
        </div>
        <div>
          <img
            src={flooddamage}
            alt="Why Choose Us"
            className="rounded-lg shadow-lg"
          />
        </div>
      </div>

      {/* Before vs After */}
      <div className="max-w-6xl mx-auto px-6 py-12 text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          Before VS After
        </h3>
        <img
          src={flooddamagebeforeafter}
          alt="Before and After Flood Damage Restoration"
          className="w-full rounded-lg shadow-lg"
        />
      </div>

      {/* How We Work & What We Restore */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid lg:grid-cols-2 gap-12">
        {/* How We Work */}
        <div className="text-left">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            How We Work?
          </h3>
          <div className="space-y-6">
            {[
              {
                step: "1",
                title: "Inspection",
                desc: "We assess the extent of flood damage and affected areas.",
              },
              {
                step: "2",
                title: "Water Extraction",
                desc: "Quick removal of standing water with pumps & vacuums.",
              },
              {
                step: "3",
                title: "Drying & Dehumidification",
                desc: "Thorough drying to prevent mold and hidden moisture.",
              },
              {
                step: "4",
                title: "Cleaning & Sanitization",
                desc: "Disinfect and sanitize to remove bacteria and odors.",
              },
              {
                step: "5",
                title: "Restoration",
                desc: "Repair and restore property to pre-flood condition.",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                    {item.step}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What We Restore */}
        <div className="text-left">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            What We Restore?
          </h3>
          <ul className="space-y-4">
            <li className="flex items-center text-gray-700">
              <FaCheckCircle className="text-blue-600 mr-2" /> Basements &
              Crawlspaces
            </li>
            <li className="flex items-center text-gray-700">
              <FaCheckCircle className="text-blue-600 mr-2" /> Carpets, Rugs &
              Flooring
            </li>
            <li className="flex items-center text-gray-700">
              <FaCheckCircle className="text-blue-600 mr-2" /> Drywalls &
              Ceilings
            </li>
            <li className="flex items-center text-gray-700">
              <FaCheckCircle className="text-blue-600 mr-2" /> Furniture &
              Upholstery
            </li>
            <li className="flex items-center text-gray-700">
              <FaCheckCircle className="text-blue-600 mr-2" /> Kitchens &
              Bathrooms
            </li>
          </ul>
        </div>
      </div>

      {/* Image Gallery Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-center mb-10">
          Our Work Gallery
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[flooddamagegallery1, flooddamagegallery2, flooddamagerestoration].map(
            (img, i) => (
              <div
                key={i}
                className="rounded-2xl shadow-lg overflow-hidden aspect-square"
              >
                <img
                  src={img}
                  alt={`Flood Damage Work ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            )
          )}
        </div>
      </div>

            {/* Rating Form Section */}
                  <div className="py-12 bg-white">
                    <div className="max-w-3xl mx-auto px-6 text-center">
                      <h2 className="text-xl font-bold mb-6 text-gray-800">Leave a Rating</h2>
                      <form className="space-y-4">
                        <div className="flex justify-center space-x-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <FaStar key={star} className="text-gray-400 hover:text-yellow-400 cursor-pointer" />
                          ))}
                        </div>
                        <textarea
                          placeholder="Write your feedback..."
                          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#4977E5]"
                          rows="4"
                        ></textarea>
                        <button
                          type="submit"
                          className="bg-[#4977E5] text-white px-6 py-2 rounded-lg hover:bg-blue-600"
                        >
                          Submit Review
                        </button>
                      </form>
                    </div>
                  </div>

      {/* CTA Section */}
            <div className="bg-[#4977E5] text-white py-12 px-6 text-center">
              <h2 className="text-2xl font-bold mb-4">Ready for a Cleaner Mattress?</h2>
              <p className="mb-6">
                Book our professional mattress steam cleaning today and enjoy a
                healthier night’s sleep.
              </p>
              <Link
                to="/contact"
                className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-100 transition"
              >
                Book Now
              </Link>
            </div>
    </div>
  );
};

export default FloodDamageRestoration;
