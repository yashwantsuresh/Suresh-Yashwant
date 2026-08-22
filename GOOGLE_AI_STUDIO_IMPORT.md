# Google AI Studio Import Notes

This project was exported from Lovable and is being continued outside Lovable.

## Important

- Preserve the existing UI, routes, assets, responsive behavior, and animations.
- Do not recreate the website from scratch or replace it with a template.
- The current Vite config uses `@lovable.dev/vite-tanstack-config`. Keep it initially.
- If the environment reports that package as unavailable or incompatible, migrate the Vite config carefully to standard TanStack Start/Vite plugins before changing application code.

## Recommended first prompt in Google AI Studio

Inspect the complete existing project before making changes. This website was originally developed in Lovable. Preserve the current UI, pages, assets, responsive design, routes and animations exactly. Do not recreate the website or replace it with a template. First run the existing project and fix only compatibility/build issues. If `@lovable.dev/vite-tanstack-config` causes a problem, replace only that configuration with an equivalent standard TanStack Start + Vite setup while preserving application behavior. Then show the existing website in preview and wait for further design instructions.

## Common commands

npm install
npm run dev
npm run build
