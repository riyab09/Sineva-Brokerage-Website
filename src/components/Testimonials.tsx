import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      rating: 5,
      text: "Sineva identified an excellent manufacturing business opportunity in San Antonio. Their due diligence and support throughout the EB-5 process was exceptional.",
      author: "Ahmed Al-Rashid",
      title: "Manufacturing Investor",
      company: "Al-Rashid Industries", 
      location: "Dubai → San Antonio, TX",
      investmentAmount: "$1.85M",
      propertyType: "Manufacturing Business",
      avatar: "AA"
    },
    {
      id: 2,
      rating: 5,
      text: "We purchased a stunning River Oaks estate through Sineva. Their attention to detail and deep market knowledge made our American dream a reality.",
      author: "Sophie Dubois",
      title: "Luxury Investor",
      company: "Dubois Estate",
      location: "Paris → Houston, TX", 
      investmentAmount: "$1.25M",
      propertyType: "Luxury Residential",
      avatar: "SD"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentTestimonial];

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Trusted by International Investors
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Join hundreds of successful investors who've achieved their American dream through our expertise
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-8 lg:space-y-0 lg:space-x-12">
              
              {/* Testimonial Content */}
              <div className="flex-1">
                {/* Rating */}
                <div className="flex items-center mb-6">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                  <span className="ml-2 font-semibold text-gray-900">{current.rating}.0</span>
                </div>

                {/* Quote */}
                <blockquote className="text-xl lg:text-2xl text-gray-900 mb-8 leading-relaxed">
                  "{current.text}"
                </blockquote>

                {/* Author */}
                <div className="mb-6">
                  <div className="font-bold text-lg text-gray-900">{current.author}</div>
                  <div className="text-gray-600">{current.title} • {current.company}</div>
                  <div className="text-sineva-orange text-sm font-medium">{current.location}</div>
                </div>
              </div>

              {/* Investment Details */}
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center w-20 h-20 bg-primary text-white rounded-full text-xl font-bold mb-6">
                  {current.avatar}
                </div>
                
                <div className="space-y-4 min-w-[200px]">
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Investment Amount</div>
                    <div className="text-2xl font-bold text-sineva-orange">{current.investmentAmount}</div>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Property Type</div>
                    <div className="font-semibold text-gray-900">{current.propertyType}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center mt-8 space-x-4">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft className="h-5 w-5 text-gray-600" />
            </button>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-sineva-orange' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ChevronRight className="h-5 w-5 text-gray-600" />
            </button>
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-600 mb-4">Ready to join our success stories?</p>
            <button className="btn-sineva-primary">
              Schedule Your Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;