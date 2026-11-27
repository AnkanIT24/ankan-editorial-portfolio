import type { Metadata } from "next";
import "./globals.scss";

export const metadata: Metadata = {
  title: "Ankan Chakraborty — AI-Enabled Software Engineer",
  description:
    "Portfolio of Ankan Chakraborty, an AI-enabled full-stack developer working with Java, Spring Boot, React and Generative AI.",
  keywords: ["Ankan Chakraborty", "Java Developer", "Spring Boot", "React", "Generative AI", "Portfolio"],
  openGraph: {
    title: "Ankan Chakraborty — AI-Enabled Software Engineer",
    description: "Building thoughtful software and AI-powered experiences.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
