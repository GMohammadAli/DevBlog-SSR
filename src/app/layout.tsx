import "@/styles/blogs.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import StoreProvider from "./StoreProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="app">
        <StoreProvider>
          <NavBar />
          <main className="container main-grid">{children}</main>
        </StoreProvider>
        <Footer />
      </body>
    </html>
  );
}
