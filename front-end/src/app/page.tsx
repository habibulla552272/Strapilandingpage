import Features from "../component/Features";
import Footer from "../component/Footer";
import Hero from "../component/Hero";
import NavBar from "../component/Navbar";

export default function Home() {
  return (
    <div className="bg-white">
      <NavBar />
      <Hero />
      <Features />
      <Footer />
    </div>
  );
}
