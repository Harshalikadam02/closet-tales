import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero sparkles relative overflow-hidden">
      <div className="absolute inset-0 bg-background/60" />
      <div className="relative z-10 text-center px-6">
        <h1 className="font-heading text-6xl md:text-8xl font-bold text-dark-text mb-4">404</h1>
        <p className="font-body text-lg md:text-xl text-dark-text/70 mb-8 max-w-2xl mx-auto">
          Oops! This page seems to have wandered off to another closet! 💫
        </p>
        <Link href="/" className="btn-primary inline-flex items-center gap-3">
          <Home className="w-5 h-5" />
          Return to Closet Tales
        </Link>
      </div>
    </div>
  );
}
