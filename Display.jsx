import React, { useContext } from "react";
import { FormContext } from "../Context/FormContext";

export default function Display() {

  const { formData } = useContext(FormContext);

  return (
    <div className="display-container">
      <h2>Entered Data</h2>



      <div className="display-grid">

        <p><b>First Name:</b> {formData.firstName}</p>
        <p><b>Last Name:</b> {formData.lastName}</p>
        <p><b>Email:</b> {formData.email}</p>
        <p><b>Phone:</b> {formData.phone}</p>
        <p><b>Age:</b> {formData.age}</p>
        <p><b>City:</b> {formData.city}</p>
        <p><b>State:</b> {formData.state}</p>
        <p><b>Country:</b> {formData.country}</p>
        <p><b>Gender:</b> {formData.gender}</p>
        <p><b>Pincode:</b> {formData.pincode}</p>

      </div> 
      <div className="display-grid1">

         <p><b>Address:</b> {formData.address}</p>
    </div>
    </div>
  );
}