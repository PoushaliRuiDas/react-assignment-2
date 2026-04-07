import { useEffect, useState } from "react";
import axios from "axios";
import type { JokeType } from "../Types/joke";

export default function Joke() {
  const [joke, setJoke] = useState<JokeType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchJoke = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get<JokeType>(
        "https://official-joke-api.appspot.com/random_joke"
      );

      setJoke(res.data);
    } catch (err) {
      setError("Failed to fetch joke ");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="min-h-screen flex justify-center items-center bg-yellow-100">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-[400px] text-center transition hover:shadow-xl">

        <h2 className="text-xl font-bold mb-4">Joke Generator</h2>

        {loading && (
          <p className="text-gray-500 animate-pulse">Loading...</p>
        )}

        {error && (
          <p className="text-red-500">{error}</p>
        )}

        {!loading && !error && (
          <>
            <p className="mb-2 text-gray-700">{joke?.setup}</p>
            <p className="font-semibold text-lg">{joke?.punchline}</p>
          </>
        )}

        <button
          onClick={fetchJoke}
          disabled={loading}
          className={`mt-4 px-4 py-2 rounded text-white transition 
            ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"}`}
        >
          {loading ? "Loading..." : "New Joke"}
        </button>

      </div>
    </div>
  );
}