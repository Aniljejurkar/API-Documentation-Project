import React, { useState } from 'react';

const Updation = () => {
  const [formData, setFormData] = useState({
    waybill: '',
    name: '',
    phone: '',
    pt: '', // Payment Type
    add: '', // Address
    product_desc: '',
    weight: '',
    shipment_height: '',
    shipment_width: '',
    shipment_length: '',
  });

  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'info', message: 'Updating shipment...' });

    // Waybill is the only mandatory field according to your doc
    if (!formData.waybill) {
      setStatus({ type: 'error', message: 'Waybill is required.' });
      return;
    }

    try {
      // Replace with your actual API endpoint
      const response = await fetch('https://api.yourlogistics.com/v1/shipment/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({ type: 'success', message: 'Shipment updated successfully!' });
      } else {
        setStatus({ type: 'error', message: 'Failed to update shipment. Check status eligibility.' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Network error occurred.' });
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-bold mb-4 border-b pb-2">Shipment Updation/Edit API</h2>
      
      <div className="bg-blue-50 p-3 mb-6 rounded text-sm text-blue-800">
        <strong>Note:</strong> Edits allowed only for statuses: Manifested, In Transit, Pending, or Scheduled.
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Waybill - Mandatory */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Waybill (Required)</label>
          <input
            type="text"
            name="waybill"
            value={formData.waybill}
            onChange={handleChange}
            className="w-full p-2 border rounded border-blue-300 focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Consignee Name */}
        <div>
          <label className="block text-sm font-medium mb-1">Consignee Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium mb-1">Phone Number</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>

        {/* Payment Mode (pt) */}
        <div>
          <label className="block text-sm font-medium mb-1">Payment Mode (pt)</label>
          <select 
            name="pt" 
            value={formData.pt} 
            onChange={handleChange}
            className="w-full p-2 border rounded"
          >
            <option value="">Select Mode</option>
            <option value="Prepaid">Prepaid</option>
            <option value="COD">COD</option>
          </select>
        </div>

        {/* Weight */}
        <div>
          <label className="block text-sm font-medium mb-1">Weight (gms)</label>
          <input
            type="number"
            step="0.01"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>

        {/* Dimensions */}
        <div className="md:col-span-2 grid grid-cols-3 gap-2">
          <div>
            <label className="block text-xs font-medium">Height (cm)</label>
            <input type="number" name="shipment_height" value={formData.shipment_height} onChange={handleChange} className="w-full p-2 border rounded" />
          </div>
          <div>
            <label className="block text-xs font-medium">Width (cm)</label>
            <input type="number" name="shipment_width" value={formData.shipment_width} onChange={handleChange} className="w-full p-2 border rounded" />
          </div>
          <div>
            <label className="block text-xs font-medium">Length (cm)</label>
            <input type="number" name="shipment_length" value={formData.shipment_length} onChange={handleChange} className="w-full p-2 border rounded" />
          </div>
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
          >
            Update Shipment
          </button>
        </div>
      </form>

      {status.message && (
        <div className={`mt-4 p-3 rounded text-center ${status.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
          {status.message}
        </div>
      )}
    </div>
  );
};

export default Updation;