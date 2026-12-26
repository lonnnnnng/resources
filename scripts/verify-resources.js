import { readFile } from "node:fs/promises";

const forbiddenRuntimeDependencies = [
  "raw.githubusercontent.com/MayLabPro/VideoSource/main/lite.json",
  "raw.githubusercontent.com/MayLabPro/VideoSource/main/full.json",
  "raw.githubusercontent.com/MayLabPro/VideoSource/main/adult.json",
  "raw.githubusercontent.com/lonnnnnng/mini-iptv/main/output/result.m3u",
  "raw.githubusercontent.com/lonnnnnng/mini-iptv/main/output/result.txt"
];

const filesToScan = [
  "README.md",
  "config/video-sources-lite.json",
  "config/video-sources-r18.json",
  "config/live-sources.json",
  "scripts/update-resources.js"
];

for (const file of filesToScan) {
  const content = await readFile(file, "utf8");
  for (const forbidden of forbiddenRuntimeDependencies) {
    if (content.includes(forbidden)) {
      throw new Error(`${file} must not depend on upstream generated artifact: ${forbidden}`);
    }
  }
  if (content.includes("dist/podcast/aggregate.xml") || content.includes("播客聚合源")) {
    throw new Error(`${file} must not reference podcast aggregate output`);
  }
}

try {
  await readFile("dist/podcast/aggregate.xml", "utf8");
  throw new Error("dist/podcast/aggregate.xml must not be generated");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

const videoConfigLite = JSON.parse(await readFile("config/video-sources-lite.json", "utf8"));
const videoConfigR18 = JSON.parse(await readFile("config/video-sources-r18.json", "utf8"));
const liveConfig = JSON.parse(await readFile("config/live-sources.json", "utf8"));

for (const [kind, videoConfig] of [["lite", videoConfigLite], ["r18", videoConfigR18]]) {
  if (!videoConfig.sources || Object.keys(videoConfig.sources).length === 0) {
    throw new Error(`config/video-sources-${kind}.json must contain local sources`);
  }
  for (const [key, source] of Object.entries(videoConfig.sources)) {
    if (!source.name || !source.api) {
      throw new Error(`video source ${key} is missing name or api`);
    }
    const isR18 = String(source.name).trim().startsWith("🔞");
    if (kind === "lite" && isR18) throw new Error(`lite config source ${key} must not be R18`);
    if (kind === "r18" && !isR18) throw new Error(`r18 config source ${key} must be R18`);
  }
}

const videoConfigKeys = [
  ...Object.keys(videoConfigLite.sources),
  ...Object.keys(videoConfigR18.sources)
];
if (new Set(videoConfigKeys).size !== videoConfigKeys.length) {
  throw new Error("lite and r18 video configs must not share a source key");
}

if (!Array.isArray(liveConfig.channelGroups) || liveConfig.channelGroups.length === 0) {
  throw new Error("config/live-sources.json must contain channelGroups");
}

const liveCandidateCount =
  (Array.isArray(liveConfig.subscriptions) ? liveConfig.subscriptions.length : 0) +
  (Array.isArray(liveConfig.local) ? liveConfig.local.length : 0);

if (liveCandidateCount === 0) {
  throw new Error("config/live-sources.json must contain subscriptions or local sources");
}

const lite = JSON.parse(await readFile("dist/video/lite.json", "utf8"));
const r18 = JSON.parse(await readFile("dist/video/r18.json", "utf8"));

for (const [key, source] of Object.entries(lite)) {
  if (String(source.name || "").trim().startsWith("🔞")) {
    throw new Error(`lite source ${key} must not be R18`);
  }
}

for (const [key, source] of Object.entries(r18)) {
  if (!String(source.name || "").trim().startsWith("🔞")) {
    throw new Error(`r18 source ${key} must be R18`);
  }
}

for (const [kind, sources] of [["lite", lite], ["r18", r18]]) {
  const details = JSON.parse(await readFile(`dist/video/${kind}-sources.json`, "utf8"));
  if (details.length !== Object.keys(sources).length) {
    throw new Error(`dist/video/${kind}-sources.json must match ${kind}.json`);
  }
  for (const source of details) {
    if (source.searchStatus !== "命中") {
      throw new Error(`video source ${source.key} must be searchable`);
    }
  }
}

const liteUntested = JSON.parse(await readFile("dist/video/lite-untested.json", "utf8"));
if (Object.keys(liteUntested).length !== Object.keys(videoConfigLite.sources).length) {
  throw new Error("dist/video/lite-untested.json must contain every lite config source");
}
for (const [key, source] of Object.entries(videoConfigLite.sources)) {
  const item = liteUntested[key];
  if (!item || item.name !== source.name || item.api !== source.api || item.detail !== (source.detail || "")) {
    throw new Error(`dist/video/lite-untested.json source ${key} must match the lite config`);
  }
  if (Object.keys(item).sort().join(",") !== "api,detail,name") {
    throw new Error(`dist/video/lite-untested.json source ${key} must use the same format as lite.json`);
  }
}

for (const legacyFile of ["dist/video/adult.json", "dist/video/full.json", "dist/video/sources.json"]) {
  try {
    await readFile(legacyFile, "utf8");
    throw new Error(`${legacyFile} must not exist`);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

const liveM3u = await readFile("dist/live/live.m3u", "utf8");
if (!liveM3u.includes("#EXTM3U") || !liveM3u.includes("#EXTINF:")) {
  throw new Error("dist/live/live.m3u must contain M3U entries");
}

console.log("resources verification passed");
