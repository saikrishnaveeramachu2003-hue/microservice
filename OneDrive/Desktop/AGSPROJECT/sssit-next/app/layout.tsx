import Navbar from "../Components/Navigation/Navbar";
import Header from "../Components/Navigation/header";
import Footer from "../Components/Implementation/Footer";
import WhatsApp from "../Components/Common/Whatsapp";
import AnalyticsProvider from "./AnalyticsProvider";
import BootstrapClient from "./BootstrapClient";

import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";



import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Top IT Training Institute in Hyderabad – Kukatpally / KPHB",
  description: "Best IT Training Institute with 100% Placement Support",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <BootstrapClient />
        <AnalyticsProvider/>

        <header className="site-header">
          <div className="logo-section">
            <Header />
          </div>

          <div className="nav-section">
            <Navbar/>
          </div>
        </header>

        <main className="app-main">
          {children}
        </main>

        <WhatsApp />
        <Footer />
      </body>
    </html>
  );
}