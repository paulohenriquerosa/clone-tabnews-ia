import { execFileSync, spawn } from "node:child_process";
import { createRequire } from "node:module";
import { createServer } from "node:net";

const NEXT_BIN = createRequire(import.meta.url).resolve("next/dist/bin/next");
const STARTUP_TIMEOUT_MS = 30_000;

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.on("error", reject);
    server.listen(0, () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

async function waitForServer(baseUrl, server) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de ficar pronto (código ${server.exitCode}).`,
      );
    }

    try {
      await fetch(baseUrl, { signal: AbortSignal.timeout(2000) });
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  throw new Error(`O servidor não respondeu em ${STARTUP_TIMEOUT_MS} ms.`);
}

function stopServer(server) {
  if (server.exitCode !== null || server.signalCode !== null) return;

  return new Promise((resolve) => {
    const forceKill = setTimeout(() => killGroup(server, "SIGKILL"), 5000);

    server.once("exit", () => {
      clearTimeout(forceKill);
      resolve();
    });

    killGroup(server, "SIGTERM");
  });
}

// O servidor roda em um grupo de processos próprio (detached), então o sinal
// alcança também eventuais processos filhos do Next.js.
function killGroup(server, signal) {
  try {
    process.kill(-server.pid, signal);
  } catch {
    server.kill(signal);
  }
}

// Sobe o PostgreSQL local (infra/compose.yaml) e espera o healthcheck passar.
function startDatabase() {
  execFileSync(
    "docker",
    ["compose", "-f", "infra/compose.yaml", "up", "-d", "--wait"],
    { stdio: "inherit" },
  );
}

export default async function setup(project) {
  startDatabase();

  execFileSync(process.execPath, [NEXT_BIN, "build"], { stdio: "inherit" });

  const port = await getFreePort();
  const baseUrl = `http://localhost:${port}`;

  const server = spawn(
    process.execPath,
    [NEXT_BIN, "start", "--port", String(port)],
    { stdio: "inherit", detached: true },
  );

  try {
    await waitForServer(baseUrl, server);
  } catch (error) {
    await stopServer(server);
    throw error;
  }

  project.provide("baseUrl", baseUrl);

  return () => stopServer(server);
}
