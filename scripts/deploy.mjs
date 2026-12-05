// Build and publish dist/ to the gh-pages branch, which GitHub Pages serves.
// A workflow would do this on every push, but adding one needs a token with
// the `workflow` scope: gh auth refresh -s workflow
import { execSync } from 'node:child_process'
import fs from 'node:fs'

const run = (cmd) => execSync(cmd, { stdio: 'inherit' })

run('npm run build')
fs.writeFileSync('dist/.nojekyll', '') // Pages otherwise hides files starting with _
run('git add -f dist')
run('git commit -q -m "publish" --allow-empty')
run('git push -f origin `git subtree split --prefix dist HEAD`:refs/heads/gh-pages')
run('git reset -q HEAD~1')
console.log('published')
