const get = (id) => document.getElementById(id);
function render() {
  const { status, reason, steps } = match(
    get("filter").value,
    get("topic").value,
  );
  get("result").textContent =
    (status === "invalid" ? "格式错误 · " : "") + reason;
  get("result").className = status === "match" ? "" : "bad";
  get("steps").replaceChildren();
  for (const row of steps) {
    const el = document.createElement("article");
    row.forEach((value, i) => {
      const cell = document.createElement(i === 2 ? "small" : "code");
      cell.textContent =
        value === undefined
          ? "（缺层）"
          : value === ""
            ? row[2] === "覆盖剩余 0 层"
              ? "（无）"
              : "（空层）"
            : value;
      el.append(cell);
    });
    get("steps").append(el);
  }
}
for (const [title, a, b] of [
  ["单层 +", "lab/+/temp", "lab/esp32/temp"],
  ["多层 #", "lab/#", "lab"],
  ["空层", "lab/+/led", "lab//led"],
  ["大小写", "lab/LED", "lab/led"],
  ["系统主题", "#", "$SYS/status"],
  ["错误用法", "lab/#/led", "lab/a/led"],
]) {
  const button = document.createElement("button");
  button.textContent = title;
  button.onclick = () => {
    get("filter").value = a;
    get("topic").value = b;
    render();
  };
  get("presets").append(button);
}
document.addEventListener("input", render);
get("presets").firstChild.click();
