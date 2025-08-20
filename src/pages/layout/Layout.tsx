import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <Header />
      <main className="min-h-[40vh]">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
