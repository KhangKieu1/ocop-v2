import { execSync, spawn } from "node:child_process";
import fs from "node:fs";

function isDockerRunning() {
  try {
    execSync("docker info", { stdio: "ignore", timeout: 3000 });
    return true;
  } catch {
    return false;
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function ensureDockerAndDb() {
  if (!isDockerRunning()) {
    const dockerDesktopPath = "C:\\Program Files\\Docker\\Docker\\Docker Desktop.exe";
    if (fs.existsSync(dockerDesktopPath)) {
      console.log("[OCOP Dev] Đang tự động bật Docker Desktop trên Windows...");
      const child = spawn(dockerDesktopPath, [], {
        detached: true,
        stdio: "ignore",
      });
      child.unref();

      // Chờ Docker Engine khởi động (tối đa 60 giây)
      for (let i = 1; i <= 30; i++) {
        await sleep(2000);
        if (isDockerRunning()) {
          console.log("\n[OCOP Dev] Docker Engine đã sẵn sàng!");
          break;
        }
        process.stdout.write(`.`);
      }
      console.log("");
    }
  }

  if (isDockerRunning()) {
    try {
      console.log("[OCOP Dev] Đang khởi động container PostgreSQL (ocop_postgres)...");
      execSync("docker compose up -d", { stdio: "inherit" });
      for (let i = 1; i <= 15; i++) {
        try {
          execSync("docker exec ocop_postgres pg_isready -U postgres", {
            stdio: "ignore",
            timeout: 2000,
          });
          console.log("[OCOP Dev] PostgreSQL (cổng 5432) đã sẵn sàng nhận kết nối!");
          break;
        } catch {
          await sleep(1000);
        }
      }
    } catch {
      console.warn("[OCOP Dev] Không thể chạy docker compose up -d, tiếp tục chạy web ở chế độ dự phòng.");
    }
  } else {
    console.warn("[OCOP Dev] Docker chưa sẵn sàng — web sẽ chạy ở chế độ dữ liệu dự phòng (không lỗi).");
  }
}

await ensureDockerAndDb();
