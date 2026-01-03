import { Link } from "react-router-dom";
import home from "../../assets/home.svg";

import logo1 from "../../assets/logo1.svg";
import logo2 from "../../assets/logo2.svg";
import logo3 from "../../assets/logo3.svg";
import logo4 from "../../assets/logo4.svg";
import logo5 from "../../assets/logo5.svg";
import logo6 from "../../assets/logo6.svg";
import logo7 from "../../assets/logo7.svg";
import logo8 from "../../assets/logo8.svg";
import logo9 from "../../assets/logo9.svg";
import logo10 from "../../assets/logo10.svg";
import logo11 from "../../assets/logo11.svg";

export default function Home() {

  const trustedLogos = [
    logo1,
    logo2,
    logo3,
    logo4,
    logo5,
    logo6,
     logo7,
    logo8,
    logo9,
    logo10,
    logo11,
    
  ];

  return (
    <section className="min-h-screen bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">

        {/* ================= HERO ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* ================= LEFT CONTENT ================= */}
          <div>
            {/* Brand */}
            <div className="flex items-center gap-3 mb-10">
              <div className="bg-black text-white px-5 py-2 rounded-lg font-bold text-lg tracking-wide">
                DELHIVERY
              </div>
              <span className="text-gray-500 font-medium">
                API Platform
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-[42px] md:text-[52px] lg:text-[56px]
                           font-bold text-gray-900 leading-tight">
              Delhivery API
              <br />
              <span className="text-gray-700">
                Integration Platform
              </span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 max-w-xl">
              Seamless logistics integration for modern businesses
            </p>

            {/* ================= API CARDS ================= */}
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">

              {/* ----------- B2C CARD ----------- */}
              <div className="bg-white rounded-2xl shadow-md border border-gray-100
                              p-8 flex flex-col h-full
                              hover:shadow-xl transition-all duration-300">

                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Try Our B2C APIs
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                  Delhivery’s B2C APIs provide seamless integration for
                  business-to-consumer logistics needs, including shipment
                  creation, QC-based reverse pickups, exchange orders,
                  serviceability, shipping labels, and real-time tracking.
                </p>

                <Link
                  to="/b2c-documentation"
                  className="mt-8 inline-flex items-center justify-center
                             bg-black text-white px-6 py-3 rounded-lg
                             text-sm font-medium hover:bg-gray-900 transition"
                >
                  See B2C Documentation
                </Link>
              </div>

              {/* ----------- B2B CARD ----------- */}
              <div className="bg-white rounded-2xl shadow-md border border-gray-100
                              p-8 flex flex-col h-full
                              hover:shadow-xl transition-all duration-300">

                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Try Our B2B APIs
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                  Delhivery’s B2B APIs support enterprise logistics, including
                  LTL cargo shipping, rate calculation, serviceability,
                  scheduled pickups, shipping labels, real-time tracking,
                  and POD integrations.
                </p>

                <Link
                  to="/b2b-documentation"
                  className="mt-8 inline-flex items-center justify-center
                             bg-black text-white px-6 py-3 rounded-lg
                             text-sm font-medium hover:bg-gray-900 transition"
                >
                  See B2B Documentation
                </Link>
              </div>
            </div>
          </div>

          {/* ================= RIGHT IMAGE ================= */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -top-10 -left-10 w-32 h-32
                            bg-blue-100 rounded-3xl opacity-70"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40
                            bg-indigo-100 rounded-3xl opacity-70"></div>

            <div className="relative bg-white rounded-3xl shadow-xl
                            border border-gray-100 p-10 max-w-lg">
              <img
                src={home}
                alt="Delhivery API Illustration"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>

        {/* ================= TRUSTED BY ================= */}
{/* ================= TRUSTED BY ================= */}
<div className="mt-32">
  <h3 className="text-center text-xl font-semibold text-gray-800 mb-14">
    Trusted by
  </h3>

  <div className="flex flex-col gap-14">

    {/* -------- ROW 1 -------- */}
    <div className="flex justify-center gap-16">
      {trustedLogos.slice(0, 6).map((logo, index) => (
        <div
          key={index}
          className="flex items-center justify-center
                     w-[140px] h-[60px]
                     grayscale opacity-80
                     hover:grayscale-0 hover:opacity-100
                     transition-all duration-300"
        >
          <img
            src={logo}
            alt={`Trusted brand ${index + 1}`}
            className="max-h-full max-w-full object-contain"
          />
        </div>
      ))}
    </div>

    {/* -------- ROW 2 -------- */}
    <div className="flex justify-center gap-16">
      {trustedLogos.slice(6).map((logo, index) => (
        <div
          key={index}
          className="flex items-center justify-center
                     w-[140px] h-[60px]
                     grayscale opacity-80
                     hover:grayscale-0 hover:opacity-100
                     transition-all duration-300"
        >
          <img
            src={logo}
            alt={`Trusted brand ${index + 7}`}
            className="max-h-full max-w-full object-contain"
          />
        </div>
      ))}
    </div>

  </div>
</div>

      </div>
    </section>
  );
}
