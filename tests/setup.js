// DO NOT MODIFY - test setup for the Tech Check 05 grading tests.
import '@testing-library/jest-dom/vitest'
import { configure } from '@testing-library/react'
import axios from 'axios'
import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import { afterAll, afterEach, beforeAll } from 'vitest'
import { recipesResponse } from './recipes.fixture.js'

// Give the app time to fetch and render before a check gives up.
configure({ asyncUtilTimeout: 4000 })

// Send axios requests through fetch so the mock below can answer them
// (the mock server does not intercept axios's default XMLHttpRequest adapter in jsdom).
// Instances made with axios.create() inherit this setting.
axios.defaults.adapter = 'fetch'

// Every request the app makes to dummyjson is recorded here.
export const apiRequests = []

// Intercepts the network: the app's request to https://dummyjson.com/recipes
// (with or without query parameters such as ?limit=0) gets the mock data.
export const server = setupServer(
  http.get('https://dummyjson.com/recipes', ({ request }) => {
    apiRequests.push(request.url)
    return HttpResponse.json(recipesResponse)
  }),
)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
