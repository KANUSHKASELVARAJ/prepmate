import { FaFilePdf } from "react-icons/fa";

function ResumePreview() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <div className="flex items-center justify-between">

        <h2 className="text-2xl font-bold text-white">
          Resume Preview
        </h2>

        <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-violet-500 px-5 py-2 font-semibold text-white hover:scale-105 transition">
          <FaFilePdf />
          Download PDF
        </button>

      </div>

      <div className="mt-6 flex h-[500px] items-center justify-center rounded-xl border border-dashed border-white/20">

        <div className="text-center">

          <h3 className="text-2xl font-bold text-white">
            Resume Preview
          </h3>

          <p className="mt-3 text-gray-400">
            Your resume preview will appear here after backend integration.
          </p>

        </div>

      </div>

    </div>
  );
}

export default ResumePreview;