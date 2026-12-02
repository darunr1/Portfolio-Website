import type { Metadata } from "next";

import "./globals.css";

const description = "Darun Prasath Ramalingam’s engineering portfolio at UT Dallas, spanning vehicle firmware, autonomous driving, rocket avionics, FPGA verification, and software development.";

export const metadata: Metadata = {
  title: "Darun Prasath Ramalingam | Computer Engineering Portfolio",
  description,
  openGraph: {
    title: "Darun Prasath Ramalingam — Computer Engineering Portfolio",
    description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `
try {
  var storedTheme = localStorage.getItem("theme");
  document.documentElement.dataset.theme = storedTheme === "light" ? "light" : "dark";
} catch (_) {}
            `,
          }}
        />
        {children}
      </body>
    </html>
  );
}
