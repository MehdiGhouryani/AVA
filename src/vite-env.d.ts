/// <reference types="vite/client" />

// TypeScript 7 no longer accepts unresolved side-effect asset imports.
// Keep Vite's CSS imports explicitly typed for the historical web prototype.
declare module "*.css";
