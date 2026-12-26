# 片库视频源 lite 检测报告

生成时间: 2026-12-26T22:47:27.955Z

总数: 29
可用: 22
失败: 4
搜索不可用: 3

## 测速

采样规则: 取该源列表首条带 m3u8 直链的内容（多线路时优先选 m3u8 线路），
解析多码率列表后取码率最高一路，下载首个视频分片实测带宽。

已测速: 11/22
速度中位数: 4.3 MB/s
最快: 7.6 MB/s
最慢: 347 KB/s

| # | 源 | 类型 | 速度 | 分片耗时 | 采样内容 | 采样主机 |
| ---: | --- | --- | ---: | ---: | --- | --- |
| 1 | 魔都动漫 | lite | 7.6 MB/s | 131ms | 周游记第四季 · 第20261128期 | play.modujx17.com |
| 2 | 魔都资源 | lite | 7.4 MB/s | 135ms | 周游记第四季 · 第20261128期 | play.modujx17.com |
| 3 | 金鹰点播 | lite | 6.6 MB/s | 104ms | 重返你的球场 · 第1集 | hd.kuktxu.com |
| 4 | iKun资源 | lite | 6.4 MB/s | 112ms | 奔跑吧·大湾区篇 · 第20261019期直播回放 | bfikuncdn.com |
| 5 | 红牛资源 | lite | 4.5 MB/s | 114ms | 氧毒素：耀眼的星 · 第1集 | hn.bfvvs.com |
| 6 | 爱奇艺 | lite | 4.3 MB/s | 230ms | 周游记第四季 · 第20261128期 | play.ly166.com:65 |
| 7 | 如意资源 | lite | 4.2 MB/s | 175ms | 重返你的球场 · 第01集 | svip.ryiplay18.com |
| 8 | 优质资源 | lite | 2.6 MB/s | 129ms | 说好只是演戏第三季 · 第01集 | player.yzzy38-play.vip |
| 9 | 量子影视 | lite | 779 KB/s | 940ms | 重返你的球场 · 第01集 | v.lzv41.com |
| 10 | 量子资源 | lite | 625 KB/s | 836ms | 猫妖少女赖上我 · 第01集 | lzv34.com |
| 11 | 360资源 | lite | 347 KB/s | 675ms | 那个男人太无敌 · 合全集 | vod1.maowushi.com |

### 未测出 (11)

- 暴风资源 — This operation was aborted / playlist HTTP 404
- 电影天堂 — This operation was aborted / playlist HTTP 403
- 非凡资源 — This operation was aborted / playlist HTTP 403
- 光速资源 — fetch failed
- 豪华资源 — fetch failed
- 虎牙资源 — fetch failed
- 极速资源 — fetch failed
- 速播资源 — fetch failed
- 西瓜资源 — segment HTTP 404
- 新浪资源 — fetch failed
- U酷影视 — This operation was aborted / playlist HTTP 403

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

3. 猫眼资源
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

4. 牛牛资源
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
