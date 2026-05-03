import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="h-16 bg-white border-b flex items-center justify-between px-6">

      {/* LEFT */}
      <h2 className="font-semibold text-gray-700">
        Dashboard
      </h2>

      {/* CENTER SEARCH */}
      <div className="hidden md:flex bg-gray-100 px-3 py-2 rounded-xl w-80">
        <input
          placeholder="Search anything..."
          className="bg-transparent outline-none w-full text-sm"
        />
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">

        <div className="text-sm text-gray-600">
          👤 Student
        </div>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
        >
          Logout
        </button>

      </div>

    </div>
  );
}