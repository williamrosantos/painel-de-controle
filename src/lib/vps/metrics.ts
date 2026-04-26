import { sshExec } from "./ssh";
import type { VpsMetrics } from "@/types";

const METRICS_CMD = [
  "awk '/^cpu /{print $5+$6,$2+$3+$4+$5+$6+$7+$8+$9}' /proc/stat",
  "sleep 0.5",
  "awk '/^cpu /{print $5+$6,$2+$3+$4+$5+$6+$7+$8+$9}' /proc/stat",
  "free -m | awk 'NR==2{print $3,$2}'",
  "df / | awk 'NR==2{printf \"%.0f %.0f\", $3/1048576, $2/1048576}'",
].join("; ");

export async function getVpsMetrics(): Promise<VpsMetrics> {
  if (!process.env.VPS_HOST || !process.env.VPS_USER) {
    throw new Error("VPS_HOST not configured");
  }

  const output = await sshExec(METRICS_CMD);
  const lines = output.trim().split("\n");

  const [idle1, total1] = lines[0].trim().split(/\s+/).map(Number);
  const [idle2, total2] = lines[1].trim().split(/\s+/).map(Number);
  const dtotal = total2 - total1;
  const didle = idle2 - idle1;
  const cpuPercent =
    dtotal > 0 ? Math.round((1 - didle / dtotal) * 1000) / 10 : 0;

  const [memUsedMb, memTotalMb] = lines[2].trim().split(/\s+/).map(Number);
  const [diskUsedGb, diskTotalGb] = lines[3].trim().split(/\s+/).map(Number);

  return { cpuPercent, memUsedMb, memTotalMb, diskUsedGb, diskTotalGb };
}
