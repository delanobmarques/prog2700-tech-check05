// Mock data served in place of https://dummyjson.com/recipes while the tests run.
// It has the same shape as the real API response. The last recipe does not exist
// in the real API, so an app that hard-codes recipes instead of fetching them fails.
export const recipes = [
  {
    id: 1,
    name: 'Classic Margherita Pizza',
    image: 'https://cdn.dummyjson.com/recipe-images/1.webp',
    ingredients: [
      'Pizza dough',
      'Tomato sauce',
      'Fresh mozzarella cheese',
      'Fresh basil leaves',
      'Olive oil',
      'Salt and pepper to taste',
    ],
  },
  {
    id: 2,
    name: 'Vegetarian Stir-Fry',
    image: 'https://cdn.dummyjson.com/recipe-images/2.webp',
    ingredients: [
      'Tofu, cubed',
      'Broccoli florets',
      'Carrots, sliced',
      'Bell peppers, sliced',
      'Soy sauce',
      'Ginger, minced',
      'Garlic, minced',
      'Sesame oil',
      'Cooked rice for serving',
    ],
  },
  {
    id: 3,
    name: 'PROG2700 Test Kitchen Lentil Soup',
    image: 'https://cdn.dummyjson.com/recipe-images/prog2700-test.webp',
    ingredients: ['Red lentils', 'Diced onion', 'Smoked paprika', 'Vegetable broth'],
  },
]

export const recipesResponse = {
  recipes,
  total: recipes.length,
  skip: 0,
  limit: recipes.length,
}
