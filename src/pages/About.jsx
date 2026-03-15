import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CompanySection from "../components/CompanySection";
import Founders from "../components/Founders";
import Team from "../components/Team";
import AIOverview from "../components/AIOverview";
import Reasons from "../components/Reasons";
import JoinUs from "../components/JoinUs";
import Footer from "../components/Footer";

export default function About() {
  return (
    <div style={{ minHeight: '100vh', background: '#fff' }}>
      <Navbar />
      <Hero />
      <CompanySection />
      <Founders />
      <Team />
      <AIOverview />
      <Reasons />
      <JoinUs />
      <Footer />
    </div>
  );
}
