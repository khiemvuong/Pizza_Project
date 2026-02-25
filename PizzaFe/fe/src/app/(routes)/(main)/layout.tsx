import Header from '@/shared/widgets/header';
import Footer from '@/shared/widgets/footer';
import CartPopUpModal from '@/shared/components/main-components/modals/CartPopUpModal';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-cream text-charcoal selection:bg-gold/30">
      <Header />
      <CartPopUpModal />
      <main className="grow">{children}</main>
      <Footer />
    </div>
  );
}
