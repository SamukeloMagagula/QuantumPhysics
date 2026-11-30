import type { ReactNode } from 'react';
import Navbar from './Navbar';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <main className="mx-auto max-w-[1440px] px-6 py-10 lg:px-10">{children}</main>
      <footer className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-6 py-10 lg:px-10">
        <span className="label-mono">© {new Date().getFullYear()} PhantomQ Research Hub</span>
        <span className="label-mono">LEARN BY DOING — GET CERTIFIED</span>
      </footer>
    </div>
  );
}
