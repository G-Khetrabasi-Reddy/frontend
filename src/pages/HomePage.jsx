import { Users, Banknote, RefreshCcw } from "lucide-react";

const HomePage = () => {
  const stats = [
    {
      title: "Total Customers",
      icon: <Users size={28} />,
      bg: "bg-gradient-to-br from-blue-100 to-blue-50",
      color: "text-blue-600",
      value: "1,248",
    },
    {
      title: "Total Accounts",
      icon: <Banknote size={28} />,
      bg: "bg-gradient-to-br from-green-100 to-emerald-50",
      color: "text-green-600",
      value: "2,931",
    },
    {
      title: "Total Transactions",
      icon: <RefreshCcw size={28} />,
      bg: "bg-gradient-to-br from-purple-100 to-pink-50",
      color: "text-purple-600",
      value: "58,204",
    },
  ];

  return (
    <div className="p-4 max-w-6xl mx-auto">
      
      {/* Welcome Section */}
      <section className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-1">Welcome 👋</h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          Welcome to <span className="font-semibold">Bank Simulation</span> — a platform
          to manage customers, bank accounts, and transactions.
        </p>
      </section>

      {/* Statistic Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((item) => (
          <div
            key={item.title}
            className="group bg-white rounded-2xl border shadow-sm hover:shadow-md transition p-4 flex items-center gap-3 cursor-pointer"
          >
            {/* Icon */}
            <div
              className={`w-12 h-12 flex items-center justify-center rounded-full ${item.bg}`}
            >
              <span className={`text-2xl ${item.color}`}>{item.icon}</span>
            </div>

            {/* Text */}
            <div>
              <p className="text-gray-500 text-sm font-medium">{item.title}</p>
              <p className="text-xl font-semibold text-gray-800">{item.value}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default HomePage;