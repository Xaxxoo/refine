# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Changed
- Improve README project description

### Documentation
- Add comprehensive README with tech stack, setup guide, env vars, and project structure

### Security
- Restrict CORS to configured frontend origins only

### Added
- Dockerfile and Railway deployment config
- S3-compatible storage for file uploads
- Production migration runner script
- Tailwind, shadcn/ui integration and PWA rebrand to InWords
- App screens: onboarding flow and main views
- UI component library
- Fonts, utilities, state stores, and mock data

### Fixed
- @CurrentUser("sub") decorator bug in controllers
- CORS restricted to configured origins
- DATABASE_URL and SSL support for production databases
- Routed embeddings through AiService, removed direct Ollama dependency
