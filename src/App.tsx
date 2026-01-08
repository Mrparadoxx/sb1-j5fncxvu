import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import EditorialCollage from './components/EditorialCollage';
import StoreLocations from './components/StoreLocations';
import Engagement from './components/Engagement';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ProductGrid />
        <EditorialCollage />
        <StoreLocations />
        <Engagement />
      </main>
      <Footer />
    </div>
  );
}

export default App;
