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
  // Avoid creating tens of thousands of DOM nodes for long valid filters.
  const visible =
    steps.length > 100 ? [...steps.slice(0, 99), steps.at(-1)] : steps;
  for (const [index, row] of visible.entries()) {
    if (index === 99 && steps.length > 100) {
      const note = document.createElement("small");
      note.textContent =
        "中间省略 " + (steps.length - 100) + " 层，以下为最后一层";
      get("steps").append(note);
    }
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
