export default function JournalCard({ title, description, link }) {
  return (
    <a href={link} className="block bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition">
      <h3 className="text-xl font-bold text-indigo-600">{title}</h3>
      <p className="text-gray-700 mt-2">{description}</p>
    </a>
  );
}