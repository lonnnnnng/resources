# 片库视频源 lite 检测报告

生成时间: 2026-12-26T15:17:17.819Z

总数: 29
可用: 22
失败: 4
搜索不可用: 3

## 测速

采样规则: 取该源列表首条带 m3u8 直链的内容（多线路时优先选 m3u8 线路），
解析多码率列表后取码率最高一路，下载首个视频分片实测带宽。

已测速: 10/22
速度中位数: 8.7 MB/s
最快: 102.7 MB/s
最慢: 204 KB/s

| # | 源 | 类型 | 速度 | 分片耗时 | 采样内容 | 采样主机 |
| ---: | --- | --- | ---: | ---: | --- | --- |
| 1 | iKun资源 | lite | 102.7 MB/s | 7ms | 职来职往2026 · 第20260314期 | bfikuncdn.com |
| 2 | 如意资源 | lite | 15.9 MB/s | 63ms | 周游记第四季 · 20261128 | svip.ryiplay21.com |
| 3 | 魔都资源 | lite | 15.5 MB/s | 17ms | 职来职往2026 · 第20260314期 | play.modujx11.com |
| 4 | 红牛资源 | lite | 9.6 MB/s | 106ms | 国王信托 · 正片 | hn.bfvvs.com |
| 5 | 非凡资源 | lite | 8.7 MB/s | 50ms | 重返你的球场 · 第01集 | vod.ffzy-bofang.com |
| 6 | 魔都动漫 | lite | 8.5 MB/s | 31ms | 职来职往2026 · 第20260314期 | play.modujx11.com |
| 7 | 金鹰点播 | lite | 5.6 MB/s | 181ms | 哈利·波特与魔法石2026 · 第1集 | hd.kuktxu.com |
| 8 | 爱奇艺 | lite | 4.3 MB/s | 232ms | 天赋 · 第01集 | play.ly166.com:65 |
| 9 | 西瓜资源 | lite | 965 KB/s | 967ms | 喜羊羊与灰太狼之羊村守护者第二季 · 第01集 | svip.xgplay20.com |
| 10 | 360资源 | lite | 204 KB/s | 487ms | 她主规则 · 第01集 | vod1.maowushi.com |

### 未测出 (12)

- 暴风资源 — playlist HTTP 404
- 电影天堂 — playlist HTTP 403
- 光速资源 — fetch failed
- 豪华资源 — fetch failed
- 虎牙资源 — fetch failed
- 极速资源 — fetch failed
- 量子影视 — playlist HTTP 404
- 量子资源 — playlist HTTP 404
- 速播资源 — fetch failed
- 新浪资源 — fetch failed
- 优质资源 — playlist HTTP 403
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
