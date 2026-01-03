import React from 'react';

const Lifecycle_Fetch = () => {
  const forwardJourney = [
    { type: "UD", status: "Manifested", desc: "When forward shipment's soft data is API pushed/manually uploaded to HQ from client's system" },
    { type: "UD", status: "Not Picked", desc: "When Shipment is not physically Picked up from Client's Warehouse" },
    { type: "UD", status: "In Transit", desc: "When a forward consignment is in transit to its DC after physical pick up" },
    { type: "UD", status: "Pending", desc: "When a forward shipment has reached DC but not yet dispatched for delivery" },
    { type: "UD", status: "Dispatched", desc: "When a forward shipment is dispatched for delivery to end customer" },
    { type: "DL", status: "Delivered", desc: "When a forward shipment is accepted by the end customer" },
  ];

  const returnJourney = [
    { type: "RT", status: "In Transit", desc: "When forward shipment is converted in to Return shipment after unsuccessful delivery/client's instruction/adhoc requests or conditions's system" },
    { type: "RT", status: "Pending", desc: "When a shipment has reached DC nearest to Origin center." },
    { type: "RT", status: "Dispatched", desc: "When a shipment has reached DC nearest to Origin center and dispatched for delivery" },
    { type: "DL", status: "RTO", desc: "When a forward shipment is returned to Origin" },
  ];

  const TableHeader = () => (
    <thead className="bg-slate-50 border-b border-slate-200">
      <tr>
        <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest w-1/6">Status Type</th>
        <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest w-1/4">Status</th>
        <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Description</th>
      </tr>
    </thead>
  );

  return (
    <div className="max-w-6xl mx-auto p-8 font-sans text-slate-700 bg-white">
      <header className="mb-10">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Package Lifecycle</h1>
        <p className="text-sm leading-relaxed text-slate-600 mb-4">
          This section outlines the package lifecycle for B2C shipments, detailing each stage of a shipment's journey within Delhivery's logistics network.
        </p>
        <p className="text-sm leading-relaxed text-slate-600 italic border-l-4 border-orange-400 pl-4 py-2 bg-orange-50/50">
          Picking up products from client warehouses and delivering them to end customer or back to the origin.
        </p>
      </header>

      {/* Forward Journey Section */}
      <section className="mb-12">
        <h3 className="text-xs font-bold text-orange-700 uppercase tracking-tighter mb-4">Forward Journey</h3>
        <div className="overflow-hidden border border-slate-200 rounded-md">
          <table className="w-full text-left border-collapse">
            <TableHeader />
            <tbody className="divide-y divide-slate-100">
              {forwardJourney.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-4 text-xs font-medium text-slate-500">{row.type}</td>
                  <td className="px-4 py-4 text-sm font-semibold text-slate-800">{row.status}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Return Journey Section */}
      <section className="mb-12">
        <h3 className="text-xs font-bold text-orange-700 uppercase tracking-tighter mb-4">
          Return Journey (Cancelled by client/seller or delivery failure)
        </h3>
        <div className="overflow-hidden border border-slate-200 rounded-md">
          <table className="w-full text-left border-collapse">
            <TableHeader />
            <tbody className="divide-y divide-slate-100">
              {returnJourney.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-4 text-xs font-medium text-slate-500">{row.type}</td>
                  <td className="px-4 py-4 text-sm font-semibold text-slate-800">{row.status}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Lifecycle_Fetch;