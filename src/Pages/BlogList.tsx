import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import type { Recipe, RecipeResponse } from "../Types/blog";

export default function BlogList() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();

  const sort = searchParams.get("sort");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axios.get<RecipeResponse>(
          "https://dummyjson.com/recipes"
        );

        setRecipes(res.data.recipes);
      } catch (err) {
        setError("Failed to load blogs");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const sorted = [...recipes].sort((a, b) =>
    sort === "asc" ? a.id - b.id : b.id - a.id
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h2 className="text-2xl font-bold mb-4">Blog App</h2>

      <div className="mb-4 flex gap-3">
        <Link to="?sort=asc" className="text-blue-600 underline">Asc</Link>
        <Link to="?sort=desc" className="text-blue-600 underline">Desc</Link>
      </div>

      {loading && (
        <p className="text-gray-500 text-center">Loading blogs...</p>
      )}

      {error && (
        <p className="text-red-500 text-center">{error}</p>
      )}

      {!loading && !error && (
        <div className="space-y-4">
          {sorted.map((r) => (
            <div
              key={r.id}
              className="bg-white p-4 rounded shadow flex justify-between items-center hover:shadow-lg transition"
            >
              <div>
                <h3 className="font-semibold">{r.name}</h3>
                <p className="text-sm text-gray-500">
                  Author: {r.userId}
                </p>
              </div>

              <Link
                to={`/blog/${r.id}`}
                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
              >
                View
              </Link>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && sorted.length === 0 && (
        <p className="text-center text-gray-500 mt-4">
          No blogs found
        </p>
      )}
    </div>
  );
}