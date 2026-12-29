# resources

流光媒体源集合，每天由 GitHub Actions 检测并生成可用订阅。

生成时间: 2026-12-29T06:23:21.206Z

## 可直接使用的源

以下地址为主选加速站点（gh-proxy.com），适用于无法直接访问 GitHub 的网络环境；每个源同时附 GitHub 直连备用地址。

1. 片库视频源 lite
   主选地址（加速站点）:
   ```text
   https://gh-proxy.com/https://raw.githubusercontent.com/lonnnnnng/resources/main/dist/video/lite.json
   ```
   备用地址（GitHub 直连）:
   ```text
   https://raw.githubusercontent.com/lonnnnnng/resources/main/dist/video/lite.json
   ```
   说明: 检测通过且搜索可用的普通片库视频源。
2. 片库视频源 lite 未检测版
   主选地址（加速站点）:
   ```text
   https://gh-proxy.com/https://raw.githubusercontent.com/lonnnnnng/resources/main/dist/video/lite-untested.json
   ```
   备用地址（GitHub 直连）:
   ```text
   https://raw.githubusercontent.com/lonnnnnng/resources/main/dist/video/lite-untested.json
   ```
   说明: 直接由 `config/video-sources-lite.json` 生成，未经检测，包含全部 lite 候选源。
3. 片库视频源 R18
   主选地址（加速站点）:
   ```text
   https://gh-proxy.com/https://raw.githubusercontent.com/lonnnnnng/resources/main/dist/video/r18.json
   ```
   备用地址（GitHub 直连）:
   ```text
   https://raw.githubusercontent.com/lonnnnnng/resources/main/dist/video/r18.json
   ```
   说明: 检测通过且搜索可用的 R18 片库视频源。
4. 电视直播源
   主选地址（加速站点）:
   ```text
   https://gh-proxy.com/https://raw.githubusercontent.com/lonnnnnng/resources/main/dist/live/live.m3u
   ```
   备用地址（GitHub 直连）:
   ```text
   https://raw.githubusercontent.com/lonnnnnng/resources/main/dist/live/live.m3u
   ```
   说明: 标准 M3U，由本仓库频道模板、订阅入口和过滤规则生成。
5. 电台源
   主选地址（加速站点）:
   ```text
   https://gh-proxy.com/https://raw.githubusercontent.com/lonnnnnng/resources/main/dist/radio/radio.json
   ```
   备用地址（GitHub 直连）:
   ```text
   https://raw.githubusercontent.com/lonnnnnng/resources/main/dist/radio/radio.json
   ```
   说明: JSON 电台列表，符合流光电台源字段兼容规则。
6. 播客源列表
   主选地址（加速站点）:
   ```text
   https://gh-proxy.com/https://raw.githubusercontent.com/lonnnnnng/resources/main/dist/podcast/feeds.txt
   ```
   备用地址（GitHub 直连）:
   ```text
   https://raw.githubusercontent.com/lonnnnnng/resources/main/dist/podcast/feeds.txt
   ```
   说明: 每行一个通过检测且最近 1 个月内有音频条目更新的 RSS/Atom 订阅地址。

## 检测结果

| 类型 | 总数 | 可用 | 失败 |
| --- | ---: | ---: | ---: |
| 片库视频源 lite | 29 | 22，搜索不可用 3 | 4 |
| 片库视频源 R18 | 23 | 16，搜索不可用 7 | 0 |
| 电视直播源 | 243 | 171，跳过 58 | 14 |
| 电台源 | 1123 | 1007 | 116 |
| 播客源 | 56 | 51 | 5 |

## 报告

- [片库视频源 lite 报告](https://github.com/lonnnnnng/resources/blob/main/dist/reports/video-lite.md)
- [片库视频源 R18 报告](https://github.com/lonnnnnng/resources/blob/main/dist/reports/video-r18.md)
- [电视直播源报告](https://github.com/lonnnnnng/resources/blob/main/dist/reports/live.md)
- [电台源报告](https://github.com/lonnnnnng/resources/blob/main/dist/reports/radio.md)
- [播客源报告](https://github.com/lonnnnnng/resources/blob/main/dist/reports/podcast.md)

## 片库视频源 lite 测速

采样方式: 取每个源列表里首条带 m3u8 直链的内容，解析多码率列表后取码率最高一路，
下载首个视频分片实测带宽（与报告同一套数据，仅列出 lite 源；R18 源只在 R18 报告里出现）。

6/22 个 lite 视频源测出带宽；中位数 2.1 MB/s，最快 2.5 MB/s，最慢 555 KB/s。

| # | 源 | 速度 | 分片耗时 | 采样内容 |
| ---: | --- | ---: | ---: | --- |
| 1 | 虎牙资源 | 2.5 MB/s | 333ms | 妈妈发疯了 · 第1集 |
| 2 | 魔都资源 | 2.4 MB/s | 367ms | 宝岛西米乐 · 第01集 |
| 3 | 如意资源 | 2.1 MB/s | 378ms | 我的血腥情人节[电影解说] · HD中字 |
| 4 | 魔都动漫 | 1.7 MB/s | 301ms | 全民星攻略 · 第20240101期 |
| 5 | 爱奇艺 | 799 KB/s | 1001ms | 新人教练金软景2 · 第01集 |
| 6 | 暴风资源 | 555 KB/s | 328ms | 家庭关系证明书 · 第1集 |

## 本地运行

```bash
npm run update
```

## 配置说明

- `config/video-sources-lite.json`、`config/video-sources-r18.json` 分别持有 lite 和 R18 的视频 API 候选清单，生成 `lite.json`、`r18.json`。
- `dist/video/lite-untested.json` 直接由 `config/video-sources-lite.json` 生成，不经检测，格式与 `dist/video/lite.json` 相同。
- `config/live-sources.json` 持有本仓库自己的频道模板、订阅入口、别名、黑名单和本地源规则，生成 `live.m3u`。
- 每日流水线不依赖其它仓库已经生成好的 `lite.json`、`r18.json` 或 `result.m3u` 成品文件。

```bash
npm run verify
```

可通过环境变量调整检测速度和规模：

```bash
CHECK_CONCURRENCY=16 LIVE_CONCURRENCY=24 RADIO_CONCURRENCY=24 npm run update
MAX_LIVE_ENTRIES=50 MAX_RADIO_ENTRIES=50 npm run update
```

直播源默认开启实测测速：解析 HLS 列表、定位首个分片并限时下载，算出真实带宽（KB/s），
再按速度降序为每个频道择优保留（`settings.urlsLimit`，默认 5 条）。可用以下变量调整：

```bash
LIVE_SPEED_TEST=0 npm run update              # 关闭测速，退回纯连通性检测
LIVE_SPEED_TIMEOUT_MS=5000 npm run update     # 单条测速超时
LIVE_SPEED_MAX_BYTES=1048576 npm run update   # 单次最多下载字节数
LIVE_SPEED_MAX_DURATION_MS=1000 npm run update # 单次测速最长耗时
```

片库视频源也会测速，结果写进 [片库视频源 lite 报告](https://github.com/lonnnnnng/resources/blob/main/dist/reports/video-lite.md) 和 [片库视频源 R18 报告](https://github.com/lonnnnnng/resources/blob/main/dist/reports/video-r18.md)：
取每个源列表里首条带 m3u8 直链的内容（多线路时优先 m3u8 线路），解析多码率列表后
取码率最高一路，下载首个分片实测带宽。测速只影响报告，不影响 `lite.json`、`r18.json` 等成品。

```bash
VIDEO_SPEED_TEST=0 npm run update              # 关闭片库测速
VIDEO_SPEED_TIMEOUT_MS=6000 npm run update     # 单条测速超时
VIDEO_SPEED_MAX_BYTES=1048576 npm run update   # 单次最多下载字节数
VIDEO_SPEED_MAX_DURATION_MS=1000 npm run update # 单次测速最长耗时
```
