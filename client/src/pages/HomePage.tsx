import Footer from "../components/Footer";
import Header from "../components/Header";
import ProductList from "../components/ProductList";
import Subscriptions from "../components/Subscriptions";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans text-stone-800">
      <Header />
      <main>
        <ProductList />
        <Subscriptions />
      </main>
      <Footer />
    </div>
  );
}
