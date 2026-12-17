import "./src/styles.css";

export const metadata = {
  title: "Studio Halden — architecture, Oslo and Ålesund",
  description:
    "A sample architecture practice portfolio: six selected works with flags and filters, a studio, a four-stage process, and contact details. Fictional studio, built as a portfolio template by JayOd Studios."
};

export const viewport = {
  themeColor: "#f4f1e9"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');"
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
