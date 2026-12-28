import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'PV Balaji — Senior Consultant', description: 'Portfolio of PV Balaji, Senior Consultant working in Java, Spring Boot and Playwright test automation.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
