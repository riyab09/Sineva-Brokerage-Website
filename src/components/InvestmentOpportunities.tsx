import { TrendingUp, Users, Building } from "lucide-react";

const InvestmentOpportunities = () => {
  const markets = [
    {
      country: "US",
      countryCode: "US",
      city: "Miami, FL",
      type: "Business Immigration Hub",
      properties: "1,200+",
      specialists: "25",
      avgPrice: "$850K",
      growth: "+12%",
      icon: <TrendingUp className="h-5 w-5 text-sineva-orange" />
    },
    {
      country: "CA", 
      countryCode: "CA",
      city: "Toronto, ON",
      type: "Startup Visa Program",
      properties: "800+",
      specialists: "18",
      avgPrice: "$920K CAD",
      growth: "+15%",
      icon: <TrendingUp className="h-5 w-5 text-sineva-orange" />
    },
    {
      country: "US",
      countryCode: "US", 
      city: "Austin, TX",
      type: "Tech Entrepreneur Hub",
      properties: "600+",
      specialists: "22",
      avgPrice: "$650K",
      growth: "+18%",
      icon: <TrendingUp className="h-5 w-5 text-sineva-orange" />
    },
    {
      country: "MX",
      countryCode: "MX",
      city: "Mexico City, MX",
      type: "USMCA Business Bridge",
      properties: "400+",
      specialists: "15",
      avgPrice: "$420K",
      growth: "+22%",
      icon: <TrendingUp className="h-5 w-5 text-sineva-orange" />
    },
    {
      country: "US", 
      countryCode: "US",
      city: "Los Angeles, CA", 
      type: "EB-5 Investment Center",
      properties: "900+",
      specialists: "28",
      avgPrice: "$1.2M",
      growth: "+8%",
      icon: <TrendingUp className="h-5 w-5 text-sineva-orange" />
    },
    {
      country: "CA",
      countryCode: "CA",
      city: "Vancouver, BC",
      type: "Investor Immigration", 
      properties: "500+",
      specialists: "19",
      avgPrice: "$850K CAD",
      growth: "+14%",
      icon: <TrendingUp className="h-5 w-5 text-sineva-orange" />
    }
  ];

  return (
    <section className="py-10 ">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center space-x-2 text-sm text-sineva-orange font-medium mb-4">
            <div className="w-2 h-2 bg-sineva-orange rounded-full animate-pulse"></div>
            <span>Live Market Data</span>
          </div>
        </div>
        
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Investment Opportunities by Market
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore specialized business immigration programs across North America. Real-time data for strategic investment decisions.
          </p>
        </div>

        {/* Markets Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {markets.map((market, index) => (
            <div key={index} className="card-sineva group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-lg font-bold text-gray-500">
                    {market.country}
                  </span>
                  <span className="text-sm text-gray-400">
                    {market.countryCode}
                  </span>
                  <span className="text-lg font-semibold text-gray-900">
                    {market.city}
                  </span>
                </div>
                {market.icon}
              </div>

              <div className="mb-4">
                <span className="inline-block bg-red-50 text-red-600 text-xs px-3 py-1 rounded-full">
                  {market.type}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <Building className="h-4 w-4 text-gray-400" />
                  <div>
                    <div className="font-semibold text-gray-900">{market.properties}</div>
                    <div className="text-xs text-gray-500">Properties</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-gray-400" />
                  <div>
                    <div className="font-semibold text-gray-900">{market.specialists}</div>
                    <div className="text-xs text-gray-500">Specialists</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div>
                  <div className="text-xl font-bold text-gray-900">{market.avgPrice}</div>
                  <div className="text-xs text-gray-500">Avg Price</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-green-600">{market.growth}</div>
                  <div className="text-xs text-gray-500">YoY Growth</div>
                </div>
              </div>
            </div>
          ))}
        </div>
         {/* Secondary hero section */}
      </div>
    </section>
  );
};

export default InvestmentOpportunities;