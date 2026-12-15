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
Create a simple, single-page React application that displays a list of recipes and their details. The page shows a header, information about the app, all recipes (name, image, and ingredients) and a footer. Use useState and useEffect to store and fetch the data (using axios), props to pass each recipe to its card, and react-bootstrap to style.

## Requirements
1. Header Component: display a title for the app
2. Home Component: display information about the app
3. Recipes Component: fetch all recipes from the following API with axios, store them in state, and render one `RecipeCard` for each recipe: https://dummyjson.com/recipes
4. RecipeCard Component: receive one recipe through a prop named `recipe` (`<RecipeCard recipe={recipe} />`) and display its name, image, and ingredients in a Bootstrap Card
5. Footer Component: display your name
6. You should make use of the provided src files (e.g. try to make use of the provided CSS, although you may need to modify the selectors based on the HTML structure your JSX creates). You will need to add your Components to App.jsx for the application to work.

### Important Notes
Axios and React Bootstrap dependencies are included in the project.
Run `pnpm test` to check your work. The tests start your app, check what is displayed and render your components on their own to check their props, and finish with a score such as `TECH CHECK 05 SCORE: 10/10 tests passing`. The tests replace the recipes API with their own sample data, so your app must display the data it fetches: hard-coded recipes will not pass. Do not modify the `tests` folder or `vitest.config.js`: they are replaced with the original files when your work is marked.

| # | The test checks that... |
| :---: | --- |
| 1 | The Header component displays a title for the app |
| 2 | The Home component displays information about the app |
| 3 | The Footer component displays your name |
| 4 | Recipes are fetched from https://dummyjson.com/recipes using axios |
| 5 | RecipeCard displays the name from its `recipe` prop |
| 6 | RecipeCard displays the image from its `recipe` prop |
| 7 | RecipeCard displays the ingredients from its `recipe` prop |
| 8 | RecipeCard is a Bootstrap Card |
| 9 | Recipes renders a RecipeCard for every fetched recipe, passing it as the `recipe` prop |
| 10 | The page shows every recipe (name, image and ingredients) in its own card |

Your result should look similar to the following (all on one page; navigation links are not required):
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
