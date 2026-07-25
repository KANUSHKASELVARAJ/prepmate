import {
  FaStar,
  FaRegStar,
  FaExternalLinkAlt,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

import { deleteCompany } from "../../services/companyService";


function CompanyCard({ company, onEdit, onDelete }) {


  const handleDelete = async () => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this company?"
    );

    if (!confirmDelete) return;


    try {

      await deleteCompany(company._id);

      alert("Company Deleted Successfully");


      if (onDelete) {
        onDelete();
      }


    } catch (error) {

      console.error(error);

      alert("Failed to delete company");

    }

  };



  return (

    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">


      <div className="flex justify-between">


        <div>

          <h2 className="text-2xl font-bold text-white">
            {company.companyName}
          </h2>


          <p className="mt-2 text-gray-400">
            {company.role}
          </p>

        </div>



        {company.dreamCompany
          ? <FaStar className="text-2xl text-yellow-400"/>
          : <FaRegStar className="text-2xl text-yellow-400"/>
        }


      </div>



      <div className="mt-6 space-y-3 text-gray-300">


        <p>
          <b className="text-white">Status :</b>{" "}
          {company.status}
        </p>


        <p>
          <b className="text-white">Applied :</b>{" "}
          {company.appliedDate
          ? new Date(company.appliedDate).toLocaleDateString()
          : "-"}
        </p>


        <p>
          <b className="text-white">OA Date :</b>{" "}
          {company.oaDate
          ? new Date(company.oaDate).toLocaleDateString()
          : "-"}
        </p>


        <p>
          <b className="text-white">Technical :</b>{" "}
          {company.technicalDate
          ? new Date(company.technicalDate).toLocaleDateString()
          : "-"}
        </p>


        <p>
          <b className="text-white">HR :</b>{" "}
          {company.hrDate
          ? new Date(company.hrDate).toLocaleDateString()
          : "-"}
        </p>


      </div>



      <div className="mt-6 rounded-xl bg-white/10 p-4">

        <p className="text-gray-400">
          Notes
        </p>


        <p className="mt-2 text-white">
          {company.notes || "No Notes"}
        </p>


      </div>




      <div className="mt-6 flex justify-end gap-3">



        {company.jobLink && (

          <a
            href={company.jobLink}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-cyan-500/20 p-3 text-cyan-400"
          >

            <FaExternalLinkAlt/>

          </a>

        )}





        <button

          onClick={() => {
            console.log("EDIT:", company);
            onEdit(company);
          }}

          className="rounded-xl bg-yellow-500/20 p-3 text-yellow-400"
        >

          <FaEdit/>

        </button>





        <button

          onClick={handleDelete}

          className="rounded-xl bg-red-500/20 p-3 text-red-400"
        >

          <FaTrash/>

        </button>


      </div>


    </div>

  );
}


export default CompanyCard;