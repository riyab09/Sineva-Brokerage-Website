// // import { Users, Eye, DollarSign, Award, Activity, Building, TrendingUp, Star } from "lucide-react";

// // const Statistics = () => {
// //   const mainStats = [
// //     {
// //       number: "2,444+",
// //       label: "Properties Sold",
// //     },
// //     {
// //       number: "17M+", 
// //       label: "Total Revenue"
// //     },
// //     {
// //       number: "49+",
// //       label: "Active Agents"
// //     }
// //   ];

// //   const liveStats = [
// //     {
// //       icon: <Users className="h-6 w-6 text-sineva-orange" />,
// //       number: "370",
// //       label: "Active Consultations Today",
// //       change: "+12%",
// //       changeType: "positive"
// //     },
// //     {
// //       icon: <Eye className="h-6 w-6 text-sineva-orange" />,
// //       number: "2639", 
// //       label: "Properties Viewed This Week",
// //       change: "+24%",
// //       changeType: "positive"
// //     },
// //     {
// //       icon: <DollarSign className="h-6 w-6 text-sineva-orange" />,
// //       number: "$18.7M",
// //       label: "Investments This Month", 
// //       change: "+31%",
// //       changeType: "positive"
// //     },
// //     {
// //       icon: <Award className="h-6 w-6 text-sineva-orange" />,
// //       number: "98%",
// //       label: "Success Rate",
// //       badge: "Consistent"
// //     }
// //   ];

// //   const trustIndicators = [
// //     {
// //       icon: <Activity className="h-5 w-5 text-green-500" />,
// //       label: "Real-time activity"
// //     },
// //     {
// //       icon: <Building className="h-5 w-5 text-sineva-orange" />,
// //       label: "Licensed professionals"
// //     },
// //     {
// //       icon: <Star className="h-5 w-5 text-sineva-orange" />,
// //       label: "500+ successful investors"
// //     },
// //     {
// //       icon: <TrendingUp className="h-5 w-5 text-sineva-orange" />,
// //       label: "15+ markets served"
// //     }
// //   ];

// //   return (
// //     <section className="py-16 bg-white">
// //       <div className="container mx-auto px-4">
// //         {/* Main Statistics */}
// //         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
// //           {mainStats.map((stat, index) => (
// //             <div key={index} className="text-center">
// //               <div className="text-5xl lg:text-6xl font-bold text-gray-900 mb-2">
// //                 {stat.number}
// //               </div>
// //               <div className="text-gray-600 text-lg">
// //                 {stat.label}
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         {/* Live Statistics Cards */}
// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
// //           {liveStats.map((stat, index) => (
// //             <div key={index} className="stat-card">
// //               <div className="flex items-start justify-between mb-4">
// //                 {stat.icon}
// //                 {stat.change && (
// //                   <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
// //                     {stat.change}
// //                   </span>
// //                 )}
// //                 {stat.badge && (
// //                   <span className="text-xs text-green-700 bg-green-100 px-2 py-1 rounded-full">
// //                     {stat.badge}
// //                   </span>
// //                 )}
// //               </div>
// //               <div className="text-3xl font-bold text-gray-900 mb-2">
// //                 {stat.number}
// //               </div>
// //               <div className="text-sm text-gray-600">
// //                 {stat.label}
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         {/* Trust Indicators */}
// //         <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-600">
// //           {trustIndicators.map((indicator, index) => (
// //             <div key={index} className="flex items-center space-x-2">
// //               {indicator.icon}
// //               <span>{indicator.label}</span>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default Statistics;

// import { Users, Eye, DollarSign, Award, Activity, Building, Star, TrendingUp, Clock, MapPin } from "lucide-react";
// // import { useCounter } from "../hooks/useCounter";


// import { useEffect, useState } from "react";

// export function useCounter(target: number, duration: number = 2000) {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     let start = 0;
//     const increment = target / (duration / 10);
//     const interval = setInterval(() => {
//       start += increment;
//       if (start >= target) {
//         // Reset to 0 when reaching target to create infinite loop
//         start = 0;
//       }
//       setCount(Math.floor(start));
//     }, 16);
//     return () => clearInterval(interval);
//   }, [target, duration]);

//   return count;
// }

// const Statistics = () => {
//   const mainStats = [
//     {
//       number: 2444,
//       label: "Properties Sold",
//       suffix: "+"
//     },
//     {
//       number: 17,
//       label: "Total Revenue",
//       suffix: "M+"
//     },
//     {
//       number: 49,
//       label: "Active Agents",
//       suffix: "+"
//     }
//   ];

//   type LiveStat = {
//     icon: JSX.Element;
//     number: string | number;
//     label: string;
//     change?: string;
//     changeType?: string;
//     badge?: string;
//   };


// // ...existing useCounter code...

// interface LiveActivity {
//   person: string;
//   action: string;
//   time: string;
//   location: string;
//   investmentValue?: string;
// }

