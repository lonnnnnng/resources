# 片库视频源 lite 检测报告

生成时间: 2026-12-29T06:21:11.250Z

总数: 29
可用: 22
失败: 4
搜索不可用: 3

## 测速

采样规则: 取该源列表首条带 m3u8 直链的内容（多线路时优先选 m3u8 线路），
解析多码率列表后取码率最高一路，下载首个视频分片实测带宽。

已测速: 11/22
速度中位数: 77 KB/s
最快: 319 KB/s
最慢: 26 KB/s

| # | 源 | 类型 | 速度 | 分片耗时 | 采样内容 | 采样主机 |
| ---: | --- | --- | ---: | ---: | --- | --- |
| 1 | 西瓜资源 | lite | 319 KB/s | 1003ms | 针线缘 · 第01集 | svip.xgplay20.com |
| 2 | 爱奇艺 | lite | 269 KB/s | 1011ms | 新人教练金软景2 · 第01集 | play.ly166.com:65 |
| 3 | 魔都资源 | lite | 160 KB/s | 1100ms | 全民星攻略 · 第20240101期 | play.modujx12.com |
| 4 | 360资源 | lite | 141 KB/s | 1009ms | 宝岛西米乐 · 第01集 | vod1.maowushi.com |
| 5 | 魔都动漫 | lite | 131 KB/s | 1095ms | 全民星攻略 · 第20240101期 | play.modujx12.com |
| 6 | 虎牙资源 | lite | 77 KB/s | 1038ms | 僵尸搜寻中 · 第1集 | 1080p.huyall.com |
| 7 | 如意资源 | lite | 46 KB/s | 1038ms | 孤勇者2026 · 第01集 | svip.ryiplay18.com |
| 8 | iKun资源 | lite | 33 KB/s | 1474ms | 一年一度笑声大会 · 第20261210期后台探班 | bfikuncdn.com |
| 9 | 金鹰点播 | lite | 30 KB/s | 1610ms | 僵尸搜寻中 · 第1集 | hd.kuktxu.com |
| 10 | 红牛资源 | lite | 29 KB/s | 1089ms | 12月28日26-27赛季英超联赛曼联vs诺丁汉森林 · 正片 | hn.bfvvs.com |
| 11 | 暴风资源 | lite | 26 KB/s | 1831ms | 家庭关系证明书 · 第1集 | v.fengbao14.com |

### 未测出 (11)

- 电影天堂 — playlist HTTP 403
- 非凡资源 — playlist HTTP 403
- 光速资源 — terminated
- 豪华资源 — terminated
- 极速资源 — terminated
- 量子影视 — playlist HTTP 404
- 量子资源 — playlist HTTP 404
- 速播资源 — terminated
- 新浪资源 — terminated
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
   HTTP: 200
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
   HTTP: 200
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
   错误: HTTP 500
   阶段: 列表检测
   HTTP: 500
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
   HTTP: 200
   检测地址:
   ```text
   https://api.niuniuzy.me/api.php/provide/vod?ac=videolist&pg=1&wd=%E6%96%97%E7%A0%B4%E8%8B%8D%E7%A9%B9
   ```
   响应片段:
   ```text
   暂不支持搜索
   ```
