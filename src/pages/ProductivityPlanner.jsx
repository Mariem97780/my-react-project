import { useState, useEffect } from "react";
import EntryForm from "../components/EntryForm";
import EntryList from "../components/EntryList";

export default function ProductivityPlanner() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError("");
      try {
        const stored = localStorage.getItem("productivityEntries");
        if (stored) {
          setEntries(JSON.parse(stored));
          return;
        }
        await new Promise((r) => setTimeout(r, 300));
        const res = await fetch("/data/productivity.json", { cache: "no-store" });
        if (!res.ok) throw new Error("Network response not ok");
        const data = await res.json();
        setEntries(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("Unable to load productivity entries.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const saveEntry = async (text) => {
    try {
      const newEntry = { id: Date.now(), text, date: new Date().toISOString() };
      const updated = [...entries, newEntry];
      setEntries(updated);
      await new Promise((r) => setTimeout(r, 200));
      localStorage.setItem("productivityEntries", JSON.stringify(updated));
    } catch (err) {
      console.error(err);
      setError("Error saving entry.");
    }
  };

  const deleteEntry = (id) => {
    const filtered = entries.filter((e) => e.id !== id);
    setEntries(filtered);
    localStorage.setItem("productivityEntries", JSON.stringify(filtered));
  };

  return (
    <div className="container mx-auto px-6 py-12 max-w-3xl">
      <h1 className="text-3xl font-bold text-pink-700 mb-4">Productivity Planner</h1>

      <p className="text-gray-700 mb-4">Plan tasks, set priorities and track progress.</p>

      {loading && <p className="text-gray-500">Loading…</p>}
      {error && <p className="text-red-600">{error}</p>}

      <EntryForm onSave={saveEntry} placeholder="Plan a task or priority..." />
      <EntryList entries={entries} onDelete={deleteEntry} />
    </div>
  );
}