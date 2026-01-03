import { Package } from 'lucide-react';
import React from 'react';

/**
 * Delhivery B2C API Documentation Component
 * Recreates the UI and content from the provided documentation images.
 */
const Package_Fetch = () => {
  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 font-sans text-slate-700 bg-white selection:bg-blue-100">
      
      {/* 1. OVERVIEW SECTION */}
      <section id="overview" className="mb-16">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Overview</h1>
        <p className="text-lg text-slate-500 mb-8 pb-4 border-b">
          This section provides an overview of the Delhivery B2C API, enabling seamless integration for business-to-consumer logistics solutions.
        </p>
        
        <div className="space-y-6">
          <p>Welcome to the Delhivery B2C Transportation API Documentation!</p>
          <p>Our API suite is designed to provide businesses with reliable, efficient logistics solutions for consumer deliveries. With our APIs, you can integrate directly with Delhivery's platform to manage your entire shipping process—from order placement to delivery.</p>

          <h2 className="text-2xl font-bold text-slate-800">Delhivery Transportation Process Overview</h2>
          <p>Our logistics process for B2C shipments includes First-mile pickup, Mid-Mile connectivity, and Last-mile delivery:</p>
          <ul className="list-disc ml-6 space-y-3">
            <li><strong>First-Mile Pickup:</strong> We collect shipments from your warehouse or designated location, ensuring timely pickups to initiate the delivery process.</li>
            <li><strong>Mid-Mile Connectivity:</strong> Shipments are transported through Delhivery's network to our distribution centers for sorting and consolidation, optimizing routes for cost-effective delivery.</li>
            <li><strong>Last-Mile Delivery:</strong> The shipment is delivered to the consumer's doorstep via our extensive delivery network, ensuring fast and secure delivery.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-800">Why Use Delhivery B2C APIs?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { id: 1, title: "Interoperability", desc: "Seamless data exchange between systems, regardless of the technology used." },
              { id: 2, title: "Efficiency", desc: "Automated processes that reduce manual work and improve overall efficiency." },
              { id: 3, title: "Scalability", desc: "Capable of handling increased shipment volumes without major infrastructure changes." },
              { id: 4, title: "Security", desc: "Strong authentication and data protection protocols for secure operations." }
            ].map((item) => (
              <div key={item.id} className="p-4 border border-slate-200 rounded-lg bg-slate-50">
                <span className="font-bold text-slate-900">({item.id}) {item.title}:</span> {item.desc}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. COMMON TERMINOLOGIES SECTION */}
      <section id="terminologies" className="mb-16">
        <h2 className="text-3xl font-bold text-slate-900 mb-6">Common Used Terminologies</h2>
        <div className="overflow-x-auto rounded-lg border border-slate-200 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs uppercase font-bold">
              <tr>
                <th className="px-6 py-4">Terminology</th>
                <th className="px-6 py-4">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { term: "Waybill", desc: "Waybill number refers to the tracking number which is unique for each physical box." },
                { term: "E-Waybill", desc: "Electronic document required in India for movement of goods under GST, required for shipments having invoice value >50k." },
                { term: "API token", desc: "Authentication token to authenticate the API requests. For B2C, this is a static token." },
                { term: "POD", desc: "Proof of Delivery. It can be a signature, image, or other form of proof." },
                { term: "MPS", desc: "Multi-Piece Shipment." }
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-semibold text-slate-800">{row.term}</td>
                  <td className="px-6 py-4 text-slate-600">{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. STEPS OF INTEGRATION */}
      <section id="integration" className="mb-16">
        <h2 className="text-3xl font-bold text-slate-900 mb-6">Steps of Integration for B2C Shipments</h2>
        <div className="space-y-4">
          {[
            { step: 1, title: "API Keys", desc: "Obtain your API key from your Delhivery POC or by logging into One Panel. Navigate to Settings > API Setup." },
            { step: 2, title: "Fetch Waybill", desc: "Use the Bulk Waybill API to fetch waybill numbers in advance." },
            { step: 6, title: "Shipment Creation", desc: "Create the shipments using the Shipment Creation API." },
            { step: 10, title: "Shipment Tracking", desc: "Track the shipment statuses using the Track API." }
          ].map((item) => (
            <div key={item.step} className="flex gap-4 p-5 border border-slate-200 rounded-lg bg-slate-50 items-start">
              <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-slate-800 text-white rounded-full font-bold text-sm">
                {item.step}
              </span>
              <div>
                <h3 className="font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. PACKAGE LIFECYCLE SECTION */}
      <section id="lifecycle" className="mb-16">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Package Lifecycle</h2>
        <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mb-8">
          <p className="text-amber-900 font-medium italic">Journey: Picking up products from client warehouses and delivering them to end customer or back to the origin.</p>
        </div>
        
        <div className="overflow-x-auto rounded-lg border border-slate-200 mb-8">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b font-bold text-slate-500 uppercase text-xs">
              <tr>
                <th className="px-4 py-3">Status Type</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="px-4 py-3 font-mono">UD</td><td className="px-4 py-3 font-semibold text-blue-600">Manifested</td><td className="px-4 py-3">When forward shipment's soft data is API pushed/manually uploaded to HQ from client's system.</td></tr>
              <tr><td className="px-4 py-3 font-mono">UD</td><td className="px-4 py-3 font-semibold text-blue-600">In Transit</td><td className="px-4 py-3">When a forward consignment is in transit to its DC after physical pick up.</td></tr>
              <tr><td className="px-4 py-3 font-mono">DL</td><td className="px-4 py-3 font-semibold text-green-600">Delivered</td><td className="px-4 py-3">When a forward shipment is accepted by the end customer.</td></tr>
              <tr><td className="px-4 py-3 font-mono">DL</td><td className="px-4 py-3 font-semibold text-red-600">RTO</td><td className="px-4 py-3">When a forward shipment is returned to Origin.</td></tr>
            </tbody>
          </table>
        </div>

        <div className="flex justify-center p-6 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                   </div>
      </section>

      {/* 5. NDR API SECTION */}
      <section id="ndr-api" className="mb-16 pt-10 border-t border-slate-200">
        <h2 className="text-3xl font-bold text-slate-900 mb-2 uppercase tracking-tight">NDR API</h2>
        <p className="mb-6 italic">This API allows to take the action on the NDR shipments.</p>
        
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-10">
          <h3 className="font-bold mb-4 border-b border-slate-200 pb-2">Key Considerations</h3>
          <ul className="list-disc ml-6 space-y-2 text-sm text-slate-600">
            <li>NDR API is an asynchronous API, which provides the UPL ID in the Response.</li>
            <li>Currently 2 actions allowed: <strong>RE-ATTEMPT</strong> and <strong>PICKUP_RESCHEDULE</strong>.</li>
            <li>RE-ATTEMPT: Apply late in evening (after 9 PM). Attempt count should be 1 or 2.</li>
          </ul>
        </div>

        <h3 className="font-bold mb-4">Performance Metrics (Production)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="p-4 border border-slate-200 rounded-lg shadow-sm">
            <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">NDR API</h4>
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-sm">Average Latency</span>
              <span className="font-mono font-bold text-blue-600">93.77ms</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-sm">P99 Latency</span>
              <span className="font-mono font-bold text-blue-600">126.38s</span>
            </div>
          </div>
          <div className="p-4 border border-slate-200 rounded-lg shadow-sm">
            <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">GET NDR Status</h4>
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-sm">Average Latency</span>
              <span className="font-mono font-bold text-green-600">75.03ms</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-sm">P99 Latency</span>
              <span className="font-mono font-bold text-green-600">88.03s</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DOWNLOAD DOCUMENT API SECTION */}
      <section id="download-api" className="mb-16 pt-10 border-t border-slate-200">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Download Document API</h2>
        <p className="mb-6 text-slate-600 font-medium">This API allows fetching documents associated with B2C orders.</p>
        
        <div className="mb-8">
          <p className="font-bold text-sm text-slate-500 uppercase mb-3">Allowed Document Types:</p>
          <div className="flex flex-wrap gap-2">
            {["SIGNATURE_URL", "RVP_QC_IMAGE", "EPOD", "SELLER_RETURN_IMAGE"].map(type => (
              <span key={type} className="bg-slate-100 px-3 py-1 rounded-full border border-slate-200 font-mono text-xs text-slate-700">
                {type}
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b text-xs font-bold text-slate-500 uppercase">
              <tr>
                <th className="px-6 py-4">Parameters</th>
                <th className="px-6 py-4">Mandatory</th>
                <th className="px-6 py-4">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-6 py-4">
                  <span className="bg-slate-100 text-pink-600 px-2 py-1 rounded font-mono text-sm border border-pink-100">doc_type</span>
                  <span className="text-slate-400 italic text-xs ml-2">Varchar</span>
                </td>
                <td className="px-6 py-4 text-sm font-semibold">True</td>
                <td className="px-6 py-4 text-sm text-slate-600">The type of document to fetch (e.g., SIGNATURE_URL, EPOD).</td>
              </tr>
              <tr>
                <td className="px-6 py-4">
                  <span className="bg-slate-100 text-pink-600 px-2 py-1 rounded font-mono text-sm border border-pink-100">waybill</span>
                  <span className="text-slate-400 italic text-xs ml-2">integer</span>
                </td>
                <td className="px-6 py-4 text-sm font-semibold">True</td>
                <td className="px-6 py-4 text-sm text-slate-600">Delhivery waybill number.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
};

export default Package_Fetch;