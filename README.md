# Kanha-Cam-Bot

WhatsApp Camera Trap Bot — deployable on Railway.

## Quick Deploy

1. Push this repo to GitHub
2. Create new project on [railway.app](https://railway.app) → Deploy from GitHub
3. Add environment variables on Railway:
   - `SERVER_URL` = your Railway public URL
   - `UPSTASH_REDIS_REST_URL` = your Upstash Redis REST URL
   - `UPSTASH_REDIS_REST_TOKEN` = your Upstash Redis REST token
4. Update `config.json` → set `ownerNumber` to your WhatsApp number (digits only, no +)
5. Visit `https://your-app.up.railway.app/admin` to pair the bot

## Commands

| Command | Description |
|---------|-------------|
| `.ping` | Latency check |
| `.menu` | Show all commands |
| `.cam`  | Generate camera trap link |

## Environment Variables (Railway)

| Key | Value |
|-----|-------|
| `PORT` | `3000` (auto-set by Railway) |
| `SERVER_URL` | `https://your-app.up.railway.app` |
