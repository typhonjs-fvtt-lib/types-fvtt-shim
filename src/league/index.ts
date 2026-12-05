/**
 * TRL supports the following community TypeScript declarations for Foundry VTT:
 *
 * - [@league-of-foundry-developers/foundry-vtt-types](https://www.npmjs.com/package/@league-of-foundry-developers/foundry-vtt-types)
 *
 * - [@7h3laughingman/foundry-types](https://www.npmjs.com/package/@7h3laughingman/foundry-types)
 * - [@7h3laughingman/pf2e-types](https://www.npmjs.com/package/@7h3laughingman/pf2e-types)
 *
 * To support multiple variations of Foundry VTT types, TRL re-exports a global Foundry VTT type shim under the
 * `fvtt.<XXX>` namespace that references common global types between the `pf2e` and `league` types. This shim is
 * mostly used internally to TRL, but you may also see the shim used in demo code that may be configured with either
 * Foundry VTT type variations.
 *
 * If you are using TypeScript via `tsconfig.json` or ESM / JS development via an IDE that supports `jsconfig.json`
 * choose the appropriate shim based on the types of your choice.
 *
 * ```jsonc
 * // Example `tsconfig.json` & `@league-of-foundry-developers/foundry-vtt-types`
 * {
 *   "compilerOptions": {
 *     "module": "ESNext",
 *     "moduleResolution": "Bundler",
 *     "target": "ES2022",
 *
 *     "types": [
 *       "@league-of-foundry-developers/foundry-vtt-types",
 *       "@typhonjs-fvtt/runtime/types/fvtt-shim/league"
 *     ],
 *
 *     "isolatedModules": true,
 *     "sourceMap": true,
 *
 *     "strict": true,
 *
 *     "forceConsistentCasingInFileNames": true,
 *     "verbatimModuleSyntax": true
 *   },
 *
 *   "include": ["src/**\/*"],
 *   "exclude": ["node_modules/*"]
 * }
 * ```
 *
 * ```jsonc
 * // Example `jsconfig.json` for VSCode & `@league-of-foundry-developers/foundry-vtt-types`
 * {
 *   "compilerOptions" : {
 *     "checkJs": true,
 *     "lib": ["ES2022", "DOM"],
 *     "module": "ES2022",
 *     "moduleResolution" : "bundler",
 *     "target": "ES2022",
 *
 *     "types": [
 *       "@league-of-foundry-developers/foundry-vtt-types",
 *       "@typhonjs-fvtt/runtime/types/fvtt-shim/league"
 *     ]
 *   },
 *   "exclude": ["dist", "node_modules"],
 *   "include": ["src"]
 * }
 * ```
 *
 * @packageDocumentation
 */

import './common';
import './league';

export {};
