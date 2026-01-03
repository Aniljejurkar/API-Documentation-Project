import React from "react";

const RVP = () => {
  return (
    <div className="max-w-6xl mx-auto p-6 text-gray-800">
      <h1 className="text-2xl font-semibold mb-2">RVP QC 3.0</h1>

      <p className="text-sm text-gray-600 mb-4">
        This is used to perform Quality Check (QC) at the consignee's doorstep
        for an RVP (Reverse Pickup) shipment.
      </p>

      <p className="text-sm mb-6">
        This is an updated version of the RVP QC that gives the flexibility of a
        question-based model. It will allow a set of questions against each item
        to be picked on the ground by FE from the end customer. Pickup will only
        be made once all the mandatory questions have been answered correctly.
      </p>

      <h2 className="text-lg font-semibold mb-2">Steps for Integration</h2>
      <ol className="list-decimal ml-6 text-sm mb-6">
        <li>QC question mapping</li>
        <li>Order Creation</li>
      </ol>

      <h2 className="text-lg font-semibold mb-2">1. QC Question Mapping</h2>
      <p className="text-sm mb-4">
        A one-time QC mapping is required on Delivery’s end to enable this
        feature. Based on the client’s QC requirements, the Delivery BD team will
        share the relevant Delivery QC questions along with their corresponding
        question IDs.
      </p>

      {/* Mapping Table */}
      <div className="overflow-x-auto mb-8">
        <table className="w-full border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2 text-left">CLIENT QUESTION ID</th>
              <th className="border px-4 py-2 text-left">DLV QUESTION ID</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="even:bg-gray-50">
                <td className="border px-4 py-2">
                  Client Question id-{i + 1}
                </td>
                <td className="border px-4 py-2">
                  DLV Question id-{i + 1}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-lg font-semibold mb-2">2. Order Creation</h2>
      <p className="text-sm mb-3">
        When creating an RVP order via API, 2 keys must be included in the
        manifest payload:
      </p>

      <ul className="list-disc ml-6 text-sm mb-6">
        <li>
          <span className="font-medium">qc_type</span>: Set this key to the
          hardcoded value <code className="bg-gray-100 px-1">param</code>
        </li>
        <li>
          <span className="font-medium">custom_qc</span>: Include the QC data in
          the manifest payload
        </li>
      </ul>

      <h2 className="text-lg font-semibold mb-3">Parameters</h2>

      {/* Parameters Table */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2 text-left">PARAMETERS</th>
              <th className="border px-4 py-2 text-left">MANDATORY</th>
              <th className="border px-4 py-2 text-left">DESCRIPTION</th>
            </tr>
          </thead>
          <tbody>
            <tr className="even:bg-gray-50">
              <td className="border px-4 py-2">item</td>
              <td className="border px-4 py-2">False</td>
              <td className="border px-4 py-2">string</td>
            </tr>
            <tr className="even:bg-gray-50">
              <td className="border px-4 py-2">description</td>
              <td className="border px-4 py-2">True</td>
              <td className="border px-4 py-2">string</td>
            </tr>
            <tr className="even:bg-gray-50">
              <td className="border px-4 py-2">images</td>
              <td className="border px-4 py-2">True</td>
              <td className="border px-4 py-2">
                Comma-separated multiple strings
              </td>
            </tr>
            <tr className="even:bg-gray-50">
              <td className="border px-4 py-2">serial_number</td>
              <td className="border px-4 py-2">False</td>
              <td className="border px-4 py-2">string</td>
            </tr>
            <tr className="even:bg-gray-50">
              <td className="border px-4 py-2">quantity</td>
              <td className="border px-4 py-2">True</td>
              <td className="border px-4 py-2">
                Default value is 1 if not present
              </td>
            </tr>
            <tr className="even:bg-gray-50">
              <td className="border px-4 py-2">brand</td>
              <td className="border px-4 py-2">False</td>
              <td className="border px-4 py-2">string</td>
            </tr>
            <tr className="even:bg-gray-50">
              <td className="border px-4 py-2">product_category</td>
              <td className="border px-4 py-2">False</td>
              <td className="border px-4 py-2">string</td>
            </tr>
            <tr className="even:bg-gray-50">
              <td className="border px-4 py-2">questions</td>
              <td className="border px-4 py-2">True</td>
              <td className="border px-4 py-2">list</td>
            </tr>
            <tr className="even:bg-gray-50">
              <td className="border px-4 py-2">question_id</td>
              <td className="border px-4 py-2">True</td>
              <td className="border px-4 py-2">
                Mapped client question ID
              </td>
            </tr>
            <tr className="even:bg-gray-50">
              <td className="border px-4 py-2">options</td>
              <td className="border px-4 py-2">True</td>
              <td className="border px-4 py-2">list</td>
            </tr>
            <tr className="even:bg-gray-50">
              <td className="border px-4 py-2">value</td>
              <td className="border px-4 py-2">True</td>
              <td className="border px-4 py-2">
                First element is treated as selected option
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RVP;
