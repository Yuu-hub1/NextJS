import '../globals.css'
import { Navbar } from '../components/navbar';
import Footer from '../components/footer';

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
