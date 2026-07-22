import fs from 'fs-extra'
import path from 'path'

const runtimeDependencies = [
  'bluebird',
  'consolidate',
]

async function run() {
  await fs.writeFile('dist/extension.d.ts', 'export * from \'./src/extension\'')

  await Promise.all(runtimeDependencies.map(async dependency => {
    const packageRoot = path.dirname(require.resolve(`${dependency}/package.json`))
    await fs.copy(packageRoot, path.join('dist', 'node_modules', dependency))
  }))
}

run()
