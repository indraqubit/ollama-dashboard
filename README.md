# Ollama Model Manager CLI

🦙 A simple, interactive CLI dashboard for managing Ollama models. Pull, delete, and view your local LLMs with ease.

## Features

- **📊 View Models** - Display all downloaded models with size and modification date
- **⬇️ Pull Models** - Download new models from Ollama library with curated suggestions
- **🗑️ Delete Models** - Remove models with safety confirmation
- **🎯 Interactive Menu** - Easy navigation with numbered options
- **💾 Persistent Storage** - Works with your existing Ollama installation

## Installation

### Quick Start
```bash
npm install
npm start
```

### Global Shortcut (Optional)
```bash
ln -sf $(pwd)/index.mjs /usr/local/bin/ollama-dashboard
ollama-dashboard
```

## Usage

```bash
npm start
```

Then select from the menu:
- **1** - View all downloaded models
- **2** - Pull a new model (with suggestions)
- **3** - Delete a model
- **4** - Exit

## Popular Models

The dashboard includes suggestions for:
- `llama2` - Meta's 7B model
- `mistral` - Mistral AI 7B
- `neural-chat` - Intel's chat model
- `deepseek-coder:6.7b` - Code-specialized model
- `deepseek-r1:8b` - Reasoning model
- `qwen2.5:7b` - Alibaba's Qwen
- And more...

## Configuration

Set custom Ollama server URL:
```bash
OLLAMA_BASE_URL=http://localhost:11434 npm start
```

Or use environment variables:
```bash
export OLLAMA_BASE_URL=http://192.168.1.100:11434
npm start
```

## Requirements

- **Ollama** - Running locally or remotely (`ollama serve`)
- **Node.js** 16+
- **npm** or compatible package manager

## API Reference

The dashboard connects to Ollama's REST API:
- `GET /api/tags` - List models
- `POST /api/pull` - Download model
- `DELETE /api/delete` - Remove model

## Troubleshooting

### Connection Failed
```
✗ Cannot connect to Ollama at http://localhost:11434
```
Make sure Ollama is running:
```bash
ollama serve
```

### Model Pull Failed
- Check model name spelling
- Ensure you have internet connection
- Verify Ollama version compatibility

### Custom Model Names
If a model isn't in the suggestions, select "Custom (enter name)" and type the full name (e.g., `deepseek-coder:33b`).

## License

MIT
