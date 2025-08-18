import React from "react";
import { FaStar, FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

// ✅ Import images
import mattresssteamcleaning from "../assets/mattresssteamcleaning.png";
import mattressclean from "../assets/mattressclean.png";
import mattresscleaningbeforeafter from "../assets/mattresscleaningbeforeafter.png";
import mattresscleaninggallery1 from "../assets/mattresscleaninggallery1.png";
import mattresscleaninggallery2 from "../assets/mattresscleaninggallery2.png";

const MattressSteamCleaning = () => {
  return (
    <div className="w-full">
      {/* Header Section */}
      <div className="relative bg-[#4977E5] text-white py-16 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center space-x-2 text-sm mb-4">
            <Link to="/" className="hover:underline">
              🏠 Home
            </Link>
            <span>›</span>
            <span>Service</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold">Mattress Cleaning</h1>

          {/* Rating */}
          <div className="flex justify-center items-center mt-3">
            <FaStar className="text-yellow-400 mr-1" />
            <span>4.0 (2)</span>
          </div>
        </div>
      </div>

      {/* Main Image */}
      <div className="w-full max-w-7xl mx-auto mt-6 px-4">
        <div className="aspect-[21/9] rounded-lg shadow-md overflow-hidden">
          <img
            src={mattresssteamcleaning}
            alt="Mattress Steam Cleaning"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto mt-10 px-6 pb-16">
        {/* Heading */}
        <h2 className="text-xl font-bold mb-4 flex items-center">
          <span role="img" aria-label="icon" className="mr-2">
            🛏️
          </span>
          About Mattress Cleaning
        </h2>

        {/* Paragraphs */}
        <p className="text-gray-700 leading-relaxed mb-6">
          Your mattress is where you spend nearly one-third of your life – yet
          it’s also one of the least cleaned items in most homes. Even with
          regular bed sheet changes, mattresses can accumulate sweat, dead skin
          cells, dust mites, allergens, and even bacteria deep inside the fabric
          layers. Over time, this buildup can cause odors, stains, and even
          health issues like allergies, asthma, and disturbed sleep.
        </p>

        <p className="text-gray-700 leading-relaxed mb-6">
          A quick vacuuming is never enough to properly clean a mattress. That’s
          why our professional mattress cleaning service is designed to go
          deeper. Using advanced equipment and safe cleaning methods, we
          eliminate hidden dirt, neutralize odors, and sanitize your mattress,
          leaving it fresh, hygienic, and healthier to sleep on.
        </p>

        <p className="text-gray-700 leading-relaxed mb-6">
          Regular mattress cleaning not only improves sleep quality but also
          prolongs the life of your mattress by keeping it in top condition.
          This is especially important for households with children, pets, or
          anyone prone to allergies.
        </p>

        {/* List */}
        <h3 className="text-lg font-semibold mb-3">
          Our mattress cleaning service is designed to:
        </h3>
        <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
          <li>Remove dust mites, allergens, and bacteria.</li>
          <li>Eliminate sweat stains, odors, and spills.</li>
          <li>Restore freshness for a healthier sleep environment.</li>
          <li>Extend the lifespan of your mattress investment.</li>
        </ul>

        <p className="text-gray-700 leading-relaxed">
          Think of it as a deep refresh for your bed – ensuring cleaner sleep,
          fresher mornings, and peace of mind for you and your family.
        </p>
      </div>

      {/* Why Choose Us Section */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-2xl font-bold mb-6">Why Choose Us?</h2>
          <ul className="space-y-4 text-gray-700">
            {[
              "Fabric-safe cleaning solutions",
              "Eco-friendly, non-toxic products",
              "Removal of tough stains & odors",
              "Gentle care for delicate fabrics & leather",
            ].map((item, index) => (
              <li key={index} className="flex items-start">
                <FaCheckCircle className="text-blue-500 mt-1 mr-2" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <img
            src={mattressclean}
            alt="Mattress Cleaning"
            className="rounded-lg shadow-md w-full object-cover"
          />
        </div>
      </div>

      {/* Before vs After Section */}
      <div className="max-w-6xl mx-auto px-6 py-12 text-center">
        <h2 className="text-2xl font-bold mb-6">Before VS After</h2>
        <div className="rounded-lg shadow-md overflow-hidden">
          <img
            src={mattresscleaningbeforeafter}
            alt="Before and After Mattress Cleaning"
            className="w-full object-cover"
          />
        </div>
        <div className="flex justify-between text-sm text-gray-600 mt-2">
          <span>Before Our Services</span>
          <span>After Our Services</span>
        </div>
      </div>

      {/* How We Work & What We Clean Section */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12 text-center">
        {/* How We Work */}
        <div className="mx-auto max-w-md">
          <h2 className="text-2xl font-bold mb-6">How We Work ?</h2>
          <ol className="space-y-4 text-left text-gray-700">
            {[
              { step: "Inspection", desc: "We check fabric type & stains." },
              { step: "Vacuuming", desc: "Remove dust, dirt & debris." },
              { step: "Stain & Spot Treatment", desc: "Target stubborn marks." },
              {
                step: "Deep Cleaning & Sanitization",
                desc: "Steam or foam cleaning as per material.",
              },
              { step: "Drying & Grooming", desc: "Quick dry & fabric protection." },
            ].map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="w-6 h-6 flex items-center justify-center rounded-full bg-blue-500 text-white text-sm font-bold mr-3">
                  {index + 1}
                </span>
                <div>
                  <p className="font-semibold">{item.step}</p>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* What We Clean */}
        <div className="mx-auto max-w-md">
          <h2 className="text-2xl font-bold mb-6">What We Clean ?</h2>
          <ul className="space-y-3 text-left text-gray-700">
            {[
              "Single & Double Mattresses",
              "Queen & King Size Mattresses",
              "Baby & Kids' Mattresses",
              "Foldable & Guest Mattresses",
              "Pillows & Cushions",
              "Mattress Toppers & Protectors",
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <FaCheckCircle className="text-blue-500 mt-1" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Image Gallery Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-center mb-10">Our Work Gallery</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[mattresscleaninggallery1, mattresscleaninggallery2, mattresssteamcleaning].map(
            (img, i) => (
              <div
                key={i}
                className="rounded-2xl shadow-lg overflow-hidden aspect-square"
              >
                <img
                  src={img}
                  alt={`Mattress Cleaning Work ${i + 1}`}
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

export default MattressSteamCleaning;
