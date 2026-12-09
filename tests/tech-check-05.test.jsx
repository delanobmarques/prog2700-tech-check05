// DO NOT MODIFY THIS CODE....USED TO TEST YOUR APPLICATION
// Run with: pnpm test
//
// The tests start your app the same way the browser does (through src/main.jsx),
// click your navigation links like a user would, and check what is on the page.
// The recipes API is replaced with mock data (see recipes.fixture.js), so your app
// must fetch and display the data it receives: hard-coded recipes will not pass.
import { act, cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'
import { createElement } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import Footer from '../src/components/Footer.jsx'
import Header from '../src/components/Header.jsx'
import Home from '../src/components/Home.jsx'
import { recipes } from './recipes.fixture.js'
import { apiRequests } from './setup.js'

// Keep track of every React root the app creates, so each test starts clean.
const { roots } = vi.hoisted(() => ({ roots: [] }))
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

// ---------- helpers ----------

// Start the whole app at the given URL, exactly as index.html does.
async function startApp(path = '/') {
  window.history.pushState({}, '', path)
  document.body.innerHTML = '<div id="root"></div>'
  vi.resetModules()
  await act(async () => {
    await import('../src/main.jsx')
  })
}

const linkNamed = (name) => screen.getAllByRole('link', { name })[0]

async function clickLink(name) {
  await userEvent.setup().click(linkNamed(name))
}

// Opens the Recipes page by clicking the Recipes link, then waits for the data.
// Tests 4 and 5 grade the navigation itself (strict). The other recipe tests fall back
// to opening the link's URL directly, so a navigation mistake is only penalised once.
async function goToRecipesPage({ strict = false } = {}) {
  await startApp('/')
  const href = linkNamed(/recipes/i).getAttribute('href')
  await clickLink(/recipes/i)
  try {
    await screen.findAllByText(recipes[0].name, { exact: false })
  } catch (error) {
    if (strict || !href) throw error
    act(() => roots.splice(0).forEach((root) => root.unmount()))
    await startApp(href)
    await screen.findAllByText(recipes[0].name, { exact: false })
  }
}

// The text a component renders on its own, inside a router in case it uses Links.
function textOf(component) {
  const { container, unmount } = render(<MemoryRouter>{createElement(component)}</MemoryRouter>)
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

beforeEach(() => {
  apiRequests.length = 0
})

afterEach(() => {
  act(() => roots.splice(0).forEach((root) => root.unmount()))
  cleanup()
  document.body.innerHTML = ''
})

// ---------- tests (1 point each) ----------

describe('Tech Check 05', () => {
  test('1. Header component displays Home and Recipes navigation links', async () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    )
    expect(screen.getAllByRole('link', { name: /home/i }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: /recipes/i }).length).toBeGreaterThan(0)
    cleanup()

    // ...and the links are shown when the app runs.
    await startApp('/')
    expect(linkNamed(/home/i)).toBeInTheDocument()
    expect(linkNamed(/recipes/i)).toBeInTheDocument()
  })

  test('2. Home page displays information about the app (and no recipes)', async () => {
    const homeText = textOf(Home)
    expect(homeText, 'Home component still shows only the placeholder text').not.toMatch(/^(home)?$/i)

    await startApp('/')
    expect(pageText()).toContain(homeText)
    recipes.forEach((recipe) => expect(pageText()).not.toContain(recipe.name))
  })

  test('3. Footer component displays your name', async () => {
    const footerText = textOf(Footer)
    expect(footerText, 'Footer component still shows only the placeholder text').not.toMatch(/^(footer)?$/i)

    await startApp('/')
    expect(pageText()).toContain(footerText)
  })

  test('4. Clicking the Recipes link shows the Recipes page (React Router)', async () => {
    const homeText = textOf(Home)
    await goToRecipesPage({ strict: true })
    expect(pageText()).not.toContain(homeText)
  })

  test('5. Clicking the Home link returns to the Home page (React Router)', async () => {
    const homeText = textOf(Home)
    await goToRecipesPage({ strict: true })
    await clickLink(/home/i)
    await waitFor(() => expect(pageText()).toContain(homeText))
    recipes.forEach((recipe) => expect(pageText()).not.toContain(recipe.name))
  })

  test('6. Recipes are fetched from https://dummyjson.com/recipes using axios', async () => {
    const usesAxios = sourceFiles(join(process.cwd(), 'src')).some((file) =>
      /from\s+['"]axios['"]|require\(\s*['"]axios['"]\s*\)/.test(readFileSync(file, 'utf8')),
    )
    expect(usesAxios, 'No file in src imports axios').toBe(true)

    await goToRecipesPage()
    expect(apiRequests.length, 'No request was made to https://dummyjson.com/recipes').toBeGreaterThan(0)
  })

  test('7. Recipes page displays the name of every recipe', async () => {
    await goToRecipesPage()
    for (const recipe of recipes) {
      expect((await screen.findAllByText(recipe.name, { exact: false })).length).toBeGreaterThan(0)
    }
  })

  test('8. Recipes page displays the image of every recipe', async () => {
    await goToRecipesPage()
    await waitFor(() => {
      recipes.forEach((recipe) => {
        expect(document.querySelector(`img[src="${recipe.image}"]`), `No <img> for ${recipe.name}`).not.toBeNull()
      })
    })
  })

  test('9. Recipes page displays the ingredients of every recipe', async () => {
    await goToRecipesPage()
    await waitFor(() => {
      recipes.forEach((recipe) => {
        recipe.ingredients.forEach((ingredient) => expect(pageText()).toContain(ingredient))
      })
    })
  })

  test('10. Each recipe is shown in its own Bootstrap card (name, image and ingredients)', async () => {
    await goToRecipesPage()
    const cards = new Set()
    for (const recipe of recipes) {
      const [nameElement] = await screen.findAllByText(recipe.name, { exact: false })
      const card = nameElement.closest('.card')
      expect(card, `${recipe.name} is not inside a Bootstrap Card (.card)`).not.toBeNull()
      expect(card.querySelector(`img[src="${recipe.image}"]`), `${recipe.name}'s card has no image`).not.toBeNull()
      recipe.ingredients.forEach((ingredient) => expect(within(card).getByText(ingredient, { exact: false })).toBeInTheDocument())
      cards.add(card)
    }
    expect(cards.size, 'Recipes must each have their own card').toBe(recipes.length)
  })
})
