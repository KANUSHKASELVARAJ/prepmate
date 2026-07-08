import { FaSearch } from "react-icons/fa";

function ProjectFilter() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <div className="grid gap-4 lg:grid-cols-4">

        <div className="relative lg:col-span-2">

          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            placeholder="Search project..."
            className="w-full rounded-xl border border-white/10 bg-white/10 py-3 pl-11 pr-4 text-white outline-none placeholder:text-gray-400"
          />

        </div>

        <select className="rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-white">

          <option>All Categories</option>
          <option>MERN Stack</option>
          <option>AI / ML</option>
          <option>Java</option>
          <option>Python</option>
          <option>Mobile App</option>

        </select>

        <select className="rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-white">

          <option>All Status</option>
          <option>Idea</option>
          <option>UI Completed</option>
          <option>Frontend Completed</option>
          <option>Backend Completed</option>
          <option>Testing</option>
          <option>Completed</option>
          <option>Deployed</option>

        </select>

      </div>

    </div>
  );
}

export default ProjectFilter;