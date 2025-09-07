import { Users, Eye, DollarSign, Award, Activity, Building, Star, TrendingUp, Clock, MapPin } from "lucide-react";
import { useEffect, useState } from "react";

// Counter Hook
export function useCounter(target: number, duration: number = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 10);
    const interval = setInterval(() => {
      start += increment;
      if (start >= target) {
        start = 0; // Reset to create infinite loop
      }
      setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(interval);
  }, [target, duration]);

  return count;
}

// Types
interface LiveActivity {
  person: string;
  action: string;
  time: string;
  location: string;
  investmentValue?: string;
}

// LiveActivityCard Component
const LiveActivityCard = ({ person, action, time, location, investmentValue }: LiveActivity) => {
  return (
    <div className="rounded-xl shadow-sm border bg-white border-gray-100 p-4 flex items-center justify-between max-w-6xl mx-auto">
      <div className="flex items-center space-x-4">
        <div className="flex items-center">
          <span className="bg-red-50 text-red-500 text-sm px-3 py-1 rounded-full flex items-center space-x-1">
            <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
            <span>LIVE ACTIVITY</span>
          </span>
        </div>
        <div className="flex">
          <DollarSign className="h-5 w-5 text-gray-800" />
          <div className="flex-col space-y-1">
            <span className="text-gray-900 text-sm">
              {person} {action}
            </span>
            <div className="flex items-center space-x-4 text-gray-500 text-sm">
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{time}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="h-4 w-4" />
                <span>{location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {investmentValue && (
        <div className="text-right">
          <div className="text-red-500 font-semibold">{investmentValue}</div>
          <div className="text-sm text-gray-500">Investment Value</div>
        </div>
      )}
    </div>
  );
};

// Main Statistics Component
const Statistics = () => {
  const mainStats = [
    {
      number: 1776,
      label: "Properties Sold",
      suffix: "+"
    },
    {
      number: 19,
      label: "Total Revenue",
      suffix: "M+"
    },
    {
      number: 104,
      label: "Active Agents",
      suffix: "+"
    }
  ];

  return (
    <section className="py-8 ">
      <div className="container mx-auto px-4">
        {/* Main Statistics with Counter */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {mainStats.map((stat, index) => {
            const count = useCounter(stat.number);
            return (
              <div key={index} className="text-center">
                <div className="text-6xl lg:text-7xl font-bold text-[#002E25] mb-2">
                  {count}{stat.suffix}
                </div>
                <div className="text-[#4A7E74] text-lg">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Activity Notification */}
        <div className="mb-8">
          <LiveActivityCard
            person="Sophie D."
            action="completed EB-5 investment documentation"
            time="2 hours ago"
            location="Houston, TX"
            investmentValue="$1.25M"
          />
        </div>
      </div>
    </section>
  );
};

export default Statistics;