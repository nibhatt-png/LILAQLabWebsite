import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Recent work · LILAQ",
  description: "Conferences, talks, posters, and other recent work from LILAQ at Harvey Mudd College.",
};

export default function RecentWork() {
  return (
    <div className="page">
      <Nav />
      <section className="container hero">
        <h1>Recent work</h1>
        <div className="hero-row">
          <p className="hero-lede">Conferences, talks, posters, and other places our work has been shared.</p>
        </div>
      </section>
      <section className="container recent-work">
        <div className="placeholder recent-work-empty">[Conference presentations, posters, and talks will go here]</div>
      </section>
      <Footer />
    </div>
  );
}
