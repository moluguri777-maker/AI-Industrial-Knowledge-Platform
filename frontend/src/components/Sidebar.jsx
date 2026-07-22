import {
  FaTachometerAlt,
  FaRobot,
  FaDatabase,
  FaFilePdf,
  FaCog,
} from "react-icons/fa";

function Sidebar({
  dashboardRef,
  uploadRef,
  chatRef,
  repoRef,
}) {
  const scrollToSection = (ref) => {
    ref?.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const menu = [
    {
      icon: <FaTachometerAlt />,
      name: "Dashboard",
      ref: dashboardRef,
    },
    {
      icon: <FaFilePdf />,
      name: "Upload Documents",
      ref: uploadRef,
    },
    {
      icon: <FaRobot />,
      name: "AI Copilot",
      ref: chatRef,
    },
    {
      icon: <FaDatabase />,
      name: "Knowledge Repository",
      ref: repoRef,
    },
    {
      icon: <FaCog />,
      name: "Settings",
      ref: null,
    },
  ];

  return (
    <aside className="w-64 bg-slate-800 min-h-screen text-white">
      <div className="p-6 font-semibold border-b border-slate-700">
        Navigation
      </div>

      <ul className="p-3 space-y-2">
        {menu.map((item) => (
          <li
            key={item.name}
            onClick={() => item.ref && scrollToSection(item.ref)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700 cursor-pointer transition"
          >
            {item.icon}
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;