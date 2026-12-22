const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const ROOT = process.cwd();
const SRC_ROOT = path.join(ROOT, "src");
const SRC_DIRS = [path.join(SRC_ROOT, "campaigns"), path.join(SRC_ROOT, "flows")];
const DIST_DIR = path.join(ROOT, "dist");
const MJML_BIN = path.join(ROOT, "node_modules", "mjml", "bin", "mjml");

function collectMjmlFiles(dir) {
  if (!fs.existsSync(dir)) return [];

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(collectMjmlFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".mjml")) {
      files.push(fullPath);
    }
  }

  return files;
}

function compileFile(srcFile) {
  const relFromSrc = path.relative(SRC_ROOT, srcFile);
  const outFile = path.join(DIST_DIR, relFromSrc).replace(/\.mjml$/i, ".html");

  fs.mkdirSync(path.dirname(outFile), { recursive: true });

  try {
    execFileSync(process.execPath, [MJML_BIN, srcFile, "-o", outFile], {
      stdio: "pipe",
    });
    console.log(`OK: ${relFromSrc} -> ${path.relative(ROOT, outFile)}`);
  } catch (err) {
    console.error(`ERR: ${relFromSrc}`);
    if (err.stdout && err.stdout.length) {
      process.stdout.write(err.stdout);
    }
    if (err.stderr && err.stderr.length) {
      process.stderr.write(err.stderr);
    }
    if ((!err.stdout || !err.stdout.length) && (!err.stderr || !err.stderr.length)) {
      console.error(err.message);
    }
  }
}

function runBuild() {
  const allFiles = SRC_DIRS.flatMap((dir) => collectMjmlFiles(dir));
  for (const srcFile of allFiles) {
    compileFile(srcFile);
  }
}

runBuild();

if (process.argv.includes("--watch")) {
  if (!fs.existsSync(SRC_ROOT)) {
    console.error(`Directory not found: ${SRC_ROOT}`);
    process.exit(1);
  }

  console.log("Watching src/ for .mjml changes...");

  let timer = null;
  const queuedFiles = new Set();

  fs.watch(SRC_ROOT, { recursive: true }, (_eventType, filename) => {
    if (!filename) return;

    const normalized = filename.replace(/\\/g, "/");
    if (!normalized.endsWith(".mjml")) return;

    const fullPath = path.join(SRC_ROOT, filename);

    // Если изменился общий компонент в src/components/ — пересобираем все письма
    if (normalized.startsWith("components/")) {
      queuedFiles.clear();
      queuedFiles.add("__ALL__");
    } else if (
      normalized.startsWith("campaigns/") ||
      normalized.startsWith("flows/")
    ) {
      if (!queuedFiles.has("__ALL__") && fs.existsSync(fullPath)) {
        queuedFiles.add(fullPath);
      }
    }

    clearTimeout(timer);
    timer = setTimeout(() => {
      if (queuedFiles.has("__ALL__")) {
        console.log("\nComponent updated -> rebuilding all templates...");
        queuedFiles.clear();
        runBuild();
        return;
      }

      for (const file of queuedFiles) {
        console.log(`\nChanged: ${path.relative(ROOT, file)}`);
        compileFile(file);
      }
      queuedFiles.clear();
    }, 120);
  });
}