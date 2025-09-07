import { Briefcase, Building, Home, Globe, Heart, TrendingUp } from "lucide-react";
import { Button } from "./ui/button";

const Services = () => {
  const mainServices = [
    {
      icon: <Briefcase className="h-8 w-8 text-sineva-orange" />,
      title: "Business Brokerage",
      description: "Tinder for businesses - smart matching platform connecting buyers and sellers worldwide",
      features: [
        "Business valuation",
        "Smart matching algorithm", 
        "International reach",
        "Due diligence support"
      ]
    },
    {
      icon: <Building className="h-8 w-8 text-sineva-orange" />,
      title: "Commercial Real Estate",
      description: "Premium commercial properties for investment, development, and business operations",
      features: [
        "Office buildings",
        "Retail spaces",
        "Industrial properties",
        "Investment analysis"
      ]
    },
    {
      icon: <Home className="h-8 w-8 text-sineva-orange" />,
      title: "Residential Properties", 
      description: "Luxury homes and residential properties across our international markets",
      features: [
        "Luxury homes",
        "Investment properties",
        "Relocation services",
        "Property management"
      ]
    }
  ];

  const specializedServices = [
    {
      icon: <Globe className="h-12 w-12 text-primary bg-gray-100 p-3 rounded-full" />,
      title: "International Services",
      description: "Cross-border transactions and international property investments",
      features: [
        "US market access",
        "Canadian properties", 
        "Latin America expansion",
        "Currency guidance"
      ]
    },
    {
      icon: <Heart className="h-12 w-12 text-sineva-orange bg-gray-100 p-3 rounded-full" />,
      title: "Concierge Services",
      description: "Complete support from business acquisition to US settlement and beyond",
      features: [
        "Visa assistance",
        "Business setup",
        "Banking solutions", 
        "Lifestyle integration"
      ]
    },
    {
      icon: <TrendingUp className="h-12 w-12 text-gray-600 bg-gray-100 p-3 rounded-full" />,
      title: "Investment Advisory",
      description: "Expert guidance on real estate and business investment opportunities",
      features: [
        "Market analysis",
        "ROI projections",
        "Risk assessment",
        "Portfolio diversification"
      ]
    }
  ];

  return (
    <section className="py-10 ">
      <div className="container mx-auto px-4">
       
 {/* Secondary hero section */}
        <div className="text-center mb-6">
          <h2 className="text-2xl lg:text-4xl font-bold text-gray-900 mb-6">
            Where Business, Immigration & Real Estate Come Together
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto">
            Specialized real estate services for entrepreneurs and professionals 
            immigrating with their business to the U.S. and Canada. More than agents - we 
            are your allies.
          </p>
        </div>
        {/* Main Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 border-b border-gray-400-xl mb-6">
          {mainServices.map((service, index) => (
            <div key={index} className="card-sineva">
              <div className="mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6 text-sm">
                {service.description}
              </p>
              <ul className="space-y-3 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-sineva-orange rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full">
                Learn More
              </Button>
            </div>
          ))}
        </div>

        {/* Specialized Services */}
        <div className="grid md:grid-cols-3 gap-8">
          {specializedServices.map((service, index) => (
            <div key={index} className="card-sineva">
              <div className="mb-6 flex justify-center">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-3 text-sm text-center">
                {service.description}
              </p>
              <ul className="space-y-3 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-sineva-orange rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full">
                Learn More
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;