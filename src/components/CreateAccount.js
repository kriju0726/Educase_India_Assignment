import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateAccount() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes"
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can save data to localStorage or backend here
    navigate("/account-settings");
  };

  return (
    <div>
      <h2>Create your PopX account</h2>
      <form onSubmit={handleSubmit} >
        <label>Full Name*</label>
        <input name="fullName" value={formData.fullName} onChange={handleChange} required />

        <label>Phone number*</label>
        <input name="phone" value={formData.phone} onChange={handleChange} required />

        <label>Email address*</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required />

        <label>Password*</label>
        <input type="password" name="password" value={formData.password} onChange={handleChange} required />

        <label>Company name</label>
        <input name="company" value={formData.company} onChange={handleChange} />

        <label>Are you an Agency?*</label>
        <div className="radio-group">
          <input type="radio" name="agency" value="Yes" checked={formData.agency==="Yes"} onChange={handleChange} /> Yes
          <input type="radio" name="agency" value="No" checked={formData.agency==="No"} onChange={handleChange} /> No
        </div>

        <button type="submit" className="btn-primary">Create Account</button>
      </form>
    </div>
  );
}

export default CreateAccount;