// const LiveActivityCard = ({ person, action, time, location, investmentValue }: LiveActivity) => {
//   return (
//     <div className=" rounded-xl shadow-xl border-b border-gray-400 p-4 flex items-center justify-between max-w-6xl mx-auto">
//       <div className="flex items-center space-x-4">
//         <div className="flex items-center">
//           <span className="bg-red-50 text-red-500 text-sm px-3 py-1 rounded-full flex items-center space-x-1">
//             <div className="w-1.5 h-1.5 bg-red-500  rounded-full animate-pulse"></div>
//             <span>LIVE ACTIVITY</span>
//           </span>
//         </div>
//         <div className="flex">
//           <DollarSign className="h-5 w-5 text-gray-800" />
       
//         <div className="flex-row items-center space-x-0">
          
//           <span className="text-gray-900 text-sm">
//             {person} {action}
//           </span>
       
//          <div className="flex items-center space-x-8 c text-gray-500">
//           <div className="flex items-center space-x-1">
//             <Clock className="h-4 w-4" />
//             <span>{time}</span>
//           </div>
//           <div className="flex items-center space-x-1">
//             <MapPin className="h-4 w-4" />
//             <span>{location}</span>
//           </div>
//            </div>
//             </div>
//         </div>
//       </div>

//       {investmentValue && (
//         <div className="text-right">
//           <div className="text-red-500 font-semibold">{investmentValue}</div>
//           <div className="text-sm text-gray-500">Investment Value</div>
//         </div>
//       )}
//     </div>
//   );
// };


// //   // const liveStats: LiveStat[] = [
// //   //   {
// //   //     icon: <Users className="h-6 w-6 text-sineva-orange" />,
// //   //     number: 370,
// //   //     label: "Active Consultations Today",
// //   //     change: "+12%",
// //   //     changeType: "positive",
// //   //     badge: undefined
// //   //   },
// //   //   // Add more liveStats objects here, making sure to include 'badge' if needed, e.g.:
// //   //   // {
// //   //   //   icon: <Award className="h-6 w-6 text-sineva-orange" />,
// //   //   //   number: 98,
// //   //   //   label: "Success Rate",
// //   //   //   badge: "Consistent"
// //   //   // }
// //   //   // ...existing code...
// //   // ];

// //   return (
    
// //  <section className="py-8 bg-white">
     
// //       <div className="container mx-auto px-4">
// //         {/* Live Activity Notification */}
// //         <div className="mb-8">
// //           <LiveActivityCard
// //             person="Sophie D."
// //             action="completed EB-5 investment documentation"
// //             time="2 hours ago"
// //             location="Houston, TX"
// //             investmentValue="$1.25M"
// //           />
// //         </div>

// //         {/* Live Statistics Cards */}
// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
// //            {/* {liveStats.map((stat, index) => {  */}
// //             const count = useCounter(parseInt(stat.number.toString()));
// //             return (
// //               <div key={index} className="stat-card">
// //                 <div className="flex items-start justify-between mb-4">
// //                   {stat.icon}
// //                   {stat.change && (
// //                     <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
// //                       {stat.change}
// //                     </span>
// //                   )}
// //                   {stat.badge && (
// //                     <span className="text-xs text-green-700 bg-green-100 px-2 py-1 rounded-full">
// //                       {stat.badge}
// //                     </span>
// //                   )}
// //                 </div>
// //                 <div className="text-3xl font-bold text-gray-900 mb-2">
// //                   {typeof stat.number === 'string' && stat.number.startsWith('$') ? '$' : ''}
// //                 </div>
// //                 <div className="text-sm text-gray-600">
// //                   {stat.label}
// //                 </div>
// //               </div>
// //             );
// //           })}
// //         </div> 
// //       </div>
// //     </section>
// //   );
// // };

// // export default Statistics;

// // ...existing imports and useCounter hook...

// const Statistics = () => {
//   const mainStats = [
//     {
//       number: 1776,
//       label: "Properties Sold",
//       suffix: "+"
//     },
//     {
//       number: 19,
//       label: "Total Revenue",
//       suffix: "M+"
//     },
//     {
//       number: 104,
//       label: "Active Agents",
//       suffix: "+"
//     }
//   ];

//   return (
//     <section className="py-8 bg-white">
//       <div className="container mx-auto px-4">
//         {/* Main Statistics with Counter */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
//           {mainStats.map((stat, index) => {
//             const count = useCounter(stat.number);
//             return (
//               <div key={index} className="text-center">
//                 <div className="text-6xl lg:text-7xl font-bold text-[#002E25] mb-2">
//                   {count}{stat.suffix}
//                 </div>
//                 <div className="text-[#4A7E74] text-lg">
//                   {stat.label}
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Live Activity Notification */}
//         <div className="mb-8">
//           <LiveActivityCard
//             person="Sophie D."
//             action="completed EB-5 investment documentation"
//             time="2 hours ago"
//             location="Houston, TX"
//             investmentValue="$1.25M"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Statistics;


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