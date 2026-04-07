import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import type { Recipe } from "../Types/blog";

export default function BlogDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOne = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axios.get<Recipe>(
          `https://dummyjson.com/recipes/${id}`
        );

        setRecipe(res.data);
      } catch (err) {
        setError("Failed to load blog");
      } finally {
        setLoading(false);
      }
    };

    fetchOne();
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="bg-white p-6 rounded-2xl shadow-lg max-w-2xl w-full">

        {/* Loading */}
        {loading && (
          <p className="text-gray-500 text-center">Loading...</p>
        )}

        {/* Error */}
        {error && (
          <p className="text-red-500 text-center">{error}</p>
        )}

        {/* Content */}
        {!loading && !error && recipe && (
          <>
            <h2 className="text-2xl font-bold mb-4">
              {recipe.name}
            </h2>

            <p className="text-sm text-gray-500 mb-4">
              Author ID: {recipe.userId}
            </p>

            <h3 className="font-semibold mb-2">Instructions:</h3>

            <div className="space-y-2">
              {recipe.instructions.map((step, i) => (
                <p key={i} className="text-gray-700">
                  {i + 1}. {step}
                </p>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-6">
              <Link
                to={`/author/${recipe.userId}`}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
              >
                View Author Posts
              </Link>

              <Link
                to="/blogs"
                className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded"
              >
                Back to Blogs
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}