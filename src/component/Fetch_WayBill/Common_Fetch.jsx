import React from 'react';

const Common_Fetch = () => {
  const terminologies = [
    { term: "Waybill", desc: "Waybill number refers to the tracking number which is unique for each physical box." },
    { term: "Master waybill", desc: "In the B2C MPS order, one waybill is considered a master waybill, and the remaining are considered child waybills." },
    { term: "E-Waybill", desc: "An E-waybill is an electronic document required in India for the movement of goods under GST, containing shipment details for tax compliance. This is required for shipments having invoice value >50k." },
    { term: "Pickup location", desc: "The pickup location is the client's warehouse location from where the shipments will be picked up by the Delhivery FE." },
    { term: "API token", desc: "The API token is an authentication token to authenticate the API requests. For B2C, this is a static token." },
    { term: "POD", desc: "A document or electronic confirmation that the consignee received the shipment. It can be a signature, image, or other form of proof." },
    { term: "MPS", desc: "Multi-Piece Shipment" },
    { term: "HQ Name", desc: "Delhivery Registered Account Name" },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 font-sans text-slate-800">
      {/* Header Section */}
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Common Used Terminologies</h2>
      <p className="text-sm text-slate-500 mb-6 pb-6 border-b border-slate-200">
        This section explains commonly used terminologies to help you navigate Delhivery's B2C API documentation with ease.
      </p>

      {/* Table Container */}
      <div className="overflow-hidden border border-slate-200 rounded-lg shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                Terminology
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                Description
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {terminologies.map((item, index) => (
              <tr key={index} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-slate-700 align-top w-1/4">
                  {item.term}
                </td>
                <td className="px-6 py-4 text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Common_Fetch;