import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

export const metadata = {
  title: "Aarav Mehta | Creative Developer",
  description: "A super modern and engaging portfolio built with Next.js and Bootstrap."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
