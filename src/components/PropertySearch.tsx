import { Search, Filter, Building, Home, Briefcase, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const PropertySearch = () => {
  return (
    <section className=" py-4   ">
       <div className="container mx-auto px-4 border-b border-gray-100 max-w-4xl ">
        {/* Search Interface */}
        <div className="bg-white rounded-2xl  p-8  mb-3">
          <div className="flex flex-col lg:flex-row items-center space-y-4 lg:space-y-0 lg:space-x-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-4 text-gray-400" />
              <Input 
                placeholder="Search by location, property type, or keywords..."
                className="pl-12 h-12 text-base"
              />
            </div>
            <Button variant="outline" className="flex items-center space-x-2 h-12 px-6">
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </Button>
          </div>

          {/* Property Type Filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            <Button variant="default" className="flex items-center space-x-2">
              <Building className="h-4 w-4" />
              <span>All Properties</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2">
              <Home className="h-4 w-4" />
              <span>Residential</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2">
              <Building className="h-4 w-4" />
              <span>Commercial</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2">
              <Briefcase className="h-4 w-4" />
              <span>Business</span>
            </Button>
          </div>

          {/* Search Button */}
          <div className="flex justify-center">
            <Button className="btn-sineva-primary flex items-center space-x-2 px-8">
              <Search className="h-5 w-5" />
              <span>Find Properties (17)</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropertySearch;