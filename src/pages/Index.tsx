import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import PropertySearch from "../components/PropertySearch";
import StatisticsCards from '../components/StatisticsCards';
import Statistics from "../components/Statistics";
import InvestmentOpportunities from "../components/InvestmentOpportunities";
import Testimonials from "../components/Testimonials";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen  bg-gradient-to-br from-white via-orange-50 to-orange-50/30">
      <Header />
      <Hero />
      <PropertySearch />
      <Statistics />
      <StatisticsCards />
      <InvestmentOpportunities />
      <Services />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;