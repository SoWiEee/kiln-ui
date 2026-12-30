// Turns registry.json into shadcn-vue registry items under public/r/.
// Each item gets its files' content inlined so the CLI can install it from a URL.
//
// REGISTRY_URL sets the base URL that {{registry}} expands to. It defaults to
// the raw GitHub URL of the main branch.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const base =
  process.env.REGISTRY_URL ??
  "https://raw.githubusercontent.com/SoWiEee/kiln-ui/main/public/r"

const registry = JSON.parse(readFileSync(join(root, "registry.json"), "utf8"))
const out = join(root, "public/r")
mkdirSync(out, { recursive: true })

const expand = (value) => value.replaceAll("{{registry}}", base)

for (const item of registry.items) {
  const built = {
    $schema: "https://shadcn-vue.com/schema/registry-item.json",
    ...item,
    registryDependencies: item.registryDependencies?.map(expand),
    files: item.files.map((file) => ({
      ...file,
      path: file.target ?? file.path.replace(/^registry\/kiln\//, ""),
      content: readFileSync(join(root, file.path), "utf8"),
    })),
  }
  if (!built.registryDependencies) delete built.registryDependencies
  writeFileSync(join(out, `${item.name}.json`), JSON.stringify(built, null, 2) + "\n")
  console.log(`public/r/${item.name}.json`)
}

writeFileSync(
  join(out, "registry.json"),
  JSON.stringify(
    {
      ...registry,
      items: registry.items.map(({ files, ...rest }) => ({
        ...rest,
        registryDependencies: rest.registryDependencies?.map(expand),
        files: files.map(({ path, type, target }) => ({ path, type, target })),
      })),
    },
    null,
    2,
  ) + "\n",
)
console.log("public/r/registry.json")
