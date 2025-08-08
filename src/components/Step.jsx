import React from 'react';

const Step = ({ step, data, handleChange, nextStep, prevStep }) => {
  return (
    <div className="step">
      {step === 1 && (
        <>
          <div>
            <h2>Customer Details</h2>
            <label>First Name:</label><br/><br/>
            <input
              type="text"
              id="first_name"
              value={data.first_name}
              onChange={handleChange}
              required
            /><br/><br/>
          </div>
          <div>
            <label>Last Name:</label><br/><br/>
            <input
              type="text"
              id="last_name"
              value={data.last_name}
              onChange={handleChange}
              required
            />
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <div>
            <h2>Car Details</h2>
            <label>Car Model:</label><br/><br/>
            <input
              type="text"
              id="model"
              value={data.model}
              onChange={handleChange}
              required
            /><br/><br/>
          </div>
          <div>
            <label>Car Price:</label><br/><br/>
            <input
              type="number"
              id="car_price"
              value={data.car_price}
              onChange={handleChange}
              required
            /><br/><br/>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <div>
            <h2>Payment Details</h2>
            <label>Credit Card Number:</label><br/><br/>
            <input
              type="text"
              id="card_info"
              value={data.card_info}
              onChange={handleChange}
              required
            /><br/><br/>
          </div>
          <div>
            <label>Expiration Date:</label><br/><br/>
            <input
              type="text"
              id="expiry_date"
              value={data.expiry_date}
              onChange={handleChange}
              required
              placeholder="MM/YY"
            /><br/><br/>
          </div>
        </>
      )}

      <div className="navigation-buttons" style={{ marginTop: '20px' }}>
        {step > 1 && <button type="button" onClick={prevStep}>Previous</button>}
        {step < 3 && <button type="button" onClick={nextStep}>Next</button>}
        {step === 3 && <button type="submit">Submit</button>}
      </div>
    </div>
  );
};

export default Step;
