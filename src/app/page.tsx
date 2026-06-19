import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Ecosystem from "@/components/Ecosystem";
import Catalog from "@/components/Catalog";
import Advantages from "@/components/Advantages";
import Reviews from "@/components/Reviews";
import CtaFooter from "@/components/CtaFooter";
import Modals from "@/components/Modals";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Ecosystem />
        <Catalog />
        <Advantages />
        <Reviews />
        <CtaFooter />
      </main>
      <Modals />
    </>
  );
}
