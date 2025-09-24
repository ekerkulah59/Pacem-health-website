import "./globals.css";
import Header from '../components/Header';
import Footer from '../components/Footer';

export const metadata = {
  title: "Pacem Health - Powering Africa's Health Future",
  description: "Pacem Health - Delivering innovative healthcare solutions across Africa. Partnering with ministries, funders, and communities to build resilient health systems.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
