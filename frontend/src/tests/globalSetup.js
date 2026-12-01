import { spawn } from "node:child_process";
import { once } from "node:events";
import process from "node:process";

let server;

export async function setup() {
    server = spawn("node", ["../backend/server.js"], {
        env: { ...process.env, NODE_ENV: "test" },
        stdio: "inherit",
    });

    // Wait until the backend is ready.
    for (let i = 0; i < 50; i++) {
        try {
            const response = await fetch("http://localhost:3002/trips");

            if (response.ok) {
                return;
            }
        } catch {
            // Server is not ready yet.
        }

        await new Promise((resolve) => setTimeout(resolve, 100));
    }

    server.kill();
    throw new Error("Test server failed to start");
}

export async function teardown() {
    if (server && server.exitCode === null && server.signalCode === null) {
        const exited = once(server, "exit");
        server.kill();
        await exited;
    }
}