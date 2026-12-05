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
 * // Example `tsconfig.json` & `@7h3laughingman/pf2e-types`
 * {
 *   "compilerOptions": {
 *     "module": "ESNext",
 *     "moduleResolution": "Bundler",
 *     "target": "ES2022",
 *
 *     "types": [
 *       "@7h3laughingman/pf2e-types",
 *       "@typhonjs-fvtt/runtime/types/fvtt-shim/pf2e"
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
 * // Example `jsconfig.json` for VSCode & `@7h3laughingman/foundry-types`
 * {
 *   "compilerOptions" : {
 *     "checkJs": true,
 *     "lib": ["ES2022", "DOM"],
 *     "module": "ES2022",
 *     "moduleResolution" : "bundler",
 *     "target": "ES2022",
 *
 *     "types": [
 *       "@7h3laughingman/foundry-types",
 *       "@typhonjs-fvtt/runtime/types/fvtt-shim/pf2e"
 *     ]
 *   },
 *   "exclude": ["dist", "node_modules"],
 *   "include": ["src"]
 * }
 * ```
 *
 * @packageDocumentation
 */
export {};
import { MakeOptional } from '@typhonjs-svelte/runtime-base/util/types';

declare global {
  /**
   * Re-exports common global types between `pf2e` and `league` versions in the `fvtt.<XXX>` namespace. See package
   * documentation for more details.
   */
  namespace fvtt {
    export { Folder, RollTable };
  }
}

declare global {
  namespace fvtt {
    export type {
      FVTTApplication as Application,
      FVTTApplicationOptions as ApplicationOptions,
      FVTTClientDocument as ClientDocument,
      FVTTCompendiumCollection as CompendiumCollection,
      FVTTCustomFormGroup as CustomFormGroup,
      FVTTCustomFormInput as CustomFormInput,
      FontFamilyDefinition,
      FVTTGame as Game,
      FVTTApplicationHeaderButton as ApplicationHeaderButton,
      FVTTDataField as DataField,
      FVTTDataModel as DataModel,
      FVTTDataModelValidationError as DataModelValidationError,
      FVTTDataModelValidationFailure as DataModelValidationFailure,
      FVTTDocument as Document,
      FVTTDocumentConstructor as DocumentConstructor,
      FVTTDocumentCollection as DocumentCollection,
      FVTTEmbeddedCollection as EmbeddedCollection,
      FVTTFilePicker as FilePicker,
      FVTTFormGroupConfig as FormGroupConfig,
      FVTTFormInputConfig as FormInputConfig,
      EnrichmentOptions,
      FavoriteFolder,
    };
  }
}
type FVTTApplication = foundry.appv1.api.Application;
type FVTTApplicationOptions = foundry.appv1.api.ApplicationV1Options;
type FVTTApplicationHeaderButton = foundry.appv1.api.ApplicationV1HeaderButton;
type FVTTClientDocument = foundry.documents.abstract.ClientDocument;
type FVTTCompendiumCollection = foundry.documents.collections.CompendiumCollection;
type FVTTCustomFormGroup = foundry.applications.fields.CustomFormGroup;
type FVTTCustomFormInput = foundry.applications.fields.CustomFormInput;
type FVTTDataField = foundry.data.fields.DataField;
type FVTTDataModel = foundry.abstract.DataModel;
type FVTTDataModelValidationError = foundry.data.validation.DataModelValidationError;
type FVTTDataModelValidationFailure = foundry.data.validation.DataModelValidationFailure;
type FVTTDocument = foundry.abstract.Document;
type FVTTDocumentConstructor = DocumentConstructorOf<foundry.abstract.Document>;
type FVTTDocumentCollection = foundry.documents.abstract.DocumentCollection<any>;
type FVTTEmbeddedCollection = foundry.abstract.EmbeddedCollection<any>;
type FVTTFilePicker = foundry.applications.apps.FilePicker;
type FVTTFormGroupConfig = MakeOptional<foundry.data.FormGroupConfig, 'input'>;
type FVTTFormInputConfig<T> = foundry.data.FormInputConfig<T>;
type FVTTGame = foundry.Game<
  foundry.documents.Actor<null>,
  foundry.documents.collections.Actors<foundry.documents.Actor<null>>,
  foundry.documents.ChatMessage,
  foundry.documents.Combat,
  foundry.documents.Item<null>,
  foundry.documents.Macro,
  foundry.documents.Scene,
  foundry.documents.User
>;
interface EnrichmentOptions {
  /** Include unrevealed secret tags in the final HTML? If false, unrevealed secret blocks will be removed. */
  secrets?: boolean;
  /** Replace dynamic document links? */
  documents?: boolean;
  /** Replace hyperlink content? */
  links?: boolean;
  /** Replace inline dice rolls? */
  rolls?: boolean;
  /** Replace embedded content? */
  embeds?: boolean;
  /** Apply custom enrichers? */
  custom?: boolean;
  /** The data object providing context for inline rolls, or a function that produces it. */
  rollData?: Record<string, unknown> | (() => Record<string, unknown>);
  /** A document to resolve relative UUIDs against. */
  relativeTo?: foundry.documents.abstract.ClientDocument;
}
interface FavoriteFolder {
  /** The source of the folder (e.g. "data", "public") */
  source: string;
  /** The full path to the folder */
  path: string;
  /** The label for the path */
  label: string;
}
interface FontFamilyDefinition {
  /** Whether the font is available in the rich text editor. This will also enable it for notes and drawings. */
  editor: boolean;
  fonts: FontDefinition[];
}
interface FontDefinition extends FontFaceDescriptors {
  /**
   * Individual font face definitions for this font family. If this is empty, the font family may only be loaded
   * from the client's OS-installed fonts.
   */
  urls: string[];
}
