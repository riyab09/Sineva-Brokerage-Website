import { Users, Eye, DollarSign, Award } from "lucide-react";

interface StatCard {
  icon: JSX.Element;
  number: string;
  label: string;
  change?: string;
  badge?: string;
}

const StatisticsCards = () => {
  const stats: StatCard[] = [
    {
      icon: <Users className="h-6 w-6 text-red-400" />,
      number: "518",
      label: "Active Consultations Today",
      change: "+12%"
    },
    {
      icon: <Eye className="h-6 w-6 text-red-400" />,
      number: "2844",
      label: "Properties Viewed This Week",
      change: "+24%"
    },
    {
      icon: <DollarSign className="h-6 w-6 text-red-400" />,
      number: "$18.7M",
      label: "Investments This Month",
      change: "+31%"
    },
    {
      icon: <Award className="h-6 w-6 text-red-400" />,
      number: "98%",
      label: "Success Rate",
      badge: "Consistent"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto px-4">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex-column justify-center mb-4">
            {stat.icon}
            {stat.badge ? (
              <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full">
                {stat.badge}
              </span>
            ):stat.change ? (
              <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
                {stat.change}
              </span>
            ): null}
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
          <div className="text-sm text-gray-500">{stat.label}</div>
        </div>
      ))}

      {/* Trust Indicators */}
      <div className="col-span-full mt-8">
        <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Real-time activity</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
            <span>Licensed professionals</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
            <span>500+ successful investors</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
            <span>15+ markets served</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsCards;