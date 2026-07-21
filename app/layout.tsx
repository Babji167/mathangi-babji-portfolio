import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.com"), // Replace with your deployed portfolio URL

  title: {
    default: "Mathangi Babji | Data Analyst Portfolio",
    template: "%s | Mathangi Babji",
  },

  description:
    "Portfolio of Mathangi Babji, a Data Analyst specializing in SQL, Python, Microsoft Excel, Power BI, Data Visualization, Business Intelligence, and Generative AI. Explore projects, certifications, and analytics solutions.",

  keywords: [
    "Mathangi Babji",
    "Data Analyst",
    "Portfolio",
    "Python",
    "SQL",
    "MySQL",
    "Microsoft Excel",
    "Power BI",
    "Tableau",
    "Pandas",
    "NumPy",
    "Data Analytics",
    "Business Intelligence",
    "Data Visualization",
    "Generative AI",
    "Prompt Engineering",
  ],

  authors: [
    {
      name: "Mathangi Babji",
    },
  ],

  creator: "Mathangi Babji",

  publisher: "Mathangi Babji",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Mathangi Babji | Data Analyst Portfolio",
    description:
      "Explore my portfolio featuring Data Analytics, Business Intelligence, Python, SQL, Power BI, and Generative AI projects.",
    url: "https://your-domain.com",
    siteName: "Mathangi Babji Portfolio",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Mathangi Babji | Data Analyst Portfolio",
    description:
      "Data Analyst specializing in SQL, Python, Excel, Power BI, Business Intelligence, and AI-powered analytics.",
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}