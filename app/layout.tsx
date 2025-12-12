import "./css/style.css";

// import { Inter } from "next/font/google";
import ScrollToTopButton from "@/components/ui/ScrollToTopButton"
import { auth } from '@/app/actions/auth';
import SessionProviderClientComponent from '@/app/session-provider'
import { ginoraSans } from './fonts/ginora-sans';

// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-inter",
//   display: "swap",
// });

export const metadata = {
  title: "Prospect Post",
  description: "Prospect Post",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  
  const session = await auth()

  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${ginoraSans.variable} bg-gray-50 font-inter tracking-tight text-gray-900 antialiased`}
      >
        <SessionProviderClientComponent session={session}>
          <div className="flex min-h-screen flex-col overflow-hidden supports-[overflow:clip]:overflow-clip">
            {children}
            <ScrollToTopButton />
          </div>
        </SessionProviderClientComponent>
      </body>
    </html>
  );
}
