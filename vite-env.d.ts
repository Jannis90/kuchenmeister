
/**
 * @file vite-env.d.ts
 * Project-wide type definitions.
 */

export {};

declare global {
  // Fix: Manually define ImportMeta interfaces as a fallback for the missing 'vite/client' types.
  interface ImportMetaEnv {
    readonly VITE_API_KEY: string;
    readonly [key: string]: string | undefined;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }

  // Fix: Augment global Process and ProcessEnv interfaces.
  // This resolves the "Cannot redeclare block-scoped variable 'process'" error 
  // by extending existing types rather than declaring a new variable.
  interface Process {
    env: ProcessEnv;
    cwd(): string;
  }

  interface ProcessEnv {
    API_KEY: string;
    [key: string]: string | undefined;
  }

  // Ensure NodeJS namespace is also covered for tools like vite.config.ts
  namespace NodeJS {
    interface Process {
      env: ProcessEnv;
      cwd(): string;
    }
    interface ProcessEnv {
      API_KEY: string;
      [key: string]: string | undefined;
    }
  }
}
