import React from 'react';

const Steps_Fetch = () => {
  const steps = [
    { title: "API Keys", content: "Obtain your API key either from your Delhivery account point of contact (POC) or by logging into the One Panel. Navigate to: Settings > API Setup > Existing API Token > View/Copy" },
    { title: "Fetch Waybill", content: "Use the Bulk Waybill API to fetch waybill numbers in advance, required only where orders creation is required with pre-assigned waybills" },
    { title: "Serviceability and TAT", content: "Before creating shipments, check the serviceability of the pincode using the Pincode Serviceability API. Use the TAT API to get the estimated TAT between the origin and destination pincode pair." },
    { title: "Warehouse Setup", content: "Register your warehouse or pickup location using the Warehouse Creation API. For any updates, use the Warehouse Updation API." },
    { title: "Shipping Cost Calculation", content: "Get the estimated shipping charges using the Shipping Cost API." },
    { title: "Shipment Creation", content: "Create the shipments using the Shipment Creation API." },
    { title: "Shipment Update and Cancellation", content: "If needed, update shipment details using the Shipment Update API. To cancel the shipment, use the Shipment Cancellation API before the shipment is dispatched." },
    { title: "Pickup Request Creation", content: "Create a pickup request for the Delhivery operations team using the PUR Creation API." },
    { title: "Shipping Label Generation", content: "Generate a shipping label using the Shipping Label API." },
    { title: "Shipment Tracking", content: "Track the shipment statuses using the Track API." },
    { title: "Download Document", content: "Download the relevant documents using Document Download API, like POD's, QC images, etc" },
  ];

  return (
    <div className="max-w-4xl mx-auto p-8 font-sans text-slate-700 bg-white">
      {/* Header Section */}
      <header className="mb-10 border-b border-slate-100 pb-6">
        <h1 className="text-3xl font-bold text-[#1e293b] mb-3">Steps of Integration for B2C Shipments</h1>
        <p className="text-slate-500 text-lg">
          This guide outlines the steps to integrate with Delhivery's B2C API for efficient logistics management.
        </p>
      </header>

      {/* Steps List */}
      <div className="space-y-8">
        {steps.map((step, index) => (
          <div key={index} className="flex gap-6 group">
            {/* Number Circle */}
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 group-hover:border-blue-500 group-hover:bg-blue-50 transition-colors">
                <span className="text-slate-900 font-bold text-sm">{index + 1}</span>
              </div>
            </div>

            {/* Content */}
            <div className="pt-1">
              <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                {step.title}
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {/* Formatting specific API mentions in bold/code style if they appear */}
                {step.content.split(/(API)/).map((part, i) => 
                  part === "API" ? <span key={i} className="font-semibold text-slate-900">{part}</span> : part
                )}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Steps_Fetch;