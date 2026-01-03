import React from 'react';

const Downloada = () => {
  const documentTypes = [
    "SIGNATURE_URL",
    "RVP_QC_IMAGE",
    "EPOD",
    "SELLER_RETURN_IMAGE"
  ];

  const parameters = [
    {
      name: "doc_type",
      type: "Varchar",
      mandatory: "True",
      description: "The type of document to fetch (e.g., SIGNATURE_URL, EPOD)"
    },
    {
      name: "waybill",
      type: "integer",
      mandatory: "True",
      description: "Delhivery waybill number"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 font-sans text-slate-800">
      <h1 className="text-3xl font-bold text-slate-900 mb-4">Download Document API</h1>
      <p className="text-lg mb-8 text-slate-600">
        This API allows fetching documents associated with B2C orders.
      </p>

      <ul className="list-disc ml-5 space-y-3 mb-10 text-slate-700">
        <li>Document download API enables retrieving multiple types of documents that are not archived in the Delhivery system.</li>
        <li>
          <span className="font-semibold">Allowed Document Types:</span>
          <ul className="list-[circle] ml-8 mt-2 space-y-1">
            {documentTypes.map((type) => (
              <li key={type} className="text-slate-600">{type}</li>
            ))}
          </ul>
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mb-4 text-slate-900">Parameters</h2>

      <div className="overflow-hidden border border-slate-200 rounded-lg">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Parameters</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Mandatory</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Description</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {parameters.map((param) => (
              <tr key={param.name}>
                <td className="px-6 py-6 whitespace-nowrap">
                  <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-sm font-mono mr-2 border border-slate-200">
                    {param.name}
                  </span>
                  <span className="text-slate-400 text-sm">{param.type}</span>
                </td>
                <td className="px-6 py-6 whitespace-nowrap text-sm text-slate-700">
                  {param.mandatory}
                </td>
                <td className="px-6 py-6 text-sm text-slate-600">
                  {param.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Downloada