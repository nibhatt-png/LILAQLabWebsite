import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import LiveAir from "@/components/LiveAir";
import SensorMap from "@/components/SensorMap";
import Research from "@/components/Research";
import Instrumentation from "@/components/Instrumentation";
import Learn from "@/components/Learn";
import People from "@/components/People";
import Footer from "@/components/Footer";

// Re-render with fresh PurpleAir readings at most every 2 minutes.
export const revalidate = 120;

export default function Home() {
  return (
    <div className="page">
      <Nav />
      <Hero />
      <LiveAir />
      <SensorMap />
      <Research />
      <Instrumentation />
      <Learn />
      <People />
      <Footer />
    </div>
  );
}
