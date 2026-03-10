import React, { useState } from "react";
import { addCompany } from "../services/CompanyService";
import { useNavigate } from "react-router-dom";

function AddCompany() {

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");

  const navigate = useNavigate();

  const saveCompany = async (e) => {
    e.preventDefault();

    const company = { name, location };

    await addCompany(company);

    navigate("/");
  };

  return (
    <div>

      <h2>Add Company</h2>

      <form onSubmit={saveCompany}>

        <input
          type="text"
          placeholder="Company Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <br />

        <button type="submit">Save</button>

      </form>

    </div>
  );
}

export default AddCompany;