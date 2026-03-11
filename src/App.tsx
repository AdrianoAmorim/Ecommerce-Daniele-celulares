import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { LoadingProvider } from './context/LoadingContext';
import { GlobalLoader } from './components/GlobalLoader';
import { AppRouter } from './routes/AppRouter';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <LoadingProvider>
          <GlobalLoader />
          <AppRouter />
        </LoadingProvider>
      </CartProvider>
    </AuthProvider>
  );
}
