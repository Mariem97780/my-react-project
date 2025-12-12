import { Link } from "react-router-dom";

function IconCard({ to, title, subtitle, emoji, color }) {
  return (
    <Link to={to} className={`block p-6 rounded-lg shadow-md bg-${color}-100 hover:shadow-xl transform hover:-translate-y-1 transition`}>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-white shadow">{emoji}</div>
        <div>
          <h3 className="text-lg font-semibold text-pink-700">{title}</h3>
          <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
        </div>
      </div>
    </Link>
  );
}

export default function Home(){
  return (
    <div className="container mx-auto px-6 py-12">
      <section className="bg-gradient-to-b from-pink-100 to-pink-50 rounded-xl p-8 mb-8 shadow-md">
        <h1 className="text-4xl font-bold text-pink-700">Welcome to Your BestFriend</h1>
        <p className="mt-3 text-gray-700 max-w-2xl">
          Your personal companion for gratitude, tracking wins, and planning your day.
          Spend 5–10 minutes daily — small habits create big change.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* icon cards accessible from home */}
          <div className="col-span-1">
            <Link to="/gratitude" className="block p-5 bg-white rounded-lg shadow hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-pink-100 rounded-lg flex items-center justify-center text-2xl">🌞</div>
                <div>
                  <div className="text-md font-semibold text-pink-700">Gratitude</div>
                  <div className="text-sm text-gray-600">Write what you are grateful for</div>
                </div>
              </div>
            </Link>
          </div>

          <div className="col-span-1">
            <Link to="/success" className="block p-5 bg-white rounded-lg shadow hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-pink-100 rounded-lg flex items-center justify-center text-2xl">🏆</div>
                <div>
                  <div className="text-md font-semibold text-pink-700">Success</div>
                  <div className="text-sm text-gray-600">Record your wins and progress</div>
                </div>
              </div>
            </Link>
          </div>

          <div className="col-span-1">
            <Link to="/productivity" className="block p-5 bg-white rounded-lg shadow hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-pink-100 rounded-lg flex items-center justify-center text-2xl">📝</div>
                <div>
                  <div className="text-md font-semibold text-pink-700">Productivity</div>
                  <div className="text-sm text-gray-600">Plan your day and tasks</div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-pink-700 mb-2">How to use</h2>
          <ol className="list-decimal ml-5 text-gray-700">
            <li>Open a journal (Gratitude, Success or Productivity)</li>
            <li>Write 1–3 short lines</li>
            <li>Save — entries persist across refresh</li>
            <li>Revisit weekly to reflect</li>
          </ol>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-pink-700 mb-2">Daily ritual (5–10 min)</h2>
          <p className="text-gray-700">Morning: Gratitude + Plan. Evening: Success reflection. Keep it short and consistent.</p>
        </div>
      </section>
    </div>
  );
}
