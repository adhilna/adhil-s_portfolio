import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => (
  <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center">
    <p className="font-mono text-sm text-primary">404</p>
    <h1 className="font-display text-4xl font-bold">This page took a day off.</h1>
    <p className="max-w-md text-muted-foreground">The page you're looking for doesn't exist — but Adhil's work does. Head back to the portfolio.</p>
    <Link to="/" className="mt-2 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 font-semibold text-white">
      <ArrowLeft className="h-4 w-4" aria-hidden /> Back to portfolio
    </Link>
  </main>
);

export default NotFound;
