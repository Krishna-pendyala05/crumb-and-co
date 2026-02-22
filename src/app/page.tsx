import Hero from "@/components/Hero";
import Flavors from "@/components/Flavors";
import CustomOrders from "@/components/CustomOrders";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <div id="home"><Hero /></div>
      <div id="cakes"><Flavors /></div>
      <div id="custom"><CustomOrders /></div>
      <div id="about"><About /></div>
      <div id="contact"><Footer /></div>
    </main>
  );
}
