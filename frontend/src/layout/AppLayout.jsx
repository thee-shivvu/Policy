import { Outlet, Link } from "react-router-dom";

function AppLayout() {
  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* 1. Sidebar Navigation */}
      <aside className="w-64 bg-slate-800 text-white flex flex-col hidden md:flex">
        <div className="p-5 text-xl font-bold border-b border-slate-700">
          Agent Portal
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link to="/dashboard" className="block p-2 rounded hover:bg-slate-700 transition">
            Dashboard
          </Link>
          <Link to="/profile" className="block p-2 rounded hover:bg-slate-700 transition">
            My Profile
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-700 text-sm text-slate-400">
          Logged in as Agent
        </div>
      </aside>

      {/* 2. Main Content Wrapper */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-6">
          <h2 className="text-xl font-semibold text-gray-800">Welcome Back</h2>
          <button className="bg-red-500 text-white px-4 py-1.5 rounded text-sm hover:bg-red-600 transition">
            Logout
          </button>
        </header>

        {/* 3. Page Content Area */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          {/* Dashboard or Profile components will load right here */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;