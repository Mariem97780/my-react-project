import { Link } from "react-router-dom";

export default function Header(){
  return (
    <header className="bg-pink-300 text-pink-900 shadow-md">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow">
            <span className="text-xl">💖</span>
          </div>
          <Link to="/" className="text-2xl font-bold">Your BestFriend</Link>
        </div>

        <nav className="hidden md:flex gap-6 items-center">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/gratitude" className="hover:underline">Gratitude</Link>
          <Link to="/success" className="hover:underline">Success</Link>
          <Link to="/productivity" className="hover:underline">Productivity</Link>
          <Link to="/about" className="hover:underline">About</Link>
        </nav>
      </div>
    </header>
  );
}