import React from 'react';

const Shipment_Fetch = () => {
  const parameters = [
    { name: "name", type: "string", mandatory: "True", desc: "Name of the consignee" },
    { name: "order", type: "string", mandatory: "True", desc: "Order ID (must be unique for each new order)" },
    { name: "phone", type: "list", mandatory: "True", desc: "Consignee phone number" },
    { name: "add", type: "string", mandatory: "True", desc: "Address of the consignee" },
    { name: "pin", type: "integer", mandatory: "True", desc: "Pincode of the consignee" },
    { name: "address_type", type: "string", mandatory: "False", desc: "Address type (home/office)" },
    { name: "ewbn", type: "string", mandatory: "False", desc: "E-waybill number (required for packages ≥ 50k)" },
    { name: "hsn_code", type: "string", mandatory: "False", desc: "HSN Code for e-waybill; multiple codes can be passed if quantity > 1" },
    { name: "shipping_mode", type: "string", mandatory: "False", desc: "Shipping mode (Surface/Express)" },
    { name: "seller_inv", type: "string", mandatory: "False", desc: "Seller invoice" },
    { name: "city", type: "string", mandatory: "False", desc: "City of the consignee" },
    { name: "weight", type: "float", mandatory: "False", desc: "Weight of the shipment (gms)" },
  ];

  return (
    <div className="max-w-5xl mx-auto p-8 font-sans text-slate-700 bg-white">
      {/* Header Section */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-[#1e293b] mb-4">Shipment Creation</h2>
        <p className="text-sm text-slate-600 mb-6">
          This API is used to generate a B2C shipment in the Delhivery system. The order creation process is consistent across forward, reverse, and replacement flows, primarily differing in the <code>payment_mode</code> key.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-bold text-sm mb-2 text-slate-800">Shipment Types</h4>
            <ul className="text-sm space-y-1 text-slate-600">
              <li>• <strong>Single Piece:</strong> One waybill for one package containing multiple items.</li>
              <li>• <strong>Multi Piece (MPS):</strong> Multiple boxes in one order, each with its own waybill.</li>
            </ul>
          </div>
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-amber-900">
            <h4 className="font-bold text-sm mb-2">Technical Constraints</h4>
            <p className="text-xs leading-relaxed">
              The raw JSON body does not accept special characters: <strong>&, #, %, ", '</strong>. Use URL-encoded payloads instead.
            </p>
          </div>
        </div>
      </section>

      {/* RVP and REPL Logic Section */}
      <section className="mb-12 space-y-6">
        <div className="border-l-4 border-blue-500 pl-6">
          <h3 className="text-lg font-bold text-slate-800">Key Changes for RVP (Reverse Pickup)</h3>
          <p className="text-sm text-slate-600 mt-1">
            Set <code>payment_mode</code> to <strong>"Pickup"</strong>. In this mode, customer info acts as the pickup location, while <code>return_add</code> defines the drop/delivery address.
          </p>
        </div>

        <div className="border-l-4 border-purple-500 pl-6">
          <h3 className="text-lg font-bold text-slate-800">Key Changes for REPL (Replacement)</h3>
          <p className="text-sm text-slate-600 mt-1">
            Set <code>payment_mode</code> to <strong>"REPL"</strong>. A single waybill manages the entire exchange journey. After successful exchange, the customer address acts as the location and return address becomes the final delivery address.
          </p>
        </div>
      </section>

      {/* Parameters Table */}
      <section>
        <h3 className="text-lg font-bold text-slate-800 mb-4 uppercase tracking-tight">Parameters</h3>
        <div className="overflow-hidden border border-slate-200 rounded-lg shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Parameters</th>
                <th className="px-6 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Mandatory</th>
                <th className="px-6 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {parameters.map((param, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <code className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded border border-indigo-100">
                      {param.name}
                    </code>
                    <span className="block text-[10px] text-slate-400 mt-1 font-mono italic">{param.type}</span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-600">{param.mandatory}</td>
                  <td className="px-6 py-4 text-sm text-slate-600 leading-relaxed">{param.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Shipment_Fetch;