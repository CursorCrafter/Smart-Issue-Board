import { useState, useEffect } from "react";
import toast from "react-hot-toast";

export default function CreateIssue() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [issues, setIssues] = useState([]);

  // 🔹 Load existing issues from localStorage
  useEffect(() => {
    const savedIssues =
      JSON.parse(localStorage.getItem("issues")) || [];
    setIssues(savedIssues);
  }, []);

  // 🔹 Add Issue function
  const addIssue = () => {
    if (!title || !description) {
      toast.error("Title and description required");
      return;
    }

    const newIssue = {
      id: Date.now(),
      title,
      description,
      priority,
      status: "Open",
      createdAt: new Date().toLocaleString(),
    };

    const updatedIssues = [...issues, newIssue];

    // 🔥 Save in localStorage
    localStorage.setItem("issues", JSON.stringify(updatedIssues));

    // 🔹 Update state
    setIssues(updatedIssues);

    toast.success("Issue added successfully");

    // 🔹 Reset form
    setTitle("");
    setDescription("");
    setPriority("Medium");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-2xl font-bold mb-6">Create Issue</h1>

      <input
        className="w-full mb-3 px-4 py-2 rounded bg-slate-800 border border-slate-700"
        placeholder="Issue title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="w-full mb-3 px-4 py-2 rounded bg-slate-800 border border-slate-700"
        placeholder="Issue description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <select
        className="w-full mb-4 px-4 py-2 rounded bg-slate-800 border border-slate-700"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button
        onClick={addIssue}
        className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
      >
        Add Issue
      </button>

      {/* 🔹 Preview Section */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-3">
          Created Issues (Preview)
        </h2>

        {issues.length === 0 ? (
          <p className="text-slate-400">
            No issues created yet
          </p>
        ) : (
          issues.map((issue) => (
            <div
              key={issue.id}
              className="bg-slate-900 p-4 rounded mb-2"
            >
              <h3 className="font-bold">{issue.title}</h3>
              <p className="text-slate-400">
                {issue.description}
              </p>
              <div className="flex gap-4 mt-2 text-sm">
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
    </div>
  );
}



