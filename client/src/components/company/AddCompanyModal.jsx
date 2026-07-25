import { useState, useEffect } from "react";
import {
  addCompany,
  updateCompany,
} from "../../services/companyService";

function AddCompanyModal({
  open,
  onClose,
  onCompanyAdded,
  company,
  isEditing,
}) {
  const initialState = {
    companyName: "",
    role: "",
    status: "Preparing",
    dreamCompany: false,
    appliedDate: "",
    oaDate: "",
    technicalDate: "",
    hrDate: "",
    jobLink: "",
    notes: "",
  };

  const [formData, setFormData] = useState(initialState);

  const [loading, setLoading] = useState(false);


  // Load company data when editing
  useEffect(() => {
    if (company && isEditing) {
      setFormData({
        companyName: company.companyName || "",
        role: company.role || "",
        status: company.status || "Preparing",
        dreamCompany: company.dreamCompany || false,

        appliedDate: company.appliedDate
          ? company.appliedDate.substring(0, 10)
          : "",

        oaDate: company.oaDate
          ? company.oaDate.substring(0, 10)
          : "",

        technicalDate: company.technicalDate
          ? company.technicalDate.substring(0, 10)
          : "",

        hrDate: company.hrDate
          ? company.hrDate.substring(0, 10)
          : "",

        jobLink: company.jobLink || "",
        notes: company.notes || "",
      });
    } else {
      setFormData(initialState);
    }
  }, [company, isEditing, open]);


  if (!open) return null;


  const handleChange = (e) => {
    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);


      if (isEditing) {

        await updateCompany(
          company._id,
          formData
        );

        alert("Company Updated Successfully!");

      } else {

        await addCompany(formData);

        alert("Company Added Successfully!");

      }


      if (onCompanyAdded) {
        onCompanyAdded();
      }


      onClose();


    } catch (error) {

      console.error(error);

      alert(
        isEditing
          ? "Failed to update company"
          : "Failed to add company"
      );

    } finally {

      setLoading(false);

    }
  };


  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/70 p-4"
      onClick={onClose}
    >

      <div
        className="mx-auto my-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-[#0f172a] p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >


        <div className="flex items-center justify-between">

          <h2 className="text-3xl font-bold text-white">
            {isEditing
              ? "Edit Company"
              : "Add Company"}
          </h2>


          <button
            onClick={onClose}
            className="text-2xl text-gray-400 hover:text-white"
          >
            ✕
          </button>

        </div>


        <p className="mt-2 text-gray-400">
          Track your placement preparation.
        </p>



        <form
          onSubmit={handleSubmit}
          className="mt-8 grid gap-5 md:grid-cols-2"
        >


          <input
            type="text"
            name="companyName"
            placeholder="Company Name"
            value={formData.companyName}
            onChange={handleChange}
            required
            className="rounded-xl bg-white/10 p-3 text-white outline-none"
          />


          <input
            type="text"
            name="role"
            placeholder="Role"
            value={formData.role}
            onChange={handleChange}
            required
            className="rounded-xl bg-white/10 p-3 text-white outline-none"
          />



          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="rounded-xl bg-[#1e293b] p-3 text-white"
          >

            <option>Preparing</option>
            <option>Applied</option>
            <option>OA</option>
            <option>Interview</option>
            <option>HR</option>
            <option>Offer</option>
            <option>Rejected</option>

          </select>




          <label className="flex items-center gap-3 text-white">

            <input
              type="checkbox"
              name="dreamCompany"
              checked={formData.dreamCompany}
              onChange={handleChange}
            />

            Dream Company ⭐

          </label>




          <input
            type="date"
            name="appliedDate"
            value={formData.appliedDate}
            onChange={handleChange}
            className="rounded-xl bg-white/10 p-3 text-white"
          />



          <input
            type="date"
            name="oaDate"
            value={formData.oaDate}
            onChange={handleChange}
            className="rounded-xl bg-white/10 p-3 text-white"
          />



          <input
            type="date"
            name="technicalDate"
            value={formData.technicalDate}
            onChange={handleChange}
            className="rounded-xl bg-white/10 p-3 text-white"
          />



          <input
            type="date"
            name="hrDate"
            value={formData.hrDate}
            onChange={handleChange}
            className="rounded-xl bg-white/10 p-3 text-white"
          />



          <input
            type="url"
            name="jobLink"
            placeholder="Job Link"
            value={formData.jobLink}
            onChange={handleChange}
            className="md:col-span-2 rounded-xl bg-white/10 p-3 text-white"
          />



          <textarea
            rows="4"
            name="notes"
            placeholder="Notes"
            value={formData.notes}
            onChange={handleChange}
            className="md:col-span-2 rounded-xl bg-white/10 p-3 text-white"
          />



          <div className="md:col-span-2 flex justify-end gap-4">


            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-500 px-6 py-3 text-white hover:bg-gray-700"
            >
              Cancel
            </button>



            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3 font-semibold text-white"
            >

              {loading
                ? "Please wait..."
                : isEditing
                ? "Update Company"
                : "Save Company"}

            </button>


          </div>


        </form>


      </div>


    </div>
  );
}


export default AddCompanyModal;