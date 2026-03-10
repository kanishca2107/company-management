import React, { useState, useEffect } from "react";
import { updateCompany, getCompanies } from "../services/CompanyService";
import { useNavigate, useParams } from "react-router-dom";

function EditCompany() {

  const [company, setCompany] = useState({
    companyName: "",
    email: "",
    phone: "",
    website: "",
    industry: "",
    gstNumber: "",
    address: "",
    city: "",
    state: "",
    country: "",
    postalCode: "",
    status: ""
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    getCompanies().then((res) => {
      const found = res.data.find((c) => c.id === parseInt(id));
      if (found) {
        setCompany(found);
      }
    });
  }, [id]);

  const handleChange = (e) => {
    setCompany({ ...company, [e.target.name]: e.target.value });
  };

  const updateData = (e) => {
    e.preventDefault();
    updateCompany(id, company).then(() => {
      navigate("/");
    });
  };

  return (
    <div>

      <h2>Edit Company</h2>

      <input name="companyName" value={company.companyName} onChange={handleChange} placeholder="Company Name"/>
      <input name="email" value={company.email} onChange={handleChange} placeholder="Email"/>
      <input name="phone" value={company.phone} onChange={handleChange} placeholder="Phone"/>
      <input name="website" value={company.website} onChange={handleChange} placeholder="Website"/>
      <input name="industry" value={company.industry} onChange={handleChange} placeholder="Industry"/>
      <input name="gstNumber" value={company.gstNumber} onChange={handleChange} placeholder="GST Number"/>
      <input name="address" value={company.address} onChange={handleChange} placeholder="Address"/>
      <input name="city" value={company.city} onChange={handleChange} placeholder="City"/>
      <input name="state" value={company.state} onChange={handleChange} placeholder="State"/>
      <input name="country" value={company.country} onChange={handleChange} placeholder="Country"/>
      <input name="postalCode" value={company.postalCode} onChange={handleChange} placeholder="Postal Code"/>
      <input name="status" value={company.status} onChange={handleChange} placeholder="Status"/>

      <button onClick={updateData}>Update</button>

    </div>
  );
}

export default EditCompany;