'use strict'

// Component names from antora.yml. Components in no list go between FIRST and LAST, in title order.
const FIRST = ['meridian', 'horizon']
const LAST = ['start-page']
// Not in the product list, but the pages stay published.
const HIDDEN = ['opennms-js']

const rank = ({ name }) => {
  if (FIRST.includes(name)) return FIRST.indexOf(name)
  return FIRST.length + (LAST.includes(name) ? 1 + LAST.indexOf(name) : 0)
}

// The pages of a hidden component still show it, so that the reader can select a version.
module.exports = (components, current) =>
  Object.values(components)
    .filter(({ name }) => !HIDDEN.includes(name) || (current && current.name === name))
    .sort((a, b) => rank(a) - rank(b) || a.title.localeCompare(b.title))
