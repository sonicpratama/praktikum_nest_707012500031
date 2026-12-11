
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <header>
      <nav className="bg-white border-gray-200 dark:bg-gray-900">
        <div className="max-w-screen-xl mx-auto flex flex-wrap items-center justify-between p-4">
          <Link
            to="/"
            className="text-xl font-bold text-gray-900 dark:text-white"
          >
            Blog NestJS
          </Link>

          <div className="flex items-center gap-2">
            {token ? (
              <>
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Halo, {user?.name || "User"}
                </span>

                <Link
                  to="/posts/create"
                  className="text-white bg-primary-700 hover:bg-primary-800 font-medium rounded-lg text-sm px-3 py-2"
                >
                  + Tulis Artikel
                </Link>

                <button
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-red-600 hover:bg-red-50 font-medium rounded-lg text-sm px-3 py-2 dark:text-gray-300 dark:hover:text-red-400 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-800 dark:text-white hover:bg-gray-100 font-medium rounded-lg text-sm px-3 py-2 dark:hover:bg-gray-700"
                >
                  Log in
                </Link>

                <Link
                  to="/register"
                  className="text-white bg-primary-700 hover:bg-primary-800 font-medium rounded-lg text-sm px-3 py-2"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
