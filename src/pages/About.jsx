export default function About(){
  return (
    <div className="container mx-auto px-6 py-12 max-w-3xl">
      <h1 className="text-3xl font-bold text-pink-700 mb-4">About</h1>
      <p className="text-gray-700 leading-relaxed">
        Your BestFriend is a simple, friendly journaling tool to help you build
        small daily habits of gratitude, track your wins, and plan your work.
        The interface is intentionally light and encouraging: short prompts,
        fast entries, and clear history to look back on. Use it daily for 5–10
        minutes and you’ll start seeing progress.
      </p>
      <p className="text-gray-700 mt-4">
        This project demonstrates component-based React, routing, hooks, simple
        persistence with localStorage, and clean UI using Tailwind.
      </p>
    </div>
  );
}