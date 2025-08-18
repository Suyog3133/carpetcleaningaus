import React from "react";
import { FaStar, FaCheckCircle } from "react-icons/fa";

import carpetsteamcleaning from "../assets/carpetsteamcleaning.jpg";
import carpetsteam from "../assets/carpetsteam.jpg";
import carpetsteamcleaningbeforeafter from "../assets/carpetsteamcleaningbeforeafter.jpg";
import vacum from "../assets/vacum.png";
import cleancouch from "../assets/cleancouch.png";


const CarpetSteamCleaning = () => {
  return (
    <div className="w-full">
      {/* Header Section */}
      <div className="relative bg-[#4977E5] text-white py-16 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center space-x-2 text-sm mb-4">
            <span>🏠 Home</span>
            <span>›</span>
            <span>Service</span>
          </div>
          <h1 className="text-3xl font-bold">Carpet Steam Cleaning</h1>
          <div className="flex justify-center items-center mt-3">
            <FaStar className="text-yellow-400 mr-1" />
            <span>4.5 (3)</span>
          </div>
        </div>
      </div>

      {/* Main Image */}
      <div className="w-full max-w-7xl mx-auto mt-6 px-4">
        <div className="aspect-[21/9] rounded-lg shadow-md overflow-hidden">
          <img
            src={carpetsteamcleaning}
            alt="Carpet Steam Cleaning"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto mt-10 px-6 pb-16">
        <h2 className="text-xl font-bold mb-4 flex items-center">
          <span role="img" aria-label="icon" className="mr-2">
            🧼
          </span>
          About Carpet Steam Cleaning
        </h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          Carpets are one of the largest and most used surfaces in your home or
          office, but they also trap dust, dirt, allergens, spills, and odors
          deep within the fibers. Regular vacuuming removes surface debris, but
          it isn’t enough to fully clean or sanitize your carpet. Over time,
          hidden grime, stains, bacteria, and allergens build up—affecting both
          the appearance of your space and the air quality you breathe.
        </p>
        <p className="text-gray-700 leading-relaxed mb-6">
          Professional carpet steam cleaning is a deep-cleaning method that uses
          hot water extraction technology to reach deep into carpet fibers.
          Using advanced equipment and eco-friendly cleaning solutions, steam
          cleaning not only removes visible stains but also eliminates bacteria,
          dust mites, and allergens. The result is a cleaner, healthier, and
          fresher environment for you and your family.
        </p>
        <p className="text-gray-700 leading-relaxed mb-6">
          Regular steam cleaning extends the life of your carpets, restores
          their texture, and helps maintain a hygienic living space. This
          service is especially important for households with children or pets,
          as carpets can easily harbor germs and odors.
        </p>

        <h3 className="text-lg font-semibold mb-3">
          Our carpet steam cleaning service is designed to:
        </h3>
        <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
          <li>Remove deep-set stains, dirt, and odors effectively.</li>
          <li>Eliminate bacteria, dust mites, and allergens hidden in fibers.</li>
          <li>Revitalize carpet texture, making it look fresh and new.</li>
          <li>Extend the lifespan of your carpet investment.</li>
          <li>Improve indoor air quality by removing pollutants and allergens.</li>
        </ul>

        <p className="text-gray-700 leading-relaxed">
          Think of it as a deep cleanse for your carpets—restoring freshness,
          beauty, and hygiene while giving you peace of mind.
        </p>
      </div>

      {/* Why Choose Us */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-xl font-bold mb-4">Why Choose Us?</h2>
          <ul className="space-y-3 text-gray-700">
            {[
              "Safe and eco-friendly steam cleaning technology",
              "Removes deep dirt, allergens, and bacteria",
              "Effective treatment for stains and odors",
              "Gentle on carpet fibers while providing a deep clean",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <FaCheckCircle className="text-[#4977E5] mt-1" /> {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <img
            src={carpetsteam}
            alt="Carpet Cleaning Room"
            className="rounded-lg shadow-md w-full object-cover"
          />
        </div>
      </div>

      {/* Before vs After */}
      <div className="max-w-5xl mx-auto px-6 py-12 text-center">
        <h2 className="text-xl font-bold mb-6">Before VS After</h2>
        <div className="relative">
          <img
            src={carpetsteamcleaningbeforeafter}
            alt="Carpet Before and After Cleaning"
            className="rounded-lg shadow-md w-full object-cover"
          />
          <div className="absolute left-2 top-2 bg-black bg-opacity-50 text-white text-sm px-3 py-1 rounded">
            Before Our Services
          </div>
          <div className="absolute right-2 top-2 bg-black bg-opacity-50 text-white text-sm px-3 py-1 rounded">
            After Our Services
          </div>
        </div>
      </div>

      {/* How We Work & What We Clean */}
      <div className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 text-center">
          {/* How We Work */}
          <div className="mx-auto max-w-md">
            <h2 className="text-xl font-bold mb-6 text-gray-800">How We Work ?</h2>
            <ol className="space-y-6 text-left">
              {[
                { step: "1", title: "Inspection", desc: "We check carpet type & stains." },
                { step: "2", title: "Vacuuming", desc: "Remove surface dust, dirt & debris." },
                { step: "3", title: "Pre-treatment & Spot Removal", desc: "Apply solutions for stubborn stains." },
                { step: "4", title: "Steam Cleaning & Extraction", desc: "Deep clean using hot water extraction." },
                { step: "5", title: "Drying & Grooming", desc: "Quick dry process & carpet grooming." },
              ].map((item) => (
                <li key={item.step} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#4977E5] text-white font-bold">
                      {item.step}
                    </div>
                  </div>
                  <div>
                    <strong className="text-gray-800">{item.title}</strong>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* What We Clean */}
          <div className="mx-auto max-w-md">
            <h2 className="text-xl font-bold mb-6 text-gray-800">What We Clean ?</h2>
            <ul className="space-y-2 text-left text-gray-700">
              {[
                "Residential Carpets",
                "Office & Commercial Carpets",
                "Rugs (all sizes & types)",
                "Hallway & Stair Carpets",
                "Event & Exhibition Carpets",
                "Hotel & Restaurant Carpets",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <FaCheckCircle className="text-[#4977E5] mt-1" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ✅ New Sections Start Here */}

      {/* Image Gallery Section */}
<div className="max-w-6xl mx-auto px-6 py-16">
  <h2 className="text-2xl font-bold text-center mb-10">Our Work Gallery</h2>
  <div className="grid md:grid-cols-3 gap-6">
    {[vacum, carpetsteamcleaning, cleancouch].map((img, i) => (
      <div
        key={i}
        className="rounded-2xl shadow-lg overflow-hidden aspect-square"
      >
        <img
          src={img}
          alt={`Carpet Cleaning Work ${i + 1}`}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
    ))}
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
      <div className="bg-[#4977E5] text-white py-16 px-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Ready to Refresh Your Carpets?</h2>
        <p className="mb-6">Book our professional carpet steam cleaning service today!</p>
        <button className="bg-white text-[#4977E5] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
          Get a Free Quote
        </button>
      </div>
    </div>
  );
};

export default CarpetSteamCleaning;
