# 片库视频源检测报告

生成时间: 2026-12-14T08:35:03.157Z

总数: 53
可用: 50
失败: 3
普通源: 27
成人源: 23

## 测速

采样规则: 取该源列表首条带 m3u8 直链的内容（多线路时优先选 m3u8 线路），
解析多码率列表后取码率最高一路，下载首个视频分片实测带宽。

已测速: 21/50
速度中位数: 1.9 MB/s
最快: 15.2 MB/s
最慢: 635 KB/s

| # | 源 | 类型 | 速度 | 分片耗时 | 采样内容 | 采样主机 |
| ---: | --- | --- | ---: | ---: | --- | --- |
| 1 | 🔞小鸡资源 | 成人 | 15.2 MB/s | 1ms | （已隐藏） | xjzym3u-api.cdn-xj.cc |
| 2 | 🔞-大奶子- | 成人 | 3.5 MB/s | 257ms | （已隐藏） | voddadaizi7.com:52866 |
| 3 | 🔞-黄AVZY | 成人 | 3.1 MB/s | 99ms | （已隐藏） | video18.hav36.com |
| 4 | 🔞-老色逼- | 成人 | 2.5 MB/s | 280ms | （已隐藏） | lsbbf12.com |
| 5 | 魔都动漫 | 普通 | 2.3 MB/s | 382ms | 宝岛西米乐 · 第01集 | play.modujx11.com |
| 6 | 🔞玉兔资源 | 成人 | 2.3 MB/s | 312ms | （已隐藏） | lsbbf12.com |
| 7 | 🔞jkun资源 | 成人 | 2.1 MB/s | 332ms | （已隐藏） | sryndbsfvd.com |
| 8 | 🔞杏吧资源 | 成人 | 2.0 MB/s | 503ms | （已隐藏） | 2608.xbv2608.com |
| 9 | 🔞鲨鱼资源 | 成人 | 2.0 MB/s | 511ms | （已隐藏） | 2612.sysl2026.com |
| 10 | 🔞乐播资源 | 成人 | 1.9 MB/s | 513ms | （已隐藏） | 2612.lbsl2026.com |
| 11 | 🔞辣椒资源 | 成人 | 1.9 MB/s | 516ms | （已隐藏） | 2612.lajiao2026.com |
| 12 | 🔞番号资源 | 成人 | 1.8 MB/s | 541ms | （已隐藏） | 2612.fhv2026.com |
| 13 | 如意资源 | 普通 | 1.8 MB/s | 387ms | 红灯[电影解说] · HD中字 | svip.ryiplay20.com |
| 14 | 🔞森林资源 | 成人 | 1.8 MB/s | 546ms | （已隐藏） | 2609.senlin2026.com |
| 15 | 🔞155-资源 | 成人 | 1.8 MB/s | 559ms | （已隐藏） | 2612.v155p.com |
| 16 | 🔞-美少女- | 成人 | 1.8 MB/s | 252ms | （已隐藏） | video.msn17.com |
| 17 | 🔞精品资源 | 成人 | 1.5 MB/s | 201ms | （已隐藏） | aim3u8.vip |
| 18 | 🔞滴滴资源 | 成人 | 1.4 MB/s | 140ms | （已隐藏） | v.didibo2.com |
| 19 | 🔞豆豆资源 | 成人 | 1.4 MB/s | 141ms | （已隐藏） | v.didibo2.com |
| 20 | 🔞白嫖资源 | 成人 | 796 KB/s | 231ms | （已隐藏） | video9.bpzy1.com |
| 21 | 🔞麻豆视频 | 成人 | 635 KB/s | 996ms | （已隐藏） | t27.cdn2020.com |

### 未测出 (29)

- 🔞 CK-资源 — This operation was aborted
- 🔞黑料资源 — This operation was aborted
- 🔞色猫资源 — 未找到 m3u8 播放地址
- 🔞桃花资源 — This operation was aborted
- 360资源 — This operation was aborted
- 爱奇艺 — This operation was aborted
- 暴风资源 — This operation was aborted
- 电影天堂 — playlist HTTP 403 / This operation was aborted
- 非凡资源 — This operation was aborted
- 光速资源 — This operation was aborted / fetch failed
- 豪华资源 — fetch failed
- 红牛资源 — This operation was aborted
- 虎牙资源 — fetch failed / This operation was aborted
- 极速资源 — fetch failed / This operation was aborted
- 金鹰点播 — This operation was aborted
- 量子影视 — playlist HTTP 404 / This operation was aborted
- 量子资源 — This operation was aborted
- 猫眼资源 — This operation was aborted
- 茅台资源 — This operation was aborted
- 魔都资源 — This operation was aborted
- 速播资源 — fetch failed / This operation was aborted
- 无尽资源 — playlist HTTP 403 / This operation was aborted
- 新浪资源 — fetch failed / This operation was aborted
- 樱花资源 — This operation was aborted
- 优质资源 — playlist HTTP 403 / This operation was aborted
- 最大点播 — playlist HTTP 403 / This operation was aborted
- 最大资源 — playlist HTTP 403 / This operation was aborted
- iKun资源 — This operation was aborted
- U酷影视 — playlist HTTP 403 / This operation was aborted

## 失败项

1. 🔞--AIvin-
   地址:
   ```text
   http://lbapiby.com/api.php/provide/vod
   ```
   错误: HTTP 502 Bad Gateway
   阶段: 列表检测
   HTTP: 502 Bad Gateway
   检测地址:
   ```text
   http://lbapiby.com/api.php/provide/vod?ac=videolist&pg=1
   ```
   响应片段:
   ```text
   <html>
   <head><title>502 Bad Gateway</title></head>
   <body>
   <center><h1>502 Bad Gateway</h1></center>
   <hr><center>openresty</center>
   </body>
   </html>
   ```

2. 🔞黄色仓库
   地址:
   ```text
   https://hsckzy.xyz/api.php/provide/vod
   ```
   错误: HTTP 523 <none>
   阶段: 列表检测
   HTTP: 523 <none>
   检测地址:
   ```text
   https://hsckzy.xyz/api.php/provide/vod?ac=videolist&pg=1
   ```
   响应片段:
   ```text
   <!DOCTYPE html>
   <!--[if lt IE 7]> <html class="no-js ie6 oldie" lang="en-US"> <![endif]-->
   <!--[if IE 7]> <html class="no-js ie7 oldie" lang="en-US"> <![endif]-->
   <!--[if IE 8]> <html class="no-js ie8 oldie" lang="en-US"> <![endif]-->
   <!--[if gt IE 8]><!--> <html class="no-js" lang="en-US"> <!--<![endif]-->
   <head>
   <title>hsckzy.xyz | 523: Origin is unreachable</title>
   <meta charset="UTF-8" />
   <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
   <meta http-equiv="X-UA-Compatible" content="IE=Edge" />
   <meta name="robots" content="noindex, nofollow" />
   <meta name="viewport" content="width=device-width,initial-scale=1" />
   <link rel="stylesheet" id="cf_styles-css" href="/cdn-cgi/styles/main.css" />
   </head>
   <body>
   <div id="cf-wrapper">
    <div id="cf-error-details" class="p-0">
    ...
   ```

3. 🔞souavZY
   地址:
   ```text
   https://api.souavzyw.net/api.php/provide/vod
   ```
   错误: 请求失败: TypeError: fetch failed
   阶段: 列表检测
   检测地址:
   ```text
   https://api.souavzyw.net/api.php/provide/vod?ac=videolist&pg=1
   ```
   原因: ENOTFOUND | Error | getaddrinfo ENOTFOUND api.souavzyw.net
