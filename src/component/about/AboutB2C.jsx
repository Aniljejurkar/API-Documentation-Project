import React from "react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, MapPin, Ticket, Package, 
  RefreshCcw, XCircle, FileText, Search, 
  Calculator, Printer, Truck, Warehouse, 
  Edit 
} from "lucide-react";

const AboutB2C = () => {
  const navigate = useNavigate();

  // Data structure representing all 3 pages from your images
  const sections = [
    {
      title: "PINCODE SERVICEABILITY",
      cards: [
        {
          title: "Pincode Serviceability",
          description: "Use this API to validate whether specific Pincodes are serviceable by Delhivery",
          path:"/pincode-serviceability",
          icon: <MapPin size={22} />,
        },
      ],
    },
    {
      title: "FETCH WAYBILL",
      cards: [
        {
          title: "Fetch Waybill",
          description: "Use this API to pre-fetch a bulk list of waybill numbers in advance.",
          path: "/fetch-waybill",
          icon: <Ticket size={22} />,
        },
      ],
    },
    {
      title: "SHIPMENT MANAGEMENT",
      cards: [
        {
          title: "Shipment Manifestation API",
          description: "Use this API to manifest or create a B2C shipment",
          path: "/manifest-shipment",
          icon: <Package size={22} />,
        },
        {
          title: "Shipment Updation API",
          description: "Use this API to update the B2C shipment details.",
          path: "/update-shipment",
          icon: <RefreshCcw size={22} />,
        },
        {
          title: "Shipment Cancelation API",
          description: "Use this API to cancel a B2C shipment",
          path: "/cancel-shipment",
          icon: <XCircle size={22} />,
        },
        {
          title: "Ewaybill Management",
          description: "Use this API to update the e-waybill of a B2C shipment",
          path: "/ewaybill-management",
          icon: <FileText size={22} />,
        },
        {
          title: "Shipment Tracking API",
          description: "Use this API to track the status of a B2C shipment.",
          path: "/track-shipment",
          icon: <Search size={22} />,
        },
      ],
    },
    {
      title: "CALCULATE SHIPPING COST",
      cards: [
        {
          title: "Calculate Shipping Cost",
          description: "Use this API to calculate the Estimated Shipping cost of the shipment",
          path: "/calculate-cost",
          icon: <Calculator size={22} />,
        },
      ],
    },
    {
      title: "GENERATE SHIPPING LABEL",
      cards: [
        {
          title: "Generate Shipping Label",
          description: "Use this API to generate the shipping label of a B2C shipment.",
          path: "/shipping-label",
          icon: <Printer size={22} />,
        },
      ],
    },
    {
      title: "PICKUP REQUEST CREATION",
      cards: [
        {
          title: "Pickup Request Creation",
          description: "Use this API to create a pickup request in the Delhivery system to further collect the shipments.",
          path: "/pickup-request",
          icon: <Truck size={22} />,
        },
      ],
    },
    {
      title: "WAREHOUSE MANAGEMENT",
      cards: [
        {
          title: "Webhook Functionality",
          description: "Use this API to create a new warehouse for B2C operations.",
          path: "/warehouse-creation",
          icon: <Warehouse size={22} />,
        },
        {
          title: "Client Warehouse Updation",
          description: "Use this API to update existing warehouse details.",
          path: "/warehouse-updation",
          icon: <Edit size={22} />,
        },
         {
          title: "Client Warehouse Updation",
          description: "Use this API to update existing warehouse details.",
          path: "/warehouse-updation",
          icon: <Edit size={22} />,
        },
         {
          title: "Download Document API",
          description: "Use this API to fetch the documents associated with the B2C orders",
          path: "/warehouse-updation",
          icon: <Edit size={22} />,
        },
         {
          title: "RVP QC 3.0",
          description: "Use this API to create a reverse pickup shipment with mandatory doorstep quality checks",
          path: "/warehouse-updation",
          icon: <Edit size={22} />,
        },
         {
          title: "NDR API",
          description: "Use this API to take action on the NDR shipments.",
          path: "/warehouse-updation",
          icon: <Edit size={22} />,
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFF] px-6 py-8 md:px-16">
      {/* ================= BACK BUTTON ================= */}
      <div className="max-w-[1600px] mx-auto mb-10">
        <button
          onClick={() => navigate("/dashboard")}
          className="group flex items-center gap-3 text-[#4F5B76] hover:text-[#4F46E5] transition-all"
        >
          <div className="p-2 border border-gray-200 rounded-lg group-hover:bg-indigo-50 group-hover:border-indigo-200 transition-all shadow-sm">
            <ArrowLeft size={18} />
          </div>
          <span className="text-sm font-bold tracking-tight">Back to Home</span>
        </button>
      </div>

      {/* ================= CONTENT SECTIONS ================= */}
      <div className="max-w-[1600px] mx-auto space-y-16">
        {sections.map((section, sIdx) => (
          <div key={sIdx} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Section Heading */}
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-[13px] font-black text-[#1E293B] tracking-[0.15em] uppercase whitespace-nowrap">
                {section.title}
              </h2>
              <div className="h-[1px] w-full bg-gray-100"></div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
              {section.cards.map((card, cIdx) => (
                <div
                  key={cIdx}
                  onClick={() => navigate(card.path)} // Change to card.path for unique pages
                  className="group bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-indigo-400 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    {/* Icon Header */}
                    <div className="mb-5 p-3 bg-indigo-50 text-indigo-600 w-fit rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                      {card.icon}
                    </div>

                    <h3 className="text-[17px] font-bold text-[#1E293B] mb-3 group-hover:text-indigo-600 transition-colors">
                      {card.title}
                    </h3>

                    <p className="text-[13.5px] text-gray-500 leading-relaxed mb-6 line-clamp-3">
                      {card.description}
                    </p>
                  </div>

                  {/* View Button */}
                  <button
                    className="w-full bg-[#F0F4FF] text-[#4F46E5] py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all duration-300 shadow-sm"
                  >
                    View API
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutB2C;