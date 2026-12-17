import '@/styles/globals.css';

/** The real document shell lives in [locale]/layout.tsx so <html lang> always matches the page. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
