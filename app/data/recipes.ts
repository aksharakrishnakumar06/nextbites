export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: [
      "1 pizza dough ball",
      "1/2 cup tomato sauce",
      "125g fresh mozzarella",
      "Fresh basil leaves",
      "Olive oil and salt",
    ],
    steps: [
      "Preheat the oven as hot as it goes.",
      "Stretch the dough into a round base.",
      "Spread the tomato sauce and add mozzarella.",
      "Bake until the crust blisters, then top with fresh basil.",
    ],
  },
  {
    id: "paneer-tikka",
    title: "Paneer Tikka",
    emoji: "🧆",
    minutes: 40,
    difficulty: "Medium",
    cuisine: "Indian",
    ingredients: [
      "250g paneer cubed",
      "1/2 cup thick yogurt",
      "1 tbsp ginger-garlic paste",
      "1 tsp Kashmiri red chili powder",
      "1 tsp garam masala",
      "Bell peppers and onion chunks",
    ],
    steps: [
      "Whisk yogurt, spices, and ginger-garlic paste into a marinade.",
      "Coat paneer, bell peppers, and onions, then rest for 20 minutes.",
      "Skewer or place on a baking tray and roast/grill until charred.",
    ],
  },
  {
    id: "cold-brew",
    title: "Cold Brew Coffee",
    emoji: "☕",
    minutes: 10,
    difficulty: "Easy",
    cuisine: "Cafe",
    ingredients: [
      "1 cup coarsely ground coffee",
      "4 cups cold filtered water",
      "Ice cubes",
    ],
    steps: [
      "Combine coarse coffee grounds and cold water in a jar.",
      "Stir to wet all grounds, cover, and steep in the fridge for 12+ hours.",
      "Strain through a fine filter and serve over ice.",
    ],
  },
  {
    id: "avocado-toast",
    title: "Avocado Toast",
    emoji: "🥑",
    minutes: 10,
    difficulty: "Easy",
    cuisine: "Breakfast",
    ingredients: [
      "2 slices sourdough or whole-grain bread",
      "1 ripe avocado",
      "Lemon juice, salt, and chili flakes",
    ],
    steps: [
      "Toast the bread until golden and crisp.",
      "Mash the avocado with a squeeze of lemon juice, salt, and chili flakes.",
      "Spread over the warm toast and serve.",
    ],
  },
];

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}