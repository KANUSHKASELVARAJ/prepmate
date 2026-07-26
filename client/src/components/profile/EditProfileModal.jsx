import { useEffect, useState } from "react";
import {
  getProfile,
  updateProfile,
} from "../../services/profileService";

function EditProfileModal({
  open,
  onClose,
  onUpdated,
}) {
  const [profileId, setProfileId] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: "",
    degree: "",
    batch: "",
    dsaProblems: 0,
    projects: 0,
    internships: 0,
    contests: 0,
    avatar: "",
  });

  useEffect(() => {
    if (open) {
      fetchProfile();
    }
  }, [open]);

  const fetchProfile = async () => {
    try {
      const res = await getProfile();

      const profile = res.data.profile;

      setProfileId(profile._id);

      setFormData(profile);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.type === "number"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateProfile(profileId, formData);

      alert("Profile Updated Successfully");

      onUpdated();

      onClose();

    } catch (err) {
      console.log(err);
      alert("Failed to update profile");
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-5"
      onClick={onClose}
    >
      <div
        className="bg-[#0f172a] rounded-2xl p-8 w-full max-w-3xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-3xl font-bold text-white">
          Edit Profile
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-2 gap-5 mt-8"
        >
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            className="bg-white/10 rounded-xl p-3 text-white"
          />

          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="bg-white/10 rounded-xl p-3 text-white"
          />

          <input
            name="college"
            value={formData.college}
            onChange={handleChange}
            placeholder="College"
            className="bg-white/10 rounded-xl p-3 text-white"
          />

          <input
            name="degree"
            value={formData.degree}
            onChange={handleChange}
            placeholder="Degree"
            className="bg-white/10 rounded-xl p-3 text-white"
          />

          <input
            name="batch"
            value={formData.batch}
            onChange={handleChange}
            placeholder="Batch"
            className="bg-white/10 rounded-xl p-3 text-white"
          />

          <input
            type="number"
            name="dsaProblems"
            value={formData.dsaProblems}
            onChange={handleChange}
            placeholder="DSA Problems"
            className="bg-white/10 rounded-xl p-3 text-white"
          />

          <input
            type="number"
            name="projects"
            value={formData.projects}
            onChange={handleChange}
            placeholder="Projects"
            className="bg-white/10 rounded-xl p-3 text-white"
          />

          <input
            type="number"
            name="internships"
            value={formData.internships}
            onChange={handleChange}
            placeholder="Internships"
            className="bg-white/10 rounded-xl p-3 text-white"
          />

          <input
            type="number"
            name="contests"
            value={formData.contests}
            onChange={handleChange}
            placeholder="Contests"
            className="bg-white/10 rounded-xl p-3 text-white"
          />

          <input
            name="avatar"
            value={formData.avatar}
            onChange={handleChange}
            placeholder="Avatar URL"
            className="bg-white/10 rounded-xl p-3 text-white md:col-span-2"
          />

          <div className="md:col-span-2 flex justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
              className="border border-gray-500 px-6 py-3 rounded-xl text-white"
            >
              Cancel
            </button>

            <button
              className="bg-gradient-to-r from-pink-500 to-violet-500 px-6 py-3 rounded-xl text-white"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProfileModal;