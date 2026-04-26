import { execFile } from "child_process";
import { promisify } from "util";
import path from "path";
import os from "os";

const exec = promisify(execFile);

function buildSshArgs(): string[] {
  const rawKey =
    process.env.VPS_SSH_KEY_PATH ?? path.join(os.homedir(), ".ssh", "id_rsa");
  const keyPath = rawKey.replace(/^~/, os.homedir());

  return [
    "-o", "StrictHostKeyChecking=no",
    "-o", "BatchMode=yes",
    "-o", `ConnectTimeout=${process.env.VPS_SSH_TIMEOUT ?? "5"}`,
    "-i", keyPath,
    "-p", process.env.VPS_PORT ?? "22",
  ];
}

export async function sshExec(command: string): Promise<string> {
  const target = `${process.env.VPS_USER}@${process.env.VPS_HOST}`;
  const { stdout } = await exec("ssh", [...buildSshArgs(), target, command]);
  return stdout;
}

export async function sshReadJson<T>(remotePath: string): Promise<T> {
  const raw = await sshExec(`cat '${remotePath}'`);
  return JSON.parse(raw) as T;
}
