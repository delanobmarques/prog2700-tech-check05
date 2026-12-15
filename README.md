# Tech Check 5: React Components, State, Props and JSX

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Setup
After cloning your repository, run:

- Install all the packages listed in package.json (they are not stored in the GitHub repository):
`pnpm install`
- Start a local development server:
`pnpm dev`
- Run the tests that check your work:
`pnpm test`


## Objective
Finish a React application that displays a list of recipes and their details. The app is already set up for you: React Router handles the Home and Recipes pages, axios fetches the recipes from https://dummyjson.com/recipes into state, and React-Bootstrap is installed for styling. Your job is to build the components, pass data with props, and use state for a search.

### Already provided (you do not need to change these)
- `src/main.jsx` and `src/App.jsx`: React Router and the Home and Recipes routes
- `src/components/Header.jsx`: the Home and Recipes navigation links
- `src/components/Recipes.jsx`: the code that fetches the recipes into the `recipes` state variable (you add to this file)

## Requirements
1. Home Component: display information about the app
2. Footer Component: display your name
3. RecipeCard Component: receive one recipe through a prop named `recipe` (`<RecipeCard recipe={recipe} />`) and display its name, image, and ingredients in a React-Bootstrap `Card`
4. Recipes Component: render one `RecipeCard` for each recipe in the `recipes` state
5. Search: in the Recipes component, add a search box (`<input type="search">`, `<input type="text">` or React-Bootstrap `Form.Control`). Store what the user types in state with `useState`, and show only the recipes whose name contains it, ignoring upper/lower case. When no recipe matches, show the message `No recipes found`
6. You should make use of the provided src files (e.g. try to make use of the provided CSS, although you may need to modify the selectors based on the HTML structure your JSX creates).

### Important Notes
React Router, Axios, and React Bootstrap are already set up in the project.
Run `pnpm test` to check your work. The tests start your app, click the navigation links, check what is displayed, type in your search box and render your components on their own to check their props, and finish with a score such as `TECH CHECK 05 SCORE: 10/10 tests passing`. The tests replace the recipes API with their own sample data, so your app must display the data it fetches: hard-coded recipes will not pass. Do not modify the `tests` folder or `vitest.config.js`: they are replaced with the original files when your work is marked.

| # | The test checks that... |
| :---: | --- |
| 1 | The Home component displays information about the app |
| 2 | The Footer component displays your name |
| 3 | RecipeCard displays the name from its `recipe` prop |
| 4 | RecipeCard displays the image from its `recipe` prop |
| 5 | RecipeCard displays the ingredients from its `recipe` prop |
| 6 | RecipeCard is a Bootstrap Card |
| 7 | Recipes renders a RecipeCard for every fetched recipe, passing it as the `recipe` prop |
| 8 | The Recipes page shows every fetched recipe in its own card (name, image and ingredients) |
| 9 | Typing in the search box shows only the recipes whose name matches (any case) |
| 10 | A `No recipes found` message shows when nothing matches the search |

Your result should look similar to the following (the Recipes page also has a search box above the recipes):
!["Expected Ouput"](./tech-check-05-a.PNG)
--------------------------
!["Expected Ouput"](./tech-check-05-b.PNG)
### Submission Instructions
Once your program is complete, or if you run out of in-class time to complete the Tech Check, commit and push your code to GitHub with the commit message "End of Class"
If you complete the Tech Check outside of class time, commit and push your subsequent code additions and changes with a message or "Ready for Marking"

### Marking Scheme
Final Grade | Requirement
:---: | ---
|**10/10** | Tech check is correct (passes all tests) and is completed within the allotted in-class time.
|**8/10** | Tech check is correct (passes all tests) and is completed within a 12-hour grace period beginning immediately following the end of in-class time.
|**6/10** | Tech check is correct (passes all tests) and is completed and submitted after the 12-hour grace period has elapsed.
|**0/10** | Tech check is not submitted or does not pass all tests.
