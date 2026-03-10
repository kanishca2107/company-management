import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import CompanyList from "./components/CompanyList";
import AddCompany from "./components/AddCompany";
import EditCompany from "./components/EditCompany";

function App() {
  return (
    <Router>
      <div>

        <Routes>
          <Route path="/" element={<CompanyList />} />
          <Route path="/add-company" element={<AddCompany />} />
          <Route path="/edit-company/:id" element={<EditCompany />} />
        </Routes>

      </div>
    </Router>
  );
}

export default App;