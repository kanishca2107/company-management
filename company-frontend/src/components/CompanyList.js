import React, { useEffect, useState } from "react";
import { getCompanies, deleteCompany } from "../services/CompanyService";
import { useNavigate } from "react-router-dom";

function CompanyList() {

  const [companies, setCompanies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadCompanies();
  }, []);

  const loadCompanies = async () => {
    const result = await getCompanies();
    setCompanies(result.data);
  };

  const handleDelete = async (id) => {
    await deleteCompany(id);
    loadCompanies();
  };

  return (
    <div>
      <h2>Company List</h2>

      <button onClick={() => navigate("/add-company")}>
        Add Company
      </button>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Location</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {companies.map((company) => (
            <tr key={company.id}>
              <td>{company.id}</td>
              <td>{company.name}</td>
              <td>{company.location}</td>

              <td>
                <button onClick={() => navigate(`/edit-company/${company.id}`)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(company.id)}>
                  Delete
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default CompanyList;