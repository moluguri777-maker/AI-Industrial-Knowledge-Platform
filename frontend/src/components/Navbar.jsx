import { FaIndustry } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="h-16 bg-slate-900 flex items-center justify-between px-8 shadow-lg">
      <div className="flex items-center gap-3">
        <FaIndustry className="text-cyan-400 text-2xl" />

        <div>
          <h1 className="text-white font-bold text-lg">
            Industrial Knowledge Intelligence
          </h1>

          <p className="text-slate-400 text-xs">
            AI Copilot
          </p>
        </div>
      </div>

      <div className="text-slate-300">
        ET AI Hackathon
      </div>
    </nav>
  );
}

export default Navbar;