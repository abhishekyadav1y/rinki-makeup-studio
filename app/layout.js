import "./globals.css";

export const metadata = {
  title: "Rinki Kesharwani | Freelance Makeup Artist in Prayagraj",
  description:
    "Professional freelance makeup, hair and skin services by Rinki Kesharwani. Home service available across Prayagraj.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}