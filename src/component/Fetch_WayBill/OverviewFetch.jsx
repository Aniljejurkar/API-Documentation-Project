import React from 'react';
import Overview from '../pincodeservices/Overview';

const OverviewFetch = () => {
  return (
    <div className="max-w-5xl mx-auto p-8 font-sans text-slate-700 bg-white leading-relaxed">
      
      {/* SECTION: OVERVIEW */}
      <section className="mb-16">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Overview</h1>
        <p className="text-lg mb-6 border-b pb-4">
          This section provides an overview of the Delhivery B2C API, enabling seamless integration for business-to-consumer logistics solutions.
        </p>

        <div className="space-y-6">
          <p>Welcome to the Delhivery B2C Transportation API Documentation!</p>
          <p>Our API suite is designed to provide businesses with reliable, efficient logistics solutions for consumer deliveries. With our APIs, you can integrate directly with Delhivery's platform to manage your entire shipping process—from order placement to delivery.</p>

          <h2 className="text-xl font-bold text-slate-800">Delhivery Transportation Process Overview</h2>
          <p>Our logistics process for B2C shipments includes First-mile pickup, Mid-Mile connectivity, and Last-mile delivery:</p>
          <ul className="list-disc ml-6 space-y-3">
            <li><strong>First-Mile Pickup:</strong> We collect shipments from your warehouse or designated location, ensuring timely pickups to initiate the delivery process.</li>
            <li><strong>Mid-Mile Connectivity:</strong> Shipments are transported through Delhivery's network to our distribution centers for sorting and consolidation, optimizing routes for cost-effective delivery.</li>
            <li><strong>Last-Mile Delivery:</strong> The shipment is delivered to the consumer's doorstep via our extensive delivery network, ensuring fast and secure delivery.</li>
          </ul>

          <h2 className="text-xl font-bold text-slate-800">Who Can Use The APIs?</h2>
          <p>These APIs are tailored for e-commerce platforms, retailers, and businesses that need efficient and automated management of consumer deliveries. They are ideal for businesses handling high volumes of shipments across various regions.</p>

          <h2 className="text-xl font-bold text-slate-800">Why Use Delhivery B2C APIs?</h2>
          <div className="grid grid-cols-1 gap-2 ml-4">
            {[
              { id: 1, label: "Interoperability", desc: "Seamless data exchange between systems, regardless of the technology used." },
              { id: 2, label: "Efficiency", desc: "Automated processes that reduce manual work and improve overall efficiency." },
              { id: 3, label: "Scalability", desc: "Capable of handling increased shipment volumes without major infrastructure changes." },
              { id: 4, label: "Flexibility", desc: "Easily adaptable to changing business needs and processes." },
              { id: 5, label: "Cost-Effectiveness", desc: "Reduced development costs through reusable services." },
              { id: 6, label: "Security", desc: "Strong authentication and data protection protocols for secure operations." },
              { id: 7, label: "End-to-End Solutions", desc: "Coverage of the entire logistics journey, from pickup to delivery." }
            ].map((item) => (
              <p key={item.id}>
                ({item.id}) <strong>{item.label}:</strong> {item.desc}
              </p>
            ))}
          </div>
        </div>
      </section>

      <hr className="my-12 border-slate-200" />

      {/* SECTION: NDR API */}
      <section className="mb-16">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">NDR API</h1>
        <p className="mb-8">This API allows to take the action on the NDR shipments.</p>

        <ul className="list-disc ml-6 space-y-3 mb-8">
          <li>NDR API is an asynchronous API, which provides the UPL ID in the Response.</li>
          <li>The UPL ID is further used in the GET NDR Status API to get the status of the UPL ID for which the NDR action was taken.</li>
          <li>Currently 2 actions are allowed in the NDR API:
            <ul className="list-disc ml-8 mt-2 font-semibold">
              <li>RE-ATTEMPT</li>
              <li>PICKUP_RESCHEDULE</li>
            </ul>
          </li>
        </ul>

        <h2 className="text-xl font-bold text-slate-800 mb-4">Key considerations for using the NDR API:</h2>
        
        <div className="space-y-6 mb-10">
          <div>
            <h3 className="font-bold border-b w-fit mb-2">1. For RE-ATTEMPT:</h3>
            <ul className="list-disc ml-6 space-y-2">
              <li>RE-ATTEMPT action can be applied to an AWB if its current NSL code is in the following list: ["EOD-74", "EOD-15", "EOD-104", "EOD-43", "EOD-86", "EOD-11", "EOD-69", "EOD-6"].</li>
              <li>It is recommended to apply "RE-ATTEMPT" late in the evening (after 9 PM) to ensure all NDR AWBs are back in the facility and all dispatches are closed.</li>
              <li>Always verify the current NSL of the AWB while applying NDR.</li>
              <li>The attempt count for the shipment should be either 1 or 2.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold border-b w-fit mb-2">2. FOR PICKUP_RESCHEDULE:</h3>
            <p className="italic mb-2">This action can be applied to an AWB if it fulfills below conditions:</p>
            <ul className="list-disc ml-6 space-y-2">
              <li>If the AWB current NSL code is in the below list ["EOD-777", "EOD-21"], the shipment status is marked as Cancelled.
                <br /><span className="text-sm font-semibold text-slate-500 ml-4">Note: Shipment should be Non OTP Cancelled.</span>
              </li>
              <li>Apply "PICKUP_RESCHEDULE" after 9 PM to ensure that all open dispatches in the facility are closed by that time.</li>
              <li>The attempt count for the shipment should be either 1 or 2.</li>
            </ul>
          </div>
        </div>

        {/* PARAMETERS TABLE */}
        <h2 className="text-xl font-bold text-slate-800 mb-4">Parameters</h2>
        <div className="border border-slate-200 rounded overflow-hidden mb-12">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[11px] font-bold border-b">
              <tr>
                <th className="px-6 py-3">Parameters</th>
                <th className="px-6 py-3">Mandatory</th>
                <th className="px-6 py-3">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-6 py-6"><span className="bg-slate-100 px-2 py-1 rounded font-mono border text-slate-600">waybill</span> <span className="text-slate-400 italic ml-1">string</span></td>
                <td className="px-6 py-6">True</td>
                <td className="px-6 py-6 text-slate-600 font-medium">Waybill for which NDR needs to be applied</td>
              </tr>
              <tr>
                <td className="px-6 py-6"><span className="bg-slate-100 px-2 py-1 rounded font-mono border text-slate-600">act</span> <span className="text-slate-400 italic ml-1">string</span></td>
                <td className="px-6 py-6">True</td>
                <td className="px-6 py-6 text-slate-600 font-medium">Action needs to be passed here, RE-ATTEMPT, PICKUP_RESCHEDULE</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* LATENCY TABLE */}
        <h2 className="text-xl font-bold text-slate-800 mb-4">Rate Limit and Latency</h2>
        <div className="border border-slate-200 rounded overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[11px] font-bold border-b">
              <tr>
                <th className="px-6 py-3">Metrics</th>
                <th className="px-6 py-3">Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-6 py-4">Average Latency <span className="text-[10px] text-slate-400 uppercase">(Production)</span></td>
                <td className="px-6 py-4">93.77ms</td>
              </tr>
              <tr>
                <td className="px-6 py-4">P99 Latency <span className="text-[10px] text-slate-400 uppercase">(Production)</span></td>
                <td className="px-6 py-4">126.38s</td>
              </tr>
              <tr>
                <td className="px-6 py-4">Rate Limit <span className="text-[10px] text-slate-400 uppercase">(Requests/5 Minute/IP) (Production)</span></td>
                <td className="px-6 py-4 text-slate-600">NA</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* GET NDR STATUS API SECTION */}
      <section>
        <h1 className="text-3xl font-bold text-slate-900 mb-4 border-t pt-12 uppercase tracking-tight">GET NDR STATUS API</h1>
        <ul className="list-disc ml-6 mb-8">
          <li>This API is used to get the status of the request_id(i.e UPL ID) received from the NDR API</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-800 mb-4">Rate Limit and Latency</h2>
        <div className="border border-slate-200 rounded overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[11px] font-bold border-b">
              <tr>
                <th className="px-6 py-3">Metrics</th>
                <th className="px-6 py-3">Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-6 py-4 font-medium">Average Latency <span className="text-[10px] text-slate-400 uppercase">(Production)</span></td>
                <td className="px-6 py-4">75.03ms</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-medium">P99 Latency <span className="text-[10px] text-slate-400 uppercase">(Production)</span></td>
                <td className="px-6 py-4">88.03s</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
};

export default OverviewFetch;