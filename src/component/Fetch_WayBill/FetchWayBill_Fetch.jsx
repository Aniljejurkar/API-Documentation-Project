import React from "react";

/* ✅ FIX 1: Correct name */
const MetricRow = ({ metric, value }) => (
  <tr className="hover:bg-slate-50 transition-colors">
    <td className="px-6 py-4 text-sm font-medium text-slate-700">
      {metric}
      <span className="text-[10px] text-slate-400 font-normal uppercase ml-1">
        (Production)
      </span>
    </td>
    <td className="px-6 py-4 text-sm text-slate-600 font-mono italic">
      {value}
    </td>
  </tr>
);

const WaybillParameterTable = ({ params }) => (
  <div className="overflow-hidden border border-slate-200 rounded-lg shadow-sm mb-6">
    <table className="w-full text-left border-collapse">
      <thead className="bg-slate-50 border-b border-slate-200">
        <tr>
          <th className="px-6 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Parameters
          </th>
          <th className="px-6 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Mandatory
          </th>
          <th className="px-6 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Description
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {params.map((p, i) => (
          <tr key={i} className="hover:bg-slate-50/50">
            <td className="px-6 py-4">
              <code className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                {p.name}
              </code>
              <span className="block text-[10px] text-slate-400 mt-1 font-mono italic">
                {p.type}
              </span>
            </td>
            <td className="px-6 py-4 text-sm text-slate-600">
              {p.mandatory}
            </td>
            <td className="px-6 py-4 text-sm text-slate-600 leading-relaxed">
              {p.desc}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const FetchWaybill = () => {
  return (
    <div className="max-w-5xl mx-auto p-8 font-sans text-slate-700 bg-white">

      {/* BULK FETCH */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">
          Fetch WayBill
        </h2>

        <p className="text-sm text-slate-600 mb-6">
          This API is used to generate the bulk waybill list in advance.
        </p>

        <h3 className="text-sm font-bold mb-4">Parameters</h3>

        <WaybillParameterTable
          params={[
            {
              name: "count",
              type: "Integer",
              mandatory: "True",
              desc: "Number of waybills you want to fetch; max 10,000."
            }
          ]}
        />

        <h3 className="text-sm font-bold mb-4">Rate Limit and Latency</h3>

        <table className="w-full border rounded-lg">
          <tbody>
            <MetricRow metric="Average Latency" value="129.84ms" />
            <MetricRow metric="P99 Latency" value="154.02ms" />
            <MetricRow metric="Rate Limit (Requests/5 Minute/IP)" value="5" />
          </tbody>
        </table>
      </section>

      <hr className="my-16" />

      {/* SINGLE FETCH */}
      <section>
        <h2 className="text-2xl font-bold mb-4">
          Fetch Single WayBill API
        </h2>

        <WaybillParameterTable
          params={[
            {
              name: "token",
              type: "String",
              mandatory: "True",
              desc: "Pass the account token."
            }
          ]}
        />

        <h3 className="text-sm font-bold mb-4">Rate Limit and Latency</h3>

        <table className="w-full border rounded-lg">
          <tbody>
            <MetricRow metric="Average Latency" value="69.84ms" />
            <MetricRow metric="P99 Latency" value="94.02ms" />
            <MetricRow metric="Rate Limit (Requests/5 Minute/IP)" value="750" />
          </tbody>
        </table>
      </section>
    </div>
  );
};

/* ✅ FIX 2: Export the correct component */
export default FetchWaybill;
