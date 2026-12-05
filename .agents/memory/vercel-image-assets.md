---
name: Vercel image assets
description: Deployment-safe image storage for the Umar Fahim & Co. website.
---

Images required by the Vercel build must live in a tracked directory inside the website artifact, not only in the repository-root `attached_assets` folder.

**Why:** This workspace globally ignores `attached_assets/*`, so those files are available in Replit but absent from Vercel's Git checkout.

**How to apply:** When adding an image used by the law firm website, copy it into `artifacts/umar-fahim-law/src/assets` (or another tracked package-local asset directory) and import it from there.
