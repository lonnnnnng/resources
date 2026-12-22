# 片库视频源检测报告

生成时间: 2026-12-22T23:49:39.446Z

总数: 53
可用: 50
失败: 3
普通源: 26
成人源: 24

## 测速

采样规则: 取该源列表首条带 m3u8 直链的内容（多线路时优先选 m3u8 线路），
解析多码率列表后取码率最高一路，下载首个视频分片实测带宽。

已测速: 20/50
速度中位数: 2.1 MB/s
最快: 15.2 MB/s
最慢: 36 KB/s

| # | 源 | 类型 | 速度 | 分片耗时 | 采样内容 | 采样主机 |
| ---: | --- | --- | ---: | ---: | --- | --- |
| 1 | 🔞小鸡资源 | 成人 | 15.2 MB/s | 1ms | （已隐藏） | xjzym3u-api.cdn-xj.cc |
| 2 | 🔞桃花资源 | 成人 | 8.8 MB/s | 58ms | （已隐藏） | thm3u8.co |
| 3 | 🔞精品资源 | 成人 | 5.9 MB/s | 87ms | （已隐藏） | jpxm3u8.com |
| 4 | 🔞黑料资源 | 成人 | 3.2 MB/s | 314ms | （已隐藏） | bf.qugt.com:65 |
| 5 | 🔞-大奶子- | 成人 | 3.1 MB/s | 249ms | （已隐藏） | voddadaizi7.com:52866 |
| 6 | 🔞-黄AVZY | 成人 | 3.0 MB/s | 140ms | （已隐藏） | video16.hav36.com |
| 7 | 🔞玉兔资源 | 成人 | 2.7 MB/s | 210ms | （已隐藏） | lsbbf12.com |
| 8 | 🔞白嫖资源 | 成人 | 2.5 MB/s | 158ms | （已隐藏） | video6.bpzy1.com |
| 9 | 🔞-老色逼- | 成人 | 2.3 MB/s | 243ms | （已隐藏） | lsbbf12.com |
| 10 | 🔞jkun资源 | 成人 | 2.1 MB/s | 345ms | （已隐藏） | sryndbsfvd.com |
| 11 | 🔞-美少女- | 成人 | 2.0 MB/s | 205ms | （已隐藏） | video3.msn17.com |
| 12 | 🔞黄色仓库 | 成人 | 2.0 MB/s | 289ms | （已隐藏） | hsm3.hwzcfz.com |
| 13 | 🔞 CK-资源 | 成人 | 1.7 MB/s | 220ms | （已隐藏） | ckzy3.com |
| 14 | 🔞鲨鱼资源 | 成人 | 1.7 MB/s | 606ms | （已隐藏） | 2612.sysl2026.com |
| 15 | 🔞乐播资源 | 成人 | 1.6 MB/s | 613ms | （已隐藏） | 2612.lbsl2026.com |
| 16 | 🔞辣椒资源 | 成人 | 1.5 MB/s | 652ms | （已隐藏） | 2612.lajiao2026.com |
| 17 | 🔞森林资源 | 成人 | 1.5 MB/s | 654ms | （已隐藏） | 2612.senlin2026.com |
| 18 | 🔞豆豆资源 | 成人 | 411 KB/s | 502ms | （已隐藏） | v.didibo2.com |
| 19 | 🔞滴滴资源 | 成人 | 304 KB/s | 680ms | （已隐藏） | v.didibo2.com |
| 20 | 🔞杏吧资源 | 成人 | 36 KB/s | 1011ms | （已隐藏） | 192.198.185.114 |

### 未测出 (30)

- 🔞155-资源 — This operation was aborted
- 🔞番号资源 — This operation was aborted
- 🔞麻豆视频 — This operation was aborted
- 🔞色猫资源 — 未找到 m3u8 播放地址
- 360资源 — This operation was aborted
- 爱奇艺 — This operation was aborted
- 暴风资源 — This operation was aborted
- 电影天堂 — playlist HTTP 403 / This operation was aborted
- 非凡资源 — This operation was aborted
- 光速资源 — This operation was aborted
- 豪华资源 — This operation was aborted
- 红牛资源 — This operation was aborted
- 虎牙资源 — This operation was aborted
- 极速资源 — fetch failed / This operation was aborted
- 金鹰点播 — This operation was aborted
- 量子影视 — This operation was aborted
- 量子资源 — This operation was aborted
- 茅台资源 — This operation was aborted
- 魔都动漫 — This operation was aborted
- 魔都资源 — This operation was aborted
- 如意资源 — This operation was aborted
- 速播资源 — fetch failed / This operation was aborted
- 无尽资源 — playlist HTTP 403 / This operation was aborted
- 新浪资源 — fetch failed / This operation was aborted
- 樱花资源 — This operation was aborted
- 优质资源 — This operation was aborted
- 最大点播 — This operation was aborted
- 最大资源 — playlist HTTP 403 / This operation was aborted
- iKun资源 — This operation was aborted
- U酷影视 — This operation was aborted

## 失败项

1. 猫眼资源
   地址:
   ```text
   https://api.maoyanapi.top/api.php/provide/vod
   ```
   错误: HTTP 500 Internal Server Error
   阶段: 列表检测
   HTTP: 500 Internal Server Error
   检测地址:
   ```text
   https://api.maoyanapi.top/api.php/provide/vod?ac=videolist&pg=1
   ```
   响应片段:
   ```text
   <!DOCTYPE html>
   <html>
   <head>
    <meta charset="UTF-8">
    <title>System Error</title>
    <meta name="robots" content="noindex,nofollow" />
    <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
    <style>
    /* Base */
    body {
    color: #333;
    font: 14px Verdana, "Helvetica Neue", helvetica, Arial, 'Microsoft YaHei', sans-serif;
    margin: 0;
    padding: 0 20px 20px;
    word-break: break-word;
    }
    h1{
    margin: 10px 0 0;
    font-size: 28px;
    font-weight: 500;
    line-height: 32px;
    }
    h2{
    color: #4288ce;
    font-weight: 400;
    padding: 6px 0;
    margin: 6px 0 0;
    font-size: 18px;
    border-bottom: 1px solid #eee;
    }
    h3.subheading {
    color: #4288ce;
    margin: 6px 0 0;
    font-weight: 400;
    }
    h3{
    margin: 12px;
    font-size: 16px;
    font-weight: bold;
    }
    abbr{
    cursor: help;
    text-decorati...
   ```

2. 🔞--AIvin-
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
