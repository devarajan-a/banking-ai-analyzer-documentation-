import { Link } from "react-router-dom";
import { Home, SearchX } from "lucide-react";

function NotFound() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center text-center">
      <div className="mb-6 rounded-2xl bg-blue-50 p-5 text-blue-600">
        <SearchX size={42} />
      </div>

      <h1 className="text-6xl font-bold text-slate-900">404</h1>

      <h2 className="mt-4 text-2xl font-bold text-slate-800">
        Page Not Found
      </h2>

      <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">
        The documentation page you're looking for doesn't exist or may have
        been moved.
      </p>

      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
      >
        <Home size={17} />
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;