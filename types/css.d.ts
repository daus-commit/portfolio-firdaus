// Plain (non-module) CSS imports like `import "./globals.css"`; Next only types *.module.css.
// Needed once TypeScript checks side-effect imports (default in TS 6+).
declare module "*.css";
