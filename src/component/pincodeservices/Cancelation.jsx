import React, { useState } from 'react';

const Cancelation = () => {
  const [waybill, setWaybill] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  // Function to handle the API call
  const cancelation = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponse(null);

    // Prepare the payload based on documentation requirements
    const payload = {
      waybill: waybill,
      cancellation: "true" // Passed as a string "true" as per the image
    };

    try {
      // Replace with your actual API endpoint
      const res = await fetch('https://api.yourlogistics.com/v1/cancel-shipment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer YOUR_API_KEY' // If applicable
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      setResponse({ success: true, data });
    } catch (error) {
      setResponse({ success: false, message: 'Failed to process cancellation.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', fontFamily: 'sans-serif' }}>
      <h2>Shipment Cancellation</h2>
      <p style={{ fontSize: '14px', color: '#666' }}>
        Allowed for Manifested, In Transit, Pending, or Scheduled statuses.
      </p>

      <form onSubmit={handleCancellation} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Waybill Number *
          </label>
          <input
            type="text"
            value={waybill}
            onChange={(e) => setWaybill(e.target.value)}
            placeholder="Enter Waybill String"
            required
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </div>

        <button
          type="submit"
          disabled={loading || !waybill}
          style={{
            padding: '10px',
            backgroundColor: loading ? '#ccc' : '#0056b3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Processing...' : 'Cancel Shipment'}
        </button>
      </form>

      {/* Logic to handle Business Rules from the image */}
      {response && (
        <div style={{ marginTop: '20px', padding: '15px', borderRadius: '4px', backgroundColor: '#f9f9f9', border: '1px solid #ddd' }}>
          <h4>Status Update:</h4>
          {response.success ? (
            <div style={{ color: 'green' }}>
              <p>Request Sent Successfully!</p>
              <small>Note: Status may change to UD (Undelivered), RT (Return to Origin), or CN (Canceled) based on current shipment state.</small>
            </div>
          ) : (
            <p style={{ color: 'red' }}>{response.message}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Cancelation;


