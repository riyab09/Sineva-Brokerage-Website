import { Building2, ArrowRight, Play } from "lucide-react";

const Hero = () => {
  return (
  <>
     {/* Notification Bar */}
      <div className="py-2">
        <div className="container mx-auto px-6">
          <div className="flex justify-center items-center">
            <span className="text-xl bg-red-100 rounded-full">
              <span className=" text-red-500 px-8 py-2 ">
                Premium Real Estate
               • International Investors
              </span>
            </span>
          </div>
        </div>
      </div>


    <section className=" py-10 lg:py-2">
      <div className="container mx-auto px-4">
        {/* Main hero content */}
        <div className="text-center mb-4">
          <h1 className="text-12xl lg:text-8xl font-bold text-gray-900 mb-6 leading-tight">
            Premium Real Estate
            <br />
            <span className="text-[#FF7155]">Made Simple</span>
          </h1>
          <p className="text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Connect with North America's most trusted real estate professionals.
            <br />
            <span className="font-semibold">20+ years of expertise</span> backing every transaction.
          </p>

          {/* Stats row */}
          <div className="flex flex-col lg:flex-row items-center justify-center space-y-4 lg:space-y-0 lg:space-x-12 mb-8 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-sineva-orange rounded-full"></div>
              <span>Licensed Professionals</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-sineva-orange rounded-full"></div>
              <span>514+ Successful Investors</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-sineva-orange rounded-full"></div>
              <span>21+ Countries Served</span>
            </div>
          </div>
<div className="flex flex-row items-center justify-center space-x-4">
  <button className="bg-[#FF7155] text-xl hover:bg-[#ff8468] text-white px-6 py-3 rounded-lg flex items-center space-x-2 shadow-lg transition-all">
    <Building2 className="h-5 w-5" />
    <span>Browse Properties</span>
    <ArrowRight className="h-4 w-4" />
  </button>
  <button className="bg-white hover:bg-gray-50 text-gray-900 px-6 py-3  rounded-lg flex items-center space-x-2 border border-gray-200 shadow-xl transition-all">
    <Play className="h-4 w-4" />
    <span>Watch Our Story</span>
    <ArrowRight className="h-4 w-4" />
  </button>
</div>
        </div>

        {/* Secondary hero section */}
        {/* <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            Where Business, Immigration & Real Estate Come Together
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto">
            Specialized real estate services for entrepreneurs and professionals 
            immigrating with their business to the U.S. and Canada. More than agents - we 
            are your allies.
          </p>
        </div> */}
      </div>
    </section>
    </>
  );
};

export default Hero;