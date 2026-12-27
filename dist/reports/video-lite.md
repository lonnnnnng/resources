# 片库视频源 lite 检测报告

生成时间: 2026-12-27T22:52:22.271Z

总数: 29
可用: 22
失败: 4
搜索不可用: 3

## 测速

采样规则: 取该源列表首条带 m3u8 直链的内容（多线路时优先选 m3u8 线路），
解析多码率列表后取码率最高一路，下载首个视频分片实测带宽。

已测速: 7/22
速度中位数: 6.6 MB/s
最快: 7.5 MB/s
最慢: 162 KB/s

| # | 源 | 类型 | 速度 | 分片耗时 | 采样内容 | 采样主机 |
| ---: | --- | --- | ---: | ---: | --- | --- |
| 1 | 金鹰点播 | lite | 7.5 MB/s | 128ms | 记得吻过 · 第1集 | hd.kuktxu.com |
| 2 | 红牛资源 | lite | 7.5 MB/s | 135ms | 告解 · 第1集 | hn.bfvvs.com |
| 3 | 魔都动漫 | lite | 6.8 MB/s | 148ms | 神之珠 · 第01集 | play.modujx17.com |
| 4 | 魔都资源 | lite | 6.6 MB/s | 151ms | 神之珠 · 第01集 | play.modujx17.com |
| 5 | 西瓜资源 | lite | 1.2 MB/s | 860ms | 神之珠 · 第01集 | svip.xgplay20.com |
| 6 | 爱奇艺 | lite | 484 KB/s | 669ms | 听，谁在唱歌第二季 · 第20261011期 | play.ly166.com:65 |
| 7 | 360资源 | lite | 162 KB/s | 282ms | 暗杀者们 · 正片 | vod1.maowushi.com |

### 未测出 (15)

- 暴风资源 — This operation was aborted / playlist HTTP 404
- 电影天堂 — This operation was aborted / playlist HTTP 403
- 非凡资源 — This operation was aborted / playlist HTTP 403
- 光速资源 — fetch failed
- 豪华资源 — This operation was aborted / fetch failed
- 虎牙资源 — fetch failed
- 极速资源 — fetch failed
- 量子影视 — playlist HTTP 404 / This operation was aborted
- 量子资源 — This operation was aborted / playlist HTTP 404
- 如意资源 — This operation was aborted / playlist HTTP 403
- 速播资源 — fetch failed
- 新浪资源 — fetch failed
- 优质资源 — This operation was aborted / playlist HTTP 403
- iKun资源 — fetch failed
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
