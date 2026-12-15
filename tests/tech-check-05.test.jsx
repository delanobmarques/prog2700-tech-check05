// DO NOT MODIFY THIS CODE....USED TO TEST YOUR APPLICATION
// Run with: pnpm test
//
// The tests start your app the same way the browser does (through src/main.jsx)
// and check what is on the page. They also render your components on their own,
// for example <RecipeCard recipe={...} />, to check that they use their props.
// The recipes API is replaced with mock data (see recipes.fixture.js), so your app
// must fetch and display the data it receives: hard-coded recipes will not pass.
import { act, cleanup, render, screen, waitFor, within } from '@testing-library/react'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'
import { createElement } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import Footer from '../src/components/Footer.jsx'
import Header from '../src/components/Header.jsx'
import Home from '../src/components/Home.jsx'
import RecipeCard from '../src/components/RecipeCard.jsx'
import { recipes } from './recipes.fixture.js'
import { apiRequests } from './setup.js'

// Keep track of every React root the app creates, so each test starts clean.
// Record the props every RecipeCard receives (the real RecipeCard still renders).
const { roots, recipeCardProps } = vi.hoisted(() => ({ roots: [], recipeCardProps: [] }))

vi.mock('react-dom/client', async (importOriginal) => {
  const actual = await importOriginal()
  return {
    ...actual,
    createRoot: (...args) => {
      const root = actual.createRoot(...args)
      roots.push(root)
      return root
    },
  }
})

vi.mock('../src/components/RecipeCard.jsx', async (importOriginal) => {
  const actual = await importOriginal()
  const { createElement } = await import('react')
  const RecordedRecipeCard = (props) => {
    recipeCardProps.push(props)
    return createElement(actual.default, props)
  }
  return { ...actual, default: RecordedRecipeCard }
})

// ---------- helpers ----------

// Start the whole app, exactly as index.html does, and wait for the recipes.
async function startApp({ waitForRecipes = true } = {}) {
  document.body.innerHTML = '<div id="root"></div>'
  vi.resetModules()
  await act(async () => {
    await import('../src/main.jsx')
  })
  if (waitForRecipes) await screen.findAllByText(recipes[0].name, { exact: false })
}

// The text a component renders on its own.
function textOf(component, props = {}) {
  const { container, unmount } = render(createElement(component, props))
  const text = container.textContent.replace(/\s+/g, ' ').trim()
  unmount()
  return text
}

const pageText = () => document.body.textContent.replace(/\s+/g, ' ')

function sourceFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? sourceFiles(path) : [path]
  })
}

// A recipe that is not in the real API, so the card must show what it is given.
const sampleRecipe = recipes[recipes.length - 1]

beforeEach(() => {
  apiRequests.length = 0
  recipeCardProps.length = 0
})

afterEach(() => {
  act(() => roots.splice(0).forEach((root) => root.unmount()))
  cleanup()
  document.body.innerHTML = ''
})

// ---------- tests (1 point each) ----------

describe('Tech Check 05', () => {
  test('1. Header component displays a title for the app', async () => {
    const headerText = textOf(Header)
    expect(headerText, 'Header component still shows only the placeholder text').not.toMatch(/^(header)?$/i)

    await startApp({ waitForRecipes: false })
    expect(pageText()).toContain(headerText)
  })

  test('2. Home component displays information about the app', async () => {
    const homeText = textOf(Home)
    expect(homeText, 'Home component still shows only the placeholder text').not.toMatch(/^(home)?$/i)

    await startApp({ waitForRecipes: false })
    expect(pageText()).toContain(homeText)
  })

  test('3. Footer component displays your name', async () => {
    const footerText = textOf(Footer)
    expect(footerText, 'Footer component still shows only the placeholder text').not.toMatch(/^(footer)?$/i)

    await startApp({ waitForRecipes: false })
    expect(pageText()).toContain(footerText)
  })

  test('4. Recipes are fetched from https://dummyjson.com/recipes using axios', async () => {
    const usesAxios = sourceFiles(join(process.cwd(), 'src')).some((file) =>
      /from\s+['"]axios['"]|require\(\s*['"]axios['"]\s*\)/.test(readFileSync(file, 'utf8')),
    )
    expect(usesAxios, 'No file in src imports axios').toBe(true)

    await startApp({ waitForRecipes: false })
    await waitFor(() =>
      expect(apiRequests.length, 'No request was made to https://dummyjson.com/recipes').toBeGreaterThan(0),
    )
  })

  test('5. RecipeCard displays the name from its recipe prop', () => {
    render(<RecipeCard recipe={sampleRecipe} />)
    expect(screen.getAllByText(sampleRecipe.name, { exact: false }).length).toBeGreaterThan(0)
  })

  test('6. RecipeCard displays the image from its recipe prop', () => {
    const { container } = render(<RecipeCard recipe={sampleRecipe} />)
    expect(container.querySelector(`img[src="${sampleRecipe.image}"]`), 'No <img> with the recipe image').not.toBeNull()
  })

  test('7. RecipeCard displays the ingredients from its recipe prop', () => {
    const { container } = render(<RecipeCard recipe={sampleRecipe} />)
    sampleRecipe.ingredients.forEach((ingredient) => expect(container.textContent).toContain(ingredient))
  })

  test('8. RecipeCard is a Bootstrap card', () => {
    const { container } = render(<RecipeCard recipe={sampleRecipe} />)
    expect(container.querySelector('.card'), 'No Bootstrap Card (.card) found').not.toBeNull()
  })

  test('9. Recipes renders a RecipeCard for every fetched recipe, passing it as the recipe prop', async () => {
    await startApp()
    await waitFor(() => {
      recipes.forEach((recipe) => {
        const passed = recipeCardProps.some((props) => props.recipe?.name === recipe.name)
        expect(passed, `No <RecipeCard recipe={...} /> received ${recipe.name}`).toBe(true)
      })
    })
  })

  test('10. The page shows every recipe (name, image and ingredients) in its own card', async () => {
    await startApp()
    const cards = new Set()
    for (const recipe of recipes) {
      const [nameElement] = await screen.findAllByText(recipe.name, { exact: false })
      const card = nameElement.closest('.card')
      expect(card, `${recipe.name} is not inside a Bootstrap Card (.card)`).not.toBeNull()
      expect(card.querySelector(`img[src="${recipe.image}"]`), `${recipe.name}'s card has no image`).not.toBeNull()
      recipe.ingredients.forEach((ingredient) =>
        expect(within(card).getByText(ingredient, { exact: false })).toBeInTheDocument(),
      )
      cards.add(card)
    }
    expect(cards.size, 'Recipes must each have their own card').toBe(recipes.length)
  })
})
