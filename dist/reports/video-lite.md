# 片库视频源 lite 检测报告

生成时间: 2027-01-02T00:43:12.922Z

总数: 29
可用: 23
失败: 3
搜索不可用: 3

## 测速

采样规则: 取该源列表首条带 m3u8 直链的内容（多线路时优先选 m3u8 线路），
解析多码率列表后取码率最高一路，下载首个视频分片实测带宽。

已测速: 13/23
速度中位数: 2.0 MB/s
最快: 7.2 MB/s
最慢: 211 KB/s

| # | 源 | 类型 | 速度 | 分片耗时 | 采样内容 | 采样主机 |
| ---: | --- | --- | ---: | ---: | --- | --- |
| 1 | 魔都动漫 | lite | 7.2 MB/s | 139ms | 2026 MBC歌谣大祭典 · 第01集 | play.modujx17.com |
| 2 | 魔都资源 | lite | 6.7 MB/s | 150ms | 2026 MBC歌谣大祭典 · 第01集 | play.modujx17.com |
| 3 | 金鹰点播 | lite | 6.5 MB/s | 108ms | 恶魔纹章 · 第1集 | hd.kuktxu.com |
| 4 | iKun资源 | lite | 6.5 MB/s | 111ms | 2026 MBC歌谣大祭典 · 第01集 | bfikuncdn.com |
| 5 | 优质资源 | lite | 5.2 MB/s | 194ms | 针线缘 · 第01集 | cdn.yzzy31-play.com |
| 6 | 红牛资源 | lite | 4.5 MB/s | 125ms | 孤独的美食家2027新春特别篇 · 正片 | hn.bfvvs.com |
| 7 | 猫眼资源 | lite | 2.0 MB/s | 97ms | 都市古仙医 · 第001集 | play.maoyanplay.top |
| 8 | 爱奇艺 | lite | 1.3 MB/s | 117ms | 复仇者联盟5 · 正片 | play.ly166.com:65 |
| 9 | 量子影视 | lite | 819 KB/s | 87ms | 人生崩坏指南 · 第01集 | v.lzv41.com |
| 10 | 如意资源 | lite | 669 KB/s | 591ms | 人生崩坏指南 · 第01集 | svip.ryiplay22.com |
| 11 | 西瓜资源 | lite | 348 KB/s | 784ms | 出租车司机 · HD中字 | svip.xgplay20.com |
| 12 | 360资源 | lite | 306 KB/s | 1123ms | 2026 MBC歌谣大祭典 · 第01集 | vod1.maowushi.com |
| 13 | 量子资源 | lite | 211 KB/s | 338ms | 人生崩坏指南 · 第01集 | v.lzv41.com |

### 未测出 (10)

- 暴风资源 — playlist HTTP 404
- 电影天堂 — playlist HTTP 403
- 非凡资源 — This operation was aborted / playlist HTTP 403
- 光速资源 — fetch failed
- 豪华资源 — fetch failed
- 虎牙资源 — fetch failed
- 极速资源 — fetch failed
- 速播资源 — fetch failed
- 新浪资源 — fetch failed
- U酷影视 — playlist HTTP 403

## 搜索不可用

1. 茅台资源
   地址:
   ```text
   https://caiji.maotaizy.cc/api.php/provide/vod
   ```
   原因: Current API forbids keyword search.

2. 无尽资源
   地址:
   ```text
   https://api.wujinapi.me/api.php/provide/vod
   ```
   原因: wd 未生效，返回与列表相同的未过滤结果

3. 最大资源
   地址:
   ```text
   https://api.zuidapi.com/api.php/provide/vod
   ```
   原因: wd 未生效，返回与列表相同的未过滤结果

## 失败项

1. 索尼资源
   地址:
   ```text
   https://suoniapi.com/api.php/provide/vod
   ```
   错误: JSON 解析失败: SyntaxError: Unexpected token '暂', "暂不支持搜索" is not valid JSON
   阶段: 搜索检测
   HTTP: 200 OK
   检测地址:
   ```text
   https://suoniapi.com/api.php/provide/vod?ac=videolist&pg=1&wd=%E6%96%97%E7%A0%B4%E8%8B%8D%E7%A9%B9
   ```
   响应片段:
   ```text
   暂不支持搜索
   ```

2. 无水印资源
   地址:
   ```text
   https://api.wsyzy.net/api.php/provide/vod
   ```
   错误: JSON 解析失败: SyntaxError: Unexpected token '暂', "暂不支持搜索" is not valid JSON
   阶段: 搜索检测
   HTTP: 200 OK
   检测地址:
   ```text
   https://api.wsyzy.net/api.php/provide/vod?ac=videolist&pg=1&wd=%E6%96%97%E7%A0%B4%E8%8B%8D%E7%A9%B9
   ```
   响应片段:
   ```text
   暂不支持搜索
   ```

3. 牛牛资源
   地址:
   ```text
   https://api.niuniuzy.me/api.php/provide/vod
   ```
   错误: JSON 解析失败: SyntaxError: Unexpected token '暂', "暂不支持搜索" is not valid JSON
   阶段: 搜索检测
   HTTP: 200 OK
   检测地址:
   ```text
   https://api.niuniuzy.me/api.php/provide/vod?ac=videolist&pg=1&wd=%E6%96%97%E7%A0%B4%E8%8B%8D%E7%A9%B9
   ```
   响应片段:
   ```text
   暂不支持搜索
   ```
