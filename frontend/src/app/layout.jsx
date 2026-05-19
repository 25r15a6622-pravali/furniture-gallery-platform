import "./globals.css";

export const metadata = {
  title: "Furniture Gallery Admin",
  description: "Admin dashboard for the furniture gallery platform.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
