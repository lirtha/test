import "./globals.css";

export const metadata = { title: "방명록" };

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
