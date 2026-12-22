import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'VYRO 3D — Enter the next dimension', description: 'A new dimension of video.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
