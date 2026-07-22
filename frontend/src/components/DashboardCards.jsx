import {
  FaFilePdf,
  FaCubes,
  FaRobot,
  FaQuestionCircle,
} from "react-icons/fa";

function DashboardCards({ stats }) {
  const cards = [
    {
      title: "Asset Documents",
      value: stats.documents,
      icon: <FaFilePdf />,
      color: "text-blue-600",
    },
    {
      title: "Chunks Indexed",
      value: stats.chunks,
      icon: <FaCubes />,
      color: "text-cyan-600",
    },
    {
      title: "Questions Asked",
      value: stats.questions,
      icon: <FaQuestionCircle />,
      color: "text-orange-500",
    },
    {
      title: "System Status",
      value: stats.status,
      icon: <FaRobot />,
      color: "text-green-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-lg transition"
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-slate-500 text-sm">{card.title}</p>

              <h2 className="text-3xl font-bold mt-2 text-slate-800">
                {card.value}
              </h2>
            </div>

            <div className={`text-3xl ${card.color}`}>
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;