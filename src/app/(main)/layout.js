import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import CartSheet from "@/components/cart/cart-sheet";

export default function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartSheet />
    </div>
  );
}
