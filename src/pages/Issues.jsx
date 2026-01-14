import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Issues() {
  const [issues, setIssues] = useState([]);
  const navigate = useNavigate();

  // 🔹 Load issues from localStorage
  useEffect(() => {
    const savedIssues =
      JSON.parse(localStorage.getItem("issues")) || [];
    setIssues(savedIssues);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">All Issues</h1>

        {/*  Add Issue button */}
        <button
          onClick={() => navigate("/create")}
          className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add Issue
        </button>
      </div>

      {issues.length === 0 ? (
        <p className="text-slate-400">
          No issues found. Please create an issue.
        </p>
      ) : (
        issues.map((issue) => (
          <div
            key={issue.id}
            className="bg-slate-900 p-4 rounded mb-3"
          >
            <h3 className="font-bold">{issue.title}</h3>
            <p className="text-slate-400">
              {issue.description}
            </p>

            <div className="flex gap-4 text-sm mt-2">
              <span className="text-yellow-400">
                Priority: {issue.priority}
              </span>
              <span className="text-green-400">
                Status: {issue.status}
              </span>
              <span className="text-slate-500">
                {issue.createdAt}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

