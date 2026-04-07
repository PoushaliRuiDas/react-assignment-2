import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-slate-200 p-8">

      <h1 className="text-3xl font-bold mb-6 text-center">
        Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {/* Weather */}
        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">Weather</h2>
          <p className="text-gray-500 mb-4">Search weather by city</p>
          <Link to="/weather" className="bg-blue-500 text-white px-4 py-2 rounded">
            Open
          </Link>
        </div>

        {/* Joke */}
        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">Jokes</h2>
          <p className="text-gray-500 mb-4">Get random jokes</p>
          <Link to="/jokes" className="bg-blue-500 text-white px-4 py-2 rounded">
            Open
          </Link>
        </div>

        {/* Blog */}
        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">Blogs</h2>
          <p className="text-gray-500 mb-4">Read recipes</p>
          <Link to="/blogs" className="bg-blue-500 text-white px-4 py-2 rounded">
            Open
          </Link>
        </div>

      </div>
    </div>
  );
}