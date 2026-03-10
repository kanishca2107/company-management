import { useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function DeleteCompany() {
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const deleteCompany = async () => {
      try {
        await axios.delete(
          `http://localhost:9090/api/companies/${id}`
        );
        navigate("/", {
          state: { message: "Company Deleted Successfully ✅" },
        });
      } catch (error) {
        console.error("Error deleting company:", error);
      }
    };

    if (window.confirm("Are you sure you want to delete this company?")) {
      deleteCompany();
    } else {
      navigate("/");
    }
  }, [id, navigate]);

  return <h4 className="text-center mt-5">Deleting...</h4>;
}

export default DeleteCompany;