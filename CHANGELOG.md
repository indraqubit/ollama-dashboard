# Changelog

All notable changes to this project will be documented in this file.

## [1.1.0] - 2025-01-17

### Added
- Model suggestions with curated list of popular models
- Option to enter custom model names
- Better error handling for model operations
- Improved table formatting for model display

### Changed
- Replaced inquirer with native readline for better CLI stability
- Simplified menu system with numeric choices
- Enhanced model selection with dropdown-style suggestions

### Fixed
- Readline connection issues in interactive mode
- Model listing now properly formats file sizes

## [1.0.0] - 2025-01-17

### Added
- Initial release
- View models with size and modification date
- Pull new models from Ollama library
- Delete models with confirmation prompt
- Interactive CLI menu
- Support for custom Ollama URLs via `OLLAMA_BASE_URL` env variable
- Connection validation on startup
- Colorized output with chalk
- Comprehensive README and documentation
