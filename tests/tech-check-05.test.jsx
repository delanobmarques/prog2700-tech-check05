// DO NOT MODIFY THIS CODE....USED TO TEST YOUR APPLICATION
// Run with: pnpm test
//
// The tests start your app the same way the browser does (through src/main.jsx),
// click the navigation links like a user would and check what is on the page.
// They also render your components on their own, for example
// <RecipeCard recipe={...} />, to check that they use their props.
// The recipes API is replaced with mock data (see recipes.fixture.js), so your app
// must display the data it fetches: hard-coded recipes will not pass.
import { act, cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createElement } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import Footer from '../src/components/Footer.jsx'
import Home from '../src/components/Home.jsx'
import RecipeCard from '../src/components/RecipeCard.jsx'
import { recipes } from './recipes.fixture.js'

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

// Start the whole app at the home page, exactly as index.html does.
async function startApp() {
  window.history.pushState({}, '', '/')
  document.body.innerHTML = '<div id="root"></div>'
  vi.resetModules()
  await act(async () => {
    await import('../src/main.jsx')
  })
}

// Click the Recipes link and wait for the fetched recipes to appear.
async function openRecipesPage() {
  await startApp()
  await userEvent.setup().click(screen.getAllByRole('link', { name: /recipes/i })[0])
  await screen.findAllByText(recipes[0].name, { exact: false })
}

// The text a component renders on its own.
function textOf(component, props = {}) {
  const { container, unmount } = render(createElement(component, props))
  const text = container.textContent.replace(/\s+/g, ' ').trim()
  unmount()
  return text
}

const pageText = () => document.body.textContent.replace(/\s+/g, ' ')

// The search box: an <input type="search"> or a text input.
function searchBox() {
  const boxes = [...screen.queryAllByRole('searchbox'), ...screen.queryAllByRole('textbox')]
  expect(boxes.length, 'No search box (<input type="search"> or <input type="text">) on the Recipes page').toBeGreaterThan(0)
  return boxes[0]
}

// A recipe that is not in the real API, so the card must show what it is given.
const sampleRecipe = recipes[recipes.length - 1]

beforeEach(() => {
  recipeCardProps.length = 0
})

afterEach(() => {
  act(() => roots.splice(0).forEach((root) => root.unmount()))
  cleanup()
  document.body.innerHTML = ''
})

// ---------- tests (1 point each) ----------

describe('Tech Check 05', () => {
  test('1. Home component displays information about the app', async () => {
    const homeText = textOf(Home)
    expect(homeText, 'Home component still shows only the placeholder text').not.toMatch(/^(home)?$/i)

    await startApp()
    expect(pageText()).toContain(homeText)
  })

  test('2. Footer component displays your name', async () => {
    const footerText = textOf(Footer)
    expect(footerText, 'Footer component still shows only the placeholder text').not.toMatch(/^(footer)?$/i)

    await startApp()
    expect(pageText()).toContain(footerText)
  })

  test('3. RecipeCard displays the name from its recipe prop', () => {
    render(<RecipeCard recipe={sampleRecipe} />)
    expect(screen.getAllByText(sampleRecipe.name, { exact: false }).length).toBeGreaterThan(0)
  })

  test('4. RecipeCard displays the image from its recipe prop', () => {
    const { container } = render(<RecipeCard recipe={sampleRecipe} />)
    expect(container.querySelector(`img[src="${sampleRecipe.image}"]`), 'No <img> with the recipe image').not.toBeNull()
  })

  test('5. RecipeCard displays the ingredients from its recipe prop', () => {
    const { container } = render(<RecipeCard recipe={sampleRecipe} />)
    sampleRecipe.ingredients.forEach((ingredient) => expect(container.textContent).toContain(ingredient))
  })

  test('6. RecipeCard is a Bootstrap card', () => {
    const { container } = render(<RecipeCard recipe={sampleRecipe} />)
    expect(container.querySelector('.card'), 'No Bootstrap Card (.card) found').not.toBeNull()
  })

  test('7. Recipes renders a RecipeCard for every fetched recipe, passing it as the recipe prop', async () => {
    await openRecipesPage()
    await waitFor(() => {
      recipes.forEach((recipe) => {
        const passed = recipeCardProps.some((props) => props.recipe?.name === recipe.name)
        expect(passed, `No <RecipeCard recipe={...} /> received ${recipe.name}`).toBe(true)
      })
    })
  })

  test('8. The Recipes page shows every fetched recipe in its own card', async () => {
    await openRecipesPage()
    const cards = new Set()
    for (const recipe of recipes) {
      const [nameElement] = await screen.findAllByText(recipe.name, { exact: false })
      const card = nameElement.closest('.card')
      expect(card, `${recipe.name} is not inside a Bootstrap Card (.card)`).not.toBeNull()
      expect(card.querySelector(`img[src="${recipe.image}"]`), `${recipe.name}'s card has no image`).not.toBeNull()
      recipe.ingredients.forEach((ingredient) => expect(card.textContent).toContain(ingredient))
      cards.add(card)
    }
    expect(cards.size, 'Recipes must each have their own card').toBe(recipes.length)
  })

  test('9. Typing in the search box shows only recipes whose name matches (any case)', async () => {
    await openRecipesPage()
    await userEvent.setup().type(searchBox(), 'pizza')
    await waitFor(() => {
      expect(pageText()).toContain('Classic Margherita Pizza')
      recipes
        .filter((recipe) => !recipe.name.toLowerCase().includes('pizza'))
        .forEach((recipe) => expect(pageText()).not.toContain(recipe.name))
    })
  })

  test('10. A "No recipes found" message shows when nothing matches the search', async () => {
    await openRecipesPage()
    expect(pageText(), 'The message should only show when nothing matches').not.toMatch(/no recipes found/i)
    await userEvent.setup().type(searchBox(), 'zzzz')
    await waitFor(() => expect(pageText()).toMatch(/no recipes found/i))
    recipes.forEach((recipe) => expect(pageText()).not.toContain(recipe.name))
  })
})
