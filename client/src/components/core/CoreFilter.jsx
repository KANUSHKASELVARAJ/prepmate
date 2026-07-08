import { FaSearch } from "react-icons/fa";

function CoreFilter() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <div className="grid gap-4 lg:grid-cols-4">

        <div className="relative lg:col-span-2">

          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            placeholder="Search subject..."
            className="w-full rounded-xl border border-white/10 bg-white/10 py-3 pl-11 pr-4 text-white outline-none placeholder:text-gray-400"
          />

        </div>

        <select className="rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-white">

          <option>All Subjects</option>
          <option>DBMS</option>
          <option>Operating Systems</option>
          <option>Computer Networks</option>
          <option>OOP</option>
          <option>Compiler Design</option>
          <option>SQL</option>

        </select>

        <select className="rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-white">

          <option>All Status</option>
          <option>Completed</option>
          <option>In Progress</option>
          <option>Pending</option>

        </select>

      </div>

    </div>
  );
}

export default CoreFilter;