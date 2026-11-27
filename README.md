# Raha — Local AI (Ollama)

1. Install Ollama on Windows: https://ollama.com/download/windows
2. In PowerShell run `ollama pull qwen2.5:3b`.
3. Open this folder in VS Code. Run `npm.cmd install`, then `npm.cmd start`.
4. Visit http://localhost:3000. Keep Ollama running.

No OpenAI API key is needed. The model is downloaded to your PC and runs locally.

Optional `.env` file:
```
PORT=3000
OLLAMA_MODEL=qwen2.5:3b
```

This site provides general wellness information only, not diagnosis or treatment.
