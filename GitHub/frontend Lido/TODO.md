# TODO

## Project
- TODO: fix blank page / ensure React app renders correct route

## Current Fix Strategy
- Ensure App.jsx/App.js used by src/index.js
- Ensure routing works and role-based UI renders something for the current path
- Add resilient fallback while auth initializes / when token missing

## Steps
- [ ] Check src/index.js uses correct App entry
- [ ] Check AuthContext loading/authError logic
- [ ] Check role-based rendering conditions (admin/livreur/client) never leave the screen empty
- [ ] Run dev server, reproduce blank page, inspect console/network

