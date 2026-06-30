import { Link } from "react-router-dom";
import { LuBoxes } from "react-icons/lu";

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-sidebar">
        <LuBoxes className="h-7 w-7 text-white" />
      </div>
      <h1 className="mt-6 text-7xl font-extrabold text-slate-800">404</h1>
      <p className="mt-2 text-lg font-semibold text-slate-700">Page not found</p>
      <p className="mt-1 max-w-sm text-sm text-slate-500">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/dashboard" className="btn-primary mt-6">
        Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;
