# MQTT Topic Lab · 主题匹配实验室

[打开练习器 · Try it](https://fong315.github.io/mqtt-topic-lab/)

An offline MQTT 3.1.1 topic filter playground. Compare a subscription with a published topic and inspect each level. No broker, account or dependencies required.

[![单层通配符匹配演示](preview.png)](https://fong315.github.io/mqtt-topic-lab/)

## 为什么订阅后没收到数据？

在页面输入订阅规则和实际发布主题。先看首个不匹配的层，逐个改动字符观察结果。

| 订阅 | 发布 | 结果 |
| --- | --- | --- |
| `lab/+/temp` | `lab/esp32/temp` | 匹配，+ 占据设备名这一层 |
| `lab/+/temp` | `lab//temp` | 匹配，空层也算一层 |
| `lab/+` | `lab` | 缺少一层 |
| `lab/#` | `lab` | 匹配，# 可以覆盖零层 |
| `#` | `$SYS/status` | 首层需显式指定 |

只检查主题匹配，不连接服务器，也不验证网络、权限、QoS 或消息投递。依据 [OASIS MQTT 3.1.1 §4.7](https://docs.oasis-open.org/mqtt/mqtt/v3.1.1/os/mqtt-v3.1.1-os.html)。不解析 MQTT 5 共享订阅。

## Run & contribute · 本地运行和反馈

Open `index.html` directly in a modern browser. Run `node --test test.js` with Node.js 22. No package installation is needed.

反馈问题请附最短的脱敏输入、期望结果和实际结果。修复解析逻辑时请在 test.js 中附上回归样例。

[MIT License](LICENSE)
