import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const webDirectory = join(root, "www");
mkdirSync(webDirectory, { recursive: true });
copyFileSync(join(root, "index.html"), join(webDirectory, "index.html"));

const platform = process.argv[2];

if (platform === "android") {
  const manifestPath = join(root, "android", "app", "src", "main", "AndroidManifest.xml");
  if (!existsSync(manifestPath)) {
    throw new Error("Android manifest dosyası bulunamadı.");
  }

  let manifest = readFileSync(manifestPath, "utf8");
  const openingTag = manifest.match(/<manifest\b[^>]*>/s);
  if (!openingTag) {
    throw new Error("Android manifest başlangıç etiketi bulunamadı.");
  }

  const permissions = [
    "android.permission.RECORD_AUDIO",
    "android.permission.MODIFY_AUDIO_SETTINGS"
  ];

  for (const permission of permissions) {
    if (!manifest.includes('android:name="' + permission + '"')) {
      const permissionLine = '\n    <uses-permission android:name="' + permission + '" />';
      manifest = manifest.replace(openingTag[0], openingTag[0] + permissionLine);
    }
  }

  writeFileSync(manifestPath, manifest, "utf8");
}

if (platform === "ios") {
  const plistPath = join(root, "ios", "App", "App", "Info.plist");
  if (!existsSync(plistPath)) {
    throw new Error("iOS Info.plist dosyası bulunamadı.");
  }

  const command = 'Add :NSMicrophoneUsageDescription string "SesHareket, el hareketlerini algılamak için mikrofonu kullanır. Ses kaydı yapmaz."';
  const result = spawnSync("/usr/libexec/PlistBuddy", ["-c", command, plistPath], { encoding: "utf8" });
  if (result.status !== 0) {
    throw new Error("iOS mikrofon açıklaması eklenemedi: " + (result.stderr || result.stdout || "PlistBuddy hatası"));
  }
}
