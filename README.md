# Tech Check 5: React Hooks and React Router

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
Create a simple React application that displays a list of recipes and their details. The application should have two main pages: a home page that provides info about the application and a recipes page listing all recipes (name, image, and ingredients). Use useState and useEffect to manage state and fetch data (using axios), React Router to handle navigation between pages, and react-bootstrap to style.

## Requirements
1. Header Component: display navigation Links (Home and Recipes)
2. Home Component: display information about the app
3. Recipes Component: display all recipes (name, image, and ingredients) in a card (use Bootstrap). The data should be fetched from the following API: https://dummyjson.com/recipes
4. Footer Component: display your name 
5. You should make use of the provided src files (e.g. try to make use of the provided CSS, although you may need to modify the selectors based on the HTML structure your JSX creates). You will need to link your new Components through App.js for the application to work.

### Important Notes
React Router, Axios, and React Bootstrap dependencies are included in the project.
Run `pnpm test` to check your work. The tests start your app, click your navigation links and check what is displayed, and finish with a score such as `TECH CHECK 05 SCORE: 10/10 tests passing`. The tests replace the recipes API with their own sample data, so your app must display the data it fetches: hard-coded recipes will not pass. Do not modify the `tests` folder or `vitest.config.js`: they are replaced with the original files when your work is marked.

| # | The test checks that... |
| :---: | --- |
| 1 | The Header component displays Home and Recipes navigation links |
| 2 | The Home page displays information about the app (and no recipes) |
| 3 | The Footer component displays your name |
| 4 | Clicking the Recipes link shows the Recipes page (React Router) |
| 5 | Clicking the Home link returns to the Home page (React Router) |
| 6 | Recipes are fetched from https://dummyjson.com/recipes using axios |
| 7 | The Recipes page displays the name of every recipe |
| 8 | The Recipes page displays the image of every recipe |
| 9 | The Recipes page displays the ingredients of every recipe |
| 10 | Each recipe is shown in its own Bootstrap card (name, image and ingredients) |

Your result should look similar to the following:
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
