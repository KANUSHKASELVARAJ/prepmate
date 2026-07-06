import {
  FaBrain,
  FaChartLine,
  FaFileAlt,
  FaLaptopCode,
} from "react-icons/fa";

function AuthLayout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0B1120]">

      {/* Background Blobs */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-pink-500/20 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-violet-500/20 blur-3xl"></div>

      <div className="absolute top-1/2 left-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/20 blur-3xl"></div>

      <div className="relative z-10 flex min-h-screen">

        {/* LEFT PANEL */}

        <div className="hidden lg:flex w-1/2 flex-col border-r border-white/10 bg-white/5 backdrop-blur-2xl">

          <div className="px-14 pt-14">

            {/* Logo */}

            <div className="flex items-center gap-4">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-pink-500 to-violet-600 text-3xl font-bold text-white shadow-xl">
                P
              </div>

              <div>
                <h1 className="text-5xl font-bold text-white">
                  PREPMATE
                </h1>

                <p className="mt-1 text-gray-300">
                  AI Placement Platform
                </p>
              </div>

            </div>

            {/* Heading */}

            <h2 className="mt-16 text-5xl font-bold leading-tight text-white">
              Prepare Smarter.
              <br />
              Get Placed{" "}
              <span className="bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">
                Better.
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-300">
              Master DSA, build ATS-friendly resumes,
              practice AI mock interviews, and
              track your placement journey from one platform.
            </p>

          </div>

          {/* Feature Cards */}

          <div className="mt-auto grid grid-cols-2 gap-5 px-14 pb-14">

            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
              <FaLaptopCode className="text-3xl text-pink-400" />
              <p className="mt-4 font-medium text-white">
                DSA Practice
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
              <FaFileAlt className="text-3xl text-cyan-400" />
              <p className="mt-4 font-medium text-white">
                ATS Resume
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
              <FaBrain className="text-3xl text-violet-400" />
              <p className="mt-4 font-medium text-white">
                AI Interviews
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
              <FaChartLine className="text-3xl text-yellow-400" />
              <p className="mt-4 font-medium text-white">
                Progress Tracker
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT PANEL */}

        <div className="flex flex-1 items-center justify-center px-10 py-10">

          <div className="w-full max-w-md">
            {children}
          </div>

        </div>

      </div>

    </div>
  );
}

export default AuthLayout;