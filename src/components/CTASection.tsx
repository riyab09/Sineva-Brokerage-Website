import { Button } from "./ui/button";

const CTASection = () => {
  return (
    <section className="bg-primary mb-20 max-w-4xl container mx-auto px-4 border-b rounded-2xl border-gray-100 py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
          Ready to Start Your Journey?
        </h2>
        <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
          Whether you're looking to invest in real estate or need our specialized immigration-focused services, we're here to guide you every step of the way.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Button className="bg-white text-primary hover:bg-gray-50 px-8 py-3 text-lg">
            View Properties →
          </Button>
          <Button className="btn-sineva-secondary px-8 py-3 text-lg">
            Schedule Consultation
          </Button>
          <Button className="btn-sineva-secondary px-8 py-3 text-lg">
            View Businesses
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;