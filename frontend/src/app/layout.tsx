import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import "../styles/globals.css"


export const metadata = {
  title: "Servicios de tecnologia | Zack",
  description: "Instalacion de camaras, reparacion de computadoras y domotica",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return(
    <html>
      <body className="bt-gray-100 text-gray-900">
        <NavBar />
        <main className="min-h-screen container mx-auto px-4 py-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}