import "./globals.css";

export const metadata = {
  title: "Paulo Henrique Rosa",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <a href="/">Início</a>
        {children}
      </body>
    </html>
  );
}
