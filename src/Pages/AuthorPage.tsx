import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import type { Recipe, RecipeResponse } from "../Types/blog";

export default function AuthorPage() {
  const { authorId } = useParams();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axios.get<RecipeResponse>(
          "https://dummyjson.com/recipes"
        );

        const filtered = res.data.recipes.filter(
          (r) => r.userId === Number(authorId)
        );

        setRecipes(filtered);
      } catch (err) {
        setError("Failed to load author posts");
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, [authorId]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h2 className="text-2xl font-bold mb-4">
        Author {authorId} Blogs
      </h2>

      {loading && (
        <p className="text-gray-500 text-center">Loading...</p>
      )}

      {error && (
        <p className="text-red-500 text-center">{error}</p>
      )}

      {!loading && !error && (
        <div className="space-y-4">
          {recipes.map((r) => (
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

      {!loading && !error && recipes.length === 0 && (
        <p className="text-center text-gray-500 mt-4">
          No blogs found for this author
        </p>
      )}
    </div>
  );
}