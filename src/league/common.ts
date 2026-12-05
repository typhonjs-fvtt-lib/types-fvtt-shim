declare global {
   /**
    * Re-exports common global types between `pf2e` and `league` versions in the `fvtt.<XXX>` namespace. See package
    * documentation for more details.
    */
   namespace fvtt
   {
      export {
         Application,
         ClientDocument,
         CompendiumCollection,
         FilePicker,
         Folder,
         Game,
         RollTable
      };
   }
}

export {};
