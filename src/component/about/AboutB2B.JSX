import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function AboutB2B() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8">

      {/* ================= HEADER ================= */}
      <div className="flex items-center gap-3 mb-10">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-gray-700 hover:text-black transition"
        >
          <ArrowLeft size={20} />
          <span className="font-medium">Back to Home</span>
        </button>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="max-w-6xl">

        {/* ---------- PINCODE SERVICEABILITY ---------- */}
        <Section
          title="PINCODE SERVICEABILITY"
          cards={[
            {
              title: "Pincode Serviceability",
              description:
                "Use this API to validate whether specific pincodes are serviceable by Delhivery.",
              onView: () => navigate("/b2b/pincode-serviceability"),
            },
          ]}
        />

        {/* ---------- FETCH WAYBILL ---------- */}
        <Section
          title="FETCH WAYBILL"
          cards={[
            {
              title: "Fetch Waybill",
              description:
                "Use this API to pre-fetch a bulk list of waybill numbers in advance.",
              onView: () => navigate("/b2b/fetch-waybill"),
            },
          ]}
        />

        {/* ---------- SHIPMENT MANAGEMENT ---------- */}
        <Section
          title="SHIPMENT MANAGEMENT"
          cards={[
            {
              title: "Create Shipment",
              description:
                "Create forward or reverse shipments using Delhivery B2B APIs.",
              onView: () => navigate("/b2b/create-shipment"),
            },
            {
              title: "Track Shipment",
              description:
                "Track shipment status and real-time movement details.",
              onView: () => navigate("/b2b/track-shipment"),
            },
          ]}
        />

      </div>
    </div>
  );
}

/* ================= REUSABLE SECTION ================= */

function Section({ title, cards }) {
  return (
    <div className="mb-16">
      <h2 className="text-sm font-semibold text-gray-700 tracking-wider mb-6">
        {title}
      </h2>

      <div className="flex gap-6 flex-wrap">
        {cards.map((card, index) => (
          <div
            key={index}
            className="w-[280px] bg-white border border-gray-200
                       rounded-xl p-6 shadow-sm
                       hover:shadow-md transition"
          >
            <h3 className="font-semibold text-gray-900 mb-3">
              {card.title}
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              {card.description}
            </p>

            <button
              onClick={card.onView}
              className="w-full bg-indigo-50 text-indigo-600
                         py-2 rounded-lg text-sm font-medium
                         hover:bg-indigo-100 transition"
            >
              View
            </button>
          </div>
        ))}
      </div>

      <hr className="mt-10 border-gray-200" />
    </div>
  );
}

export default AboutB2B;
