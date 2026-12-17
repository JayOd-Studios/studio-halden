import "./src/styles.css";

export const metadata = {
  title: "Studio Halden — architecture and interiors, Oslo",
  description:
    "A sample architecture practice portfolio: selected works, a project index and detail dialogs. Fictional studio, built as a portfolio template by JayOd Studios."
};

export const viewport = {
  themeColor: "#edeadf"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
