import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../config/firebase";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = auth.currentUser;

  const logout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
      <p className="text-slate-400 mb-6">
        Welcome {user?.email}
      </p>

      <div className="flex gap-4 mb-8">
        <button
          onClick={() => navigate("/create")}
          className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
        >
          Create Issue
        </button>

        <button
          onClick={() => navigate("/issues")}
          className="bg-green-600 px-4 py-2 rounded hover:bg-green-700"
        >
          View Issues
        </button>

        <button
          onClick={logout}
          className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </div>
  );
}


