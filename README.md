# Beast News

A news site built with the Next.js App Router, PostgreSQL, Prisma, Better Auth, Tailwind CSS, and shadcn/ui.

## Local development

Install the dependencies with Node.js 24 and npm. Then copy the environment template in PowerShell.

```powershell
npm.cmd ci
Copy-Item .env.example .env
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Set `BETTER_AUTH_SECRET` in `.env` to the generated value. Create an empty PostgreSQL database and set `DATABASE_URL` to its connection string. If you use the template, the `beast_news` role should own the `beast_news` database. Update `BETTER_AUTH_URL` if you change the development server's address or port.

```powershell
npx.cmd prisma migrate deploy --config prisma7.config.ts
npx.cmd prisma generate --config prisma7.config.ts
npm.cmd run dev
```

Open the [development server](http://localhost:3000). Run `npm.cmd run lint` and `npm.cmd run typecheck` to check the code.

If your local setup uses the separate Beast News PostgreSQL instance on port
55432, start it after a Windows restart before opening the app.

```powershell
& "C:\Program Files\PostgreSQL\18\bin\pg_ctl.exe" -D "$env:LOCALAPPDATA\BeastNewsDevPostgres\data" -l "$env:LOCALAPPDATA\BeastNewsDevPostgres\server.log" -o "-h 127.0.0.1 -p 55432" -w start
```
