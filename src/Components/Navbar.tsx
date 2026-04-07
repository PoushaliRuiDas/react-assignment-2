import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      <h1 className="text-xl font-bold">React Assignment</h1>

      <div className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/weather">Weather</Link>
        <Link to="/jokes">Jokes</Link>
        <Link to="/blogs">Blogs</Link>
      </div>
    </nav>
  );
}