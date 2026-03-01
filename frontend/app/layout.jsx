import Providers from "@/components/providers";
import Navbar from "@/components/navbar";
import LeftSidebar from "@/components/left-sidebar";
import MobileBottomNav from "@/components/mobile-bottom-nav";
import "./globals.css";

export const metadata = {
  title: {
    default: "CivicPulse | Social Issue Blogging Platform",
    template: "%s | CivicPulse"
  },
  description:
    "Raise local social issues with evidence-backed stories and convert attention into civic action.",
  openGraph: {
    title: "CivicPulse | Social Issue Blogging Platform",
    description:
      "Publish issue blogs, track community momentum, and organize campaigns with SEO-ready pages.",
    type: "website",
    url: "https://civicpulse.local"
  },
  twitter: {
    card: "summary_large_image",
    title: "CivicPulse | Social Issue Blogging Platform",
    description:
      "Publish issue blogs, track community momentum, and organize campaigns with SEO-ready pages."
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-gray-50 dark:bg-zinc-900 antialiased pb-14 lg:pb-0">
        <Providers>
          <Navbar />

          <div className="mx-auto max-w-feed pt-14">
            <div className="flex">
              {/* Left sidebar — sticky, desktop only */}
              <aside className="hidden lg:block w-[264px] shrink-0">
                <div className="sticky top-14 h-[calc(100vh-56px)] overflow-y-auto py-6 pr-4">
                  <LeftSidebar />
                </div>
              </aside>

              {/* Main content */}
              <main className="min-w-0 flex-1">
                {children}
              </main>
            </div>
          </div>

          <MobileBottomNav />
        </Providers>
      </body>
    </html>
  );
}
