import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./globals.css";
export const metadata = {
  title: "DevTrack AI",
  description: "A JavaScript workspace for student developers.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="wrap pb-14">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
