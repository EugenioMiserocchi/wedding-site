export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === "class") {
      node.className = value;
      return;
    }
    if (key.startsWith("on") && typeof value === "function") {
      node.addEventListener(key.slice(2), value);
      return;
    }
    if (value === false || value === null || value === undefined) {
      return;
    }
    node.setAttribute(key, value);
  });
  const childNodes = Array.isArray(children) ? children : [children];
  childNodes.forEach((child) => {
    if (child === null || child === undefined) return;
    if (typeof child === "string") {
      node.appendChild(document.createTextNode(child));
      return;
    }
    node.appendChild(child);
  });
  return node;
}

export function clear(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}
