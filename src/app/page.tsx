import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductsSection from "@/components/ProductsSection";
import ComposeBoxForm from "@/components/ComposeBoxForm";
import OccasionsSection from "@/components/OccasionsSection";
import KashrutSection from "@/components/KashrutSection";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import MobileCartBar from "@/components/MobileCartBar";
import Toast from "@/components/Toast";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProductsSection />
        <ComposeBoxForm />
        <OccasionsSection />
        <KashrutSection />
      </main>
      <Footer />
      <CartDrawer />
      <WhatsAppFloatingButton />
      <MobileCartBar />
      <Toast />
    </>
  );
}
