// Small template runtime: turns the markup in index.html into React elements.
//   {{ name }}                     reads a value from renderVals()
//   <sc-if value="{{ x }}">        shows its children when x is true
//   <sc-for list="{{ x }}" as="i"> repeats its children for each item
// The app itself is the Component class in app.js.
const h = React.createElement;
const RENAME = {
  class: 'className',
  onclick: 'onClick',
  onsubmit: 'onSubmit',
  onchange: 'onChange',
  oninput: 'onInput',
  onkeydown: 'onKeyDown',
  tabindex: 'tabIndex',
  autocomplete: 'autoComplete',
  inputmode: 'inputMode',
  maxlength: 'maxLength',
  readonly: 'readOnly',
  srcset: 'srcSet',
  for: 'htmlFor',
};
const HOLE = /\{\{([^}]*)\}\}/g;

const read = (path, scope) => {
  path = path.trim();
  if (path === 'true') return true;
  if (path === 'false') return false;
  return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), scope);
};
const inside = (node, name) => node.getAttribute(name).replace(/^\s*\{\{|\}\}\s*$/g, '');
const fill = (text, scope) =>
  text.replace(HOLE, (_, p) => {
    const v = read(p, scope);
    return v == null ? '' : v;
  });
const value = (text, scope) => {
  const m = text.match(/^\{\{([^}]*)\}\}$/);
  return m ? read(m[1], scope) : fill(text, scope);
};
const styles = (text) => {
  const out = {};
  text.split(/;(?![^(]*\))/).forEach((rule) => {
    const i = rule.indexOf(':');
    if (i > 0)
      out[
        rule
          .slice(0, i)
          .trim()
          .replace(/-(\w)/g, (_, c) => c.toUpperCase())
      ] = rule.slice(i + 1).trim();
  });
  return out;
};
const children = (node, scope) => [...node.childNodes].map((c, i) => element(c, scope, i));
const element = (node, scope, key) => {
  if (node.nodeType === 3) return node.textContent.trim() || node.textContent === ' ' ? fill(node.textContent, scope) : null;
  if (node.nodeType !== 1) return null;
  const tag = node.tagName.toLowerCase();
  if (tag === 'sc-if') return read(inside(node, 'value'), scope) ? h(React.Fragment, { key }, ...children(node, scope)) : null;
  if (tag === 'sc-for') {
    const list = read(inside(node, 'list'), scope) || [],
      as = node.getAttribute('as');
    return h(
      React.Fragment,
      { key },
      ...list.map((item, i) => h(React.Fragment, { key: i }, ...children(node, { ...scope, [as]: item, $index: i }))),
    );
  }
  const props = { key };
  for (const a of node.attributes) {
    const v = value(a.value, scope);
    props[RENAME[a.name] || a.name.replace(/^(stroke)-(\w)/, (_, b, c) => b + c.toUpperCase())] = a.name === 'style' ? styles(v) : v;
  }
  return h(node.namespaceURI.includes('svg') ? node.tagName : tag, props, ...children(node, scope));
};

class DCLogic extends React.Component {
  render() {
    return h(React.Fragment, null, ...children(document.getElementById('app-template').content, this.renderVals()));
  }
}
