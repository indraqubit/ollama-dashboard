# Ollama Model Manager CLI

Interactive CLI dashboard for managing Ollama models.

## Installation

```bash
cd ollama-dashboard
npm install
```

## Usage

```bash
npm start
```

## Features

- **View Models** - List all downloaded models with size and modification date
- **Pull Models** - Download new models (llama2, mistral, neural-chat, etc.)
- **Delete Models** - Remove models with confirmation
- **Interactive Menu** - Easy navigation with prompts

## Configuration

Set custom Ollama URL:
```bash
OLLAMA_BASE_URL=http://localhost:11434 npm start
```

## Requirements

- Ollama running locally (`ollama serve`)
- Node.js 16+
