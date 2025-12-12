function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleString();
  } catch {
    return iso;
  }
}

export default function EntryList({ entries = [], onDelete }) {
  if (!entries || entries.length === 0) {
    return <p className="text-gray-600">No entries yet — be the first to add one!</p>;
  }

  return (
    <ul className="space-y-4 mt-6">
      {entries.map((entry) => (
        <li key={entry.id ?? entry.date} className="bg-white p-4 rounded-lg shadow-sm flex justify-between items-start">
          <div>
            <p className="text-gray-800">{entry.text}</p>
            <div className="text-xs text-gray-400 mt-2">{formatDate(entry.date)}</div>
          </div>

          {onDelete && (
            <div className="ml-4">
              <button
                onClick={() => onDelete(entry.id)}
                className="text-sm text-pink-600 hover:text-pink-800"
                title="Delete"
              >
                🗑️
              </button>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}