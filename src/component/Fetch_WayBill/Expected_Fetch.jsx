import React from 'react';

const Expected_Fetch = () => {
  const parameters = [
    { name: "origin_pin", type: "String", mandatory: "True", desc: "The pin code of the shipment's origin location." },
    { name: "destination_pin", type: "String", mandatory: "True", desc: "The pin code of the shipment's destination location." },
    { name: "mot", type: "String", mandatory: "True", desc: "Mode of Transport: 'S' for Surface, 'E' for Express, 'N' for NDD (Next Day Delivery)." },
    { name: "pdt", type: "String", mandatory: "False", desc: "Product Type: 'B2B', 'B2C', or empty (defaults to B2C if not provided)." },
    { name: "expected_pickup_date", type: "String", mandatory: "False", desc: "Datetime when pickup will be done (YYYY-MM-DD HH:mm). The response will show an expected delivery date considering TAT and holidays." },
  ];

  return (
    <div className="max-w-5xl mx-auto p-8 font-sans text-slate-700 bg-white">
      {/* Header Section */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-[#1e293b] mb-4">Expected TAT API</h2>
        <p className="text-sm text-slate-600 mb-6">
          This API provides the estimated TAT (Turnaround Time) between the origin and destination pin code.
        </p>

        <ul className="space-y-3 text-sm text-slate-600 list-disc ml-5">
          <li>Lets you query for TAT by providing origin and destination PIN before an order is placed.</li>
          <li>TAT begins from the moment the shipment is handed over to Delhivery.</li>
          <li>The TAT provided is determined by current network performance and may vary based on persistent delays.</li>
          <li>Different lanes may have unique cutoffs, which can affect expected delivery times.</li>
          <li>If the expected delivery date falls on a holiday or Sunday, it will be adjusted to the next non-holiday.</li>
        </ul>
      </section>

      {/* Parameters Table */}
      <section className="mb-12">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Parameters</h3>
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
                    <code className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                      {param.name}
                    </code>
                    <span className="block text-[10px] text-slate-400 mt-1 font-mono italic">{param.type}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{param.mandatory}</td>
                  <td className="px-6 py-4 text-sm text-slate-600 leading-relaxed">{param.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Rate Limit and Latency Table */}
      <section>
        <h3 className="text-lg font-bold text-slate-800 mb-4">Rate Limit and Latency</h3>
        <div className="overflow-hidden border border-slate-200 rounded-lg shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Metrics</th>
                <th className="px-6 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-6 py-4 text-sm font-medium text-slate-700">Average Latency <span className="text-[10px] text-slate-400 font-normal uppercase ml-1">(Production)</span></td>
                <td className="px-6 py-4 text-sm text-slate-600 font-mono italic">158.41ms</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm font-medium text-slate-700">P99 Latency <span className="text-[10px] text-slate-400 font-normal uppercase ml-1">(Production)</span></td>
                <td className="px-6 py-4 text-sm text-slate-600 font-mono italic">366.49ms</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm font-medium text-slate-700">Rate Limit <span className="text-[10px] text-slate-400 font-normal uppercase ml-1">(Requests/5 Minute/IP)</span></td>
                <td className="px-6 py-4 text-sm text-slate-600 font-mono italic">750</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Expected_Fetch;