import "./globals.css";

export const metadata = {
  title: "NCP — Nickname Crypto Pay",
  description: "Send crypto by nickname. No addresses. No mistakes."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
