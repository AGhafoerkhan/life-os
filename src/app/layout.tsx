import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title:'Life OS | Personal mastery', description:'A private practice and development system.' };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>;}
