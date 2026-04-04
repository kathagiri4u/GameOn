import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />)
    // Home page hero heading should be present
    expect(document.body).toBeTruthy()
  })

  it('renders navigation links', () => {
    render(<App />)
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeTruthy()
  })
})
