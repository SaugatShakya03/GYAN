# Asset Inbox — drop downloads here, Claude processes them

You dump raw asset downloads into the matching subfolder. Claude imports each into Blender,
reskins it to the Gyan palette, Draco-compresses it, and exports the final `.glb` to
`site/public/models/`. You do NOT need to convert or clean anything yourself.

## How to store (seamless rules)
- **Unzip** each download and drop the whole folder in. Keep any `textures/` next to the model.
- **Any format is fine:** `.glb` / `.gltf` preferred, but `.fbx`, `.obj`, `.blend` all work
  (everything routes through Blender). Low-poly only.
- **License: CC0 preferred; CC-BY is fine** (we'll credit in the footer). Avoid
  "non-commercial only" / "no derivatives" to be safe.
- **Naming:** don't worry about it. Just drop it in the right folder. If a folder has several
  options, that's fine — Claude will pick the best and tell you.

## Folders
- `server/`     one hero "brain" building (data center / sci-fi HQ) for the Gyan MCP Server
- `kiosks/`     ~6 small modular pods/pavilions for the agentic integration checkpoint (logos go on top)
- `buildings/`  generic low-poly city buildings to fill the world at distance
- `people/`     optional nicer low-poly figures (we have basic ones)
- `props/`      trees / small street props for ambient life (VECTR has little trees)
- `document/`   optional: a report / paper / certificate model for the final "Response with Provenance"
- `logos/`      brand logos as SVG (preferred) or transparent PNG: Gmail, Google Drive, Google Docs,
                Google Sheets, Google Calendar, Notion
- `hdri/`       optional: one soft studio/overcast `.hdr` (1–2k) for nicer lighting
