import { Slot } from 'expo-router';
import { AuthProvider } from '../context/AuthContext';
import { ProductProvider } from '../context/ProductContext';

export default function RootLayout() {
  return (
      <AuthProvider>
        <ProductProvider>
          <Slot />
        </ProductProvider>
      </AuthProvider>
  );
}
