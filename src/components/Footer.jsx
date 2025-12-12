export default function Footer(){
  return (
    <footer className="bg-white border-t mt-8">
      <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-pink-700 font-semibold">Your BestFriend © {new Date().getFullYear()}</div>

        <div className="flex gap-4 text-sm text-gray-600">
          <a href="/" className="hover:text-pink-500">Home</a>
          <a href="/gratitude" className="hover:text-pink-500">Gratitude</a>
          <a href="/success" className="hover:text-pink-500">Success</a>
          <a href="/productivity" className="hover:text-pink-500">Productivity</a>
        </div>

        <div className="text-gray-500 text-sm">Made with ❤️ — Simple journaling to grow daily</div>
      </div>
    </footer>
  );
}