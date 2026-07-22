import { expect } from 'chai'
import { normalizeLoaders } from '../../../src/core/loaders/normalizeLoaders'

describe('normalizeLoaders', () => {
  it('removes unavailable loaders during lifecycle transitions', () => {
    const loader = { name: 'ready' }

    expect(normalizeLoaders([undefined, loader, null])).to.deep.equal([loader])
  })
})
