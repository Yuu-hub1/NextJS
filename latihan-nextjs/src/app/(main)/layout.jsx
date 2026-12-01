import '../globals.css'
import { Navbar } from '../components/navbar';
import Footer from '../components/footer';

export const metadata = {
  title: {
    default: "Toko Kopi Nusantara",          // Dipakai jika halaman anak tidak mengatur title
    template: "%s | Toko Kopi Nusantara",   // %s otomatis diganti dengan title milik page.jsx
  },
  description: "Katalog kopi dan teh pilihan berkualitas.",
};

export default function LandingLayout({ children }) {

  return (
    <html lang="id">
      <body>
            <div className="min-h-screen flex flex-col">
              <Navbar/>
              
              <main className="flex-grow">{children}</main>

              <Footer/>
            </div>
          </body>
    </html>
  );
}
