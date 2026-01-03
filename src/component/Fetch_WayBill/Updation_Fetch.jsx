import React, { useState } from 'react';

// --- Data Constants from Images ---

const Update_Fetch = [
  { term: "Waybill", desc: "Unique tracking number for each physical box." },
  { term: "Master waybill", desc: "The primary waybill in a Multi-Piece Shipment (MPS) order." },
  { term: "E-Waybill", desc: "Electronic GST document required in India for shipments >50k." },
  { term: "API token", desc: "Authentication token; static for B2C requests." },
  { term: "POD", desc: "Proof of Delivery (signature, image, etc.)." },
  { term: "MPS", desc: "Multi-Piece Shipment." }
];

const INTEGRATION_STEPS = [
  "Obtain API Keys", "Fetch Waybill", "Check Serviceability & TAT", 
  "Warehouse Setup", "Shipping Cost Calculation", "Shipment Creation", 
  "Update/Cancel", "Pickup Request", "Label Generation", 
  "Tracking", "Download Documents"
];

// --- Sub-Components ---

const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-8 border-b border-slate-200 pb-4">
    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{title}</h1>
    {subtitle && <p className="mt-2 text-slate-600 leading-relaxed">{subtitle}</p>}
  </div>
);

const ParamTable = ({ data }) => (
  <div className="my-6 overflow-hidden border border-slate-200 rounded-xl shadow-sm">
    <table className="w-full text-left text-sm">
      <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
        <tr>
          <th className="px-6 py-4">Parameter</th>
          <th className="px-6 py-4">Mandatory</th>
          <th className="px-6 py-4">Description</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {data.map((item, i) => (
          <tr key={i} className="hover:bg-slate-50/50">
            <td className="px-6 py-4 font-mono text-indigo-600 font-semibold">{item.name}</td>
            <td className={`px-6 py-4 font-medium ${item.mandatory === 'True' ? 'text-red-500' : 'text-slate-400'}`}>
              {item.mandatory}
            </td>
            <td className="px-6 py-4 text-slate-600">{item.desc}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// --- Main Documentation Component ---

export default function ApiDocs() {
  const [activeTab, setActiveTab] = useState('Introduction');

  const renderContent = () => {
    switch (activeTab) {
      case 'Introduction':
        return (
          <section className="animate-in fade-in duration-500">
            <SectionHeader 
              title="Common Used Terminologies" 
              subtitle="Glossary of key terms encountered in Delhivery's B2C Transportation API documentation." 
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TERMINOLOGIES.map((t, i) => (
                <div key={i} className="p-4 border border-slate-200 rounded-lg hover:border-indigo-300 transition-colors">
                  <h4 className="font-bold text-slate-800">{t.term}</h4>
                  <p className="text-sm text-slate-500 mt-1">{t.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-12">
              <h3 className="text-xl font-bold mb-4">Steps of Integration</h3>
              <div className="space-y-3">
                {INTEGRATION_STEPS.map((step, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </span>
                    <span className="text-slate-700 font-medium">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'Serviceability':
        return (
          <section className="animate-in slide-in-from-bottom-4 duration-500">
            <SectionHeader title="B2C Pincode Serviceability" subtitle="Provides visibility on whether a Pincode is serviceable or not." />
            <div className="bg-amber-50 border-l-4 border-amber-400 p-4 my-6 text-sm text-amber-800">
              <strong>Note:</strong> Remark "Embargo" indicates temporary Non-Serviceable Zone (NSZ).
            </div>
            <ParamTable data={[
              { name: "filter_codes", mandatory: "False", desc: "Integer. Pass one pincode at a time to check." }
            ]} />
            <div className="mt-8 p-6 bg-slate-900 rounded-xl text-slate-300">
              <h4 className="text-white font-bold mb-2">Rate Limit & Latency</h4>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div><p className="text-xs text-slate-500">AVG LATENCY</p><p className="text-lg font-mono text-green-400">86.02ms</p></div>
                <div><p className="text-xs text-slate-500">P99 LATENCY</p><p className="text-lg font-mono text-green-400">98.22ms</p></div>
                <div><p className="text-xs text-slate-500">RATE LIMIT</p><p className="text-lg font-mono text-green-400">4500/5m</p></div>
              </div>
            </div>
          </section>
        );

      case 'Shipment Creation':
        return (
          <section className="animate-in slide-in-from-bottom-4 duration-500">
            <SectionHeader title="Shipment Creation" subtitle="API used to generate B2C shipments. Supports Forward, RVP (Pickup), and REPL (Replacement)." />
            
            <div className="flex gap-4 mb-8">
              <div className="flex-1 p-4 bg-blue-50 border border-blue-100 rounded-lg">
                <h4 className="font-bold text-blue-900 text-sm">RVP Flow</h4>
                <p className="text-xs text-blue-700 mt-1">Set payment_mode to "Pickup". return_add defines drop address.</p>
              </div>
              <div className="flex-1 p-4 bg-purple-50 border border-purple-100 rounded-lg">
                <h4 className="font-bold text-purple-900 text-sm">REPL Flow</h4>
                <p className="text-xs text-purple-700 mt-1">Set payment_mode to "REPL". Managed via a single waybill.</p>
              </div>
            </div>

            <ParamTable data={[
              { name: "name", mandatory: "True", desc: "String. Consignee name." },
              { name: "order", mandatory: "True", desc: "String. Unique Order ID." },
              { name: "phone", mandatory: "True", desc: "List. Consignee contact." },
              { name: "pin", mandatory: "True", desc: "Integer. Consignee pincode." },
              { name: "ewbn", mandatory: "False", desc: "String. E-waybill for items >50k." },
            ]} />
          </section>
        );

      case 'Edit API':
        return (
          <section className="animate-in slide-in-from-bottom-4 duration-500">
            <SectionHeader title="Shipment Updation/Edit API" subtitle="Allows editing details based on specific package statuses." />
            <div className="space-y-6">
              <div className="p-4 border border-red-100 bg-red-50/30 rounded-lg">
                <h4 className="font-bold text-red-800 text-sm mb-2">Restricted Conversions</h4>
                <ul className="text-xs text-red-700 list-disc ml-4 space-y-1">
                  <li>Prepaid to Pickup/REPL is NOT allowed.</li>
                  <li>COD to Pickup/REPL is NOT allowed.</li>
                  <li>Prepaid to Prepaid / COD to COD is NOT allowed.</li>
                </ul>
              </div>
              <p className="text-sm text-slate-600">
                <strong>Edit Eligibility:</strong> Forward shipments must be in <em>Manifested, In Transit, or Pending</em> status.
              </p>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-white">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-slate-200 bg-slate-50 p-6 hidden lg:block sticky top-0 h-screen">
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold">D</div>
            <span className="font-black text-xl tracking-tighter text-slate-900">DELHIVERY</span>
          </div>
          <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-bold uppercase">B2C API Documentation</span>
        </div>
        
        <nav className="space-y-1">
          {['Introduction', 'Serviceability', 'Shipment Creation', 'Edit API'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === tab 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'text-slate-500 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 lg:p-16 max-w-5xl">
        {renderContent()}
      </main>
    </div>
  );
}
export default Update_Fetch;
