import React from 'react';

const Shipment = () => {
  return (
    <div className="max-w-5xl mx-auto my-10 p-12 bg-white shadow-sm border border-gray-100 text-[#4a5568] font-sans antialiased">
      
      {/* --- SECTION 1: Shipment Creation (from Image 2) --- */}
      <section className="mb-16">
        <h1 className="text-2xl font-bold text-[#2d3748] mb-1">Shipment Creation</h1>
        <p className="text-[13px] text-gray-500 mb-6 italic">This API is used to generate a B2C shipment in the Delhivery system.</p>

        <ul className="list-disc ml-5 space-y-3 text-[13px] mb-8">
          <li>The order creation process is the same for both forward flow (from client warehouse to end customer) and reverse flow (from customer to client warehouse), differing only in the payment_mode key:
            <ul className="list-disc ml-8 mt-2 space-y-1">
              <li>Pickup for reverse packages</li>
              <li>COD or Prepaid for forward packages</li>
              <li>REPL for replacement Shipments</li>
            </ul>
          </li>
          <li><strong>Single Piece Shipment:</strong> One waybill represents a package that can contain multiple items (e.g., an order with 1-tshirts, shoes, and shampoo packed together).</li>
          <li><strong>Multi Piece Shipment:</strong> Contains multiple boxes within one order. Each box should have its own waybill number.</li>
          <li>The <strong>Order ID</strong> must be unique for each new order.</li>
          <li>The raw JSON body does not accept special characters: "&", "#", "%", "-", "(". Use URL-encoded payloads instead.</li>
          <li>Try to include all fields mentioned in the sample payload, even if they are not mandatory. These fields are considered good to have for optimal processing.</li>
        </ul>

        <div className="text-[13px] space-y-4 mb-6">
          <h2 className="font-bold text-[#2d3748]">Key Changes in Order Creation for RVP:</h2>
          <ul className="list-disc ml-5 space-y-2">
            <li>Set the payment mode as "Pickup" in the manifest payload.</li>
            <li>When "Pickup" is used as the payment mode, the customer information will be treated as the pickup location. The return_add and other return-related fields will be used to define the drop/delivery address.</li>
            <li>If both a return address and a pickup location are provided for a pickup shipment, the system will prioritize the return address, and the shipment will be delivered there.</li>
          </ul>
        </div>

        <div className="text-[13px] space-y-4 mb-8">
          <h2 className="font-bold text-[#2d3748]">Key Changes in Order Creation for REPL:</h2>
          <ul className="list-disc ml-5 space-y-2">
            <li>Set the payment mode as "REPL" in the manifest payload.</li>
            <li>A single waybill will be generated, and the entire exchange journey will be executed using this one waybill.</li>
            <li>The pickup location will serve as the pickup address, customer address as exchange location and return address will be treated as the final delivery address for the REPL shipment after successful exchange.</li>
            <li>If the return address is not provided, the pickup location will be used as the final delivery address for the exchange shipment.</li>
          </ul>
        </div>

        <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4">Parameters</h3>
        <DocTable>
          <DocRow name="name" type="string" mandatory="True" desc="Name of the consignee" />
          <DocRow name="order" type="string" mandatory="True" desc="Order ID" />
          <DocRow name="phone" type="list" mandatory="True" desc="Consignee phone number" />
          <DocRow name="add" type="string" mandatory="True" desc="Address of the consignee" />
          <DocRow name="pin" type="integer" mandatory="True" desc="Placode of the consignee" />
          <DocRow name="address_type" type="string" mandatory="False" desc="Address type (home/office)" />
          <DocRow name="weight" type="float" mandatory="False" desc="Weight of the shipment (gms)" />
          <DocRow name="return_name" type="string" mandatory="False" desc="Return name" />
          <DocRow name="return_add" type="string" mandatory="False" desc="Return address" />
        </DocTable>
      </section>

      {/* --- SECTION 2: MPS Manifestation (from Image 1) --- */}
      <section className="pt-12 border-t border-gray-100">
        <h1 className="text-2xl font-bold text-[#2d3748] mb-4">MPS Manifestation</h1>
        <p className="text-[13px] mb-4 text-gray-600">
          MPS (Multi-Package Shipment) refers to a single order shipped in multiple boxes. Each box is assigned a unique waybill number, others as child waybills.
        </p>
        <p className="text-[13px] mb-6 italic text-gray-500 leading-relaxed">
          The manifest payload for MPS shipments is similar to non-MPS, with the addition of specific MPS-related keys mentioned below. 
          Prefetched waybills are mandatory for MPS shipments and must be included in the manifest payload.
        </p>

        <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4">Parameters</h3>
        <DocTable>
          <DocRow name="mps_amount" type="integer" mandatory="True" desc="Sum of all package amounts for cod. It will be zero in case of prepaid" />
          <DocRow name="mps_children" type="integer" mandatory="True" desc="It is sum of master and child package" />
          <DocRow name="master_id" type="integer" mandatory="True" desc="This will master waybill and need to be passed with every box" />
          <DocRow name="pickup_location" type="string" mandatory="True" desc="Name should be exactly the same as the name of the WH registered. It is case/space sensitive." />
          <DocRow name="transport_speed" type="string" mandatory="False" desc="By passing the transport_speed field in the manifest request, you can choose: F - Next Day Delivery (NDD) OR D - Standard delivery (regular TAT)" />
        </DocTable>
      </section>
    </div>
  );
};

// --- Custom Internal Components for Visual Fidelity ---

const DocTable = ({ children }) => (
  <div className="border border-gray-200 rounded shadow-sm overflow-hidden">
    <table className="w-full text-left text-[12px] border-collapse">
      <thead className="bg-[#f8fafc] text-[#718096] border-b border-gray-200">
        <tr>
          <th className="px-4 py-3 font-semibold uppercase w-1/3">Parameters</th>
          <th className="px-4 py-3 font-semibold uppercase w-1/6">Mandatory</th>
          <th className="px-4 py-3 font-semibold uppercase">Description</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100 italic">
        {children}
      </tbody>
    </table>
  </div>
);

const DocRow = ({ name, type, mandatory, desc }) => (
  <tr className="hover:bg-gray-50 transition-colors">
    <td className="px-4 py-3 font-mono">
      <span className="bg-[#f1f5f9] px-2 py-1 rounded text-[#334155] mr-2 not-italic text-[11px] border border-gray-200 font-semibold">{name}</span>
      <span className="text-gray-400 text-[11px]">{type}</span>
    </td>
    <td className={`px-4 py-3 not-italic font-medium ${mandatory === 'True' ? 'text-blue-600' : 'text-gray-400'}`}>
      {mandatory}
    </td>
    <td className="px-4 py-3 text-gray-600 not-italic leading-[1.4]">
      {desc}
    </td>
  </tr>
);

export default Shipment;