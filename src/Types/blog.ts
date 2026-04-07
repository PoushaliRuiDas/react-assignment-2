export interface Recipe {
  id: number;
  name: string;
  instructions: string[];
  userId: number;
}

export interface RecipeResponse {
  recipes: Recipe[];
}