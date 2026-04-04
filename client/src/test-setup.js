import '@testing-library/jest-dom'

// jsdom does not implement IntersectionObserver
global.IntersectionObserver = class {
  constructor(cb) { this.cb = cb }
  observe() {}
  unobserve() {}
  disconnect() {}
}
