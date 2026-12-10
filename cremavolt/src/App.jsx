import { useEffect, useRef } from "react";
import data, { gaItem } from "./lib/content";
import { CartProvider } from "./lib/cart";
import { track } from "./lib/tracking";
import { resolveRoute } from "./routes";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProofStrip from "./components/ProofStrip";
import ProblemSolution from "./components/ProblemSolution";
import Benefits from "./components/Benefits";
import HowItWorks from "./components/HowItWorks";
import Anatomy from "./components/Anatomy";
import UseCases from "./components/UseCases";
import Specs from "./components/Specs";
import Compatibility from "./components/Compatibility";
import Comparison from "./components/Comparison";
import GoodToKnow from "./components/GoodToKnow";
import Bundles from "./components/Bundles";
import SocialProof from "./components/SocialProof";
import Guarantee from "./components/Guarantee";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import StickyBar from "./components/StickyBar";
import CartDrawer from "./components/CartDrawer";
import PolicyPage from "./components/PolicyPage";

export default function App({ path = "/" }) {
  const footerRef = useRef(null);
  const route = resolveRoute(path);
  const isPolicy = route.type === "policy";

  useEffect(() => {
    if (isPolicy) return;
    const single = data.offers[0];
    track("view_item", { value: single.price, items: [gaItem(single, 1)] });
  }, [isPolicy]);

  return (
    <CartProvider>
      <AnnouncementBar />
      <Header home={!isPolicy} />
      <main id="main" className={isPolicy ? "" : "pb-[68px] md:pb-0"}>
        {isPolicy ? (
          <PolicyPage slug={route.slug} />
        ) : (
          <>
            <Hero variant={route.variant} />
            <ProofStrip />
            <ProblemSolution />
            <Benefits />
            <HowItWorks />
            <Anatomy />
            <UseCases />
            <Specs />
            <Compatibility />
            <Comparison />
            <GoodToKnow />
            <Bundles />
            <SocialProof />
            <Guarantee />
            <FAQ />
            <FinalCTA />
          </>
        )}
      </main>
      <Footer ref={footerRef} />
      {!isPolicy && <StickyBar footerRef={footerRef} />}
      <CartDrawer />
    </CartProvider>
  );
}
