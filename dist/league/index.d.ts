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
export {};
import { MakeOptional } from '@typhonjs-svelte/runtime-base/util/types';

declare global {
  /**
   * Re-exports common global types between `pf2e` and `league` versions in the `fvtt.<XXX>` namespace. See package
   * documentation for more details.
   */
  namespace fvtt {
    export { Application, ClientDocument, CompendiumCollection, FilePicker, Folder, Game, RollTable };
  }
}

declare global {
  namespace fvtt {
    export type {
      ApplicationHeaderButton,
      FVTTApplicationOptions as ApplicationOptions,
      FVTTCustomFormGroup as CustomFormGroup,
      FVTTCustomFormInput as CustomFormInput,
      FVTTDataField as DataField,
      FVTTDataModel as DataModel,
      FVTTDataModelValidationError as DataModelValidationError,
      FVTTDataModelValidationFailure as DataModelValidationFailure,
      FVTTDocument as Document,
      FVTTDocumentConstructor as DocumentConstructor,
      FVTTDocumentCollection as DocumentCollection,
      FVTTEmbeddedCollection as EmbeddedCollection,
      FVTTFormGroupConfig as FormGroupConfig,
      FVTTFormInputConfig as FormInputConfig,
      EnrichmentOptions,
      FavoriteFolder,
      FontFamilyDefinition,
    };
  }
}
type FVTTApplicationOptions = Application.Options;
type FVTTCustomFormGroup = foundry.data.fields.DataField.CustomFormGroup;
type FVTTCustomFormInput = foundry.data.fields.DataField.CustomFormInput;
type FVTTDataModel = foundry.abstract.DataModel<any>;
type FVTTDataField = foundry.data.fields.DataField;
type FVTTDataModelValidationError = foundry.data.validation.DataModelValidationError;
type FVTTDataModelValidationFailure = foundry.data.validation.DataModelValidationFailure;
type FVTTDocumentCollection = foundry.documents.abstract.DocumentCollection<any, any>;
type FVTTEmbeddedCollection = foundry.abstract.EmbeddedCollection<any, any>;
type FVTTFormGroupConfig = MakeOptional<foundry.applications.fields.FormGroupConfig, 'input'>;
type FVTTFormInputConfig<T> = foundry.applications.fields.FormInputConfig<T>;
type ApplicationHeaderButton = Application.HeaderButton;
type EnrichmentOptions = TextEditor.EnrichmentOptions;
type FavoriteFolder = FilePicker.FavoriteFolder;
type FVTTDocument = foundry.abstract.Document.Any;
type FVTTDocumentConstructor = foundry.abstract.Document.AnyConstructor;
type FontFamilyDefinition = CONFIG.Font.FamilyDefinition;
