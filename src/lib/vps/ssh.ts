import { Client } from "ssh2";

interface SshConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  readyTimeout: number;
}

function getConfig(): SshConfig {
  const host = process.env.VPS_HOST;
  const username = process.env.VPS_USER;
  const password = process.env.VPS_PASSWORD;

  if (!host || !username || !password) {
    throw new Error("VPS_HOST, VPS_USER e VPS_PASSWORD são obrigatórios");
  }

  return {
    host,
    port: parseInt(process.env.VPS_PORT ?? "22", 10),
    username,
    password,
    readyTimeout: parseInt(process.env.VPS_SSH_TIMEOUT ?? "5", 10) * 1000,
  };
}

export function sshExec(command: string): Promise<string> {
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
            reject(
              new Error(`Comando SSH encerrou com código ${code}: ${stderr}`),
            );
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
    conn.connect(getConfig());
  });
}

export async function sshReadJson<T>(remotePath: string): Promise<T> {
  const raw = await sshExec(`cat '${remotePath}'`);
  return JSON.parse(raw) as T;
}
