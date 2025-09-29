import { Outlet } from "react-router";
import Footer from "./components/Footer";
import Header from "./components/Header";

function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <header>
        <Header />
      </header>
      <main className="pt-20 pb-10 grow">
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default MainLayout;