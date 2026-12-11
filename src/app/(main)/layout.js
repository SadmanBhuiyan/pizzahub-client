import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { CartProvider } from "@/lib/cart-context";
import { WishlistProvider } from "@/lib/wishlist-context";
import CartSheet from "@/components/cart/cart-sheet";

export default function MainLayout({ children }) {
  return (
    <CartProvider>
      <WishlistProvider>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartSheet />
        </div>
      </WishlistProvider>
    </CartProvider>
  );
}
