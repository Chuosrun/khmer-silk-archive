import collection from "../collection.config.js";

export const metadata = {
  title: `${collection.name} — Khmer Living Archive`,
  description: collection.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          backgroundColor: "#0f1419",
          color: "#e8eaed",
          fontFamily: "Georgia, 'Times New Roman', serif",
          minHeight: "100vh",
        }}
      >
        {children}
      </body>
    </html>
  );
}
