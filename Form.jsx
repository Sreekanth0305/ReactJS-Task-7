import React, { useContext } from "react";
import { FormContext } from "../Context/FormContext";

export default function Form() {
  const { formData, updateForm } = useContext(FormContext);

  return (
    <div className="form-container">
      <h2>User Form</h2>

      <div className="form-grid">

        <input name="firstName" placeholder="First Name" value={formData.firstName} onChange={updateForm} />

        <input name="lastName" placeholder="Last Name" value={formData.lastName} onChange={updateForm} />

        <input name="email" placeholder="Email" value={formData.email} onChange={updateForm} />

        <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={updateForm} />

        <input name="age" placeholder="Age" value={formData.age} onChange={updateForm} />

        <input name="city" placeholder="City" value={formData.city} onChange={updateForm} />

        <input name="state" placeholder="State" value={formData.state} onChange={updateForm} />

        <input name="country" placeholder="Country" value={formData.country} onChange={updateForm} />

        <select name="gender" value={formData.gender} onChange={updateForm}>
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <input name="pincode" placeholder="Pincode" value={formData.pincode} onChange={updateForm} />

        <textarea name="address" placeholder="Address" value={formData.address} onChange={updateForm}></textarea>

      </div>
    </div>
  );
}