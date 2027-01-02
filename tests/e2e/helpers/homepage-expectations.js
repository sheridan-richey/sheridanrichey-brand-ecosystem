const { execFileSync } = require('child_process')
const path = require('path')

let cached

/** Loads latest-stories and latest-episode data the same way the Next app does. */
function getHomepageExpectations() {
  if (cached) return cached
  const repoRoot = path.join(__dirname, '../../..')
  const websiteDir = path.join(repoRoot, 'website')
  const loader = path.join(__dirname, 'load-homepage-expectations.mjs')
  const stdout = execFileSync('npx', ['--yes', 'tsx', loader], {
    cwd: websiteDir,
    encoding: 'utf8',
    env: { ...process.env, NODE_ENV: 'test' },
  })
  cached = JSON.parse(stdout.trim())
  return cached
}

function formatStoryDate(dateInput) {
  return new Date(dateInput).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function isExternalUrl(url) {
  return /^https?:\/\//i.test(url)
}

function isValidStoryHref(url) {
  if (isExternalUrl(url)) return true
  return url.startsWith('/blog/') && url.length > '/blog/'.length
}

module.exports = {
  getHomepageExpectations,
  formatStoryDate,
  isExternalUrl,
  isValidStoryHref,
}