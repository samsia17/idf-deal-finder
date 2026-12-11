import { useEffect, useRef } from "react";
import data, { gaItem } from "./lib/content";
import { CartProvider } from "./lib/cart";
import { track } from "./lib/tracking";
import { resolveRoute } from "./routes";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import HowItWorks from "./components/HowItWorks";
import UseCases from "./components/UseCases";
import Comparison from "./components/Comparison";
import TrustBar from "./components/TrustBar";
import Savings from "./components/Savings";
import GoodToKnow from "./components/GoodToKnow";
import SocialProof from "./components/SocialProof";
import Guarantee from "./components/Guarantee";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import StickyBar from "./components/StickyBar";
import CartDrawer from "./components/CartDrawer";
import PolicyPage from "./components/PolicyPage";
import ExpressPage from "./components/ExpressPage";

export default function App({ path = "/" }) {
  const footerRef = useRef(null);
  const route = resolveRoute(path);
  const isPolicy = route.type === "policy";

  useEffect(() => {
    if (isPolicy) return;
    const single = data.offers[0];
    track("view_item", { value: single.price, items: [gaItem(single, 1)] });
  }, [isPolicy]);

  if (route.express) {
    return (
      <CartProvider>
        <ExpressPage footerRef={footerRef} />
        <Footer ref={footerRef} />
        <CartDrawer />
      </CartProvider>
    );
  }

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
            <TrustBar />
            <Benefits />
            <Savings />
            <HowItWorks />
            <Comparison />
            <UseCases />
            <SocialProof />
            <Guarantee />
            <GoodToKnow />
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
