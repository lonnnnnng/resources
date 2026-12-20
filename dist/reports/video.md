# 片库视频源检测报告

生成时间: 2026-12-20T22:23:46.695Z

总数: 53
可用: 50
失败: 3
普通源: 26
成人源: 24

## 测速

采样规则: 取该源列表首条带 m3u8 直链的内容（多线路时优先选 m3u8 线路），
解析多码率列表后取码率最高一路，下载首个视频分片实测带宽。

已测速: 21/50
速度中位数: 8.3 MB/s
最快: 65.4 MB/s
最慢: 833 KB/s

| # | 源 | 类型 | 速度 | 分片耗时 | 采样内容 | 采样主机 |
| ---: | --- | --- | ---: | ---: | --- | --- |
| 1 | 🔞精品资源 | 成人 | 65.4 MB/s | 8ms | （已隐藏） | aim3u8.vip |
| 2 | 🔞-大奶子- | 成人 | 18.5 MB/s | 42ms | （已隐藏） | voddadaizi7.com:52866 |
| 3 | 🔞小鸡资源 | 成人 | 15.2 MB/s | 1ms | （已隐藏） | xjzym3u-api.cdn-xj.cc |
| 4 | 🔞-老色逼- | 成人 | 15.2 MB/s | 37ms | （已隐藏） | lsbbf12.com |
| 5 | 🔞玉兔资源 | 成人 | 15.2 MB/s | 37ms | （已隐藏） | lsbbf12.com |
| 6 | 🔞 CK-资源 | 成人 | 12.3 MB/s | 31ms | （已隐藏） | ckzy3.com |
| 7 | 🔞白嫖资源 | 成人 | 11.7 MB/s | 42ms | （已隐藏） | video55.bpzy1.com |
| 8 | 🔞桃花资源 | 成人 | 10.5 MB/s | 50ms | （已隐藏） | aim3u8.vip |
| 9 | 🔞黑料资源 | 成人 | 9.0 MB/s | 54ms | （已隐藏） | bf.qugt.com:65 |
| 10 | 🔞jkun资源 | 成人 | 8.9 MB/s | 80ms | （已隐藏） | sryndbsfvd.com |
| 11 | 🔞黄色仓库 | 成人 | 8.3 MB/s | 51ms | （已隐藏） | hsm3.hwzcfz.com |
| 12 | 🔞-美少女- | 成人 | 7.9 MB/s | 32ms | （已隐藏） | video22.msn17.com |
| 13 | 樱花资源 | 普通 | 2.0 MB/s | 109ms | 机神战队 · 第01集 | vod12.wgslsw.com |
| 14 | 🔞豆豆资源 | 成人 | 1.3 MB/s | 153ms | （已隐藏） | v.didibo2.com |
| 15 | 🔞森林资源 | 成人 | 1.3 MB/s | 789ms | （已隐藏） | 2612.senlin2026.com |
| 16 | 🔞辣椒资源 | 成人 | 1.2 MB/s | 809ms | （已隐藏） | 2612.lajiao2026.com |
| 17 | 🔞杏吧资源 | 成人 | 1.2 MB/s | 822ms | （已隐藏） | 2608.xbv2608.com |
| 18 | 🔞鲨鱼资源 | 成人 | 1.2 MB/s | 834ms | （已隐藏） | 2612.sysl2026.com |
| 19 | 🔞乐播资源 | 成人 | 1.2 MB/s | 835ms | （已隐藏） | 2612.lbsl2026.com |
| 20 | 🔞-黄AVZY | 成人 | 893 KB/s | 530ms | （已隐藏） | video4.hav36.com |
| 21 | 🔞滴滴资源 | 成人 | 833 KB/s | 248ms | （已隐藏） | v.didibo2.com |

### 未测出 (29)

- 🔞155-资源 — This operation was aborted
- 🔞番号资源 — This operation was aborted
- 🔞麻豆视频 — This operation was aborted
- 🔞色猫资源 — 未找到 m3u8 播放地址
- 360资源 — This operation was aborted
- 爱奇艺 — This operation was aborted
- 暴风资源 — This operation was aborted
- 电影天堂 — playlist HTTP 403 / This operation was aborted
- 非凡资源 — This operation was aborted
- 光速资源 — This operation was aborted / fetch failed
- 豪华资源 — This operation was aborted / fetch failed
- 红牛资源 — This operation was aborted
- 虎牙资源 — This operation was aborted / fetch failed
- 极速资源 — fetch failed / This operation was aborted
- 金鹰点播 — This operation was aborted
- 量子影视 — This operation was aborted
- 量子资源 — This operation was aborted
- 茅台资源 — This operation was aborted
- 魔都动漫 — This operation was aborted
- 魔都资源 — This operation was aborted
- 如意资源 — This operation was aborted / playlist HTTP 403
- 速播资源 — fetch failed / This operation was aborted
- 无尽资源 — playlist HTTP 403 / This operation was aborted
- 新浪资源 — fetch failed / This operation was aborted
- 优质资源 — This operation was aborted
- 最大点播 — This operation was aborted / playlist HTTP 403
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
