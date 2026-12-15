import { useEffect, useState } from 'react'
import axios from 'axios'

const Recipes = () => {
  // PROVIDED - fetches the recipes once and stores them in state.
  // Each recipe has: id, name, image and ingredients (an array of strings).
  const [recipes, setRecipes] = useState([])

  useEffect(() => {
    axios.get('https://dummyjson.com/recipes')
      .then((response) => setRecipes(response.data.recipes))
      .catch((error) => console.error('Could not load recipes', error))
  }, [])

  // TODO: add a search box. Keep what the user types in state and show only the
  // recipes whose name contains it (ignoring upper/lower case).

  // TODO: render one <RecipeCard recipe={...} /> for each recipe.
  // When no recipe matches the search, show the message "No recipes found".
  return (
    <div>
      <h1>Recipes List</h1>
      <p>{recipes.length} recipes loaded</p>
    </div>
  )
}

export default Recipes
