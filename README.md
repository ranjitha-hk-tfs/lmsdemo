# LMS Portal

A responsive React single-page preview of the LMS portal. Node.js 20.19+ or 22.12+ is required by Vite.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to create the production files in `dist/`, and `npm run preview` to serve that build locally.

The External Data view retrieves public sample users from JSONPlaceholder. Course listings and prices are illustrative. The contact form is a preview. Registration records interest and does not create an account or grant course access; authentication and payment processing are not implemented.

Sign-in checks existing accounts in `lms_account` using salted scrypt password hashes and an assigned user type. Sessions expire after eight hours and use an HTTP-only, SameSite cookie (Secure in production); only token digests are stored in the database. Password reset and role-specific dashboard features are not yet implemented. Sign-in does not grant paid course access. Deploy behind HTTPS with `NODE_ENV=production`. The login rate limit is local to each API process; a shared limiter is needed for multiple instances.

Run `npm run db:migrate` first. A trusted operator can provision an account locally in PowerShell (use a unique password of at least 12 characters; avoid recording it in shell history):

```powershell
$securePassword = Read-Host 'Account password' -AsSecureString
$passwordPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePassword)
try { $env:LMS_ACCOUNT_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($passwordPointer) }
finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($passwordPointer) }
npm.cmd run account:create -- person@example.com Student
Remove-Item Env:LMS_ACCOUNT_PASSWORD
$securePassword.Dispose()
```

Use `Faculty` or `Admin` only for users approved for that role. The command creates an account; it does not convert course-interest registrations into accounts. Do not use the same password in untrusted environments. The role dashboards currently show placeholders, and their content and permissions remain to be defined.

## Registration API

1. Copy `.env.example` to `.env`, set `DB_PASSWORD` locally, and adjust the database settings if needed. Never commit `.env`.
2. Ensure PostgreSQL is running and the `LMS` database exists. Run `npm run db:migrate` to create the `registration` table.
3. Run `npm run dev` to start both the registration API and frontend. Vite proxies `/api` to the local API. Stop any separately running API or frontend first, and restart the command after changing `.env`. To run them separately, use `npm run server` and `npm run dev:frontend` in two terminals.
4. Run `npm test` for rendering and registration API checks, `npm run test:db` for a PostgreSQL integration check (its test row is rolled back), and `npm run build` for a production frontend build.

The footer's Dashboard link shows aggregate registration counts from `/api/dashboard`. Run `npm run test:dashboard-db` to compare the endpoint with the database and check empty and tied results using a temporary table; the test rolls its changes back. `npm run dev` reloads the API when backend code changes; if running `npm run server` separately, restart it after updating server code.

The API listens on loopback by default. Production hosting requires a same-origin reverse proxy for `/api`, HTTPS, and appropriate deployment and database security configuration.

## MCP server

The local MCP server lets a compatible AI client read the illustrative course catalog and aggregate registration dashboard. It exposes no registration submission or individual registration records. Course names, prices, and durations require business approval. Dashboard data requires the LMS API and database to be running. The server uses the API port from `.env` (default 3001).

Configure a client that supports local stdio MCP servers with an absolute path to Node and the server script, for example:

```json
{
  "mcpServers": {
    "lms": {
      "command": "node",
      "args": ["C:/Work files/Codex-LMS Project/server/mcp-stdio.js"]
    }
  }
}
```

Adjust the path for your installation; some clients require the absolute path to `node`. The client launches the server itself. For a manual start use `npm run mcp`; its standard input and output are reserved for MCP messages. Run `npm run test:mcp` to test tool discovery, calls, and dashboard failure handling. Only connect trusted local clients: dashboard aggregates may contain sensitive business information, and this stdio server does not provide remote authentication.
# Code quality

Run `npm run lint` after changing or adding code. ESLint checks project JavaScript and JSX files and writes `codeQuality.html` in the repository root, including any errors and warnings. It exits unsuccessfully if errors are found. `npm test` runs this check first. Open the report locally after installing dependencies; its Bootstrap stylesheet comes from `node_modules`.


## PRD Assistant

The PRD Assistant is available from the main navigation. It searches the project-root `LMSPRD.pdf` through the read-only `search_prd` MCP tool. The backend connects to the MCP server in memory; a separate MCP process is not needed for chat. For other trusted MCP clients, start the stdio server with `npm run mcp` as described above. The PDF must be readable on the API host.

To enable answers, set `OPENAI_API_KEY` and `OPENAI_MODEL` in the local `.env` file (see `.env.example`) and restart the API. The backend sends the question and retrieved PDF passages to OpenAI; do not enter credentials or private information into chat. Without this configuration, the assistant reports that generated answers are unavailable and displays matching verbatim excerpts with page references. The PRD is a draft and its examples and targets require approval. Chat history is held only in the current browser view.

Run `node --test tests/chat.test.js` for the assistant API and retrieval checks, and `npm run test:mcp` for MCP checks.

## Code lifecycle hooks

Run `npm run quality` to lint, test and build. This lifecycle runs automatically before `npm run dev`; `npm test` and `npm run build` also run their relevant prerequisite checks. See [hooks/README.md](hooks/README.md) for Git pre-commit setup, review expectations and limitations.
