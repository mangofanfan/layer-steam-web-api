# @mangofanfanw/layer-steam-web-api

A Nuxt layer for display your steam library on your Nuxt site. A document website is still in working.

## Build

As a Nuxt layer, this project do not need a "build" workflow. However, if component types has changed in
`/app/types/steam`, you need to run `gen:meta` npm command to update `component-meta.generated.ts` and
`web-types.json`. So the Nuxt, the TypeScript and your IDE can show the new component documents.
