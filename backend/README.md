# Inquest backend

FastAPI, managed with [uv](https://docs.astral.sh/uv/).

```bash
uv sync
cp .env.example .env   # first time only
uv run uvicorn app.main:app --reload --env-file .env   # http://localhost:8000, docs at /docs
uv run pytest
uv run ruff check .
```

Settings go in `backend/.env`, which isn't committed. Restart the server after changing it.

- `ALLOWED_ORIGINS`: frontend addresses allowed to call the API, comma-separated with no spaces. Defaults to `http://localhost:3000`.
