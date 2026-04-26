import fs from "fs";
import { exec as childExec } from "child_process";
import { Client } from "ssh2";
import type { VpsProfile } from "./config";

function isLocalHost(host: string): boolean {
  return host === "127.0.0.1" || host === "::1" || host === "localhost";
}

function localRun(command: string): Promise<string> {
  return new Promise((resolve, reject) => {
    childExec(command, { shell: "/bin/sh" }, (error, stdout, stderr) => {
      if (error) return reject(new Error(`Local exit ${error.code}: ${stderr}`));
      resolve(stdout);
    });
  });
}

interface SshConnectOpts {
  host: string;
  port: number;
  username: string;
  password?: string;
  privateKey?: Buffer | string;
  readyTimeout: number;
}

function sshRun(command: string, opts: SshConnectOpts): Promise<string> {
  return new Promise((resolve, reject) => {
    const conn = new Client();
    let stdout = "";
    let stderr = "";

    conn.on("ready", () => {
      conn.exec(command, (err, stream) => {
        if (err) {
          conn.end();
          return reject(err);
        }

        stream.on("close", (code: number) => {
          conn.end();
          if (code !== 0) {
            reject(new Error(`SSH exit ${code}: ${stderr}`));
          } else {
            resolve(stdout);
          }
        });

        stream.on("data", (data: Buffer) => {
          stdout += data.toString();
        });

        stream.stderr.on("data", (data: Buffer) => {
          stderr += data.toString();
        });
      });
    });

    conn.on("error", reject);
    conn.connect(opts);
  });
}

/** Execute a command on a specific VPS profile (supports password or key auth). */
export function sshExecOnProfile(command: string, profile: VpsProfile): Promise<string> {
  if (isLocalHost(profile.host)) return localRun(command);
  const privateKey = profile.keyPath ? fs.readFileSync(profile.keyPath) : undefined;
  return sshRun(command, {
    host: profile.host,
    port: profile.port,
    username: profile.user,
    password: profile.password,
    privateKey,
    readyTimeout: profile.timeout,
  });
}

export async function sshReadJsonOnProfile<T>(
  remotePath: string,
  profile: VpsProfile,
): Promise<T> {
  const raw = await sshExecOnProfile(`cat '${remotePath}'`, profile);
  return JSON.parse(raw) as T;
}

/** Legacy single-VPS helpers — read from VPS_HOST or VPS_1_HOST env vars. */
function getLegacyOpts(): SshConnectOpts {
  const host = process.env.VPS_HOST ?? process.env.VPS_1_HOST;
  const username = process.env.VPS_USER ?? process.env.VPS_1_USER;
  const password = process.env.VPS_PASSWORD ?? process.env.VPS_1_PASSWORD;

  if (!host || !username) {
    throw new Error("VPS_HOST (ou VPS_1_HOST) e VPS_USER são obrigatórios");
  }

  const keyPath = process.env.VPS_KEY_PATH ?? process.env.VPS_1_KEY_PATH;
  const privateKey = keyPath ? fs.readFileSync(keyPath) : undefined;

  return {
    host,
    port: parseInt(process.env.VPS_PORT ?? process.env.VPS_1_PORT ?? "22", 10),
    username,
    password,
    privateKey,
    readyTimeout:
      parseInt(process.env.VPS_SSH_TIMEOUT ?? process.env.VPS_1_SSH_TIMEOUT ?? "5", 10) * 1000,
  };
}

export function sshExec(command: string): Promise<string> {
  const opts = getLegacyOpts();
  if (isLocalHost(opts.host)) return localRun(command);
  return sshRun(command, opts);
}

export async function sshReadJson<T>(remotePath: string): Promise<T> {
  const raw = await sshExec(`cat '${remotePath}'`);
  return JSON.parse(raw) as T;
}
