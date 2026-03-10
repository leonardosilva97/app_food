import { AppProvider } from '@/context/AppContext';
import { Header } from '@/components/Header';
import { CategoryNav } from '@/components/CategoryNav';
import { BottomNav } from '@/components/BottomNav';
import { Menu } from '@/components/Menu';
import { ProductDetail } from '@/components/ProductDetail';
import { Cart } from '@/components/Cart';
import { Address } from '@/components/Address';
import { Confirmation } from '@/components/Confirmation';
import { OrderSuccess } from '@/components/OrderSuccess';
import { Login } from '@/components/Login';
import { Orders } from '@/components/Orders';
import { useNavigation } from '@/hooks/useNavigation';
import './App.css';

function AppContent() {
  const { currentView } = useNavigation();

  const renderView = () => {
    switch (currentView) {
      case 'menu':
        return (
          <>
            <Header />
            <CategoryNav />
            <main className="pt-0">
              <Menu />
            </main>
            <BottomNav />
          </>
        );
      case 'product-detail':
        return <ProductDetail />;
      case 'cart':
        return <Cart />;
      case 'address':
        return <Address />;
      case 'confirmation':
        return <Confirmation />;
      case 'success':
        return <OrderSuccess />;
      case 'login':
        return <Login />;
      case 'orders':
        return <Orders />;
      default:
        return (
          <>
            <Header />
            <CategoryNav />
            <main className="pt-0">
              <Menu />
            </main>
            <BottomNav />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderView()}
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
