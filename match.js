function match(filter, topic) {
  const steps = [];
  const end = (status, reason) => ({ status, reason, steps });
  for (const [name, value] of [
    ["订阅规则", filter],
    ["发布主题", topic],
  ]) {
    if (
      !value ||
      /[\0\uD800-\uDFFF]/u.test(value) ||
      new TextEncoder().encode(value).length > 65535
    )
      return end(
        "invalid",
        name + " 需要 1 至 65535 字节的有效 UTF-8，不能含空字符",
      );
  }
  const f = filter.split("/"),
    t = topic.split("/");
  if (/[+#]/.test(topic)) return end("invalid", "发布主题不能含有 + 或 #");
  if (
    f.some(
      (item, i) =>
        /[+#]/.test(item) &&
        item !== "+" &&
        !(item === "#" && i === f.length - 1),
    )
  )
    return end("invalid", "通配符须独占一层，且 # 只能在末尾");
  if (topic.startsWith("$") && ["+", "#"].includes(f[0]))
    return end("miss", "以 $ 开头的主题需要显式指定首层");
  for (let i = 0; i < Math.max(f.length, t.length); i++) {
    const a = f[i],
      b = t[i];
    if (a === "#") {
      steps.push([
        a,
        t.slice(i).join("/"),
        "覆盖剩余 " + (t.length - i) + " 层",
      ]);
      break;
    }
    const ok = a !== undefined && b !== undefined && (a === "+" || a === b);
    steps.push([a, b, ok ? (a === "+" ? "单层通配" : "相同") : "不匹配"]);
    if (!ok) return end("miss", "第 " + (i + 1) + " 层不匹配");
  }
  return end("match", "匹配成功");
}
if (typeof module !== "undefined") module.exports = match;
