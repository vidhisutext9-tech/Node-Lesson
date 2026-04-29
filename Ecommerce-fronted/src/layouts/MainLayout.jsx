import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const MainLayout = () => (
  <div className="min-h-screen bg-transparent text-slate-900">
    <Navbar />
    <main className="mx-auto min-h-[calc(100vh-180px)] max-w-7xl px-4 py-8 lg:px-6">
      <Outlet />
    </main>
    <Footer />
  </div>
);

export default MainLayout;
