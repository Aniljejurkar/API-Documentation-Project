import React from 'react';

const pincode_Fetch = ({ data }) => (
  <div className="overflow-hidden border border-slate-200 rounded-lg my-4">
    <table className="w-full text-left border-collapse">
      <thead className="bg-slate-50 border-b border-slate-200">
        <tr>
          <th className="px-4 py-2 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Parameters</th>
          <th className="px-4 py-2 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Mandatory</th>
          <th className="px-4 py-2 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Description</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {data.map((item, idx) => (
          <tr key={idx}>
            <td className="px-4 py-3 text-sm font-mono text-blue-600 bg-slate-50/30">
              <span className="bg-slate-100 px-2 py-1 rounded border border-slate-200">{item.param}</span>
              <span className="ml-2 text-slate-400 font-sans italic text-xs">{item.type}</span>
            </td>
            <td className="px-4 py-3 text-sm text-slate-600">{item.mandatory}</td>
            <td className="px-4 py-3 text-sm text-slate-600 leading-relaxed">{item.desc}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const MetricsTable = ({ data }) => (
  <div className="overflow-hidden border border-slate-200 rounded-lg mt-4 mb-8">
    <table className="w-full text-left border-collapse">
      <thead className="bg-slate-50 border-b border-slate-200">
        <tr>
          <th className="px-4 py-2 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Metrics</th>
          <th className="px-4 py-2 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Value</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {data.map((item, idx) => (
          <tr key={idx}>
            <td className="px-4 py-3 text-sm font-medium text-slate-700">
              {item.metric} <span className="text-[10px] text-slate-400 uppercase ml-1">(Production)</span>
            </td>
            <td className="px-4 py-3 text-sm text-slate-600 font-mono">{item.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const PincodeServiceability = () => {
  return (
    <div className="max-w-5xl mx-auto p-8 font-sans text-slate-700 bg-white">
      {/* Standard Pincode Serviceability */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">B2C Pincode Serviceability</h2>
        <p className="text-sm text-slate-500 mb-6">This API provides the serviceability of the consignee's pin code.</p>
        
        <ul className="list-disc ml-5 space-y-2 text-sm text-slate-600 mb-8">
          <li>Provides visibility on whether a Pincode is serviceable or not.</li>
          <li>If a Pincode is serviceable, only then order creation or further APIs should be used.</li>
          <li>An empty list response indicates the pincode is non-serviceable (NSZ).</li>
          <li>If <code>filter_code</code> is not passed, the API returns both serviceable and embargoed pincodes.</li>
          <li>Remark "Embargo" indicates temporary NSZ, while a blank remark means serviceable.</li>
        </ul>

        <h4 className="text-sm font-bold text-slate-800 uppercase tracking-tight">Parameters</h4>
        <ParameterTable data={[
          { param: "filter_codes", type: "Integer", mandatory: "False", desc: "Pincodes for which serviceability needs to be checked; pass one pincode at a time." }
        ]} />

        <h4 className="text-sm font-bold text-slate-800 uppercase tracking-tight mt-6">Rate Limit and Latency</h4>
        <MetricsTable data={[
          { metric: "Average Latency", value: "86.02ms" },
          { metric: "P99 Latency", value: "98.22ms" },
          { metric: "Rate Limit (Requests/5 Minute/IP)", value: "4500" }
        ]} />
      </section>

      <hr className="border-slate-100 mb-16" />

      {/* Heavy Product Type Pincode Serviceability */}
      <section>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Heavy Product Type Pincode Serviceability API</h2>
        <p className="text-sm text-slate-500 mb-6">This API provides the serviceability of the pincode for heavy shipments.</p>
        
        <div className="space-y-2 text-sm text-slate-600 mb-8">
          <p>• Used to validate pincodes for clients with product type "Heavy" in Delhivery's network.</p>
          <p>• "NSZ" response means the PIN code is not serviceable.</p>
          <p>• <code>payment_type</code> in the response indicates serviceability for that specific payment mode.</p>
        </div>

        <h4 className="text-sm font-bold text-slate-800 uppercase tracking-tight">Parameters</h4>
        <ParameterTable data={[
          { param: "pincode", type: "Integer", mandatory: "True", desc: "Pincode for which serviceability needs to be checked; pass one pincode at a time." },
          { param: "product_type", type: "Varchar", mandatory: "True", desc: "Product_type stands for the Product Type of the account; pass Heavy." }
        ]} />

        <h4 className="text-sm font-bold text-slate-800 uppercase tracking-tight mt-6">Rate Limit and Latency</h4>
        <MetricsTable data={[
          { metric: "Average Latency", value: "75.89ms" },
          { metric: "P99 Latency", value: "77.77ms" },
          { metric: "Rate Limit (Requests/5 Minute/IP)", value: "3000" }
        ]} />
      </section>
    </div>
  );
};

export default pincode_Fetch;