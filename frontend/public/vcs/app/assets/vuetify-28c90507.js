
function loadCss(href) {
  return new Promise((resolve, reject) => {
    const elem = document.createElement('link');
    elem.rel = 'stylesheet';
    elem.href = href;
    elem.defer = false;
    elem.async = false;
    elem.onload = resolve;
    elem.onerror = reject;
    document.head.appendChild(elem);
  });
} await loadCss('./assets/vuetify-28c90507.css');import { watch as X, onScopeDispose as tt, effectScope as Ul, shallowRef as K, Fragment as ie, reactive as it, computed as b, watchEffect as Ne, toRefs as Wt, capitalize as On, isVNode as Oc, Comment as Rc, unref as ot, warn as Ha, getCurrentInstance as Nc, ref as W, provide as Ae, inject as ye, defineComponent as Hc, camelize as Ir, h as jt, toRaw as Ee, createVNode as r, mergeProps as N, onBeforeUnmount as nt, readonly as Kl, onDeactivated as _r, onActivated as zc, onMounted as Ke, nextTick as Se, TransitionGroup as ql, Transition as Ht, isRef as _n, toRef as F, onBeforeMount as Xl, withDirectives as $e, resolveDirective as dt, vShow as xt, onUpdated as Wc, Text as jc, resolveDynamicComponent as Yc, markRaw as Gc, Teleport as Uc, cloneVNode as Kc, createTextVNode as Pt, onUnmounted as qc, onBeforeUpdate as Xc, withModifiers as Pl, toDisplayString as Zc, vModelText as Qc, resolveComponent as Jc, render as Tr } from "./vue-4737c3f7.js";
function rt(e, n) {
  let t;
  function a() {
    t = Ul(), t.run(() => n.length ? n(() => {
      t == null || t.stop(), a();
    }) : n());
  }
  X(e, (l) => {
    l && !t ? a() : l || (t == null || t.stop(), t = void 0);
  }, {
    immediate: !0
  }), tt(() => {
    t == null || t.stop();
  });
}
const xe = typeof window < "u", Zl = xe && "IntersectionObserver" in window, ed = xe && ("ontouchstart" in window || window.navigator.maxTouchPoints > 0), Ki = xe && "EyeDropper" in window;
function qi(e, n, t) {
  td(e, n), n.set(e, t);
}
function td(e, n) {
  if (n.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function nd(e, n, t) {
  return e.set(Ar(e, n), t), t;
}
function Zt(e, n) {
  return e.get(Ar(e, n));
}
function Ar(e, n, t) {
  if (typeof e == "function" ? e === n : e.has(n)) return arguments.length < 3 ? n : t;
  throw new TypeError("Private element is not present on this object");
}
function Br(e, n, t) {
  const a = n.length - 1;
  if (a < 0) return e === void 0 ? t : e;
  for (let l = 0; l < a; l++) {
    if (e == null)
      return t;
    e = e[n[l]];
  }
  return e == null || e[n[a]] === void 0 ? t : e[n[a]];
}
function Tt(e, n) {
  if (e === n) return !0;
  if (e instanceof Date && n instanceof Date && e.getTime() !== n.getTime() || e !== Object(e) || n !== Object(n))
    return !1;
  const t = Object.keys(e);
  return t.length !== Object.keys(n).length ? !1 : t.every((a) => Tt(e[a], n[a]));
}
function rn(e, n, t) {
  return e == null || !n || typeof n != "string" ? t : e[n] !== void 0 ? e[n] : (n = n.replace(/\[(\w+)\]/g, ".$1"), n = n.replace(/^\./, ""), Br(e, n.split("."), t));
}
function Re(e, n, t) {
  if (n === !0) return e === void 0 ? t : e;
  if (n == null || typeof n == "boolean") return t;
  if (e !== Object(e)) {
    if (typeof n != "function") return t;
    const l = n(e, t);
    return typeof l > "u" ? t : l;
  }
  if (typeof n == "string") return rn(e, n, t);
  if (Array.isArray(n)) return Br(e, n, t);
  if (typeof n != "function") return t;
  const a = n(e, t);
  return typeof a > "u" ? t : a;
}
function ct(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return Array.from({
    length: e
  }, (t, a) => n + a);
}
function Z(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "px";
  if (!(e == null || e === ""))
    return isNaN(+e) ? String(e) : isFinite(+e) ? `${Number(e)}${n}` : void 0;
}
function Ql(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function Xi(e) {
  let n;
  return e !== null && typeof e == "object" && ((n = Object.getPrototypeOf(e)) === Object.prototype || n === null);
}
function Jl(e) {
  if (e && "$el" in e) {
    const n = e.$el;
    return (n == null ? void 0 : n.nodeType) === Node.TEXT_NODE ? n.nextElementSibling : n;
  }
  return e;
}
const Zi = Object.freeze({
  enter: 13,
  tab: 9,
  delete: 46,
  esc: 27,
  space: 32,
  up: 38,
  down: 40,
  left: 37,
  right: 39,
  end: 35,
  home: 36,
  del: 46,
  backspace: 8,
  insert: 45,
  pageup: 33,
  pagedown: 34,
  shift: 16
}), Il = Object.freeze({
  enter: "Enter",
  tab: "Tab",
  delete: "Delete",
  esc: "Escape",
  space: "Space",
  up: "ArrowUp",
  down: "ArrowDown",
  left: "ArrowLeft",
  right: "ArrowRight",
  end: "End",
  home: "Home",
  del: "Delete",
  backspace: "Backspace",
  insert: "Insert",
  pageup: "PageUp",
  pagedown: "PageDown",
  shift: "Shift"
});
function Dr(e) {
  return Object.keys(e);
}
function Jt(e, n) {
  return n.every((t) => e.hasOwnProperty(t));
}
function ei(e, n) {
  const t = {}, a = new Set(Object.keys(e));
  for (const l of n)
    a.has(l) && (t[l] = e[l]);
  return t;
}
function _l(e, n, t) {
  const a = /* @__PURE__ */ Object.create(null), l = /* @__PURE__ */ Object.create(null);
  for (const i in e)
    n.some((o) => o instanceof RegExp ? o.test(i) : o === i) && !(t != null && t.some((o) => o === i)) ? a[i] = e[i] : l[i] = e[i];
  return [a, l];
}
function Ve(e, n) {
  const t = {
    ...e
  };
  return n.forEach((a) => delete t[a]), t;
}
function za(e, n) {
  const t = {};
  return n.forEach((a) => t[a] = e[a]), t;
}
const Mr = /^on[^a-z]/, Wa = (e) => Mr.test(e), ad = ["onAfterscriptexecute", "onAnimationcancel", "onAnimationend", "onAnimationiteration", "onAnimationstart", "onAuxclick", "onBeforeinput", "onBeforescriptexecute", "onChange", "onClick", "onCompositionend", "onCompositionstart", "onCompositionupdate", "onContextmenu", "onCopy", "onCut", "onDblclick", "onFocusin", "onFocusout", "onFullscreenchange", "onFullscreenerror", "onGesturechange", "onGestureend", "onGesturestart", "onGotpointercapture", "onInput", "onKeydown", "onKeypress", "onKeyup", "onLostpointercapture", "onMousedown", "onMousemove", "onMouseout", "onMouseover", "onMouseup", "onMousewheel", "onPaste", "onPointercancel", "onPointerdown", "onPointerenter", "onPointerleave", "onPointermove", "onPointerout", "onPointerover", "onPointerup", "onReset", "onSelect", "onSubmit", "onTouchcancel", "onTouchend", "onTouchmove", "onTouchstart", "onTransitioncancel", "onTransitionend", "onTransitionrun", "onTransitionstart", "onWheel"], ld = ["ArrowUp", "ArrowDown", "ArrowRight", "ArrowLeft", "Enter", "Escape", "Tab", " "];
function id(e) {
  return e.isComposing && ld.includes(e.key);
}
function Yt(e) {
  const [n, t] = _l(e, [Mr]), a = Ve(n, ad), [l, i] = _l(t, ["class", "style", "id", /^data-/]);
  return Object.assign(l, n), Object.assign(i, a), [l, i];
}
function Be(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function od(e, n) {
  let t = 0;
  const a = function() {
    for (var l = arguments.length, i = new Array(l), o = 0; o < l; o++)
      i[o] = arguments[o];
    clearTimeout(t), t = setTimeout(() => e(...i), ot(n));
  };
  return a.clear = () => {
    clearTimeout(t);
  }, a.immediate = e, a;
}
function pe(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1;
  return Math.max(n, Math.min(t, e));
}
function Ia(e) {
  const n = e.toString().trim();
  return n.includes(".") ? n.length - n.indexOf(".") - 1 : 0;
}
function Qi(e, n) {
  let t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "0";
  return e + t.repeat(Math.max(0, n - e.length));
}
function Ji(e, n) {
  return (arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "0").repeat(Math.max(0, n - e.length)) + e;
}
function rd(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
  const t = [];
  let a = 0;
  for (; a < e.length; )
    t.push(e.substr(a, n)), a += n;
  return t;
}
function ud(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
  return Array.from({
    length: Math.ceil(e.length / n)
  }, (t, a) => e.slice(a * n, a * n + n));
}
function eo(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1e3;
  if (e < n)
    return `${e} B`;
  const t = n === 1024 ? ["Ki", "Mi", "Gi"] : ["k", "M", "G"];
  let a = -1;
  for (; Math.abs(e) >= n && a < t.length - 1; )
    e /= n, ++a;
  return `${e.toFixed(1)} ${t[a]}B`;
}
function Qe() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, t = arguments.length > 2 ? arguments[2] : void 0;
  const a = {};
  for (const l in e)
    a[l] = e[l];
  for (const l in n) {
    const i = e[l], o = n[l];
    if (Xi(i) && Xi(o)) {
      a[l] = Qe(i, o, t);
      continue;
    }
    if (t && Array.isArray(i) && Array.isArray(o)) {
      a[l] = t(i, o);
      continue;
    }
    a[l] = o;
  }
  return a;
}
function Er(e) {
  return e.map((n) => n.type === ie ? Er(n.children) : n).flat();
}
function nn() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  if (nn.cache.has(e)) return nn.cache.get(e);
  const n = e.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
  return nn.cache.set(e, n), n;
}
nn.cache = /* @__PURE__ */ new Map();
function Pn(e, n) {
  if (!n || typeof n != "object") return [];
  if (Array.isArray(n))
    return n.map((t) => Pn(e, t)).flat(1);
  if (n.suspense)
    return Pn(e, n.ssContent);
  if (Array.isArray(n.children))
    return n.children.map((t) => Pn(e, t)).flat(1);
  if (n.component) {
    if (Object.getOwnPropertySymbols(n.component.provides).includes(e))
      return [n.component];
    if (n.component.subTree)
      return Pn(e, n.component.subTree).flat(1);
  }
  return [];
}
var ha = /* @__PURE__ */ new WeakMap(), wn = /* @__PURE__ */ new WeakMap();
class sd {
  constructor(n) {
    qi(this, ha, []), qi(this, wn, 0), this.size = n;
  }
  push(n) {
    Zt(ha, this)[Zt(wn, this)] = n, nd(wn, this, (Zt(wn, this) + 1) % this.size);
  }
  values() {
    return Zt(ha, this).slice(Zt(wn, this)).concat(Zt(ha, this).slice(0, Zt(wn, this)));
  }
}
function cd(e) {
  return "touches" in e ? {
    clientX: e.touches[0].clientX,
    clientY: e.touches[0].clientY
  } : {
    clientX: e.clientX,
    clientY: e.clientY
  };
}
function ti(e) {
  const n = it({}), t = b(e);
  return Ne(() => {
    for (const a in t.value)
      n[a] = t.value[a];
  }, {
    flush: "sync"
  }), Wt(n);
}
function _a(e, n) {
  return e.includes(n);
}
function pr(e) {
  return e[2].toLowerCase() + e.slice(3);
}
const Ye = () => [Function, Array];
function to(e, n) {
  return n = "on" + On(n), !!(e[n] || e[`${n}Once`] || e[`${n}Capture`] || e[`${n}OnceCapture`] || e[`${n}CaptureOnce`]);
}
function ni(e) {
  for (var n = arguments.length, t = new Array(n > 1 ? n - 1 : 0), a = 1; a < n; a++)
    t[a - 1] = arguments[a];
  if (Array.isArray(e))
    for (const l of e)
      l(...t);
  else typeof e == "function" && e(...t);
}
function qn(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  const t = ["button", "[href]", 'input:not([type="hidden"])', "select", "textarea", "[tabindex]"].map((a) => `${a}${n ? ':not([tabindex="-1"])' : ""}:not([disabled])`).join(", ");
  return [...e.querySelectorAll(t)];
}
function $r(e, n, t) {
  let a, l = e.indexOf(document.activeElement);
  const i = n === "next" ? 1 : -1;
  do
    l += i, a = e[l];
  while ((!a || a.offsetParent == null || !((t == null ? void 0 : t(a)) ?? !0)) && l < e.length && l >= 0);
  return a;
}
function an(e, n) {
  var a, l, i, o;
  const t = qn(e);
  if (!n)
    (e === document.activeElement || !e.contains(document.activeElement)) && ((a = t[0]) == null || a.focus());
  else if (n === "first")
    (l = t[0]) == null || l.focus();
  else if (n === "last")
    (i = t.at(-1)) == null || i.focus();
  else if (typeof n == "number")
    (o = t[n]) == null || o.focus();
  else {
    const u = $r(t, n);
    u ? u.focus() : an(e, n === "next" ? "first" : "last");
  }
}
function ya(e) {
  return e == null || typeof e == "string" && e.trim() === "";
}
function Fr() {
}
function Tn(e, n) {
  if (!(xe && typeof CSS < "u" && typeof CSS.supports < "u" && CSS.supports(`selector(${n})`))) return null;
  try {
    return !!e && e.matches(n);
  } catch {
    return null;
  }
}
function ja(e) {
  return e.some((n) => Oc(n) ? n.type === Rc ? !1 : n.type !== ie || ja(n.children) : !0) ? e : null;
}
function dd(e, n) {
  if (!xe || e === 0)
    return n(), () => {
    };
  const t = window.setTimeout(n, e);
  return () => window.clearTimeout(t);
}
function vd(e, n) {
  const t = e.clientX, a = e.clientY, l = n.getBoundingClientRect(), i = l.left, o = l.top, u = l.right, s = l.bottom;
  return t >= i && t <= u && a >= o && a <= s;
}
function Ta() {
  const e = K(), n = (t) => {
    e.value = t;
  };
  return Object.defineProperty(n, "value", {
    enumerable: !0,
    get: () => e.value,
    set: (t) => e.value = t
  }), Object.defineProperty(n, "el", {
    enumerable: !0,
    get: () => Jl(e.value)
  }), n;
}
function Aa(e) {
  const n = e.key.length === 1, t = !e.ctrlKey && !e.metaKey && !e.altKey;
  return n && t;
}
const Lr = ["top", "bottom"], fd = ["start", "end", "left", "right"];
function Tl(e, n) {
  let [t, a] = e.split(" ");
  return a || (a = _a(Lr, t) ? "start" : _a(fd, t) ? "top" : "center"), {
    side: Al(t, n),
    align: Al(a, n)
  };
}
function Al(e, n) {
  return e === "start" ? n ? "right" : "left" : e === "end" ? n ? "left" : "right" : e;
}
function ml(e) {
  return {
    side: {
      center: "center",
      top: "bottom",
      bottom: "top",
      left: "right",
      right: "left"
    }[e.side],
    align: e.align
  };
}
function gl(e) {
  return {
    side: e.side,
    align: {
      center: "center",
      top: "bottom",
      bottom: "top",
      left: "right",
      right: "left"
    }[e.align]
  };
}
function no(e) {
  return {
    side: e.align,
    align: e.side
  };
}
function ao(e) {
  return _a(Lr, e.side) ? "y" : "x";
}
class ln {
  constructor(n) {
    let {
      x: t,
      y: a,
      width: l,
      height: i
    } = n;
    this.x = t, this.y = a, this.width = l, this.height = i;
  }
  get top() {
    return this.y;
  }
  get bottom() {
    return this.y + this.height;
  }
  get left() {
    return this.x;
  }
  get right() {
    return this.x + this.width;
  }
}
function lo(e, n) {
  return {
    x: {
      before: Math.max(0, n.left - e.left),
      after: Math.max(0, e.right - n.right)
    },
    y: {
      before: Math.max(0, n.top - e.top),
      after: Math.max(0, e.bottom - n.bottom)
    }
  };
}
function Or(e) {
  return Array.isArray(e) ? new ln({
    x: e[0],
    y: e[1],
    width: 0,
    height: 0
  }) : e.getBoundingClientRect();
}
function ai(e) {
  const n = e.getBoundingClientRect(), t = getComputedStyle(e), a = t.transform;
  if (a) {
    let l, i, o, u, s;
    if (a.startsWith("matrix3d("))
      l = a.slice(9, -1).split(/, /), i = +l[0], o = +l[5], u = +l[12], s = +l[13];
    else if (a.startsWith("matrix("))
      l = a.slice(7, -1).split(/, /), i = +l[0], o = +l[3], u = +l[4], s = +l[5];
    else
      return new ln(n);
    const c = t.transformOrigin, d = n.x - u - (1 - i) * parseFloat(c), f = n.y - s - (1 - o) * parseFloat(c.slice(c.indexOf(" ") + 1)), v = i ? n.width / i : e.offsetWidth + 1, m = o ? n.height / o : e.offsetHeight + 1;
    return new ln({
      x: d,
      y: f,
      width: v,
      height: m
    });
  } else
    return new ln(n);
}
function en(e, n, t) {
  if (typeof e.animate > "u") return {
    finished: Promise.resolve()
  };
  let a;
  try {
    a = e.animate(n, t);
  } catch {
    return {
      finished: Promise.resolve()
    };
  }
  return typeof a.finished > "u" && (a.finished = new Promise((l) => {
    a.onfinish = () => {
      l(a);
    };
  })), a;
}
const Va = /* @__PURE__ */ new WeakMap();
function md(e, n) {
  Object.keys(n).forEach((t) => {
    if (Wa(t)) {
      const a = pr(t), l = Va.get(e);
      if (n[t] == null)
        l == null || l.forEach((i) => {
          const [o, u] = i;
          o === a && (e.removeEventListener(a, u), l.delete(i));
        });
      else if (!l || ![...l].some((i) => i[0] === a && i[1] === n[t])) {
        e.addEventListener(a, n[t]);
        const i = l || /* @__PURE__ */ new Set();
        i.add([a, n[t]]), Va.has(e) || Va.set(e, i);
      }
    } else
      n[t] == null ? e.removeAttribute(t) : e.setAttribute(t, n[t]);
  });
}
function gd(e, n) {
  Object.keys(n).forEach((t) => {
    if (Wa(t)) {
      const a = pr(t), l = Va.get(e);
      l == null || l.forEach((i) => {
        const [o, u] = i;
        o === a && (e.removeEventListener(a, u), l.delete(i));
      });
    } else
      e.removeAttribute(t);
  });
}
const xn = 2.4, io = 0.2126729, oo = 0.7151522, ro = 0.072175, hd = 0.55, yd = 0.58, bd = 0.57, kd = 0.62, ba = 0.03, uo = 1.45, Sd = 5e-4, wd = 1.25, xd = 1.25, so = 0.078, co = 12.82051282051282, ka = 0.06, vo = 1e-3;
function fo(e, n) {
  const t = (e.r / 255) ** xn, a = (e.g / 255) ** xn, l = (e.b / 255) ** xn, i = (n.r / 255) ** xn, o = (n.g / 255) ** xn, u = (n.b / 255) ** xn;
  let s = t * io + a * oo + l * ro, c = i * io + o * oo + u * ro;
  if (s <= ba && (s += (ba - s) ** uo), c <= ba && (c += (ba - c) ** uo), Math.abs(c - s) < Sd) return 0;
  let d;
  if (c > s) {
    const f = (c ** hd - s ** yd) * wd;
    d = f < vo ? 0 : f < so ? f - f * co * ka : f - ka;
  } else {
    const f = (c ** kd - s ** bd) * xd;
    d = f > -vo ? 0 : f > -so ? f - f * co * ka : f + ka;
  }
  return d * 100;
}
function St(e) {
  Ha(`Vuetify: ${e}`);
}
function An(e) {
  Ha(`Vuetify error: ${e}`);
}
function Vd(e, n) {
  n = Array.isArray(n) ? n.slice(0, -1).map((t) => `'${t}'`).join(", ") + ` or '${n.at(-1)}'` : `'${n}'`, Ha(`[Vuetify UPGRADE] '${e}' is deprecated, use ${n} instead.`);
}
const Ba = 0.20689655172413793, Cd = (e) => e > Ba ** 3 ? Math.cbrt(e) : e / (3 * Ba ** 2) + 4 / 29, Pd = (e) => e > Ba ? e ** 3 : 3 * Ba ** 2 * (e - 4 / 29);
function Rr(e) {
  const n = Cd, t = n(e[1]);
  return [116 * t - 16, 500 * (n(e[0] / 0.95047) - t), 200 * (t - n(e[2] / 1.08883))];
}
function Nr(e) {
  const n = Pd, t = (e[0] + 16) / 116;
  return [n(t + e[1] / 500) * 0.95047, n(t), n(t - e[2] / 200) * 1.08883];
}
const Id = [[3.2406, -1.5372, -0.4986], [-0.9689, 1.8758, 0.0415], [0.0557, -0.204, 1.057]], _d = (e) => e <= 31308e-7 ? e * 12.92 : 1.055 * e ** (1 / 2.4) - 0.055, Td = [[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]], Ad = (e) => e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
function Hr(e) {
  const n = Array(3), t = _d, a = Id;
  for (let l = 0; l < 3; ++l)
    n[l] = Math.round(pe(t(a[l][0] * e[0] + a[l][1] * e[1] + a[l][2] * e[2])) * 255);
  return {
    r: n[0],
    g: n[1],
    b: n[2]
  };
}
function li(e) {
  let {
    r: n,
    g: t,
    b: a
  } = e;
  const l = [0, 0, 0], i = Ad, o = Td;
  n = i(n / 255), t = i(t / 255), a = i(a / 255);
  for (let u = 0; u < 3; ++u)
    l[u] = o[u][0] * n + o[u][1] * t + o[u][2] * a;
  return l;
}
function Bl(e) {
  return !!e && /^(#|var\(--|(rgb|hsl)a?\()/.test(e);
}
function Bd(e) {
  return Bl(e) && !/^((rgb|hsl)a?\()?var\(--/.test(e);
}
const mo = /^(?<fn>(?:rgb|hsl)a?)\((?<values>.+)\)/, Dd = {
  rgb: (e, n, t, a) => ({
    r: e,
    g: n,
    b: t,
    a
  }),
  rgba: (e, n, t, a) => ({
    r: e,
    g: n,
    b: t,
    a
  }),
  hsl: (e, n, t, a) => go({
    h: e,
    s: n,
    l: t,
    a
  }),
  hsla: (e, n, t, a) => go({
    h: e,
    s: n,
    l: t,
    a
  }),
  hsv: (e, n, t, a) => pt({
    h: e,
    s: n,
    v: t,
    a
  }),
  hsva: (e, n, t, a) => pt({
    h: e,
    s: n,
    v: t,
    a
  })
};
function ht(e) {
  if (typeof e == "number")
    return (isNaN(e) || e < 0 || e > 16777215) && St(`'${e}' is not a valid hex color`), {
      r: (e & 16711680) >> 16,
      g: (e & 65280) >> 8,
      b: e & 255
    };
  if (typeof e == "string" && mo.test(e)) {
    const {
      groups: n
    } = e.match(mo), {
      fn: t,
      values: a
    } = n, l = a.split(/,\s*/).map((i) => i.endsWith("%") && ["hsl", "hsla", "hsv", "hsva"].includes(t) ? parseFloat(i) / 100 : parseFloat(i));
    return Dd[t](...l);
  } else if (typeof e == "string") {
    let n = e.startsWith("#") ? e.slice(1) : e;
    [3, 4].includes(n.length) ? n = n.split("").map((a) => a + a).join("") : [6, 8].includes(n.length) || St(`'${e}' is not a valid hex(a) color`);
    const t = parseInt(n, 16);
    return (isNaN(t) || t < 0 || t > 4294967295) && St(`'${e}' is not a valid hex(a) color`), Gr(n);
  } else if (typeof e == "object") {
    if (Jt(e, ["r", "g", "b"]))
      return e;
    if (Jt(e, ["h", "s", "l"]))
      return pt(ii(e));
    if (Jt(e, ["h", "s", "v"]))
      return pt(e);
  }
  throw new TypeError(`Invalid color: ${e == null ? e : String(e) || e.constructor.name}
Expected #hex, #hexa, rgb(), rgba(), hsl(), hsla(), object or number`);
}
function pt(e) {
  const {
    h: n,
    s: t,
    v: a,
    a: l
  } = e, i = (u) => {
    const s = (u + n / 60) % 6;
    return a - a * t * Math.max(Math.min(s, 4 - s, 1), 0);
  }, o = [i(5), i(3), i(1)].map((u) => Math.round(u * 255));
  return {
    r: o[0],
    g: o[1],
    b: o[2],
    a: l
  };
}
function go(e) {
  return pt(ii(e));
}
function Ya(e) {
  if (!e) return {
    h: 0,
    s: 1,
    v: 1,
    a: 1
  };
  const n = e.r / 255, t = e.g / 255, a = e.b / 255, l = Math.max(n, t, a), i = Math.min(n, t, a);
  let o = 0;
  l !== i && (l === n ? o = 60 * (0 + (t - a) / (l - i)) : l === t ? o = 60 * (2 + (a - n) / (l - i)) : l === a && (o = 60 * (4 + (n - t) / (l - i)))), o < 0 && (o = o + 360);
  const u = l === 0 ? 0 : (l - i) / l, s = [o, u, l];
  return {
    h: s[0],
    s: s[1],
    v: s[2],
    a: e.a
  };
}
function zr(e) {
  const {
    h: n,
    s: t,
    v: a,
    a: l
  } = e, i = a - a * t / 2, o = i === 1 || i === 0 ? 0 : (a - i) / Math.min(i, 1 - i);
  return {
    h: n,
    s: o,
    l: i,
    a: l
  };
}
function ii(e) {
  const {
    h: n,
    s: t,
    l: a,
    a: l
  } = e, i = a + t * Math.min(a, 1 - a), o = i === 0 ? 0 : 2 - 2 * a / i;
  return {
    h: n,
    s: o,
    v: i,
    a: l
  };
}
function Wr(e) {
  let {
    r: n,
    g: t,
    b: a,
    a: l
  } = e;
  return l === void 0 ? `rgb(${n}, ${t}, ${a})` : `rgba(${n}, ${t}, ${a}, ${l})`;
}
function jr(e) {
  return Wr(pt(e));
}
function Sa(e) {
  const n = Math.round(e).toString(16);
  return ("00".substr(0, 2 - n.length) + n).toUpperCase();
}
function Yr(e) {
  let {
    r: n,
    g: t,
    b: a,
    a: l
  } = e;
  return `#${[Sa(n), Sa(t), Sa(a), l !== void 0 ? Sa(Math.round(l * 255)) : ""].join("")}`;
}
function Gr(e) {
  e = Md(e);
  let [n, t, a, l] = rd(e, 2).map((i) => parseInt(i, 16));
  return l = l === void 0 ? l : l / 255, {
    r: n,
    g: t,
    b: a,
    a: l
  };
}
function Ur(e) {
  const n = Gr(e);
  return Ya(n);
}
function Kr(e) {
  return Yr(pt(e));
}
function Md(e) {
  return e.startsWith("#") && (e = e.slice(1)), e = e.replace(/([^0-9a-f])/gi, "F"), (e.length === 3 || e.length === 4) && (e = e.split("").map((n) => n + n).join("")), e.length !== 6 && (e = Qi(Qi(e, 6), 8, "F")), e;
}
function Ed(e, n) {
  const t = Rr(li(e));
  return t[0] = t[0] + n * 10, Hr(Nr(t));
}
function pd(e, n) {
  const t = Rr(li(e));
  return t[0] = t[0] - n * 10, Hr(Nr(t));
}
function Dl(e) {
  const n = ht(e);
  return li(n)[1];
}
function $d(e, n) {
  const t = Dl(e), a = Dl(n), l = Math.max(t, a), i = Math.min(t, a);
  return (l + 0.05) / (i + 0.05);
}
function qr(e) {
  const n = Math.abs(fo(ht(0), ht(e)));
  return Math.abs(fo(ht(16777215), ht(e))) > Math.min(n, 50) ? "#fff" : "#000";
}
function M(e, n) {
  return (t) => Object.keys(e).reduce((a, l) => {
    const o = typeof e[l] == "object" && e[l] != null && !Array.isArray(e[l]) ? e[l] : {
      type: e[l]
    };
    return t && l in t ? a[l] = {
      ...o,
      default: t[l]
    } : a[l] = o, n && !a[l].source && (a[l].source = n), a;
  }, {});
}
const ee = M({
  class: [String, Array, Object],
  style: {
    type: [String, Array, Object],
    default: null
  }
}, "component");
function Fe(e, n) {
  const t = Nc();
  if (!t)
    throw new Error(`[Vuetify] ${e} must be called from inside a setup function`);
  return t;
}
function At() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "composables";
  const n = Fe(e).type;
  return nn((n == null ? void 0 : n.aliasName) || (n == null ? void 0 : n.name));
}
let Xr = 0, Ca = /* @__PURE__ */ new WeakMap();
function qe() {
  const e = Fe("getUid");
  if (Ca.has(e)) return Ca.get(e);
  {
    const n = Xr++;
    return Ca.set(e, n), n;
  }
}
qe.reset = () => {
  Xr = 0, Ca = /* @__PURE__ */ new WeakMap();
};
function Fd(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Fe("injectSelf");
  const {
    provides: t
  } = n;
  if (t && e in t)
    return t[e];
}
const Bn = Symbol.for("vuetify:defaults");
function Ld(e) {
  return W(e);
}
function oi() {
  const e = ye(Bn);
  if (!e) throw new Error("[Vuetify] Could not find defaults instance");
  return e;
}
function De(e, n) {
  const t = oi(), a = W(e), l = b(() => {
    if (ot(n == null ? void 0 : n.disabled)) return t.value;
    const o = ot(n == null ? void 0 : n.scoped), u = ot(n == null ? void 0 : n.reset), s = ot(n == null ? void 0 : n.root);
    if (a.value == null && !(o || u || s)) return t.value;
    let c = Qe(a.value, {
      prev: t.value
    });
    if (o) return c;
    if (u || s) {
      const d = Number(u || 1 / 0);
      for (let f = 0; f <= d && !(!c || !("prev" in c)); f++)
        c = c.prev;
      return c && typeof s == "string" && s in c && (c = Qe(Qe(c, {
        prev: c
      }), c[s])), c;
    }
    return c.prev ? Qe(c.prev, c) : c;
  });
  return Ae(Bn, l), l;
}
function Od(e, n) {
  var t, a;
  return typeof ((t = e.props) == null ? void 0 : t[n]) < "u" || typeof ((a = e.props) == null ? void 0 : a[nn(n)]) < "u";
}
function Zr() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length > 1 ? arguments[1] : void 0, t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : oi();
  const a = Fe("useDefaults");
  if (n = n ?? a.type.name ?? a.type.__name, !n)
    throw new Error("[Vuetify] Could not determine component name");
  const l = b(() => {
    var s;
    return (s = t.value) == null ? void 0 : s[e._as ?? n];
  }), i = new Proxy(e, {
    get(s, c) {
      var f, v, m, y, g, h, k;
      const d = Reflect.get(s, c);
      return c === "class" || c === "style" ? [(f = l.value) == null ? void 0 : f[c], d].filter((S) => S != null) : typeof c == "string" && !Od(a.vnode, c) ? ((v = l.value) == null ? void 0 : v[c]) !== void 0 ? (m = l.value) == null ? void 0 : m[c] : ((g = (y = t.value) == null ? void 0 : y.global) == null ? void 0 : g[c]) !== void 0 ? (k = (h = t.value) == null ? void 0 : h.global) == null ? void 0 : k[c] : d : d;
    }
  }), o = K();
  Ne(() => {
    if (l.value) {
      const s = Object.entries(l.value).filter((c) => {
        let [d] = c;
        return d.startsWith(d[0].toUpperCase());
      });
      o.value = s.length ? Object.fromEntries(s) : void 0;
    } else
      o.value = void 0;
  });
  function u() {
    const s = Fd(Bn, a);
    Ae(Bn, b(() => o.value ? Qe((s == null ? void 0 : s.value) ?? {}, o.value) : s == null ? void 0 : s.value));
  }
  return {
    props: i,
    provideSubDefaults: u
  };
}
function Hb() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length > 1 ? arguments[1] : void 0;
  const {
    props: t,
    provideSubDefaults: a
  } = Zr(e, n);
  return a(), t;
}
function vt(e) {
  if (e._setup = e._setup ?? e.setup, !e.name)
    return St("The component is missing an explicit name, unable to generate default prop value"), e;
  if (e._setup) {
    e.props = M(e.props ?? {}, e.name)();
    const n = Object.keys(e.props).filter((t) => t !== "class" && t !== "style");
    e.filterProps = function(a) {
      return ei(a, n);
    }, e.props._as = String, e.setup = function(a, l) {
      const i = oi();
      if (!i.value) return e._setup(a, l);
      const {
        props: o,
        provideSubDefaults: u
      } = Zr(a, a._as ?? e.name, i), s = e._setup(o, l);
      return u(), s;
    };
  }
  return e;
}
function O() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
  return (n) => (e ? vt : Hc)(n);
}
function Rd(e, n) {
  return n.props = e, n;
}
function Bt(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "div", t = arguments.length > 2 ? arguments[2] : void 0;
  return O()({
    name: t ?? On(Ir(e.replace(/__/g, "-"))),
    props: {
      tag: {
        type: String,
        default: n
      },
      ...ee()
    },
    setup(a, l) {
      let {
        slots: i
      } = l;
      return () => {
        var o;
        return jt(a.tag, {
          class: [e, a.class],
          style: a.style
        }, (o = i.default) == null ? void 0 : o.call(i));
      };
    }
  });
}
function Qr(e) {
  if (typeof e.getRootNode != "function") {
    for (; e.parentNode; ) e = e.parentNode;
    return e !== document ? null : document;
  }
  const n = e.getRootNode();
  return n !== document && n.getRootNode({
    composed: !0
  }) !== document ? null : n;
}
const Xn = "cubic-bezier(0.4, 0, 0.2, 1)", Nd = "cubic-bezier(0.0, 0, 0.2, 1)", Hd = "cubic-bezier(0.4, 0, 1, 1)";
function ho(e, n, t) {
  return Object.keys(e).filter((a) => Wa(a) && a.endsWith(n)).reduce((a, l) => (a[l.slice(0, -n.length)] = (i) => e[l](i, t(i)), a), {});
}
function ri(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
  for (; e; ) {
    if (n ? zd(e) : ui(e)) return e;
    e = e.parentElement;
  }
  return document.scrollingElement;
}
function Zn(e, n) {
  const t = [];
  if (n && e && !n.contains(e)) return t;
  for (; e && (ui(e) && t.push(e), e !== n); )
    e = e.parentElement;
  return t;
}
function ui(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const n = window.getComputedStyle(e);
  return n.overflowY === "scroll" || n.overflowY === "auto" && e.scrollHeight > e.clientHeight;
}
function zd(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const n = window.getComputedStyle(e);
  return ["scroll", "auto"].includes(n.overflowY);
}
function Wd(e) {
  for (; e; ) {
    if (window.getComputedStyle(e).position === "fixed")
      return !0;
    e = e.offsetParent;
  }
  return !1;
}
function H(e) {
  const n = Fe("useRender");
  n.render = e;
}
function le(e, n, t) {
  let a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : (f) => f, l = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : (f) => f;
  const i = Fe("useProxiedModel"), o = W(e[n] !== void 0 ? e[n] : t), u = nn(n), c = u !== n ? b(() => {
    var f, v, m, y;
    return e[n], !!(((f = i.vnode.props) != null && f.hasOwnProperty(n) || (v = i.vnode.props) != null && v.hasOwnProperty(u)) && ((m = i.vnode.props) != null && m.hasOwnProperty(`onUpdate:${n}`) || (y = i.vnode.props) != null && y.hasOwnProperty(`onUpdate:${u}`)));
  }) : b(() => {
    var f, v;
    return e[n], !!((f = i.vnode.props) != null && f.hasOwnProperty(n) && ((v = i.vnode.props) != null && v.hasOwnProperty(`onUpdate:${n}`)));
  });
  rt(() => !c.value, () => {
    X(() => e[n], (f) => {
      o.value = f;
    });
  });
  const d = b({
    get() {
      const f = e[n];
      return a(c.value ? f : o.value);
    },
    set(f) {
      const v = l(f), m = Ee(c.value ? e[n] : o.value);
      m === v || a(m) === f || (o.value = v, i == null || i.emit(`update:${n}`, v));
    }
  });
  return Object.defineProperty(d, "externalValue", {
    get: () => c.value ? e[n] : o.value
  }), d;
}
const jd = {
  badge: "Badge",
  open: "Open",
  close: "Close",
  dismiss: "Dismiss",
  confirmEdit: {
    ok: "OK",
    cancel: "Cancel"
  },
  dataIterator: {
    noResultsText: "No matching records found",
    loadingText: "Loading items..."
  },
  dataTable: {
    itemsPerPageText: "Rows per page:",
    ariaLabel: {
      sortDescending: "Sorted descending.",
      sortAscending: "Sorted ascending.",
      sortNone: "Not sorted.",
      activateNone: "Activate to remove sorting.",
      activateDescending: "Activate to sort descending.",
      activateAscending: "Activate to sort ascending."
    },
    sortBy: "Sort by"
  },
  dataFooter: {
    itemsPerPageText: "Items per page:",
    itemsPerPageAll: "All",
    nextPage: "Next page",
    prevPage: "Previous page",
    firstPage: "First page",
    lastPage: "Last page",
    pageText: "{0}-{1} of {2}"
  },
  dateRangeInput: {
    divider: "to"
  },
  datePicker: {
    itemsSelected: "{0} selected",
    range: {
      title: "Select dates",
      header: "Enter dates"
    },
    title: "Select date",
    header: "Enter date",
    input: {
      placeholder: "Enter date"
    }
  },
  noDataText: "No data available",
  carousel: {
    prev: "Previous visual",
    next: "Next visual",
    ariaLabel: {
      delimiter: "Carousel slide {0} of {1}"
    }
  },
  calendar: {
    moreEvents: "{0} more",
    today: "Today"
  },
  input: {
    clear: "Clear {0}",
    prependAction: "{0} prepended action",
    appendAction: "{0} appended action",
    otp: "Please enter OTP character {0}"
  },
  fileInput: {
    counter: "{0} files",
    counterSize: "{0} files ({1} in total)"
  },
  timePicker: {
    am: "AM",
    pm: "PM",
    title: "Select Time"
  },
  pagination: {
    ariaLabel: {
      root: "Pagination Navigation",
      next: "Next page",
      previous: "Previous page",
      page: "Go to page {0}",
      currentPage: "Page {0}, Current page",
      first: "First page",
      last: "Last page"
    }
  },
  stepper: {
    next: "Next",
    prev: "Previous"
  },
  rating: {
    ariaLabel: {
      item: "Rating {0} of {1}"
    }
  },
  loading: "Loading...",
  infiniteScroll: {
    loadMore: "Load more",
    empty: "No more"
  }
}, yo = "$vuetify.", bo = (e, n) => e.replace(/\{(\d+)\}/g, (t, a) => String(n[+a])), Jr = (e, n, t) => function(a) {
  for (var l = arguments.length, i = new Array(l > 1 ? l - 1 : 0), o = 1; o < l; o++)
    i[o - 1] = arguments[o];
  if (!a.startsWith(yo))
    return bo(a, i);
  const u = a.replace(yo, ""), s = e.value && t.value[e.value], c = n.value && t.value[n.value];
  let d = rn(s, u, null);
  return d || (St(`Translation key "${a}" not found in "${e.value}", trying fallback locale`), d = rn(c, u, null)), d || (An(`Translation key "${a}" not found in fallback`), d = a), typeof d != "string" && (An(`Translation key "${a}" has a non-string value`), d = a), bo(d, i);
};
function eu(e, n) {
  return (t, a) => new Intl.NumberFormat([e.value, n.value], a).format(t);
}
function hl(e, n, t) {
  const a = le(e, n, e[n] ?? t.value);
  return a.value = e[n] ?? t.value, X(t, (l) => {
    e[n] == null && (a.value = t.value);
  }), a;
}
function tu(e) {
  return (n) => {
    const t = hl(n, "locale", e.current), a = hl(n, "fallback", e.fallback), l = hl(n, "messages", e.messages);
    return {
      name: "vuetify",
      current: t,
      fallback: a,
      messages: l,
      t: Jr(t, a, l),
      n: eu(t, a),
      provide: tu({
        current: t,
        fallback: a,
        messages: l
      })
    };
  };
}
function Yd(e) {
  const n = K((e == null ? void 0 : e.locale) ?? "en"), t = K((e == null ? void 0 : e.fallback) ?? "en"), a = W({
    en: jd,
    ...e == null ? void 0 : e.messages
  });
  return {
    name: "vuetify",
    current: n,
    fallback: t,
    messages: a,
    t: Jr(n, t, a),
    n: eu(n, t),
    provide: tu({
      current: n,
      fallback: t,
      messages: a
    })
  };
}
const Dn = Symbol.for("vuetify:locale");
function Gd(e) {
  return e.name != null;
}
function Ud(e) {
  const n = e != null && e.adapter && Gd(e == null ? void 0 : e.adapter) ? e == null ? void 0 : e.adapter : Yd(e), t = Xd(n, e);
  return {
    ...n,
    ...t
  };
}
function Te() {
  const e = ye(Dn);
  if (!e) throw new Error("[Vuetify] Could not find injected locale instance");
  return e;
}
function Kd(e) {
  const n = ye(Dn);
  if (!n) throw new Error("[Vuetify] Could not find injected locale instance");
  const t = n.provide(e), a = Zd(t, n.rtl, e), l = {
    ...t,
    ...a
  };
  return Ae(Dn, l), l;
}
function qd() {
  return {
    af: !1,
    ar: !0,
    bg: !1,
    ca: !1,
    ckb: !1,
    cs: !1,
    de: !1,
    el: !1,
    en: !1,
    es: !1,
    et: !1,
    fa: !0,
    fi: !1,
    fr: !1,
    hr: !1,
    hu: !1,
    he: !0,
    id: !1,
    it: !1,
    ja: !1,
    km: !1,
    ko: !1,
    lv: !1,
    lt: !1,
    nl: !1,
    no: !1,
    pl: !1,
    pt: !1,
    ro: !1,
    ru: !1,
    sk: !1,
    sl: !1,
    srCyrl: !1,
    srLatn: !1,
    sv: !1,
    th: !1,
    tr: !1,
    az: !1,
    uk: !1,
    vi: !1,
    zhHans: !1,
    zhHant: !1
  };
}
function Xd(e, n) {
  const t = W((n == null ? void 0 : n.rtl) ?? qd()), a = b(() => t.value[e.current.value] ?? !1);
  return {
    isRtl: a,
    rtl: t,
    rtlClasses: b(() => `v-locale--is-${a.value ? "rtl" : "ltr"}`)
  };
}
function Zd(e, n, t) {
  const a = b(() => t.rtl ?? n.value[e.current.value] ?? !1);
  return {
    isRtl: a,
    rtl: n,
    rtlClasses: b(() => `v-locale--is-${a.value ? "rtl" : "ltr"}`)
  };
}
function We() {
  const e = ye(Dn);
  if (!e) throw new Error("[Vuetify] Could not find injected rtl instance");
  return {
    isRtl: e.isRtl,
    rtlClasses: e.rtlClasses
  };
}
const Ga = {
  "001": 1,
  AD: 1,
  AE: 6,
  AF: 6,
  AG: 0,
  AI: 1,
  AL: 1,
  AM: 1,
  AN: 1,
  AR: 1,
  AS: 0,
  AT: 1,
  AU: 1,
  AX: 1,
  AZ: 1,
  BA: 1,
  BD: 0,
  BE: 1,
  BG: 1,
  BH: 6,
  BM: 1,
  BN: 1,
  BR: 0,
  BS: 0,
  BT: 0,
  BW: 0,
  BY: 1,
  BZ: 0,
  CA: 0,
  CH: 1,
  CL: 1,
  CM: 1,
  CN: 1,
  CO: 0,
  CR: 1,
  CY: 1,
  CZ: 1,
  DE: 1,
  DJ: 6,
  DK: 1,
  DM: 0,
  DO: 0,
  DZ: 6,
  EC: 1,
  EE: 1,
  EG: 6,
  ES: 1,
  ET: 0,
  FI: 1,
  FJ: 1,
  FO: 1,
  FR: 1,
  GB: 1,
  "GB-alt-variant": 0,
  GE: 1,
  GF: 1,
  GP: 1,
  GR: 1,
  GT: 0,
  GU: 0,
  HK: 0,
  HN: 0,
  HR: 1,
  HU: 1,
  ID: 0,
  IE: 1,
  IL: 0,
  IN: 0,
  IQ: 6,
  IR: 6,
  IS: 1,
  IT: 1,
  JM: 0,
  JO: 6,
  JP: 0,
  KE: 0,
  KG: 1,
  KH: 0,
  KR: 0,
  KW: 6,
  KZ: 1,
  LA: 0,
  LB: 1,
  LI: 1,
  LK: 1,
  LT: 1,
  LU: 1,
  LV: 1,
  LY: 6,
  MC: 1,
  MD: 1,
  ME: 1,
  MH: 0,
  MK: 1,
  MM: 0,
  MN: 1,
  MO: 0,
  MQ: 1,
  MT: 0,
  MV: 5,
  MX: 0,
  MY: 1,
  MZ: 0,
  NI: 0,
  NL: 1,
  NO: 1,
  NP: 0,
  NZ: 1,
  OM: 6,
  PA: 0,
  PE: 0,
  PH: 0,
  PK: 0,
  PL: 1,
  PR: 0,
  PT: 0,
  PY: 0,
  QA: 6,
  RE: 1,
  RO: 1,
  RS: 1,
  RU: 1,
  SA: 0,
  SD: 6,
  SE: 1,
  SG: 0,
  SI: 1,
  SK: 1,
  SM: 1,
  SV: 0,
  SY: 6,
  TH: 0,
  TJ: 1,
  TM: 1,
  TR: 1,
  TT: 0,
  TW: 0,
  UA: 1,
  UM: 0,
  US: 0,
  UY: 1,
  UZ: 1,
  VA: 1,
  VE: 0,
  VI: 0,
  VN: 1,
  WS: 0,
  XK: 1,
  YE: 0,
  ZA: 0,
  ZW: 0
};
function Qd(e, n, t) {
  const a = [];
  let l = [];
  const i = nu(e), o = au(e), u = t ?? Ga[n.slice(-2).toUpperCase()] ?? 0, s = (i.getDay() - u + 7) % 7, c = (o.getDay() - u + 7) % 7;
  for (let d = 0; d < s; d++) {
    const f = new Date(i);
    f.setDate(f.getDate() - (s - d)), l.push(f);
  }
  for (let d = 1; d <= o.getDate(); d++) {
    const f = new Date(e.getFullYear(), e.getMonth(), d);
    l.push(f), l.length === 7 && (a.push(l), l = []);
  }
  for (let d = 1; d < 7 - c; d++) {
    const f = new Date(o);
    f.setDate(f.getDate() + d), l.push(f);
  }
  return l.length > 0 && a.push(l), a;
}
function Jd(e, n, t) {
  const a = t ?? Ga[n.slice(-2).toUpperCase()] ?? 0, l = new Date(e);
  for (; l.getDay() !== a; )
    l.setDate(l.getDate() - 1);
  return l;
}
function ev(e, n) {
  const t = new Date(e), a = ((Ga[n.slice(-2).toUpperCase()] ?? 0) + 6) % 7;
  for (; t.getDay() !== a; )
    t.setDate(t.getDate() + 1);
  return t;
}
function nu(e) {
  return new Date(e.getFullYear(), e.getMonth(), 1);
}
function au(e) {
  return new Date(e.getFullYear(), e.getMonth() + 1, 0);
}
function tv(e) {
  const n = e.split("-").map(Number);
  return new Date(n[0], n[1] - 1, n[2]);
}
const nv = /^([12]\d{3}-([1-9]|0[1-9]|1[0-2])-([1-9]|0[1-9]|[12]\d|3[01]))$/;
function lu(e) {
  if (e == null) return /* @__PURE__ */ new Date();
  if (e instanceof Date) return e;
  if (typeof e == "string") {
    let n;
    if (nv.test(e))
      return tv(e);
    if (n = Date.parse(e), !isNaN(n)) return new Date(n);
  }
  return null;
}
const ko = new Date(2e3, 0, 2);
function av(e, n) {
  const t = n ?? Ga[e.slice(-2).toUpperCase()] ?? 0;
  return ct(7).map((a) => {
    const l = new Date(ko);
    return l.setDate(ko.getDate() + t + a), new Intl.DateTimeFormat(e, {
      weekday: "narrow"
    }).format(l);
  });
}
function lv(e, n, t, a) {
  const l = lu(e) ?? /* @__PURE__ */ new Date(), i = a == null ? void 0 : a[n];
  if (typeof i == "function")
    return i(l, n, t);
  let o = {};
  switch (n) {
    case "fullDate":
      o = {
        year: "numeric",
        month: "long",
        day: "numeric"
      };
      break;
    case "fullDateWithWeekday":
      o = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      };
      break;
    case "normalDate":
      const u = l.getDate(), s = new Intl.DateTimeFormat(t, {
        month: "long"
      }).format(l);
      return `${u} ${s}`;
    case "normalDateWithWeekday":
      o = {
        weekday: "short",
        day: "numeric",
        month: "short"
      };
      break;
    case "shortDate":
      o = {
        month: "short",
        day: "numeric"
      };
      break;
    case "year":
      o = {
        year: "numeric"
      };
      break;
    case "month":
      o = {
        month: "long"
      };
      break;
    case "monthShort":
      o = {
        month: "short"
      };
      break;
    case "monthAndYear":
      o = {
        month: "long",
        year: "numeric"
      };
      break;
    case "monthAndDate":
      o = {
        month: "long",
        day: "numeric"
      };
      break;
    case "weekday":
      o = {
        weekday: "long"
      };
      break;
    case "weekdayShort":
      o = {
        weekday: "short"
      };
      break;
    case "dayOfMonth":
      return new Intl.NumberFormat(t).format(l.getDate());
    case "hours12h":
      o = {
        hour: "numeric",
        hour12: !0
      };
      break;
    case "hours24h":
      o = {
        hour: "numeric",
        hour12: !1
      };
      break;
    case "minutes":
      o = {
        minute: "numeric"
      };
      break;
    case "seconds":
      o = {
        second: "numeric"
      };
      break;
    case "fullTime":
      o = {
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        hour12: !0
      };
      break;
    case "fullTime12h":
      o = {
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        hour12: !0
      };
      break;
    case "fullTime24h":
      o = {
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        hour12: !1
      };
      break;
    case "fullDateTime":
      o = {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        hour12: !0
      };
      break;
    case "fullDateTime12h":
      o = {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        hour12: !0
      };
      break;
    case "fullDateTime24h":
      o = {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        hour12: !1
      };
      break;
    case "keyboardDate":
      o = {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      };
      break;
    case "keyboardDateTime":
      o = {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        hour12: !1
      };
      break;
    case "keyboardDateTime12h":
      o = {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        hour12: !0
      };
      break;
    case "keyboardDateTime24h":
      o = {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        hour12: !1
      };
      break;
    default:
      o = i ?? {
        timeZone: "UTC",
        timeZoneName: "short"
      };
  }
  return new Intl.DateTimeFormat(t, o).format(l);
}
function iv(e, n) {
  const t = e.toJsDate(n), a = t.getFullYear(), l = Ji(String(t.getMonth() + 1), 2, "0"), i = Ji(String(t.getDate()), 2, "0");
  return `${a}-${l}-${i}`;
}
function ov(e) {
  const [n, t, a] = e.split("-").map(Number);
  return new Date(n, t - 1, a);
}
function rv(e, n) {
  const t = new Date(e);
  return t.setMinutes(t.getMinutes() + n), t;
}
function uv(e, n) {
  const t = new Date(e);
  return t.setHours(t.getHours() + n), t;
}
function sv(e, n) {
  const t = new Date(e);
  return t.setDate(t.getDate() + n), t;
}
function cv(e, n) {
  const t = new Date(e);
  return t.setDate(t.getDate() + n * 7), t;
}
function dv(e, n) {
  const t = new Date(e);
  return t.setDate(1), t.setMonth(t.getMonth() + n), t;
}
function vv(e) {
  return e.getFullYear();
}
function fv(e) {
  return e.getMonth();
}
function mv(e) {
  return e.getDate();
}
function gv(e) {
  return new Date(e.getFullYear(), e.getMonth() + 1, 1);
}
function hv(e) {
  return new Date(e.getFullYear(), e.getMonth() - 1, 1);
}
function yv(e) {
  return e.getHours();
}
function bv(e) {
  return e.getMinutes();
}
function kv(e) {
  return new Date(e.getFullYear(), 0, 1);
}
function Sv(e) {
  return new Date(e.getFullYear(), 11, 31);
}
function wv(e, n) {
  return Da(e, n[0]) && Cv(e, n[1]);
}
function xv(e) {
  const n = new Date(e);
  return n instanceof Date && !isNaN(n.getTime());
}
function Da(e, n) {
  return e.getTime() > n.getTime();
}
function Vv(e, n) {
  return Da(Ml(e), Ml(n));
}
function Cv(e, n) {
  return e.getTime() < n.getTime();
}
function So(e, n) {
  return e.getTime() === n.getTime();
}
function Pv(e, n) {
  return e.getDate() === n.getDate() && e.getMonth() === n.getMonth() && e.getFullYear() === n.getFullYear();
}
function Iv(e, n) {
  return e.getMonth() === n.getMonth() && e.getFullYear() === n.getFullYear();
}
function _v(e, n) {
  return e.getFullYear() === n.getFullYear();
}
function Tv(e, n, t) {
  const a = new Date(e), l = new Date(n);
  switch (t) {
    case "years":
      return a.getFullYear() - l.getFullYear();
    case "quarters":
      return Math.floor((a.getMonth() - l.getMonth() + (a.getFullYear() - l.getFullYear()) * 12) / 4);
    case "months":
      return a.getMonth() - l.getMonth() + (a.getFullYear() - l.getFullYear()) * 12;
    case "weeks":
      return Math.floor((a.getTime() - l.getTime()) / (1e3 * 60 * 60 * 24 * 7));
    case "days":
      return Math.floor((a.getTime() - l.getTime()) / (1e3 * 60 * 60 * 24));
    case "hours":
      return Math.floor((a.getTime() - l.getTime()) / (1e3 * 60 * 60));
    case "minutes":
      return Math.floor((a.getTime() - l.getTime()) / (1e3 * 60));
    case "seconds":
      return Math.floor((a.getTime() - l.getTime()) / 1e3);
    default:
      return a.getTime() - l.getTime();
  }
}
function Av(e, n) {
  const t = new Date(e);
  return t.setHours(n), t;
}
function Bv(e, n) {
  const t = new Date(e);
  return t.setMinutes(n), t;
}
function Dv(e, n) {
  const t = new Date(e);
  return t.setMonth(n), t;
}
function Mv(e, n) {
  const t = new Date(e);
  return t.setDate(n), t;
}
function Ev(e, n) {
  const t = new Date(e);
  return t.setFullYear(n), t;
}
function Ml(e) {
  return new Date(e.getFullYear(), e.getMonth(), e.getDate(), 0, 0, 0, 0);
}
function pv(e) {
  return new Date(e.getFullYear(), e.getMonth(), e.getDate(), 23, 59, 59, 999);
}
class $v {
  constructor(n) {
    this.locale = n.locale, this.formats = n.formats;
  }
  date(n) {
    return lu(n);
  }
  toJsDate(n) {
    return n;
  }
  toISO(n) {
    return iv(this, n);
  }
  parseISO(n) {
    return ov(n);
  }
  addMinutes(n, t) {
    return rv(n, t);
  }
  addHours(n, t) {
    return uv(n, t);
  }
  addDays(n, t) {
    return sv(n, t);
  }
  addWeeks(n, t) {
    return cv(n, t);
  }
  addMonths(n, t) {
    return dv(n, t);
  }
  getWeekArray(n, t) {
    return Qd(n, this.locale, t ? Number(t) : void 0);
  }
  startOfWeek(n, t) {
    return Jd(n, this.locale, t ? Number(t) : void 0);
  }
  endOfWeek(n) {
    return ev(n, this.locale);
  }
  startOfMonth(n) {
    return nu(n);
  }
  endOfMonth(n) {
    return au(n);
  }
  format(n, t) {
    return lv(n, t, this.locale, this.formats);
  }
  isEqual(n, t) {
    return So(n, t);
  }
  isValid(n) {
    return xv(n);
  }
  isWithinRange(n, t) {
    return wv(n, t);
  }
  isAfter(n, t) {
    return Da(n, t);
  }
  isAfterDay(n, t) {
    return Vv(n, t);
  }
  isBefore(n, t) {
    return !Da(n, t) && !So(n, t);
  }
  isSameDay(n, t) {
    return Pv(n, t);
  }
  isSameMonth(n, t) {
    return Iv(n, t);
  }
  isSameYear(n, t) {
    return _v(n, t);
  }
  setMinutes(n, t) {
    return Bv(n, t);
  }
  setHours(n, t) {
    return Av(n, t);
  }
  setMonth(n, t) {
    return Dv(n, t);
  }
  setDate(n, t) {
    return Mv(n, t);
  }
  setYear(n, t) {
    return Ev(n, t);
  }
  getDiff(n, t, a) {
    return Tv(n, t, a);
  }
  getWeekdays(n) {
    return av(this.locale, n ? Number(n) : void 0);
  }
  getYear(n) {
    return vv(n);
  }
  getMonth(n) {
    return fv(n);
  }
  getDate(n) {
    return mv(n);
  }
  getNextMonth(n) {
    return gv(n);
  }
  getPreviousMonth(n) {
    return hv(n);
  }
  getHours(n) {
    return yv(n);
  }
  getMinutes(n) {
    return bv(n);
  }
  startOfDay(n) {
    return Ml(n);
  }
  endOfDay(n) {
    return pv(n);
  }
  startOfYear(n) {
    return kv(n);
  }
  endOfYear(n) {
    return Sv(n);
  }
}
const iu = Symbol.for("vuetify:date-options"), wo = Symbol.for("vuetify:date-adapter");
function Fv(e, n) {
  const t = Qe({
    adapter: $v,
    locale: {
      af: "af-ZA",
      // ar: '', # not the same value for all variants
      bg: "bg-BG",
      ca: "ca-ES",
      ckb: "",
      cs: "cs-CZ",
      de: "de-DE",
      el: "el-GR",
      en: "en-US",
      // es: '', # not the same value for all variants
      et: "et-EE",
      fa: "fa-IR",
      fi: "fi-FI",
      // fr: '', #not the same value for all variants
      hr: "hr-HR",
      hu: "hu-HU",
      he: "he-IL",
      id: "id-ID",
      it: "it-IT",
      ja: "ja-JP",
      ko: "ko-KR",
      lv: "lv-LV",
      lt: "lt-LT",
      nl: "nl-NL",
      no: "no-NO",
      pl: "pl-PL",
      pt: "pt-PT",
      ro: "ro-RO",
      ru: "ru-RU",
      sk: "sk-SK",
      sl: "sl-SI",
      srCyrl: "sr-SP",
      srLatn: "sr-SP",
      sv: "sv-SE",
      th: "th-TH",
      tr: "tr-TR",
      az: "az-AZ",
      uk: "uk-UA",
      vi: "vi-VN",
      zhHans: "zh-CN",
      zhHant: "zh-TW"
    }
  }, e);
  return {
    options: t,
    instance: ou(t, n)
  };
}
function ou(e, n) {
  const t = it(typeof e.adapter == "function" ? new e.adapter({
    locale: e.locale[n.current.value] ?? n.current.value,
    formats: e.formats
  }) : e.adapter);
  return X(n.current, (a) => {
    t.locale = e.locale[a] ?? a ?? t.locale;
  }), t;
}
function Dt() {
  const e = ye(iu);
  if (!e) throw new Error("[Vuetify] Could not find injected date options");
  const n = Te();
  return ou(e, n);
}
function Lv(e, n) {
  const t = e.toJsDate(n);
  let a = t.getFullYear(), l = new Date(a, 0, 1);
  if (t < l)
    a = a - 1, l = new Date(a, 0, 1);
  else {
    const u = new Date(a + 1, 0, 1);
    t >= u && (a = a + 1, l = u);
  }
  const i = Math.abs(t.getTime() - l.getTime()), o = Math.ceil(i / (1e3 * 60 * 60 * 24));
  return Math.floor(o / 7) + 1;
}
const Ua = ["sm", "md", "lg", "xl", "xxl"], El = Symbol.for("vuetify:display"), xo = {
  mobileBreakpoint: "lg",
  thresholds: {
    xs: 0,
    sm: 600,
    md: 960,
    lg: 1280,
    xl: 1920,
    xxl: 2560
  }
}, Ov = function() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : xo;
  return Qe(xo, e);
};
function Vo(e) {
  return xe && !e ? window.innerWidth : typeof e == "object" && e.clientWidth || 0;
}
function Co(e) {
  return xe && !e ? window.innerHeight : typeof e == "object" && e.clientHeight || 0;
}
function Po(e) {
  const n = xe && !e ? window.navigator.userAgent : "ssr";
  function t(y) {
    return !!n.match(y);
  }
  const a = t(/android/i), l = t(/iphone|ipad|ipod/i), i = t(/cordova/i), o = t(/electron/i), u = t(/chrome/i), s = t(/edge/i), c = t(/firefox/i), d = t(/opera/i), f = t(/win/i), v = t(/mac/i), m = t(/linux/i);
  return {
    android: a,
    ios: l,
    cordova: i,
    electron: o,
    chrome: u,
    edge: s,
    firefox: c,
    opera: d,
    win: f,
    mac: v,
    linux: m,
    touch: ed,
    ssr: n === "ssr"
  };
}
function Rv(e, n) {
  const {
    thresholds: t,
    mobileBreakpoint: a
  } = Ov(e), l = K(Co(n)), i = K(Po(n)), o = it({}), u = K(Vo(n));
  function s() {
    l.value = Co(), u.value = Vo();
  }
  function c() {
    s(), i.value = Po();
  }
  return Ne(() => {
    const d = u.value < t.sm, f = u.value < t.md && !d, v = u.value < t.lg && !(f || d), m = u.value < t.xl && !(v || f || d), y = u.value < t.xxl && !(m || v || f || d), g = u.value >= t.xxl, h = d ? "xs" : f ? "sm" : v ? "md" : m ? "lg" : y ? "xl" : "xxl", k = typeof a == "number" ? a : t[a], S = u.value < k;
    o.xs = d, o.sm = f, o.md = v, o.lg = m, o.xl = y, o.xxl = g, o.smAndUp = !d, o.mdAndUp = !(d || f), o.lgAndUp = !(d || f || v), o.xlAndUp = !(d || f || v || m), o.smAndDown = !(v || m || y || g), o.mdAndDown = !(m || y || g), o.lgAndDown = !(y || g), o.xlAndDown = !g, o.name = h, o.height = l.value, o.width = u.value, o.mobile = S, o.mobileBreakpoint = a, o.platform = i.value, o.thresholds = t;
  }), xe && window.addEventListener("resize", s, {
    passive: !0
  }), {
    ...Wt(o),
    update: c,
    ssr: !!n
  };
}
const dn = M({
  mobile: {
    type: Boolean,
    default: !1
  },
  mobileBreakpoint: [Number, String]
}, "display");
function bt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : At();
  const t = ye(El);
  if (!t) throw new Error("Could not find Vuetify display injection");
  const a = b(() => {
    if (e.mobile != null) return e.mobile;
    if (!e.mobileBreakpoint) return t.mobile.value;
    const i = typeof e.mobileBreakpoint == "number" ? e.mobileBreakpoint : t.thresholds.value[e.mobileBreakpoint];
    return t.width.value < i;
  }), l = b(() => n ? {
    [`${n}--mobile`]: a.value
  } : {});
  return {
    ...t,
    displayClasses: l,
    mobile: a
  };
}
const ru = Symbol.for("vuetify:goto");
function uu() {
  return {
    container: void 0,
    duration: 300,
    layout: !1,
    offset: 0,
    easing: "easeInOutCubic",
    patterns: {
      linear: (e) => e,
      easeInQuad: (e) => e ** 2,
      easeOutQuad: (e) => e * (2 - e),
      easeInOutQuad: (e) => e < 0.5 ? 2 * e ** 2 : -1 + (4 - 2 * e) * e,
      easeInCubic: (e) => e ** 3,
      easeOutCubic: (e) => --e ** 3 + 1,
      easeInOutCubic: (e) => e < 0.5 ? 4 * e ** 3 : (e - 1) * (2 * e - 2) * (2 * e - 2) + 1,
      easeInQuart: (e) => e ** 4,
      easeOutQuart: (e) => 1 - --e ** 4,
      easeInOutQuart: (e) => e < 0.5 ? 8 * e ** 4 : 1 - 8 * --e ** 4,
      easeInQuint: (e) => e ** 5,
      easeOutQuint: (e) => 1 + --e ** 5,
      easeInOutQuint: (e) => e < 0.5 ? 16 * e ** 5 : 1 + 16 * --e ** 5
    }
  };
}
function Nv(e) {
  return si(e) ?? (document.scrollingElement || document.body);
}
function si(e) {
  return typeof e == "string" ? document.querySelector(e) : Jl(e);
}
function yl(e, n, t) {
  if (typeof e == "number") return n && t ? -e : e;
  let a = si(e), l = 0;
  for (; a; )
    l += n ? a.offsetLeft : a.offsetTop, a = a.offsetParent;
  return l;
}
function Hv(e, n) {
  return {
    rtl: n.isRtl,
    options: Qe(uu(), e)
  };
}
async function Io(e, n, t, a) {
  const l = t ? "scrollLeft" : "scrollTop", i = Qe((a == null ? void 0 : a.options) ?? uu(), n), o = a == null ? void 0 : a.rtl.value, u = (typeof e == "number" ? e : si(e)) ?? 0, s = i.container === "parent" && u instanceof HTMLElement ? u.parentElement : Nv(i.container), c = typeof i.easing == "function" ? i.easing : i.patterns[i.easing];
  if (!c) throw new TypeError(`Easing function "${i.easing}" not found.`);
  let d;
  if (typeof u == "number")
    d = yl(u, t, o);
  else if (d = yl(u, t, o) - yl(s, t, o), i.layout) {
    const y = window.getComputedStyle(u).getPropertyValue("--v-layout-top");
    y && (d -= parseInt(y, 10));
  }
  d += i.offset, d = Wv(s, d, !!o, !!t);
  const f = s[l] ?? 0;
  if (d === f) return Promise.resolve(d);
  const v = performance.now();
  return new Promise((m) => requestAnimationFrame(function y(g) {
    const k = (g - v) / i.duration, S = Math.floor(f + (d - f) * c(pe(k, 0, 1)));
    if (s[l] = S, k >= 1 && Math.abs(S - s[l]) < 10)
      return m(d);
    if (k > 2)
      return St("Scroll target is not reachable"), m(s[l]);
    requestAnimationFrame(y);
  }));
}
function zv() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const n = ye(ru), {
    isRtl: t
  } = We();
  if (!n) throw new Error("[Vuetify] Could not find injected goto instance");
  const a = {
    ...n,
    // can be set via VLocaleProvider
    rtl: b(() => n.rtl.value || t.value)
  };
  async function l(i, o) {
    return Io(i, Qe(e, o), !1, a);
  }
  return l.horizontal = async (i, o) => Io(i, Qe(e, o), !0, a), l;
}
function Wv(e, n, t, a) {
  const {
    scrollWidth: l,
    scrollHeight: i
  } = e, [o, u] = e === document.scrollingElement ? [window.innerWidth, window.innerHeight] : [e.offsetWidth, e.offsetHeight];
  let s, c;
  return a ? t ? (s = -(l - o), c = 0) : (s = 0, c = l - o) : (s = 0, c = i + -u), Math.max(Math.min(n, c), s);
}
const jv = {
  collapse: "mdi-chevron-up",
  complete: "mdi-check",
  cancel: "mdi-close-circle",
  close: "mdi-close",
  delete: "mdi-close-circle",
  // delete (e.g. v-chip close)
  clear: "mdi-close-circle",
  success: "mdi-check-circle",
  info: "mdi-information",
  warning: "mdi-alert-circle",
  error: "mdi-close-circle",
  prev: "mdi-chevron-left",
  next: "mdi-chevron-right",
  checkboxOn: "mdi-checkbox-marked",
  checkboxOff: "mdi-checkbox-blank-outline",
  checkboxIndeterminate: "mdi-minus-box",
  delimiter: "mdi-circle",
  // for carousel
  sortAsc: "mdi-arrow-up",
  sortDesc: "mdi-arrow-down",
  expand: "mdi-chevron-down",
  menu: "mdi-menu",
  subgroup: "mdi-menu-down",
  dropdown: "mdi-menu-down",
  radioOn: "mdi-radiobox-marked",
  radioOff: "mdi-radiobox-blank",
  edit: "mdi-pencil",
  ratingEmpty: "mdi-star-outline",
  ratingFull: "mdi-star",
  ratingHalf: "mdi-star-half-full",
  loading: "mdi-cached",
  first: "mdi-page-first",
  last: "mdi-page-last",
  unfold: "mdi-unfold-more-horizontal",
  file: "mdi-paperclip",
  plus: "mdi-plus",
  minus: "mdi-minus",
  calendar: "mdi-calendar",
  treeviewCollapse: "mdi-menu-down",
  treeviewExpand: "mdi-menu-right",
  eyeDropper: "mdi-eyedropper"
}, Ka = {
  // Not using mergeProps here, functional components merge props by default (?)
  component: (e) => jt(cu, {
    ...e,
    class: "mdi"
  })
}, re = [String, Function, Object, Array], pl = Symbol.for("vuetify:icons"), qa = M({
  icon: {
    type: re
  },
  // Could not remove this and use makeTagProps, types complained because it is not required
  tag: {
    type: String,
    required: !0
  }
}, "icon"), _o = O()({
  name: "VComponentIcon",
  props: qa(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return () => {
      const a = e.icon;
      return r(e.tag, null, {
        default: () => {
          var l;
          return [e.icon ? r(a, null, null) : (l = t.default) == null ? void 0 : l.call(t)];
        }
      });
    };
  }
}), su = vt({
  name: "VSvgIcon",
  inheritAttrs: !1,
  props: qa(),
  setup(e, n) {
    let {
      attrs: t
    } = n;
    return () => r(e.tag, N(t, {
      style: null
    }), {
      default: () => [r("svg", {
        class: "v-icon__svg",
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        role: "img",
        "aria-hidden": "true"
      }, [Array.isArray(e.icon) ? e.icon.map((a) => Array.isArray(a) ? r("path", {
        d: a[0],
        "fill-opacity": a[1]
      }, null) : r("path", {
        d: a
      }, null)) : r("path", {
        d: e.icon
      }, null)])]
    });
  }
}), zb = vt({
  name: "VLigatureIcon",
  props: qa(),
  setup(e) {
    return () => r(e.tag, null, {
      default: () => [e.icon]
    });
  }
}), cu = vt({
  name: "VClassIcon",
  props: qa(),
  setup(e) {
    return () => r(e.tag, {
      class: e.icon
    }, null);
  }
});
function Yv() {
  return {
    svg: {
      component: su
    },
    class: {
      component: cu
    }
  };
}
function Gv(e) {
  const n = Yv(), t = (e == null ? void 0 : e.defaultSet) ?? "mdi";
  return t === "mdi" && !n.mdi && (n.mdi = Ka), Qe({
    defaultSet: t,
    sets: n,
    aliases: {
      ...jv,
      /* eslint-disable max-len */
      vuetify: ["M8.2241 14.2009L12 21L22 3H14.4459L8.2241 14.2009Z", ["M7.26303 12.4733L7.00113 12L2 3H12.5261C12.5261 3 12.5261 3 12.5261 3L7.26303 12.4733Z", 0.6]],
      "vuetify-outline": "svg:M7.26 12.47 12.53 3H2L7.26 12.47ZM14.45 3 8.22 14.2 12 21 22 3H14.45ZM18.6 5 12 16.88 10.51 14.2 15.62 5ZM7.26 8.35 5.4 5H9.13L7.26 8.35Z",
      "vuetify-play": ["m6.376 13.184-4.11-7.192C1.505 4.66 2.467 3 4.003 3h8.532l-.953 1.576-.006.01-.396.677c-.429.732-.214 1.507.194 2.015.404.503 1.092.878 1.869.806a3.72 3.72 0 0 1 1.005.022c.276.053.434.143.523.237.138.146.38.635-.25 2.09-.893 1.63-1.553 1.722-1.847 1.677-.213-.033-.468-.158-.756-.406a4.95 4.95 0 0 1-.8-.927c-.39-.564-1.04-.84-1.66-.846-.625-.006-1.316.27-1.693.921l-.478.826-.911 1.506Z", ["M9.093 11.552c.046-.079.144-.15.32-.148a.53.53 0 0 1 .43.207c.285.414.636.847 1.046 1.2.405.35.914.662 1.516.754 1.334.205 2.502-.698 3.48-2.495l.014-.028.013-.03c.687-1.574.774-2.852-.005-3.675-.37-.391-.861-.586-1.333-.676a5.243 5.243 0 0 0-1.447-.044c-.173.016-.393-.073-.54-.257-.145-.18-.127-.316-.082-.392l.393-.672L14.287 3h5.71c1.536 0 2.499 1.659 1.737 2.992l-7.997 13.996c-.768 1.344-2.706 1.344-3.473 0l-3.037-5.314 1.377-2.278.004-.006.004-.007.481-.831Z", 0.6]]
      /* eslint-enable max-len */
    }
  }, e);
}
const Uv = (e) => {
  const n = ye(pl);
  if (!n) throw new Error("Missing Vuetify Icons provide!");
  return {
    iconData: b(() => {
      var s;
      const a = ot(e);
      if (!a) return {
        component: _o
      };
      let l = a;
      if (typeof l == "string" && (l = l.trim(), l.startsWith("$") && (l = (s = n.aliases) == null ? void 0 : s[l.slice(1)])), l || St(`Could not find aliased icon "${a}"`), Array.isArray(l))
        return {
          component: su,
          icon: l
        };
      if (typeof l != "string")
        return {
          component: _o,
          icon: l
        };
      const i = Object.keys(n.sets).find((c) => typeof l == "string" && l.startsWith(`${c}:`)), o = i ? l.slice(i.length + 1) : l;
      return {
        component: n.sets[i ?? n.defaultSet].component,
        icon: o
      };
    })
  };
}, Qn = Symbol.for("vuetify:theme"), be = M({
  theme: String
}, "theme");
function To() {
  return {
    defaultTheme: "light",
    variations: {
      colors: [],
      lighten: 0,
      darken: 0
    },
    themes: {
      light: {
        dark: !1,
        colors: {
          background: "#FFFFFF",
          surface: "#FFFFFF",
          "surface-bright": "#FFFFFF",
          "surface-light": "#EEEEEE",
          "surface-variant": "#424242",
          "on-surface-variant": "#EEEEEE",
          primary: "#1867C0",
          "primary-darken-1": "#1F5592",
          secondary: "#48A9A6",
          "secondary-darken-1": "#018786",
          error: "#B00020",
          info: "#2196F3",
          success: "#4CAF50",
          warning: "#FB8C00"
        },
        variables: {
          "border-color": "#000000",
          "border-opacity": 0.12,
          "high-emphasis-opacity": 0.87,
          "medium-emphasis-opacity": 0.6,
          "disabled-opacity": 0.38,
          "idle-opacity": 0.04,
          "hover-opacity": 0.04,
          "focus-opacity": 0.12,
          "selected-opacity": 0.08,
          "activated-opacity": 0.12,
          "pressed-opacity": 0.12,
          "dragged-opacity": 0.08,
          "theme-kbd": "#212529",
          "theme-on-kbd": "#FFFFFF",
          "theme-code": "#F5F5F5",
          "theme-on-code": "#000000"
        }
      },
      dark: {
        dark: !0,
        colors: {
          background: "#121212",
          surface: "#212121",
          "surface-bright": "#ccbfd6",
          "surface-light": "#424242",
          "surface-variant": "#a3a3a3",
          "on-surface-variant": "#424242",
          primary: "#2196F3",
          "primary-darken-1": "#277CC1",
          secondary: "#54B6B2",
          "secondary-darken-1": "#48A9A6",
          error: "#CF6679",
          info: "#2196F3",
          success: "#4CAF50",
          warning: "#FB8C00"
        },
        variables: {
          "border-color": "#FFFFFF",
          "border-opacity": 0.12,
          "high-emphasis-opacity": 1,
          "medium-emphasis-opacity": 0.7,
          "disabled-opacity": 0.5,
          "idle-opacity": 0.1,
          "hover-opacity": 0.04,
          "focus-opacity": 0.12,
          "selected-opacity": 0.08,
          "activated-opacity": 0.12,
          "pressed-opacity": 0.16,
          "dragged-opacity": 0.08,
          "theme-kbd": "#212529",
          "theme-on-kbd": "#FFFFFF",
          "theme-code": "#343434",
          "theme-on-code": "#CCCCCC"
        }
      }
    }
  };
}
function Kv() {
  var a, l;
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : To();
  const n = To();
  if (!e) return {
    ...n,
    isDisabled: !0
  };
  const t = {};
  for (const [i, o] of Object.entries(e.themes ?? {})) {
    const u = o.dark || i === "dark" ? (a = n.themes) == null ? void 0 : a.dark : (l = n.themes) == null ? void 0 : l.light;
    t[i] = Qe(u, o);
  }
  return Qe(n, {
    ...e,
    themes: t
  });
}
function qv(e) {
  const n = Kv(e), t = W(n.defaultTheme), a = W(n.themes), l = b(() => {
    const d = {};
    for (const [f, v] of Object.entries(a.value)) {
      const m = d[f] = {
        ...v,
        colors: {
          ...v.colors
        }
      };
      if (n.variations)
        for (const y of n.variations.colors) {
          const g = m.colors[y];
          if (g)
            for (const h of ["lighten", "darken"]) {
              const k = h === "lighten" ? Ed : pd;
              for (const S of ct(n.variations[h], 1))
                m.colors[`${y}-${h}-${S}`] = Yr(k(ht(g), S));
            }
        }
      for (const y of Object.keys(m.colors)) {
        if (/^on-[a-z]/.test(y) || m.colors[`on-${y}`]) continue;
        const g = `on-${y}`, h = ht(m.colors[y]);
        m.colors[g] = qr(h);
      }
    }
    return d;
  }), i = b(() => l.value[t.value]), o = b(() => {
    var y;
    const d = [];
    (y = i.value) != null && y.dark && Qt(d, ":root", ["color-scheme: dark"]), Qt(d, ":root", Ao(i.value));
    for (const [g, h] of Object.entries(l.value))
      Qt(d, `.v-theme--${g}`, [`color-scheme: ${h.dark ? "dark" : "normal"}`, ...Ao(h)]);
    const f = [], v = [], m = new Set(Object.values(l.value).flatMap((g) => Object.keys(g.colors)));
    for (const g of m)
      /^on-[a-z]/.test(g) ? Qt(v, `.${g}`, [`color: rgb(var(--v-theme-${g})) !important`]) : (Qt(f, `.bg-${g}`, [`--v-theme-overlay-multiplier: var(--v-theme-${g}-overlay-multiplier)`, `background-color: rgb(var(--v-theme-${g})) !important`, `color: rgb(var(--v-theme-on-${g})) !important`]), Qt(v, `.text-${g}`, [`color: rgb(var(--v-theme-${g})) !important`]), Qt(v, `.border-${g}`, [`--v-border-color: var(--v-theme-${g})`]));
    return d.push(...f, ...v), d.map((g, h) => h === 0 ? g : `    ${g}`).join("");
  });
  function u() {
    return {
      style: [{
        children: o.value,
        id: "vuetify-theme-stylesheet",
        nonce: n.cspNonce || !1
      }]
    };
  }
  function s(d) {
    if (n.isDisabled) return;
    const f = d._context.provides.usehead;
    if (f)
      if (f.push) {
        const v = f.push(u);
        xe && X(o, () => {
          v.patch(u);
        });
      } else
        xe ? (f.addHeadObjs(b(u)), Ne(() => f.updateDOM())) : f.addHeadObjs(u());
    else {
      let m = function() {
        if (typeof document < "u" && !v) {
          const y = document.createElement("style");
          y.type = "text/css", y.id = "vuetify-theme-stylesheet", n.cspNonce && y.setAttribute("nonce", n.cspNonce), v = y, document.head.appendChild(v);
        }
        v && (v.innerHTML = o.value);
      }, v = xe ? document.getElementById("vuetify-theme-stylesheet") : null;
      xe ? X(o, m, {
        immediate: !0
      }) : m();
    }
  }
  const c = b(() => n.isDisabled ? void 0 : `v-theme--${t.value}`);
  return {
    install: s,
    isDisabled: n.isDisabled,
    name: t,
    themes: a,
    current: i,
    computedThemes: l,
    themeClasses: c,
    styles: o,
    global: {
      name: t,
      current: i
    }
  };
}
function we(e) {
  Fe("provideTheme");
  const n = ye(Qn, null);
  if (!n) throw new Error("Could not find Vuetify theme injection");
  const t = b(() => e.theme ?? n.name.value), a = b(() => n.themes.value[t.value]), l = b(() => n.isDisabled ? void 0 : `v-theme--${t.value}`), i = {
    ...n,
    name: t,
    current: a,
    themeClasses: l
  };
  return Ae(Qn, i), i;
}
function du() {
  Fe("useTheme");
  const e = ye(Qn, null);
  if (!e) throw new Error("Could not find Vuetify theme injection");
  return e;
}
function Qt(e, n, t) {
  e.push(`${n} {
`, ...t.map((a) => `  ${a};
`), `}
`);
}
function Ao(e) {
  const n = e.dark ? 2 : 1, t = e.dark ? 1 : 2, a = [];
  for (const [l, i] of Object.entries(e.colors)) {
    const o = ht(i);
    a.push(`--v-theme-${l}: ${o.r},${o.g},${o.b}`), l.startsWith("on-") || a.push(`--v-theme-${l}-overlay-multiplier: ${Dl(i) > 0.18 ? n : t}`);
  }
  for (const [l, i] of Object.entries(e.variables)) {
    const o = typeof i == "string" && i.startsWith("#") ? ht(i) : void 0, u = o ? `${o.r}, ${o.g}, ${o.b}` : void 0;
    a.push(`--v-${l}: ${u ?? i}`);
  }
  return a;
}
function wt(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "content";
  const t = Ta(), a = W();
  if (xe) {
    const l = new ResizeObserver((i) => {
      e == null || e(i, l), i.length && (n === "content" ? a.value = i[0].contentRect : a.value = i[0].target.getBoundingClientRect());
    });
    nt(() => {
      l.disconnect();
    }), X(() => t.el, (i, o) => {
      o && (l.unobserve(o), a.value = void 0), i && l.observe(i);
    }, {
      flush: "post"
    });
  }
  return {
    resizeRef: t,
    contentRect: Kl(a)
  };
}
const Jn = Symbol.for("vuetify:layout"), vu = Symbol.for("vuetify:layout-item"), Bo = 1e3, fu = M({
  overlaps: {
    type: Array,
    default: () => []
  },
  fullHeight: Boolean
}, "layout"), vn = M({
  name: {
    type: String
  },
  order: {
    type: [Number, String],
    default: 0
  },
  absolute: Boolean
}, "layout-item");
function mu() {
  const e = ye(Jn);
  if (!e) throw new Error("[Vuetify] Could not find injected layout");
  return {
    getLayoutItem: e.getLayoutItem,
    mainRect: e.mainRect,
    mainStyles: e.mainStyles
  };
}
function fn(e) {
  const n = ye(Jn);
  if (!n) throw new Error("[Vuetify] Could not find injected layout");
  const t = e.id ?? `layout-item-${qe()}`, a = Fe("useLayoutItem");
  Ae(vu, {
    id: t
  });
  const l = K(!1);
  _r(() => l.value = !0), zc(() => l.value = !1);
  const {
    layoutItemStyles: i,
    layoutItemScrimStyles: o
  } = n.register(a, {
    ...e,
    active: b(() => l.value ? !1 : e.active.value),
    id: t
  });
  return nt(() => n.unregister(t)), {
    layoutItemStyles: i,
    layoutRect: n.layoutRect,
    layoutItemScrimStyles: o
  };
}
const Xv = (e, n, t, a) => {
  let l = {
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  };
  const i = [{
    id: "",
    layer: {
      ...l
    }
  }];
  for (const o of e) {
    const u = n.get(o), s = t.get(o), c = a.get(o);
    if (!u || !s || !c) continue;
    const d = {
      ...l,
      [u.value]: parseInt(l[u.value], 10) + (c.value ? parseInt(s.value, 10) : 0)
    };
    i.push({
      id: o,
      layer: d
    }), l = d;
  }
  return i;
};
function gu(e) {
  const n = ye(Jn, null), t = b(() => n ? n.rootZIndex.value - 100 : Bo), a = W([]), l = it(/* @__PURE__ */ new Map()), i = it(/* @__PURE__ */ new Map()), o = it(/* @__PURE__ */ new Map()), u = it(/* @__PURE__ */ new Map()), s = it(/* @__PURE__ */ new Map()), {
    resizeRef: c,
    contentRect: d
  } = wt(), f = b(() => {
    const C = /* @__PURE__ */ new Map(), B = e.overlaps ?? [];
    for (const x of B.filter((w) => w.includes(":"))) {
      const [w, A] = x.split(":");
      if (!a.value.includes(w) || !a.value.includes(A)) continue;
      const _ = l.get(w), P = l.get(A), D = i.get(w), $ = i.get(A);
      !_ || !P || !D || !$ || (C.set(A, {
        position: _.value,
        amount: parseInt(D.value, 10)
      }), C.set(w, {
        position: P.value,
        amount: -parseInt($.value, 10)
      }));
    }
    return C;
  }), v = b(() => {
    const C = [...new Set([...o.values()].map((x) => x.value))].sort((x, w) => x - w), B = [];
    for (const x of C) {
      const w = a.value.filter((A) => {
        var _;
        return ((_ = o.get(A)) == null ? void 0 : _.value) === x;
      });
      B.push(...w);
    }
    return Xv(B, l, i, u);
  }), m = b(() => !Array.from(s.values()).some((C) => C.value)), y = b(() => v.value[v.value.length - 1].layer), g = b(() => ({
    "--v-layout-left": Z(y.value.left),
    "--v-layout-right": Z(y.value.right),
    "--v-layout-top": Z(y.value.top),
    "--v-layout-bottom": Z(y.value.bottom),
    ...m.value ? void 0 : {
      transition: "none"
    }
  })), h = b(() => v.value.slice(1).map((C, B) => {
    let {
      id: x
    } = C;
    const {
      layer: w
    } = v.value[B], A = i.get(x), _ = l.get(x);
    return {
      id: x,
      ...w,
      size: Number(A.value),
      position: _.value
    };
  })), k = (C) => h.value.find((B) => B.id === C), S = Fe("createLayout"), I = K(!1);
  Ke(() => {
    I.value = !0;
  }), Ae(Jn, {
    register: (C, B) => {
      let {
        id: x,
        order: w,
        position: A,
        layoutSize: _,
        elementSize: P,
        active: D,
        disableTransitions: $,
        absolute: R
      } = B;
      o.set(x, w), l.set(x, A), i.set(x, _), u.set(x, D), $ && s.set(x, $);
      const q = Pn(vu, S == null ? void 0 : S.vnode).indexOf(C);
      q > -1 ? a.value.splice(q, 0, x) : a.value.push(x);
      const z = b(() => h.value.findIndex((G) => G.id === x)), p = b(() => t.value + v.value.length * 2 - z.value * 2), E = b(() => {
        const G = A.value === "left" || A.value === "right", ne = A.value === "right", te = A.value === "bottom", ue = P.value ?? _.value, Y = ue === 0 ? "%" : "px", ae = {
          [A.value]: 0,
          zIndex: p.value,
          transform: `translate${G ? "X" : "Y"}(${(D.value ? 0 : -(ue === 0 ? 100 : ue)) * (ne || te ? -1 : 1)}${Y})`,
          position: R.value || t.value !== Bo ? "absolute" : "fixed",
          ...m.value ? void 0 : {
            transition: "none"
          }
        };
        if (!I.value) return ae;
        const oe = h.value[z.value];
        if (!oe) throw new Error(`[Vuetify] Could not find layout item "${x}"`);
        const Pe = f.value.get(x);
        return Pe && (oe[Pe.position] += Pe.amount), {
          ...ae,
          height: G ? `calc(100% - ${oe.top}px - ${oe.bottom}px)` : P.value ? `${P.value}px` : void 0,
          left: ne ? void 0 : `${oe.left}px`,
          right: ne ? `${oe.right}px` : void 0,
          top: A.value !== "bottom" ? `${oe.top}px` : void 0,
          bottom: A.value !== "top" ? `${oe.bottom}px` : void 0,
          width: G ? P.value ? `${P.value}px` : void 0 : `calc(100% - ${oe.left}px - ${oe.right}px)`
        };
      }), L = b(() => ({
        zIndex: p.value - 1
      }));
      return {
        layoutItemStyles: E,
        layoutItemScrimStyles: L,
        zIndex: p
      };
    },
    unregister: (C) => {
      o.delete(C), l.delete(C), i.delete(C), u.delete(C), s.delete(C), a.value = a.value.filter((B) => B !== C);
    },
    mainRect: y,
    mainStyles: g,
    getLayoutItem: k,
    items: h,
    layoutRect: d,
    rootZIndex: t
  });
  const T = b(() => ["v-layout", {
    "v-layout--full-height": e.fullHeight
  }]), V = b(() => ({
    zIndex: n ? t.value : void 0,
    position: n ? "relative" : void 0,
    overflow: n ? "hidden" : void 0
  }));
  return {
    layoutClasses: T,
    layoutStyles: V,
    getLayoutItem: k,
    items: h,
    layoutRect: d,
    layoutRef: c
  };
}
function Zv() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const {
    blueprint: n,
    ...t
  } = e, a = Qe(n, t), {
    aliases: l = {},
    components: i = {},
    directives: o = {}
  } = a, u = Ld(a.defaults), s = Rv(a.display, a.ssr), c = qv(a.theme), d = Gv(a.icons), f = Ud(a.locale), v = Fv(a.date, f), m = Hv(a.goTo, f);
  return {
    install: (g) => {
      for (const h in o)
        g.directive(h, o[h]);
      for (const h in i)
        g.component(h, i[h]);
      for (const h in l)
        g.component(h, vt({
          ...l[h],
          name: h,
          aliasName: l[h].name
        }));
      if (c.install(g), g.provide(Bn, u), g.provide(El, s), g.provide(Qn, c), g.provide(pl, d), g.provide(Dn, f), g.provide(iu, v.options), g.provide(wo, v.instance), g.provide(ru, m), xe && a.ssr)
        if (g.$nuxt)
          g.$nuxt.hook("app:suspense:resolve", () => {
            s.update();
          });
        else {
          const {
            mount: h
          } = g;
          g.mount = function() {
            const k = h(...arguments);
            return Se(() => s.update()), g.mount = h, k;
          };
        }
      qe.reset(), g.mixin({
        computed: {
          $vuetify() {
            return it({
              defaults: Vn.call(this, Bn),
              display: Vn.call(this, El),
              theme: Vn.call(this, Qn),
              icons: Vn.call(this, pl),
              locale: Vn.call(this, Dn),
              date: Vn.call(this, wo)
            });
          }
        }
      });
    },
    defaults: u,
    display: s,
    theme: c,
    icons: d,
    locale: f,
    date: v,
    goTo: m
  };
}
const Qv = "3.7.3";
Zv.version = Qv;
function Vn(e) {
  var a, l;
  const n = this.$, t = ((a = n.parent) == null ? void 0 : a.provides) ?? ((l = n.vnode.appContext) == null ? void 0 : l.provides);
  if (t && e in t)
    return t[e];
}
const Jv = M({
  ...ee(),
  ...fu({
    fullHeight: !0
  }),
  ...be()
}, "VApp"), Wb = O()({
  name: "VApp",
  props: Jv(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = we(e), {
      layoutClasses: l,
      getLayoutItem: i,
      items: o,
      layoutRef: u
    } = gu(e), {
      rtlClasses: s
    } = We();
    return H(() => {
      var c;
      return r("div", {
        ref: u,
        class: ["v-application", a.themeClasses.value, l.value, s.value, e.class],
        style: [e.style]
      }, [r("div", {
        class: "v-application__wrap"
      }, [(c = t.default) == null ? void 0 : c.call(t)])]);
    }), {
      getLayoutItem: i,
      items: o,
      theme: a
    };
  }
}), ge = M({
  tag: {
    type: String,
    default: "div"
  }
}, "tag"), hu = M({
  text: String,
  ...ee(),
  ...ge()
}, "VToolbarTitle"), yu = O()({
  name: "VToolbarTitle",
  props: hu(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return H(() => {
      const a = !!(t.default || t.text || e.text);
      return r(e.tag, {
        class: ["v-toolbar-title", e.class],
        style: e.style
      }, {
        default: () => {
          var l;
          return [a && r("div", {
            class: "v-toolbar-title__placeholder"
          }, [t.text ? t.text() : e.text, (l = t.default) == null ? void 0 : l.call(t)])];
        }
      });
    }), {};
  }
}), ef = M({
  disabled: Boolean,
  group: Boolean,
  hideOnLeave: Boolean,
  leaveAbsolute: Boolean,
  mode: String,
  origin: String
}, "transition");
function ft(e, n, t) {
  return O()({
    name: e,
    props: ef({
      mode: t,
      origin: n
    }),
    setup(a, l) {
      let {
        slots: i
      } = l;
      const o = {
        onBeforeEnter(u) {
          a.origin && (u.style.transformOrigin = a.origin);
        },
        onLeave(u) {
          if (a.leaveAbsolute) {
            const {
              offsetTop: s,
              offsetLeft: c,
              offsetWidth: d,
              offsetHeight: f
            } = u;
            u._transitionInitialStyles = {
              position: u.style.position,
              top: u.style.top,
              left: u.style.left,
              width: u.style.width,
              height: u.style.height
            }, u.style.position = "absolute", u.style.top = `${s}px`, u.style.left = `${c}px`, u.style.width = `${d}px`, u.style.height = `${f}px`;
          }
          a.hideOnLeave && u.style.setProperty("display", "none", "important");
        },
        onAfterLeave(u) {
          if (a.leaveAbsolute && (u != null && u._transitionInitialStyles)) {
            const {
              position: s,
              top: c,
              left: d,
              width: f,
              height: v
            } = u._transitionInitialStyles;
            delete u._transitionInitialStyles, u.style.position = s || "", u.style.top = c || "", u.style.left = d || "", u.style.width = f || "", u.style.height = v || "";
          }
        }
      };
      return () => {
        const u = a.group ? ql : Ht;
        return jt(u, {
          name: a.disabled ? "" : e,
          css: !a.disabled,
          ...a.group ? void 0 : {
            mode: a.mode
          },
          ...a.disabled ? {} : o
        }, i.default);
      };
    }
  });
}
function bu(e, n) {
  let t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "in-out";
  return O()({
    name: e,
    props: {
      mode: {
        type: String,
        default: t
      },
      disabled: Boolean,
      group: Boolean
    },
    setup(a, l) {
      let {
        slots: i
      } = l;
      const o = a.group ? ql : Ht;
      return () => jt(o, {
        name: a.disabled ? "" : e,
        css: !a.disabled,
        // mode: props.mode, // TODO: vuejs/vue-next#3104
        ...a.disabled ? {} : n
      }, i.default);
    }
  });
}
function ku() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  const t = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1) ? "width" : "height", a = Ir(`offset-${t}`);
  return {
    onBeforeEnter(o) {
      o._parent = o.parentNode, o._initialStyle = {
        transition: o.style.transition,
        overflow: o.style.overflow,
        [t]: o.style[t]
      };
    },
    onEnter(o) {
      const u = o._initialStyle;
      o.style.setProperty("transition", "none", "important"), o.style.overflow = "hidden";
      const s = `${o[a]}px`;
      o.style[t] = "0", o.offsetHeight, o.style.transition = u.transition, e && o._parent && o._parent.classList.add(e), requestAnimationFrame(() => {
        o.style[t] = s;
      });
    },
    onAfterEnter: i,
    onEnterCancelled: i,
    onLeave(o) {
      o._initialStyle = {
        transition: "",
        overflow: o.style.overflow,
        [t]: o.style[t]
      }, o.style.overflow = "hidden", o.style[t] = `${o[a]}px`, o.offsetHeight, requestAnimationFrame(() => o.style[t] = "0");
    },
    onAfterLeave: l,
    onLeaveCancelled: l
  };
  function l(o) {
    e && o._parent && o._parent.classList.remove(e), i(o);
  }
  function i(o) {
    const u = o._initialStyle[t];
    o.style.overflow = o._initialStyle.overflow, u != null && (o.style[t] = u), delete o._initialStyle;
  }
}
const tf = M({
  target: [Object, Array]
}, "v-dialog-transition"), ci = O()({
  name: "VDialogTransition",
  props: tf(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = {
      onBeforeEnter(l) {
        l.style.pointerEvents = "none", l.style.visibility = "hidden";
      },
      async onEnter(l, i) {
        var v;
        await new Promise((m) => requestAnimationFrame(m)), await new Promise((m) => requestAnimationFrame(m)), l.style.visibility = "";
        const {
          x: o,
          y: u,
          sx: s,
          sy: c,
          speed: d
        } = Mo(e.target, l), f = en(l, [{
          transform: `translate(${o}px, ${u}px) scale(${s}, ${c})`,
          opacity: 0
        }, {}], {
          duration: 225 * d,
          easing: Nd
        });
        (v = Do(l)) == null || v.forEach((m) => {
          en(m, [{
            opacity: 0
          }, {
            opacity: 0,
            offset: 0.33
          }, {}], {
            duration: 225 * 2 * d,
            easing: Xn
          });
        }), f.finished.then(() => i());
      },
      onAfterEnter(l) {
        l.style.removeProperty("pointer-events");
      },
      onBeforeLeave(l) {
        l.style.pointerEvents = "none";
      },
      async onLeave(l, i) {
        var v;
        await new Promise((m) => requestAnimationFrame(m));
        const {
          x: o,
          y: u,
          sx: s,
          sy: c,
          speed: d
        } = Mo(e.target, l);
        en(l, [{}, {
          transform: `translate(${o}px, ${u}px) scale(${s}, ${c})`,
          opacity: 0
        }], {
          duration: 125 * d,
          easing: Hd
        }).finished.then(() => i()), (v = Do(l)) == null || v.forEach((m) => {
          en(m, [{}, {
            opacity: 0,
            offset: 0.2
          }, {
            opacity: 0
          }], {
            duration: 125 * 2 * d,
            easing: Xn
          });
        });
      },
      onAfterLeave(l) {
        l.style.removeProperty("pointer-events");
      }
    };
    return () => e.target ? r(Ht, N({
      name: "dialog-transition"
    }, a, {
      css: !1
    }), t) : r(Ht, {
      name: "dialog-transition"
    }, t);
  }
});
function Do(e) {
  var t;
  const n = (t = e.querySelector(":scope > .v-card, :scope > .v-sheet, :scope > .v-list")) == null ? void 0 : t.children;
  return n && [...n];
}
function Mo(e, n) {
  const t = Or(e), a = ai(n), [l, i] = getComputedStyle(n).transformOrigin.split(" ").map((k) => parseFloat(k)), [o, u] = getComputedStyle(n).getPropertyValue("--v-overlay-anchor-origin").split(" ");
  let s = t.left + t.width / 2;
  o === "left" || u === "left" ? s -= t.width / 2 : (o === "right" || u === "right") && (s += t.width / 2);
  let c = t.top + t.height / 2;
  o === "top" || u === "top" ? c -= t.height / 2 : (o === "bottom" || u === "bottom") && (c += t.height / 2);
  const d = t.width / a.width, f = t.height / a.height, v = Math.max(1, d, f), m = d / v || 0, y = f / v || 0, g = a.width * a.height / (window.innerWidth * window.innerHeight), h = g > 0.12 ? Math.min(1.5, (g - 0.12) * 10 + 1) : 1;
  return {
    x: s - (l + a.left),
    y: c - (i + a.top),
    sx: m,
    sy: y,
    speed: h
  };
}
const jb = ft("fab-transition", "center center", "out-in"), Yb = ft("dialog-bottom-transition"), Gb = ft("dialog-top-transition"), Ma = ft("fade-transition"), Su = ft("scale-transition"), Ub = ft("scroll-x-transition"), Kb = ft("scroll-x-reverse-transition"), qb = ft("scroll-y-transition"), Xb = ft("scroll-y-reverse-transition"), Zb = ft("slide-x-transition"), Qb = ft("slide-x-reverse-transition"), wu = ft("slide-y-transition"), Jb = ft("slide-y-reverse-transition"), di = bu("expand-transition", ku()), xu = bu("expand-x-transition", ku("", !0)), nf = M({
  defaults: Object,
  disabled: Boolean,
  reset: [Number, String],
  root: [Boolean, String],
  scoped: Boolean
}, "VDefaultsProvider"), me = O(!1)({
  name: "VDefaultsProvider",
  props: nf(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      defaults: a,
      disabled: l,
      reset: i,
      root: o,
      scoped: u
    } = Wt(e);
    return De(a, {
      reset: i,
      root: o,
      scoped: u,
      disabled: l
    }), () => {
      var s;
      return (s = t.default) == null ? void 0 : s.call(t);
    };
  }
}), He = M({
  height: [Number, String],
  maxHeight: [Number, String],
  maxWidth: [Number, String],
  minHeight: [Number, String],
  minWidth: [Number, String],
  width: [Number, String]
}, "dimension");
function ze(e) {
  return {
    dimensionStyles: b(() => {
      const t = {}, a = Z(e.height), l = Z(e.maxHeight), i = Z(e.maxWidth), o = Z(e.minHeight), u = Z(e.minWidth), s = Z(e.width);
      return a != null && (t.height = a), l != null && (t.maxHeight = l), i != null && (t.maxWidth = i), o != null && (t.minHeight = o), u != null && (t.minWidth = u), s != null && (t.width = s), t;
    })
  };
}
function af(e) {
  return {
    aspectStyles: b(() => {
      const n = Number(e.aspectRatio);
      return n ? {
        paddingBottom: String(1 / n * 100) + "%"
      } : void 0;
    })
  };
}
const Vu = M({
  aspectRatio: [String, Number],
  contentClass: null,
  inline: Boolean,
  ...ee(),
  ...He()
}, "VResponsive"), Eo = O()({
  name: "VResponsive",
  props: Vu(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      aspectStyles: a
    } = af(e), {
      dimensionStyles: l
    } = ze(e);
    return H(() => {
      var i;
      return r("div", {
        class: ["v-responsive", {
          "v-responsive--inline": e.inline
        }, e.class],
        style: [l.value, e.style]
      }, [r("div", {
        class: "v-responsive__sizer",
        style: a.value
      }, null), (i = t.additional) == null ? void 0 : i.call(t), t.default && r("div", {
        class: ["v-responsive__content", e.contentClass]
      }, [t.default()])]);
    }), {};
  }
});
function vi(e) {
  return ti(() => {
    const n = [], t = {};
    if (e.value.background)
      if (Bl(e.value.background)) {
        if (t.backgroundColor = e.value.background, !e.value.text && Bd(e.value.background)) {
          const a = ht(e.value.background);
          if (a.a == null || a.a === 1) {
            const l = qr(a);
            t.color = l, t.caretColor = l;
          }
        }
      } else
        n.push(`bg-${e.value.background}`);
    return e.value.text && (Bl(e.value.text) ? (t.color = e.value.text, t.caretColor = e.value.text) : n.push(`text-${e.value.text}`)), {
      colorClasses: n,
      colorStyles: t
    };
  });
}
function Ue(e, n) {
  const t = b(() => ({
    text: _n(e) ? e.value : n ? e[n] : null
  })), {
    colorClasses: a,
    colorStyles: l
  } = vi(t);
  return {
    textColorClasses: a,
    textColorStyles: l
  };
}
function Ce(e, n) {
  const t = b(() => ({
    background: _n(e) ? e.value : n ? e[n] : null
  })), {
    colorClasses: a,
    colorStyles: l
  } = vi(t);
  return {
    backgroundColorClasses: a,
    backgroundColorStyles: l
  };
}
const Me = M({
  rounded: {
    type: [Boolean, Number, String],
    default: void 0
  },
  tile: Boolean
}, "rounded");
function Le(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : At();
  return {
    roundedClasses: b(() => {
      const a = _n(e) ? e.value : e.rounded, l = _n(e) ? e.value : e.tile, i = [];
      if (a === !0 || a === "")
        i.push(`${n}--rounded`);
      else if (typeof a == "string" || a === 0)
        for (const o of String(a).split(" "))
          i.push(`rounded-${o}`);
      else (l || a === !1) && i.push("rounded-0");
      return i;
    })
  };
}
const Vt = M({
  transition: {
    type: [Boolean, String, Object],
    default: "fade-transition",
    validator: (e) => e !== !0
  }
}, "transition"), Je = (e, n) => {
  let {
    slots: t
  } = n;
  const {
    transition: a,
    disabled: l,
    group: i,
    ...o
  } = e, {
    component: u = i ? ql : Ht,
    ...s
  } = typeof a == "object" ? a : {};
  return jt(u, N(typeof a == "string" ? {
    name: l ? "" : a
  } : s, typeof a == "string" ? {} : Object.fromEntries(Object.entries({
    disabled: l,
    group: i
  }).filter((c) => {
    let [d, f] = c;
    return f !== void 0;
  })), o), t);
};
function lf(e, n) {
  if (!Zl) return;
  const t = n.modifiers || {}, a = n.value, {
    handler: l,
    options: i
  } = typeof a == "object" ? a : {
    handler: a,
    options: {}
  }, o = new IntersectionObserver(function() {
    var f;
    let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], s = arguments.length > 1 ? arguments[1] : void 0;
    const c = (f = e._observe) == null ? void 0 : f[n.instance.$.uid];
    if (!c) return;
    const d = u.some((v) => v.isIntersecting);
    l && (!t.quiet || c.init) && (!t.once || d || c.init) && l(d, u, s), d && t.once ? Cu(e, n) : c.init = !0;
  }, i);
  e._observe = Object(e._observe), e._observe[n.instance.$.uid] = {
    init: !1,
    observer: o
  }, o.observe(e);
}
function Cu(e, n) {
  var a;
  const t = (a = e._observe) == null ? void 0 : a[n.instance.$.uid];
  t && (t.observer.unobserve(e), delete e._observe[n.instance.$.uid]);
}
const Xa = {
  mounted: lf,
  unmounted: Cu
}, Pu = M({
  absolute: Boolean,
  alt: String,
  cover: Boolean,
  color: String,
  draggable: {
    type: [Boolean, String],
    default: void 0
  },
  eager: Boolean,
  gradient: String,
  lazySrc: String,
  options: {
    type: Object,
    // For more information on types, navigate to:
    // https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
    default: () => ({
      root: void 0,
      rootMargin: void 0,
      threshold: void 0
    })
  },
  sizes: String,
  src: {
    type: [String, Object],
    default: ""
  },
  crossorigin: String,
  referrerpolicy: String,
  srcset: String,
  position: String,
  ...Vu(),
  ...ee(),
  ...Me(),
  ...Vt()
}, "VImg"), zt = O()({
  name: "VImg",
  directives: {
    intersect: Xa
  },
  props: Pu(),
  emits: {
    loadstart: (e) => !0,
    load: (e) => !0,
    error: (e) => !0
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    const {
      backgroundColorClasses: l,
      backgroundColorStyles: i
    } = Ce(F(e, "color")), {
      roundedClasses: o
    } = Le(e), u = Fe("VImg"), s = K(""), c = W(), d = K(e.eager ? "loading" : "idle"), f = K(), v = K(), m = b(() => e.src && typeof e.src == "object" ? {
      src: e.src.src,
      srcset: e.srcset || e.src.srcset,
      lazySrc: e.lazySrc || e.src.lazySrc,
      aspect: Number(e.aspectRatio || e.src.aspect || 0)
    } : {
      src: e.src,
      srcset: e.srcset,
      lazySrc: e.lazySrc,
      aspect: Number(e.aspectRatio || 0)
    }), y = b(() => m.value.aspect || f.value / v.value || 0);
    X(() => e.src, () => {
      g(d.value !== "idle");
    }), X(y, (P, D) => {
      !P && D && c.value && T(c.value);
    }), Xl(() => g());
    function g(P) {
      if (!(e.eager && P) && !(Zl && !P && !e.eager)) {
        if (d.value = "loading", m.value.lazySrc) {
          const D = new Image();
          D.src = m.value.lazySrc, T(D, null);
        }
        m.value.src && Se(() => {
          var D;
          t("loadstart", ((D = c.value) == null ? void 0 : D.currentSrc) || m.value.src), setTimeout(() => {
            var $;
            if (!u.isUnmounted)
              if (($ = c.value) != null && $.complete) {
                if (c.value.naturalWidth || k(), d.value === "error") return;
                y.value || T(c.value, null), d.value === "loading" && h();
              } else
                y.value || T(c.value), S();
          });
        });
      }
    }
    function h() {
      var P;
      u.isUnmounted || (S(), T(c.value), d.value = "loaded", t("load", ((P = c.value) == null ? void 0 : P.currentSrc) || m.value.src));
    }
    function k() {
      var P;
      u.isUnmounted || (d.value = "error", t("error", ((P = c.value) == null ? void 0 : P.currentSrc) || m.value.src));
    }
    function S() {
      const P = c.value;
      P && (s.value = P.currentSrc || P.src);
    }
    let I = -1;
    nt(() => {
      clearTimeout(I);
    });
    function T(P) {
      let D = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 100;
      const $ = () => {
        if (clearTimeout(I), u.isUnmounted) return;
        const {
          naturalHeight: R,
          naturalWidth: j
        } = P;
        R || j ? (f.value = j, v.value = R) : !P.complete && d.value === "loading" && D != null ? I = window.setTimeout($, D) : (P.currentSrc.endsWith(".svg") || P.currentSrc.startsWith("data:image/svg+xml")) && (f.value = 1, v.value = 1);
      };
      $();
    }
    const V = b(() => ({
      "v-img__img--cover": e.cover,
      "v-img__img--contain": !e.cover
    })), C = () => {
      var $;
      if (!m.value.src || d.value === "idle") return null;
      const P = r("img", {
        class: ["v-img__img", V.value],
        style: {
          objectPosition: e.position
        },
        src: m.value.src,
        srcset: m.value.srcset,
        alt: e.alt,
        crossorigin: e.crossorigin,
        referrerpolicy: e.referrerpolicy,
        draggable: e.draggable,
        sizes: e.sizes,
        ref: c,
        onLoad: h,
        onError: k
      }, null), D = ($ = a.sources) == null ? void 0 : $.call(a);
      return r(Je, {
        transition: e.transition,
        appear: !0
      }, {
        default: () => [$e(D ? r("picture", {
          class: "v-img__picture"
        }, [D, P]) : P, [[xt, d.value === "loaded"]])]
      });
    }, B = () => r(Je, {
      transition: e.transition
    }, {
      default: () => [m.value.lazySrc && d.value !== "loaded" && r("img", {
        class: ["v-img__img", "v-img__img--preload", V.value],
        style: {
          objectPosition: e.position
        },
        src: m.value.lazySrc,
        alt: e.alt,
        crossorigin: e.crossorigin,
        referrerpolicy: e.referrerpolicy,
        draggable: e.draggable
      }, null)]
    }), x = () => a.placeholder ? r(Je, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [(d.value === "loading" || d.value === "error" && !a.error) && r("div", {
        class: "v-img__placeholder"
      }, [a.placeholder()])]
    }) : null, w = () => a.error ? r(Je, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [d.value === "error" && r("div", {
        class: "v-img__error"
      }, [a.error()])]
    }) : null, A = () => e.gradient ? r("div", {
      class: "v-img__gradient",
      style: {
        backgroundImage: `linear-gradient(${e.gradient})`
      }
    }, null) : null, _ = K(!1);
    {
      const P = X(y, (D) => {
        D && (requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            _.value = !0;
          });
        }), P());
      });
    }
    return H(() => {
      const P = Eo.filterProps(e);
      return $e(r(Eo, N({
        class: ["v-img", {
          "v-img--absolute": e.absolute,
          "v-img--booting": !_.value
        }, l.value, o.value, e.class],
        style: [{
          width: Z(e.width === "auto" ? f.value : e.width)
        }, i.value, e.style]
      }, P, {
        aspectRatio: y.value,
        "aria-label": e.alt,
        role: e.alt ? "img" : void 0
      }), {
        additional: () => r(ie, null, [r(C, null, null), r(B, null, null), r(A, null, null), r(x, null, null), r(w, null, null)]),
        default: a.default
      }), [[dt("intersect"), {
        handler: g,
        options: e.options
      }, null, {
        once: !0
      }]]);
    }), {
      currentSrc: s,
      image: c,
      state: d,
      naturalWidth: f,
      naturalHeight: v
    };
  }
}), ut = M({
  border: [Boolean, Number, String]
}, "border");
function mt(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : At();
  return {
    borderClasses: b(() => {
      const a = _n(e) ? e.value : e.border, l = [];
      if (a === !0 || a === "")
        l.push(`${n}--border`);
      else if (typeof a == "string" || a === 0)
        for (const i of String(a).split(" "))
          l.push(`border-${i}`);
      return l;
    })
  };
}
const je = M({
  elevation: {
    type: [Number, String],
    validator(e) {
      const n = parseInt(e);
      return !isNaN(n) && n >= 0 && // Material Design has a maximum elevation of 24
      // https://material.io/design/environment/elevation.html#default-elevations
      n <= 24;
    }
  }
}, "elevation");
function Xe(e) {
  return {
    elevationClasses: b(() => {
      const t = _n(e) ? e.value : e.elevation, a = [];
      return t == null || a.push(`elevation-${t}`), a;
    })
  };
}
const of = [null, "prominent", "default", "comfortable", "compact"], Iu = M({
  absolute: Boolean,
  collapse: Boolean,
  color: String,
  density: {
    type: String,
    default: "default",
    validator: (e) => of.includes(e)
  },
  extended: Boolean,
  extensionHeight: {
    type: [Number, String],
    default: 48
  },
  flat: Boolean,
  floating: Boolean,
  height: {
    type: [Number, String],
    default: 64
  },
  image: String,
  title: String,
  ...ut(),
  ...ee(),
  ...je(),
  ...Me(),
  ...ge({
    tag: "header"
  }),
  ...be()
}, "VToolbar"), po = O()({
  name: "VToolbar",
  props: Iu(),
  setup(e, n) {
    var m;
    let {
      slots: t
    } = n;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: l
    } = Ce(F(e, "color")), {
      borderClasses: i
    } = mt(e), {
      elevationClasses: o
    } = Xe(e), {
      roundedClasses: u
    } = Le(e), {
      themeClasses: s
    } = we(e), {
      rtlClasses: c
    } = We(), d = K(!!(e.extended || (m = t.extension) != null && m.call(t))), f = b(() => parseInt(Number(e.height) + (e.density === "prominent" ? Number(e.height) : 0) - (e.density === "comfortable" ? 8 : 0) - (e.density === "compact" ? 16 : 0), 10)), v = b(() => d.value ? parseInt(Number(e.extensionHeight) + (e.density === "prominent" ? Number(e.extensionHeight) : 0) - (e.density === "comfortable" ? 4 : 0) - (e.density === "compact" ? 8 : 0), 10) : 0);
    return De({
      VBtn: {
        variant: "text"
      }
    }), H(() => {
      var k;
      const y = !!(e.title || t.title), g = !!(t.image || e.image), h = (k = t.extension) == null ? void 0 : k.call(t);
      return d.value = !!(e.extended || h), r(e.tag, {
        class: ["v-toolbar", {
          "v-toolbar--absolute": e.absolute,
          "v-toolbar--collapse": e.collapse,
          "v-toolbar--flat": e.flat,
          "v-toolbar--floating": e.floating,
          [`v-toolbar--density-${e.density}`]: !0
        }, a.value, i.value, o.value, u.value, s.value, c.value, e.class],
        style: [l.value, e.style]
      }, {
        default: () => [g && r("div", {
          key: "image",
          class: "v-toolbar__image"
        }, [t.image ? r(me, {
          key: "image-defaults",
          disabled: !e.image,
          defaults: {
            VImg: {
              cover: !0,
              src: e.image
            }
          }
        }, t.image) : r(zt, {
          key: "image-img",
          cover: !0,
          src: e.image
        }, null)]), r(me, {
          defaults: {
            VTabs: {
              height: Z(f.value)
            }
          }
        }, {
          default: () => {
            var S, I, T;
            return [r("div", {
              class: "v-toolbar__content",
              style: {
                height: Z(f.value)
              }
            }, [t.prepend && r("div", {
              class: "v-toolbar__prepend"
            }, [(S = t.prepend) == null ? void 0 : S.call(t)]), y && r(yu, {
              key: "title",
              text: e.title
            }, {
              text: t.title
            }), (I = t.default) == null ? void 0 : I.call(t), t.append && r("div", {
              class: "v-toolbar__append"
            }, [(T = t.append) == null ? void 0 : T.call(t)])])];
          }
        }), r(me, {
          defaults: {
            VTabs: {
              height: Z(v.value)
            }
          }
        }, {
          default: () => [r(di, null, {
            default: () => [d.value && r("div", {
              class: "v-toolbar__extension",
              style: {
                height: Z(v.value)
              }
            }, [h])]
          })]
        })]
      });
    }), {
      contentHeight: f,
      extensionHeight: v
    };
  }
}), rf = M({
  scrollTarget: {
    type: String
  },
  scrollThreshold: {
    type: [String, Number],
    default: 300
  }
}, "scroll");
function uf(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    canScroll: t
  } = n;
  let a = 0, l = 0;
  const i = W(null), o = K(0), u = K(0), s = K(0), c = K(!1), d = K(!1), f = b(() => Number(e.scrollThreshold)), v = b(() => pe((f.value - o.value) / f.value || 0)), m = () => {
    const y = i.value;
    if (!y || t && !t.value) return;
    a = o.value, o.value = "window" in y ? y.pageYOffset : y.scrollTop;
    const g = y instanceof Window ? document.documentElement.scrollHeight : y.scrollHeight;
    if (l !== g) {
      l = g;
      return;
    }
    d.value = o.value < a, s.value = Math.abs(o.value - f.value);
  };
  return X(d, () => {
    u.value = u.value || o.value;
  }), X(c, () => {
    u.value = 0;
  }), Ke(() => {
    X(() => e.scrollTarget, (y) => {
      var h;
      const g = y ? document.querySelector(y) : window;
      if (!g) {
        St(`Unable to locate element with identifier ${y}`);
        return;
      }
      g !== i.value && ((h = i.value) == null || h.removeEventListener("scroll", m), i.value = g, i.value.addEventListener("scroll", m, {
        passive: !0
      }));
    }, {
      immediate: !0
    });
  }), nt(() => {
    var y;
    (y = i.value) == null || y.removeEventListener("scroll", m);
  }), t && X(t, m, {
    immediate: !0
  }), {
    scrollThreshold: f,
    currentScroll: o,
    currentThreshold: s,
    isScrollActive: c,
    scrollRatio: v,
    // required only for testing
    // probably can be removed
    // later (2 chars chlng)
    isScrollingUp: d,
    savedScroll: u
  };
}
function mn() {
  const e = K(!1);
  return Ke(() => {
    window.requestAnimationFrame(() => {
      e.value = !0;
    });
  }), {
    ssrBootStyles: b(() => e.value ? void 0 : {
      transition: "none !important"
    }),
    isBooted: Kl(e)
  };
}
const sf = M({
  scrollBehavior: String,
  modelValue: {
    type: Boolean,
    default: !0
  },
  location: {
    type: String,
    default: "top",
    validator: (e) => ["top", "bottom"].includes(e)
  },
  ...Iu(),
  ...vn(),
  ...rf(),
  height: {
    type: [Number, String],
    default: 64
  }
}, "VAppBar"), ek = O()({
  name: "VAppBar",
  props: sf(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = W(), l = le(e, "modelValue"), i = b(() => {
      var I;
      const S = new Set(((I = e.scrollBehavior) == null ? void 0 : I.split(" ")) ?? []);
      return {
        hide: S.has("hide"),
        fullyHide: S.has("fully-hide"),
        inverted: S.has("inverted"),
        collapse: S.has("collapse"),
        elevate: S.has("elevate"),
        fadeImage: S.has("fade-image")
        // shrink: behavior.has('shrink'),
      };
    }), o = b(() => {
      const S = i.value;
      return S.hide || S.fullyHide || S.inverted || S.collapse || S.elevate || S.fadeImage || // behavior.shrink ||
      !l.value;
    }), {
      currentScroll: u,
      scrollThreshold: s,
      isScrollingUp: c,
      scrollRatio: d
    } = uf(e, {
      canScroll: o
    }), f = b(() => i.value.hide || i.value.fullyHide), v = b(() => e.collapse || i.value.collapse && (i.value.inverted ? d.value > 0 : d.value === 0)), m = b(() => e.flat || i.value.fullyHide && !l.value || i.value.elevate && (i.value.inverted ? u.value > 0 : u.value === 0)), y = b(() => i.value.fadeImage ? i.value.inverted ? 1 - d.value : d.value : void 0), g = b(() => {
      var T, V;
      if (i.value.hide && i.value.inverted) return 0;
      const S = ((T = a.value) == null ? void 0 : T.contentHeight) ?? 0, I = ((V = a.value) == null ? void 0 : V.extensionHeight) ?? 0;
      return f.value ? u.value < s.value || i.value.fullyHide ? S + I : S : S + I;
    });
    rt(b(() => !!e.scrollBehavior), () => {
      Ne(() => {
        f.value ? i.value.inverted ? l.value = u.value > s.value : l.value = c.value || u.value < s.value : l.value = !0;
      });
    });
    const {
      ssrBootStyles: h
    } = mn(), {
      layoutItemStyles: k
    } = fn({
      id: e.name,
      order: b(() => parseInt(e.order, 10)),
      position: F(e, "location"),
      layoutSize: g,
      elementSize: K(void 0),
      active: l,
      absolute: F(e, "absolute")
    });
    return H(() => {
      const S = po.filterProps(e);
      return r(po, N({
        ref: a,
        class: ["v-app-bar", {
          "v-app-bar--bottom": e.location === "bottom"
        }, e.class],
        style: [{
          ...k.value,
          "--v-toolbar-image-opacity": y.value,
          height: void 0,
          ...h.value
        }, e.style]
      }, S, {
        collapse: v.value,
        flat: m.value
      }), t);
    }), {};
  }
}), cf = [null, "default", "comfortable", "compact"], Ge = M({
  density: {
    type: String,
    default: "default",
    validator: (e) => cf.includes(e)
  }
}, "density");
function at(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : At();
  return {
    densityClasses: b(() => `${n}--density-${e.density}`)
  };
}
const df = ["elevated", "flat", "tonal", "outlined", "text", "plain"];
function Gt(e, n) {
  return r(ie, null, [e && r("span", {
    key: "overlay",
    class: `${n}__overlay`
  }, null), r("span", {
    key: "underlay",
    class: `${n}__underlay`
  }, null)]);
}
const kt = M({
  color: String,
  variant: {
    type: String,
    default: "elevated",
    validator: (e) => df.includes(e)
  }
}, "variant");
function gn(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : At();
  const t = b(() => {
    const {
      variant: i
    } = ot(e);
    return `${n}--variant-${i}`;
  }), {
    colorClasses: a,
    colorStyles: l
  } = vi(b(() => {
    const {
      variant: i,
      color: o
    } = ot(e);
    return {
      [["elevated", "flat"].includes(i) ? "background" : "text"]: o
    };
  }));
  return {
    colorClasses: a,
    colorStyles: l,
    variantClasses: t
  };
}
const _u = M({
  baseColor: String,
  divided: Boolean,
  ...ut(),
  ...ee(),
  ...Ge(),
  ...je(),
  ...Me(),
  ...ge(),
  ...be(),
  ...kt()
}, "VBtnGroup"), $o = O()({
  name: "VBtnGroup",
  props: _u(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      themeClasses: a
    } = we(e), {
      densityClasses: l
    } = at(e), {
      borderClasses: i
    } = mt(e), {
      elevationClasses: o
    } = Xe(e), {
      roundedClasses: u
    } = Le(e);
    De({
      VBtn: {
        height: "auto",
        baseColor: F(e, "baseColor"),
        color: F(e, "color"),
        density: F(e, "density"),
        flat: !0,
        variant: F(e, "variant")
      }
    }), H(() => r(e.tag, {
      class: ["v-btn-group", {
        "v-btn-group--divided": e.divided
      }, a.value, i.value, l.value, o.value, u.value, e.class],
      style: e.style
    }, t));
  }
}), hn = M({
  modelValue: {
    type: null,
    default: void 0
  },
  multiple: Boolean,
  mandatory: [Boolean, String],
  max: Number,
  selectedClass: String,
  disabled: Boolean
}, "group"), yn = M({
  value: null,
  disabled: Boolean,
  selectedClass: String
}, "group-item");
function bn(e, n) {
  let t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
  const a = Fe("useGroupItem");
  if (!a)
    throw new Error("[Vuetify] useGroupItem composable must be used inside a component setup function");
  const l = qe();
  Ae(Symbol.for(`${n.description}:id`), l);
  const i = ye(n, null);
  if (!i) {
    if (!t) return i;
    throw new Error(`[Vuetify] Could not find useGroup injection with symbol ${n.description}`);
  }
  const o = F(e, "value"), u = b(() => !!(i.disabled.value || e.disabled));
  i.register({
    id: l,
    value: o,
    disabled: u
  }, a), nt(() => {
    i.unregister(l);
  });
  const s = b(() => i.isSelected(l)), c = b(() => i.items.value[0].id === l), d = b(() => i.items.value[i.items.value.length - 1].id === l), f = b(() => s.value && [i.selectedClass.value, e.selectedClass]);
  return X(s, (v) => {
    a.emit("group:selected", {
      value: v
    });
  }, {
    flush: "sync"
  }), {
    id: l,
    isSelected: s,
    isFirst: c,
    isLast: d,
    toggle: () => i.select(l, !s.value),
    select: (v) => i.select(l, v),
    selectedClass: f,
    value: o,
    disabled: u,
    group: i
  };
}
function Ut(e, n) {
  let t = !1;
  const a = it([]), l = le(e, "modelValue", [], (v) => v == null ? [] : Tu(a, Be(v)), (v) => {
    const m = ff(a, v);
    return e.multiple ? m : m[0];
  }), i = Fe("useGroup");
  function o(v, m) {
    const y = v, g = Symbol.for(`${n.description}:id`), k = Pn(g, i == null ? void 0 : i.vnode).indexOf(m);
    ot(y.value) == null && (y.value = k, y.useIndexAsValue = !0), k > -1 ? a.splice(k, 0, y) : a.push(y);
  }
  function u(v) {
    if (t) return;
    s();
    const m = a.findIndex((y) => y.id === v);
    a.splice(m, 1);
  }
  function s() {
    const v = a.find((m) => !m.disabled);
    v && e.mandatory === "force" && !l.value.length && (l.value = [v.id]);
  }
  Ke(() => {
    s();
  }), nt(() => {
    t = !0;
  }), Wc(() => {
    for (let v = 0; v < a.length; v++)
      a[v].useIndexAsValue && (a[v].value = v);
  });
  function c(v, m) {
    const y = a.find((g) => g.id === v);
    if (!(m && (y != null && y.disabled)))
      if (e.multiple) {
        const g = l.value.slice(), h = g.findIndex((S) => S === v), k = ~h;
        if (m = m ?? !k, k && e.mandatory && g.length <= 1 || !k && e.max != null && g.length + 1 > e.max) return;
        h < 0 && m ? g.push(v) : h >= 0 && !m && g.splice(h, 1), l.value = g;
      } else {
        const g = l.value.includes(v);
        if (e.mandatory && g) return;
        l.value = m ?? !g ? [v] : [];
      }
  }
  function d(v) {
    if (e.multiple && St('This method is not supported when using "multiple" prop'), l.value.length) {
      const m = l.value[0], y = a.findIndex((k) => k.id === m);
      let g = (y + v) % a.length, h = a[g];
      for (; h.disabled && g !== y; )
        g = (g + v) % a.length, h = a[g];
      if (h.disabled) return;
      l.value = [a[g].id];
    } else {
      const m = a.find((y) => !y.disabled);
      m && (l.value = [m.id]);
    }
  }
  const f = {
    register: o,
    unregister: u,
    selected: l,
    select: c,
    disabled: F(e, "disabled"),
    prev: () => d(a.length - 1),
    next: () => d(1),
    isSelected: (v) => l.value.includes(v),
    selectedClass: b(() => e.selectedClass),
    items: b(() => a),
    getItemIndex: (v) => vf(a, v)
  };
  return Ae(n, f), f;
}
function vf(e, n) {
  const t = Tu(e, [n]);
  return t.length ? e.findIndex((a) => a.id === t[0]) : -1;
}
function Tu(e, n) {
  const t = [];
  return n.forEach((a) => {
    const l = e.find((o) => Tt(a, o.value)), i = e[a];
    (l == null ? void 0 : l.value) != null ? t.push(l.id) : i != null && t.push(i.id);
  }), t;
}
function ff(e, n) {
  const t = [];
  return n.forEach((a) => {
    const l = e.findIndex((i) => i.id === a);
    if (~l) {
      const i = e[l];
      t.push(i.value != null ? i.value : l);
    }
  }), t;
}
const fi = Symbol.for("vuetify:v-btn-toggle"), mf = M({
  ..._u(),
  ...hn()
}, "VBtnToggle"), tk = O()({
  name: "VBtnToggle",
  props: mf(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      isSelected: a,
      next: l,
      prev: i,
      select: o,
      selected: u
    } = Ut(e, fi);
    return H(() => {
      const s = $o.filterProps(e);
      return r($o, N({
        class: ["v-btn-toggle", e.class]
      }, s, {
        style: e.style
      }), {
        default: () => {
          var c;
          return [(c = t.default) == null ? void 0 : c.call(t, {
            isSelected: a,
            next: l,
            prev: i,
            select: o,
            selected: u
          })];
        }
      });
    }), {
      next: l,
      prev: i,
      select: o
    };
  }
}), gf = ["x-small", "small", "default", "large", "x-large"], Mt = M({
  size: {
    type: [String, Number],
    default: "default"
  }
}, "size");
function Rn(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : At();
  return ti(() => {
    let t, a;
    return _a(gf, e.size) ? t = `${n}--size-${e.size}` : e.size && (a = {
      width: Z(e.size),
      height: Z(e.size)
    }), {
      sizeClasses: t,
      sizeStyles: a
    };
  });
}
const hf = M({
  color: String,
  disabled: Boolean,
  start: Boolean,
  end: Boolean,
  icon: re,
  ...ee(),
  ...Mt(),
  ...ge({
    tag: "i"
  }),
  ...be()
}, "VIcon"), ke = O()({
  name: "VIcon",
  props: hf(),
  setup(e, n) {
    let {
      attrs: t,
      slots: a
    } = n;
    const l = W(), {
      themeClasses: i
    } = we(e), {
      iconData: o
    } = Uv(b(() => l.value || e.icon)), {
      sizeClasses: u
    } = Rn(e), {
      textColorClasses: s,
      textColorStyles: c
    } = Ue(F(e, "color"));
    return H(() => {
      var v, m;
      const d = (v = a.default) == null ? void 0 : v.call(a);
      d && (l.value = (m = Er(d).filter((y) => y.type === jc && y.children && typeof y.children == "string")[0]) == null ? void 0 : m.children);
      const f = !!(t.onClick || t.onClickOnce);
      return r(o.value.component, {
        tag: e.tag,
        icon: o.value.icon,
        class: ["v-icon", "notranslate", i.value, u.value, s.value, {
          "v-icon--clickable": f,
          "v-icon--disabled": e.disabled,
          "v-icon--start": e.start,
          "v-icon--end": e.end
        }, e.class],
        style: [u.value ? void 0 : {
          fontSize: Z(e.size),
          height: Z(e.size),
          width: Z(e.size)
        }, c.value, e.style],
        role: f ? "button" : void 0,
        "aria-hidden": !f,
        tabindex: f ? e.disabled ? -1 : 0 : void 0
      }, {
        default: () => [d]
      });
    }), {};
  }
});
function Za(e, n) {
  const t = W(), a = K(!1);
  if (Zl) {
    const l = new IntersectionObserver((i) => {
      a.value = !!i.find((o) => o.isIntersecting);
    }, n);
    nt(() => {
      l.disconnect();
    }), X(t, (i, o) => {
      o && (l.unobserve(o), a.value = !1), i && l.observe(i);
    }, {
      flush: "post"
    });
  }
  return {
    intersectionRef: t,
    isIntersecting: a
  };
}
const yf = M({
  bgColor: String,
  color: String,
  indeterminate: [Boolean, String],
  modelValue: {
    type: [Number, String],
    default: 0
  },
  rotate: {
    type: [Number, String],
    default: 0
  },
  width: {
    type: [Number, String],
    default: 4
  },
  ...ee(),
  ...Mt(),
  ...ge({
    tag: "div"
  }),
  ...be()
}, "VProgressCircular"), un = O()({
  name: "VProgressCircular",
  props: yf(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = 20, l = 2 * Math.PI * a, i = W(), {
      themeClasses: o
    } = we(e), {
      sizeClasses: u,
      sizeStyles: s
    } = Rn(e), {
      textColorClasses: c,
      textColorStyles: d
    } = Ue(F(e, "color")), {
      textColorClasses: f,
      textColorStyles: v
    } = Ue(F(e, "bgColor")), {
      intersectionRef: m,
      isIntersecting: y
    } = Za(), {
      resizeRef: g,
      contentRect: h
    } = wt(), k = b(() => Math.max(0, Math.min(100, parseFloat(e.modelValue)))), S = b(() => Number(e.width)), I = b(() => s.value ? Number(e.size) : h.value ? h.value.width : Math.max(S.value, 32)), T = b(() => a / (1 - S.value / I.value) * 2), V = b(() => S.value / I.value * T.value), C = b(() => Z((100 - k.value) / 100 * l));
    return Ne(() => {
      m.value = i.value, g.value = i.value;
    }), H(() => r(e.tag, {
      ref: i,
      class: ["v-progress-circular", {
        "v-progress-circular--indeterminate": !!e.indeterminate,
        "v-progress-circular--visible": y.value,
        "v-progress-circular--disable-shrink": e.indeterminate === "disable-shrink"
      }, o.value, u.value, c.value, e.class],
      style: [s.value, d.value, e.style],
      role: "progressbar",
      "aria-valuemin": "0",
      "aria-valuemax": "100",
      "aria-valuenow": e.indeterminate ? void 0 : k.value
    }, {
      default: () => [r("svg", {
        style: {
          transform: `rotate(calc(-90deg + ${Number(e.rotate)}deg))`
        },
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: `0 0 ${T.value} ${T.value}`
      }, [r("circle", {
        class: ["v-progress-circular__underlay", f.value],
        style: v.value,
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: a,
        "stroke-width": V.value,
        "stroke-dasharray": l,
        "stroke-dashoffset": 0
      }, null), r("circle", {
        class: "v-progress-circular__overlay",
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: a,
        "stroke-width": V.value,
        "stroke-dasharray": l,
        "stroke-dashoffset": C.value
      }, null)]), t.default && r("div", {
        class: "v-progress-circular__content"
      }, [t.default({
        value: k.value
      })])]
    })), {};
  }
}), Fo = {
  center: "center",
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left"
}, Lt = M({
  location: String
}, "location");
function kn(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, t = arguments.length > 2 ? arguments[2] : void 0;
  const {
    isRtl: a
  } = We();
  return {
    locationStyles: b(() => {
      if (!e.location) return {};
      const {
        side: i,
        align: o
      } = Tl(e.location.split(" ").length > 1 ? e.location : `${e.location} center`, a.value);
      function u(c) {
        return t ? t(c) : 0;
      }
      const s = {};
      return i !== "center" && (n ? s[Fo[i]] = `calc(100% - ${u(i)}px)` : s[i] = 0), o !== "center" ? n ? s[Fo[o]] = `calc(100% - ${u(o)}px)` : s[o] = 0 : (i === "center" ? s.top = s.left = "50%" : s[{
        top: "left",
        bottom: "left",
        left: "top",
        right: "top"
      }[i]] = "50%", s.transform = {
        top: "translateX(-50%)",
        bottom: "translateX(-50%)",
        left: "translateY(-50%)",
        right: "translateY(-50%)",
        center: "translate(-50%, -50%)"
      }[i]), s;
    })
  };
}
const bf = M({
  absolute: Boolean,
  active: {
    type: Boolean,
    default: !0
  },
  bgColor: String,
  bgOpacity: [Number, String],
  bufferValue: {
    type: [Number, String],
    default: 0
  },
  bufferColor: String,
  bufferOpacity: [Number, String],
  clickable: Boolean,
  color: String,
  height: {
    type: [Number, String],
    default: 4
  },
  indeterminate: Boolean,
  max: {
    type: [Number, String],
    default: 100
  },
  modelValue: {
    type: [Number, String],
    default: 0
  },
  opacity: [Number, String],
  reverse: Boolean,
  stream: Boolean,
  striped: Boolean,
  roundedBar: Boolean,
  ...ee(),
  ...Lt({
    location: "top"
  }),
  ...Me(),
  ...ge(),
  ...be()
}, "VProgressLinear"), mi = O()({
  name: "VProgressLinear",
  props: bf(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    var _;
    let {
      slots: t
    } = n;
    const a = le(e, "modelValue"), {
      isRtl: l,
      rtlClasses: i
    } = We(), {
      themeClasses: o
    } = we(e), {
      locationStyles: u
    } = kn(e), {
      textColorClasses: s,
      textColorStyles: c
    } = Ue(e, "color"), {
      backgroundColorClasses: d,
      backgroundColorStyles: f
    } = Ce(b(() => e.bgColor || e.color)), {
      backgroundColorClasses: v,
      backgroundColorStyles: m
    } = Ce(b(() => e.bufferColor || e.bgColor || e.color)), {
      backgroundColorClasses: y,
      backgroundColorStyles: g
    } = Ce(e, "color"), {
      roundedClasses: h
    } = Le(e), {
      intersectionRef: k,
      isIntersecting: S
    } = Za(), I = b(() => parseFloat(e.max)), T = b(() => parseFloat(e.height)), V = b(() => pe(parseFloat(e.bufferValue) / I.value * 100, 0, 100)), C = b(() => pe(parseFloat(a.value) / I.value * 100, 0, 100)), B = b(() => l.value !== e.reverse), x = b(() => e.indeterminate ? "fade-transition" : "slide-x-transition"), w = xe && ((_ = window.matchMedia) == null ? void 0 : _.call(window, "(forced-colors: active)").matches);
    function A(P) {
      if (!k.value) return;
      const {
        left: D,
        right: $,
        width: R
      } = k.value.getBoundingClientRect(), j = B.value ? R - P.clientX + ($ - R) : P.clientX - D;
      a.value = Math.round(j / R * I.value);
    }
    return H(() => r(e.tag, {
      ref: k,
      class: ["v-progress-linear", {
        "v-progress-linear--absolute": e.absolute,
        "v-progress-linear--active": e.active && S.value,
        "v-progress-linear--reverse": B.value,
        "v-progress-linear--rounded": e.rounded,
        "v-progress-linear--rounded-bar": e.roundedBar,
        "v-progress-linear--striped": e.striped
      }, h.value, o.value, i.value, e.class],
      style: [{
        bottom: e.location === "bottom" ? 0 : void 0,
        top: e.location === "top" ? 0 : void 0,
        height: e.active ? Z(T.value) : 0,
        "--v-progress-linear-height": Z(T.value),
        ...e.absolute ? u.value : {}
      }, e.style],
      role: "progressbar",
      "aria-hidden": e.active ? "false" : "true",
      "aria-valuemin": "0",
      "aria-valuemax": e.max,
      "aria-valuenow": e.indeterminate ? void 0 : C.value,
      onClick: e.clickable && A
    }, {
      default: () => [e.stream && r("div", {
        key: "stream",
        class: ["v-progress-linear__stream", s.value],
        style: {
          ...c.value,
          [B.value ? "left" : "right"]: Z(-T.value),
          borderTop: `${Z(T.value / 2)} dotted`,
          opacity: parseFloat(e.bufferOpacity),
          top: `calc(50% - ${Z(T.value / 4)})`,
          width: Z(100 - V.value, "%"),
          "--v-progress-linear-stream-to": Z(T.value * (B.value ? 1 : -1))
        }
      }, null), r("div", {
        class: ["v-progress-linear__background", w ? void 0 : d.value],
        style: [f.value, {
          opacity: parseFloat(e.bgOpacity),
          width: e.stream ? 0 : void 0
        }]
      }, null), r("div", {
        class: ["v-progress-linear__buffer", w ? void 0 : v.value],
        style: [m.value, {
          opacity: parseFloat(e.bufferOpacity),
          width: Z(V.value, "%")
        }]
      }, null), r(Ht, {
        name: x.value
      }, {
        default: () => [e.indeterminate ? r("div", {
          class: "v-progress-linear__indeterminate"
        }, [["long", "short"].map((P) => r("div", {
          key: P,
          class: ["v-progress-linear__indeterminate", P, w ? void 0 : y.value],
          style: g.value
        }, null))]) : r("div", {
          class: ["v-progress-linear__determinate", w ? void 0 : y.value],
          style: [g.value, {
            width: Z(C.value, "%")
          }]
        }, null)]
      }), t.default && r("div", {
        class: "v-progress-linear__content"
      }, [t.default({
        value: C.value,
        buffer: V.value
      })])]
    })), {};
  }
}), Qa = M({
  loading: [Boolean, String]
}, "loader");
function oa(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : At();
  return {
    loaderClasses: b(() => ({
      [`${n}--loading`]: e.loading
    }))
  };
}
function ra(e, n) {
  var a;
  let {
    slots: t
  } = n;
  return r("div", {
    class: `${e.name}__loader`
  }, [((a = t.default) == null ? void 0 : a.call(t, {
    color: e.color,
    isActive: e.active
  })) || r(mi, {
    absolute: e.absolute,
    active: e.active,
    color: e.color,
    height: "2",
    indeterminate: !0
  }, null)]);
}
const kf = ["static", "relative", "fixed", "absolute", "sticky"], Nn = M({
  position: {
    type: String,
    validator: (
      /* istanbul ignore next */
      (e) => kf.includes(e)
    )
  }
}, "position");
function Hn(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : At();
  return {
    positionClasses: b(() => e.position ? `${n}--${e.position}` : void 0)
  };
}
function Sf() {
  const e = Fe("useRoute");
  return b(() => {
    var n;
    return (n = e == null ? void 0 : e.proxy) == null ? void 0 : n.$route;
  });
}
function Au() {
  var e, n;
  return (n = (e = Fe("useRouter")) == null ? void 0 : e.proxy) == null ? void 0 : n.$router;
}
function zn(e, n) {
  var f, v;
  const t = Yc("RouterLink"), a = b(() => !!(e.href || e.to)), l = b(() => (a == null ? void 0 : a.value) || to(n, "click") || to(e, "click"));
  if (typeof t == "string" || !("useLink" in t)) {
    const m = F(e, "href");
    return {
      isLink: a,
      isClickable: l,
      href: m,
      linkProps: it({
        href: m
      })
    };
  }
  const i = b(() => ({
    ...e,
    to: F(() => e.to || "")
  })), o = t.useLink(i.value), u = b(() => e.to ? o : void 0), s = Sf(), c = b(() => {
    var m, y, g;
    return u.value ? e.exact ? s.value ? ((g = u.value.isExactActive) == null ? void 0 : g.value) && Tt(u.value.route.value.query, s.value.query) : ((y = u.value.isExactActive) == null ? void 0 : y.value) ?? !1 : ((m = u.value.isActive) == null ? void 0 : m.value) ?? !1 : !1;
  }), d = b(() => {
    var m;
    return e.to ? (m = u.value) == null ? void 0 : m.route.value.href : e.href;
  });
  return {
    isLink: a,
    isClickable: l,
    isActive: c,
    route: (f = u.value) == null ? void 0 : f.route,
    navigate: (v = u.value) == null ? void 0 : v.navigate,
    href: d,
    linkProps: it({
      href: d,
      "aria-current": b(() => c.value ? "page" : void 0)
    })
  };
}
const ua = M({
  href: String,
  replace: Boolean,
  to: [String, Object],
  exact: Boolean
}, "router");
let bl = !1;
function wf(e, n) {
  let t = !1, a, l;
  xe && (Se(() => {
    window.addEventListener("popstate", i), a = e == null ? void 0 : e.beforeEach((o, u, s) => {
      bl ? t ? n(s) : s() : setTimeout(() => t ? n(s) : s()), bl = !0;
    }), l = e == null ? void 0 : e.afterEach(() => {
      bl = !1;
    });
  }), tt(() => {
    window.removeEventListener("popstate", i), a == null || a(), l == null || l();
  }));
  function i(o) {
    var u;
    (u = o.state) != null && u.replaced || (t = !0, setTimeout(() => t = !1));
  }
}
function xf(e, n) {
  X(() => {
    var t;
    return (t = e.isActive) == null ? void 0 : t.value;
  }, (t) => {
    e.isLink.value && t && n && Se(() => {
      n(!0);
    });
  }, {
    immediate: !0
  });
}
const $l = Symbol("rippleStop"), Vf = 80;
function Lo(e, n) {
  e.style.transform = n, e.style.webkitTransform = n;
}
function Fl(e) {
  return e.constructor.name === "TouchEvent";
}
function Bu(e) {
  return e.constructor.name === "KeyboardEvent";
}
const Cf = function(e, n) {
  var f;
  let t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, a = 0, l = 0;
  if (!Bu(e)) {
    const v = n.getBoundingClientRect(), m = Fl(e) ? e.touches[e.touches.length - 1] : e;
    a = m.clientX - v.left, l = m.clientY - v.top;
  }
  let i = 0, o = 0.3;
  (f = n._ripple) != null && f.circle ? (o = 0.15, i = n.clientWidth / 2, i = t.center ? i : i + Math.sqrt((a - i) ** 2 + (l - i) ** 2) / 4) : i = Math.sqrt(n.clientWidth ** 2 + n.clientHeight ** 2) / 2;
  const u = `${(n.clientWidth - i * 2) / 2}px`, s = `${(n.clientHeight - i * 2) / 2}px`, c = t.center ? u : `${a - i}px`, d = t.center ? s : `${l - i}px`;
  return {
    radius: i,
    scale: o,
    x: c,
    y: d,
    centerX: u,
    centerY: s
  };
}, Ea = {
  /* eslint-disable max-statements */
  show(e, n) {
    var m;
    let t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    if (!((m = n == null ? void 0 : n._ripple) != null && m.enabled))
      return;
    const a = document.createElement("span"), l = document.createElement("span");
    a.appendChild(l), a.className = "v-ripple__container", t.class && (a.className += ` ${t.class}`);
    const {
      radius: i,
      scale: o,
      x: u,
      y: s,
      centerX: c,
      centerY: d
    } = Cf(e, n, t), f = `${i * 2}px`;
    l.className = "v-ripple__animation", l.style.width = f, l.style.height = f, n.appendChild(a);
    const v = window.getComputedStyle(n);
    v && v.position === "static" && (n.style.position = "relative", n.dataset.previousPosition = "static"), l.classList.add("v-ripple__animation--enter"), l.classList.add("v-ripple__animation--visible"), Lo(l, `translate(${u}, ${s}) scale3d(${o},${o},${o})`), l.dataset.activated = String(performance.now()), setTimeout(() => {
      l.classList.remove("v-ripple__animation--enter"), l.classList.add("v-ripple__animation--in"), Lo(l, `translate(${c}, ${d}) scale3d(1,1,1)`);
    }, 0);
  },
  hide(e) {
    var i;
    if (!((i = e == null ? void 0 : e._ripple) != null && i.enabled)) return;
    const n = e.getElementsByClassName("v-ripple__animation");
    if (n.length === 0) return;
    const t = n[n.length - 1];
    if (t.dataset.isHiding) return;
    t.dataset.isHiding = "true";
    const a = performance.now() - Number(t.dataset.activated), l = Math.max(250 - a, 0);
    setTimeout(() => {
      t.classList.remove("v-ripple__animation--in"), t.classList.add("v-ripple__animation--out"), setTimeout(() => {
        var u;
        e.getElementsByClassName("v-ripple__animation").length === 1 && e.dataset.previousPosition && (e.style.position = e.dataset.previousPosition, delete e.dataset.previousPosition), ((u = t.parentNode) == null ? void 0 : u.parentNode) === e && e.removeChild(t.parentNode);
      }, 300);
    }, l);
  }
};
function Du(e) {
  return typeof e > "u" || !!e;
}
function ea(e) {
  const n = {}, t = e.currentTarget;
  if (!(!(t != null && t._ripple) || t._ripple.touched || e[$l])) {
    if (e[$l] = !0, Fl(e))
      t._ripple.touched = !0, t._ripple.isTouch = !0;
    else if (t._ripple.isTouch) return;
    if (n.center = t._ripple.centered || Bu(e), t._ripple.class && (n.class = t._ripple.class), Fl(e)) {
      if (t._ripple.showTimerCommit) return;
      t._ripple.showTimerCommit = () => {
        Ea.show(e, t, n);
      }, t._ripple.showTimer = window.setTimeout(() => {
        var a;
        (a = t == null ? void 0 : t._ripple) != null && a.showTimerCommit && (t._ripple.showTimerCommit(), t._ripple.showTimerCommit = null);
      }, Vf);
    } else
      Ea.show(e, t, n);
  }
}
function Oo(e) {
  e[$l] = !0;
}
function st(e) {
  const n = e.currentTarget;
  if (n != null && n._ripple) {
    if (window.clearTimeout(n._ripple.showTimer), e.type === "touchend" && n._ripple.showTimerCommit) {
      n._ripple.showTimerCommit(), n._ripple.showTimerCommit = null, n._ripple.showTimer = window.setTimeout(() => {
        st(e);
      });
      return;
    }
    window.setTimeout(() => {
      n._ripple && (n._ripple.touched = !1);
    }), Ea.hide(n);
  }
}
function Mu(e) {
  const n = e.currentTarget;
  n != null && n._ripple && (n._ripple.showTimerCommit && (n._ripple.showTimerCommit = null), window.clearTimeout(n._ripple.showTimer));
}
let ta = !1;
function Eu(e) {
  !ta && (e.keyCode === Zi.enter || e.keyCode === Zi.space) && (ta = !0, ea(e));
}
function pu(e) {
  ta = !1, st(e);
}
function $u(e) {
  ta && (ta = !1, st(e));
}
function Fu(e, n, t) {
  const {
    value: a,
    modifiers: l
  } = n, i = Du(a);
  if (i || Ea.hide(e), e._ripple = e._ripple ?? {}, e._ripple.enabled = i, e._ripple.centered = l.center, e._ripple.circle = l.circle, Ql(a) && a.class && (e._ripple.class = a.class), i && !t) {
    if (l.stop) {
      e.addEventListener("touchstart", Oo, {
        passive: !0
      }), e.addEventListener("mousedown", Oo);
      return;
    }
    e.addEventListener("touchstart", ea, {
      passive: !0
    }), e.addEventListener("touchend", st, {
      passive: !0
    }), e.addEventListener("touchmove", Mu, {
      passive: !0
    }), e.addEventListener("touchcancel", st), e.addEventListener("mousedown", ea), e.addEventListener("mouseup", st), e.addEventListener("mouseleave", st), e.addEventListener("keydown", Eu), e.addEventListener("keyup", pu), e.addEventListener("blur", $u), e.addEventListener("dragstart", st, {
      passive: !0
    });
  } else !i && t && Lu(e);
}
function Lu(e) {
  e.removeEventListener("mousedown", ea), e.removeEventListener("touchstart", ea), e.removeEventListener("touchend", st), e.removeEventListener("touchmove", Mu), e.removeEventListener("touchcancel", st), e.removeEventListener("mouseup", st), e.removeEventListener("mouseleave", st), e.removeEventListener("keydown", Eu), e.removeEventListener("keyup", pu), e.removeEventListener("dragstart", st), e.removeEventListener("blur", $u);
}
function Pf(e, n) {
  Fu(e, n, !1);
}
function If(e) {
  delete e._ripple, Lu(e);
}
function _f(e, n) {
  if (n.value === n.oldValue)
    return;
  const t = Du(n.oldValue);
  Fu(e, n, t);
}
const Kt = {
  mounted: Pf,
  unmounted: If,
  updated: _f
}, Ja = M({
  active: {
    type: Boolean,
    default: void 0
  },
  activeColor: String,
  baseColor: String,
  symbol: {
    type: null,
    default: fi
  },
  flat: Boolean,
  icon: [Boolean, String, Function, Object],
  prependIcon: re,
  appendIcon: re,
  block: Boolean,
  readonly: Boolean,
  slim: Boolean,
  stacked: Boolean,
  ripple: {
    type: [Boolean, Object],
    default: !0
  },
  text: String,
  ...ut(),
  ...ee(),
  ...Ge(),
  ...He(),
  ...je(),
  ...yn(),
  ...Qa(),
  ...Lt(),
  ...Nn(),
  ...Me(),
  ...ua(),
  ...Mt(),
  ...ge({
    tag: "button"
  }),
  ...be(),
  ...kt({
    variant: "elevated"
  })
}, "VBtn"), he = O()({
  name: "VBtn",
  props: Ja(),
  emits: {
    "group:selected": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      slots: a
    } = n;
    const {
      themeClasses: l
    } = we(e), {
      borderClasses: i
    } = mt(e), {
      densityClasses: o
    } = at(e), {
      dimensionStyles: u
    } = ze(e), {
      elevationClasses: s
    } = Xe(e), {
      loaderClasses: c
    } = oa(e), {
      locationStyles: d
    } = kn(e), {
      positionClasses: f
    } = Hn(e), {
      roundedClasses: v
    } = Le(e), {
      sizeClasses: m,
      sizeStyles: y
    } = Rn(e), g = bn(e, e.symbol, !1), h = zn(e, t), k = b(() => {
      var _;
      return e.active !== void 0 ? e.active : h.isLink.value ? (_ = h.isActive) == null ? void 0 : _.value : g == null ? void 0 : g.isSelected.value;
    }), S = b(() => k.value ? e.activeColor ?? e.color : e.color), I = b(() => {
      var P, D;
      return {
        color: (g == null ? void 0 : g.isSelected.value) && (!h.isLink.value || ((P = h.isActive) == null ? void 0 : P.value)) || !g || ((D = h.isActive) == null ? void 0 : D.value) ? S.value ?? e.baseColor : e.baseColor,
        variant: e.variant
      };
    }), {
      colorClasses: T,
      colorStyles: V,
      variantClasses: C
    } = gn(I), B = b(() => (g == null ? void 0 : g.disabled.value) || e.disabled), x = b(() => e.variant === "elevated" && !(e.disabled || e.flat || e.border)), w = b(() => {
      if (!(e.value === void 0 || typeof e.value == "symbol"))
        return Object(e.value) === e.value ? JSON.stringify(e.value, null, 0) : e.value;
    });
    function A(_) {
      var P;
      B.value || h.isLink.value && (_.metaKey || _.ctrlKey || _.shiftKey || _.button !== 0 || t.target === "_blank") || ((P = h.navigate) == null || P.call(h, _), g == null || g.toggle());
    }
    return xf(h, g == null ? void 0 : g.select), H(() => {
      const _ = h.isLink.value ? "a" : e.tag, P = !!(e.prependIcon || a.prepend), D = !!(e.appendIcon || a.append), $ = !!(e.icon && e.icon !== !0);
      return $e(r(_, N({
        type: _ === "a" ? void 0 : "button",
        class: ["v-btn", g == null ? void 0 : g.selectedClass.value, {
          "v-btn--active": k.value,
          "v-btn--block": e.block,
          "v-btn--disabled": B.value,
          "v-btn--elevated": x.value,
          "v-btn--flat": e.flat,
          "v-btn--icon": !!e.icon,
          "v-btn--loading": e.loading,
          "v-btn--readonly": e.readonly,
          "v-btn--slim": e.slim,
          "v-btn--stacked": e.stacked
        }, l.value, i.value, T.value, o.value, s.value, c.value, f.value, v.value, m.value, C.value, e.class],
        style: [V.value, u.value, d.value, y.value, e.style],
        "aria-busy": e.loading ? !0 : void 0,
        disabled: B.value || void 0,
        tabindex: e.loading || e.readonly ? -1 : void 0,
        onClick: A,
        value: w.value
      }, h.linkProps), {
        default: () => {
          var R;
          return [Gt(!0, "v-btn"), !e.icon && P && r("span", {
            key: "prepend",
            class: "v-btn__prepend"
          }, [a.prepend ? r(me, {
            key: "prepend-defaults",
            disabled: !e.prependIcon,
            defaults: {
              VIcon: {
                icon: e.prependIcon
              }
            }
          }, a.prepend) : r(ke, {
            key: "prepend-icon",
            icon: e.prependIcon
          }, null)]), r("span", {
            class: "v-btn__content",
            "data-no-activator": ""
          }, [!a.default && $ ? r(ke, {
            key: "content-icon",
            icon: e.icon
          }, null) : r(me, {
            key: "content-defaults",
            disabled: !$,
            defaults: {
              VIcon: {
                icon: e.icon
              }
            }
          }, {
            default: () => {
              var j;
              return [((j = a.default) == null ? void 0 : j.call(a)) ?? e.text];
            }
          })]), !e.icon && D && r("span", {
            key: "append",
            class: "v-btn__append"
          }, [a.append ? r(me, {
            key: "append-defaults",
            disabled: !e.appendIcon,
            defaults: {
              VIcon: {
                icon: e.appendIcon
              }
            }
          }, a.append) : r(ke, {
            key: "append-icon",
            icon: e.appendIcon
          }, null)]), !!e.loading && r("span", {
            key: "loader",
            class: "v-btn__loader"
          }, [((R = a.loader) == null ? void 0 : R.call(a)) ?? r(un, {
            color: typeof e.loading == "boolean" ? void 0 : e.loading,
            indeterminate: !0,
            width: "2"
          }, null)])];
        }
      }), [[Kt, !B.value && e.ripple, "", {
        center: !!e.icon
      }]]);
    }), {
      group: g
    };
  }
}), Tf = M({
  ...Ja({
    icon: "$menu",
    variant: "text"
  })
}, "VAppBarNavIcon"), nk = O()({
  name: "VAppBarNavIcon",
  props: Tf(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return H(() => r(he, N(e, {
      class: ["v-app-bar-nav-icon"]
    }), t)), {};
  }
}), ak = O()({
  name: "VAppBarTitle",
  props: hu(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return H(() => r(yu, N(e, {
      class: "v-app-bar-title"
    }), t)), {};
  }
}), Af = Bt("v-alert-title"), Bf = ["success", "info", "warning", "error"], Df = M({
  border: {
    type: [Boolean, String],
    validator: (e) => typeof e == "boolean" || ["top", "end", "bottom", "start"].includes(e)
  },
  borderColor: String,
  closable: Boolean,
  closeIcon: {
    type: re,
    default: "$close"
  },
  closeLabel: {
    type: String,
    default: "$vuetify.close"
  },
  icon: {
    type: [Boolean, String, Function, Object],
    default: null
  },
  modelValue: {
    type: Boolean,
    default: !0
  },
  prominent: Boolean,
  title: String,
  text: String,
  type: {
    type: String,
    validator: (e) => Bf.includes(e)
  },
  ...ee(),
  ...Ge(),
  ...He(),
  ...je(),
  ...Lt(),
  ...Nn(),
  ...Me(),
  ...ge(),
  ...be(),
  ...kt({
    variant: "flat"
  })
}, "VAlert"), lk = O()({
  name: "VAlert",
  props: Df(),
  emits: {
    "click:close": (e) => !0,
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    const l = le(e, "modelValue"), i = b(() => {
      if (e.icon !== !1)
        return e.type ? e.icon ?? `$${e.type}` : e.icon;
    }), o = b(() => ({
      color: e.color ?? e.type,
      variant: e.variant
    })), {
      themeClasses: u
    } = we(e), {
      colorClasses: s,
      colorStyles: c,
      variantClasses: d
    } = gn(o), {
      densityClasses: f
    } = at(e), {
      dimensionStyles: v
    } = ze(e), {
      elevationClasses: m
    } = Xe(e), {
      locationStyles: y
    } = kn(e), {
      positionClasses: g
    } = Hn(e), {
      roundedClasses: h
    } = Le(e), {
      textColorClasses: k,
      textColorStyles: S
    } = Ue(F(e, "borderColor")), {
      t: I
    } = Te(), T = b(() => ({
      "aria-label": I(e.closeLabel),
      onClick(V) {
        l.value = !1, t("click:close", V);
      }
    }));
    return () => {
      const V = !!(a.prepend || i.value), C = !!(a.title || e.title), B = !!(a.close || e.closable);
      return l.value && r(e.tag, {
        class: ["v-alert", e.border && {
          "v-alert--border": !!e.border,
          [`v-alert--border-${e.border === !0 ? "start" : e.border}`]: !0
        }, {
          "v-alert--prominent": e.prominent
        }, u.value, s.value, f.value, m.value, g.value, h.value, d.value, e.class],
        style: [c.value, v.value, y.value, e.style],
        role: "alert"
      }, {
        default: () => {
          var x, w;
          return [Gt(!1, "v-alert"), e.border && r("div", {
            key: "border",
            class: ["v-alert__border", k.value],
            style: S.value
          }, null), V && r("div", {
            key: "prepend",
            class: "v-alert__prepend"
          }, [a.prepend ? r(me, {
            key: "prepend-defaults",
            disabled: !i.value,
            defaults: {
              VIcon: {
                density: e.density,
                icon: i.value,
                size: e.prominent ? 44 : 28
              }
            }
          }, a.prepend) : r(ke, {
            key: "prepend-icon",
            density: e.density,
            icon: i.value,
            size: e.prominent ? 44 : 28
          }, null)]), r("div", {
            class: "v-alert__content"
          }, [C && r(Af, {
            key: "title"
          }, {
            default: () => {
              var A;
              return [((A = a.title) == null ? void 0 : A.call(a)) ?? e.title];
            }
          }), ((x = a.text) == null ? void 0 : x.call(a)) ?? e.text, (w = a.default) == null ? void 0 : w.call(a)]), a.append && r("div", {
            key: "append",
            class: "v-alert__append"
          }, [a.append()]), B && r("div", {
            key: "close",
            class: "v-alert__close"
          }, [a.close ? r(me, {
            key: "close-defaults",
            defaults: {
              VBtn: {
                icon: e.closeIcon,
                size: "x-small",
                variant: "text"
              }
            }
          }, {
            default: () => {
              var A;
              return [(A = a.close) == null ? void 0 : A.call(a, {
                props: T.value
              })];
            }
          }) : r(he, N({
            key: "close-btn",
            icon: e.closeIcon,
            size: "x-small",
            variant: "text"
          }, T.value), null)])];
        }
      });
    };
  }
}), Mf = M({
  start: Boolean,
  end: Boolean,
  icon: re,
  image: String,
  text: String,
  ...ut(),
  ...ee(),
  ...Ge(),
  ...Me(),
  ...Mt(),
  ...ge(),
  ...be(),
  ...kt({
    variant: "flat"
  })
}, "VAvatar"), yt = O()({
  name: "VAvatar",
  props: Mf(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      themeClasses: a
    } = we(e), {
      borderClasses: l
    } = mt(e), {
      colorClasses: i,
      colorStyles: o,
      variantClasses: u
    } = gn(e), {
      densityClasses: s
    } = at(e), {
      roundedClasses: c
    } = Le(e), {
      sizeClasses: d,
      sizeStyles: f
    } = Rn(e);
    return H(() => r(e.tag, {
      class: ["v-avatar", {
        "v-avatar--start": e.start,
        "v-avatar--end": e.end
      }, a.value, l.value, i.value, s.value, c.value, d.value, u.value, e.class],
      style: [o.value, f.value, e.style]
    }, {
      default: () => [t.default ? r(me, {
        key: "content-defaults",
        defaults: {
          VImg: {
            cover: !0,
            src: e.image
          },
          VIcon: {
            icon: e.icon
          }
        }
      }, {
        default: () => [t.default()]
      }) : e.image ? r(zt, {
        key: "image",
        src: e.image,
        alt: "",
        cover: !0
      }, null) : e.icon ? r(ke, {
        key: "icon",
        icon: e.icon
      }, null) : e.text, Gt(!1, "v-avatar")]
    })), {};
  }
}), Ef = M({
  text: String,
  onClick: Ye(),
  ...ee(),
  ...be()
}, "VLabel"), sa = O()({
  name: "VLabel",
  props: Ef(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return H(() => {
      var a;
      return r("label", {
        class: ["v-label", {
          "v-label--clickable": !!e.onClick
        }, e.class],
        style: e.style,
        onClick: e.onClick
      }, [e.text, (a = t.default) == null ? void 0 : a.call(t)]);
    }), {};
  }
}), Ou = Symbol.for("vuetify:selection-control-group"), gi = M({
  color: String,
  disabled: {
    type: Boolean,
    default: null
  },
  defaultsTarget: String,
  error: Boolean,
  id: String,
  inline: Boolean,
  falseIcon: re,
  trueIcon: re,
  ripple: {
    type: [Boolean, Object],
    default: !0
  },
  multiple: {
    type: Boolean,
    default: null
  },
  name: String,
  readonly: {
    type: Boolean,
    default: null
  },
  modelValue: null,
  type: String,
  valueComparator: {
    type: Function,
    default: Tt
  },
  ...ee(),
  ...Ge(),
  ...be()
}, "SelectionControlGroup"), pf = M({
  ...gi({
    defaultsTarget: "VSelectionControl"
  })
}, "VSelectionControlGroup"), $f = O()({
  name: "VSelectionControlGroup",
  props: pf(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = le(e, "modelValue"), l = qe(), i = b(() => e.id || `v-selection-control-group-${l}`), o = b(() => e.name || i.value), u = /* @__PURE__ */ new Set();
    return Ae(Ou, {
      modelValue: a,
      forceUpdate: () => {
        u.forEach((s) => s());
      },
      onForceUpdate: (s) => {
        u.add(s), tt(() => {
          u.delete(s);
        });
      }
    }), De({
      [e.defaultsTarget]: {
        color: F(e, "color"),
        disabled: F(e, "disabled"),
        density: F(e, "density"),
        error: F(e, "error"),
        inline: F(e, "inline"),
        modelValue: a,
        multiple: b(() => !!e.multiple || e.multiple == null && Array.isArray(a.value)),
        name: o,
        falseIcon: F(e, "falseIcon"),
        trueIcon: F(e, "trueIcon"),
        readonly: F(e, "readonly"),
        ripple: F(e, "ripple"),
        type: F(e, "type"),
        valueComparator: F(e, "valueComparator")
      }
    }), H(() => {
      var s;
      return r("div", {
        class: ["v-selection-control-group", {
          "v-selection-control-group--inline": e.inline
        }, e.class],
        style: e.style,
        role: e.type === "radio" ? "radiogroup" : void 0
      }, [(s = t.default) == null ? void 0 : s.call(t)]);
    }), {};
  }
}), el = M({
  label: String,
  baseColor: String,
  trueValue: null,
  falseValue: null,
  value: null,
  ...ee(),
  ...gi()
}, "VSelectionControl");
function Ff(e) {
  const n = ye(Ou, void 0), {
    densityClasses: t
  } = at(e), a = le(e, "modelValue"), l = b(() => e.trueValue !== void 0 ? e.trueValue : e.value !== void 0 ? e.value : !0), i = b(() => e.falseValue !== void 0 ? e.falseValue : !1), o = b(() => !!e.multiple || e.multiple == null && Array.isArray(a.value)), u = b({
    get() {
      const m = n ? n.modelValue.value : a.value;
      return o.value ? Be(m).some((y) => e.valueComparator(y, l.value)) : e.valueComparator(m, l.value);
    },
    set(m) {
      if (e.readonly) return;
      const y = m ? l.value : i.value;
      let g = y;
      o.value && (g = m ? [...Be(a.value), y] : Be(a.value).filter((h) => !e.valueComparator(h, l.value))), n ? n.modelValue.value = g : a.value = g;
    }
  }), {
    textColorClasses: s,
    textColorStyles: c
  } = Ue(b(() => {
    if (!(e.error || e.disabled))
      return u.value ? e.color : e.baseColor;
  })), {
    backgroundColorClasses: d,
    backgroundColorStyles: f
  } = Ce(b(() => u.value && !e.error && !e.disabled ? e.color : e.baseColor)), v = b(() => u.value ? e.trueIcon : e.falseIcon);
  return {
    group: n,
    densityClasses: t,
    trueValue: l,
    falseValue: i,
    model: u,
    textColorClasses: s,
    textColorStyles: c,
    backgroundColorClasses: d,
    backgroundColorStyles: f,
    icon: v
  };
}
const sn = O()({
  name: "VSelectionControl",
  directives: {
    Ripple: Kt
  },
  inheritAttrs: !1,
  props: el(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      slots: a
    } = n;
    const {
      group: l,
      densityClasses: i,
      icon: o,
      model: u,
      textColorClasses: s,
      textColorStyles: c,
      backgroundColorClasses: d,
      backgroundColorStyles: f,
      trueValue: v
    } = Ff(e), m = qe(), y = K(!1), g = K(!1), h = W(), k = b(() => e.id || `input-${m}`), S = b(() => !e.disabled && !e.readonly);
    l == null || l.onForceUpdate(() => {
      h.value && (h.value.checked = u.value);
    });
    function I(B) {
      S.value && (y.value = !0, Tn(B.target, ":focus-visible") !== !1 && (g.value = !0));
    }
    function T() {
      y.value = !1, g.value = !1;
    }
    function V(B) {
      B.stopPropagation();
    }
    function C(B) {
      if (!S.value) {
        h.value && (h.value.checked = u.value);
        return;
      }
      e.readonly && l && Se(() => l.forceUpdate()), u.value = B.target.checked;
    }
    return H(() => {
      var _, P;
      const B = a.label ? a.label({
        label: e.label,
        props: {
          for: k.value
        }
      }) : e.label, [x, w] = Yt(t), A = r("input", N({
        ref: h,
        checked: u.value,
        disabled: !!e.disabled,
        id: k.value,
        onBlur: T,
        onFocus: I,
        onInput: C,
        "aria-disabled": !!e.disabled,
        "aria-label": e.label,
        type: e.type,
        value: v.value,
        name: e.name,
        "aria-checked": e.type === "checkbox" ? u.value : void 0
      }, w), null);
      return r("div", N({
        class: ["v-selection-control", {
          "v-selection-control--dirty": u.value,
          "v-selection-control--disabled": e.disabled,
          "v-selection-control--error": e.error,
          "v-selection-control--focused": y.value,
          "v-selection-control--focus-visible": g.value,
          "v-selection-control--inline": e.inline
        }, i.value, e.class]
      }, x, {
        style: e.style
      }), [r("div", {
        class: ["v-selection-control__wrapper", s.value],
        style: c.value
      }, [(_ = a.default) == null ? void 0 : _.call(a, {
        backgroundColorClasses: d,
        backgroundColorStyles: f
      }), $e(r("div", {
        class: ["v-selection-control__input"]
      }, [((P = a.input) == null ? void 0 : P.call(a, {
        model: u,
        textColorClasses: s,
        textColorStyles: c,
        backgroundColorClasses: d,
        backgroundColorStyles: f,
        inputNode: A,
        icon: o.value,
        props: {
          onFocus: I,
          onBlur: T,
          id: k.value
        }
      })) ?? r(ie, null, [o.value && r(ke, {
        key: "icon",
        icon: o.value
      }, null), A])]), [[dt("ripple"), e.ripple && [!e.disabled && !e.readonly, null, ["center", "circle"]]]])]), B && r(sa, {
        for: k.value,
        onClick: V
      }, {
        default: () => [B]
      })]);
    }), {
      isFocused: y,
      input: h
    };
  }
}), Ru = M({
  indeterminate: Boolean,
  indeterminateIcon: {
    type: re,
    default: "$checkboxIndeterminate"
  },
  ...el({
    falseIcon: "$checkboxOff",
    trueIcon: "$checkboxOn"
  })
}, "VCheckboxBtn"), $t = O()({
  name: "VCheckboxBtn",
  props: Ru(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:indeterminate": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = le(e, "indeterminate"), l = le(e, "modelValue");
    function i(s) {
      a.value && (a.value = !1);
    }
    const o = b(() => a.value ? e.indeterminateIcon : e.falseIcon), u = b(() => a.value ? e.indeterminateIcon : e.trueIcon);
    return H(() => {
      const s = Ve(sn.filterProps(e), ["modelValue"]);
      return r(sn, N(s, {
        modelValue: l.value,
        "onUpdate:modelValue": [(c) => l.value = c, i],
        class: ["v-checkbox-btn", e.class],
        style: e.style,
        type: "checkbox",
        falseIcon: o.value,
        trueIcon: u.value,
        "aria-checked": a.value ? "mixed" : void 0
      }), t);
    }), {};
  }
});
function Nu(e) {
  const {
    t: n
  } = Te();
  function t(a) {
    let {
      name: l
    } = a;
    const i = {
      prepend: "prependAction",
      prependInner: "prependAction",
      append: "appendAction",
      appendInner: "appendAction",
      clear: "clear"
    }[l], o = e[`onClick:${l}`], u = o && i ? n(`$vuetify.input.${i}`, e.label ?? "") : void 0;
    return r(ke, {
      icon: e[`${l}Icon`],
      "aria-label": u,
      onClick: o
    }, null);
  }
  return {
    InputIcon: t
  };
}
const Lf = M({
  active: Boolean,
  color: String,
  messages: {
    type: [Array, String],
    default: () => []
  },
  ...ee(),
  ...Vt({
    transition: {
      component: wu,
      leaveAbsolute: !0,
      group: !0
    }
  })
}, "VMessages"), Of = O()({
  name: "VMessages",
  props: Lf(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = b(() => Be(e.messages)), {
      textColorClasses: l,
      textColorStyles: i
    } = Ue(b(() => e.color));
    return H(() => r(Je, {
      transition: e.transition,
      tag: "div",
      class: ["v-messages", l.value, e.class],
      style: [i.value, e.style],
      role: "alert",
      "aria-live": "polite"
    }, {
      default: () => [e.active && a.value.map((o, u) => r("div", {
        class: "v-messages__message",
        key: `${u}-${a.value}`
      }, [t.message ? t.message({
        message: o
      }) : o]))]
    })), {};
  }
}), Wn = M({
  focused: Boolean,
  "onUpdate:focused": Ye()
}, "focus");
function Et(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : At();
  const t = le(e, "focused"), a = b(() => ({
    [`${n}--focused`]: t.value
  }));
  function l() {
    t.value = !0;
  }
  function i() {
    t.value = !1;
  }
  return {
    focusClasses: a,
    isFocused: t,
    focus: l,
    blur: i
  };
}
const Hu = Symbol.for("vuetify:form"), Rf = M({
  disabled: Boolean,
  fastFail: Boolean,
  readonly: Boolean,
  modelValue: {
    type: Boolean,
    default: null
  },
  validateOn: {
    type: String,
    default: "input"
  }
}, "form");
function Nf(e) {
  const n = le(e, "modelValue"), t = b(() => e.disabled), a = b(() => e.readonly), l = K(!1), i = W([]), o = W([]);
  async function u() {
    const d = [];
    let f = !0;
    o.value = [], l.value = !0;
    for (const v of i.value) {
      const m = await v.validate();
      if (m.length > 0 && (f = !1, d.push({
        id: v.id,
        errorMessages: m
      })), !f && e.fastFail) break;
    }
    return o.value = d, l.value = !1, {
      valid: f,
      errors: o.value
    };
  }
  function s() {
    i.value.forEach((d) => d.reset());
  }
  function c() {
    i.value.forEach((d) => d.resetValidation());
  }
  return X(i, () => {
    let d = 0, f = 0;
    const v = [];
    for (const m of i.value)
      m.isValid === !1 ? (f++, v.push({
        id: m.id,
        errorMessages: m.errorMessages
      })) : m.isValid === !0 && d++;
    o.value = v, n.value = f > 0 ? !1 : d === i.value.length ? !0 : null;
  }, {
    deep: !0,
    flush: "post"
  }), Ae(Hu, {
    register: (d) => {
      let {
        id: f,
        vm: v,
        validate: m,
        reset: y,
        resetValidation: g
      } = d;
      i.value.some((h) => h.id === f) && St(`Duplicate input name "${f}"`), i.value.push({
        id: f,
        validate: m,
        reset: y,
        resetValidation: g,
        vm: Gc(v),
        isValid: null,
        errorMessages: []
      });
    },
    unregister: (d) => {
      i.value = i.value.filter((f) => f.id !== d);
    },
    update: (d, f, v) => {
      const m = i.value.find((y) => y.id === d);
      m && (m.isValid = f, m.errorMessages = v);
    },
    isDisabled: t,
    isReadonly: a,
    isValidating: l,
    isValid: n,
    items: i,
    validateOn: F(e, "validateOn")
  }), {
    errors: o,
    isDisabled: t,
    isReadonly: a,
    isValidating: l,
    isValid: n,
    items: i,
    validate: u,
    reset: s,
    resetValidation: c
  };
}
function ca() {
  return ye(Hu, null);
}
const zu = M({
  disabled: {
    type: Boolean,
    default: null
  },
  error: Boolean,
  errorMessages: {
    type: [Array, String],
    default: () => []
  },
  maxErrors: {
    type: [Number, String],
    default: 1
  },
  name: String,
  label: String,
  readonly: {
    type: Boolean,
    default: null
  },
  rules: {
    type: Array,
    default: () => []
  },
  modelValue: null,
  validateOn: String,
  validationValue: null,
  ...Wn()
}, "validation");
function Wu(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : At(), t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : qe();
  const a = le(e, "modelValue"), l = b(() => e.validationValue === void 0 ? a.value : e.validationValue), i = ca(), o = W([]), u = K(!0), s = b(() => !!(Be(a.value === "" ? null : a.value).length || Be(l.value === "" ? null : l.value).length)), c = b(() => !!(e.disabled ?? (i == null ? void 0 : i.isDisabled.value))), d = b(() => !!(e.readonly ?? (i == null ? void 0 : i.isReadonly.value))), f = b(() => {
    var V;
    return (V = e.errorMessages) != null && V.length ? Be(e.errorMessages).concat(o.value).slice(0, Math.max(0, +e.maxErrors)) : o.value;
  }), v = b(() => {
    let V = (e.validateOn ?? (i == null ? void 0 : i.validateOn.value)) || "input";
    V === "lazy" && (V = "input lazy"), V === "eager" && (V = "input eager");
    const C = new Set((V == null ? void 0 : V.split(" ")) ?? []);
    return {
      input: C.has("input"),
      blur: C.has("blur") || C.has("input") || C.has("invalid-input"),
      invalidInput: C.has("invalid-input"),
      lazy: C.has("lazy"),
      eager: C.has("eager")
    };
  }), m = b(() => {
    var V;
    return e.error || (V = e.errorMessages) != null && V.length ? !1 : e.rules.length ? u.value ? o.value.length || v.value.lazy ? null : !0 : !o.value.length : !0;
  }), y = K(!1), g = b(() => ({
    [`${n}--error`]: m.value === !1,
    [`${n}--dirty`]: s.value,
    [`${n}--disabled`]: c.value,
    [`${n}--readonly`]: d.value
  })), h = Fe("validation"), k = b(() => e.name ?? ot(t));
  Xl(() => {
    i == null || i.register({
      id: k.value,
      vm: h,
      validate: T,
      reset: S,
      resetValidation: I
    });
  }), nt(() => {
    i == null || i.unregister(k.value);
  }), Ke(async () => {
    v.value.lazy || await T(!v.value.eager), i == null || i.update(k.value, m.value, f.value);
  }), rt(() => v.value.input || v.value.invalidInput && m.value === !1, () => {
    X(l, () => {
      if (l.value != null)
        T();
      else if (e.focused) {
        const V = X(() => e.focused, (C) => {
          C || T(), V();
        });
      }
    });
  }), rt(() => v.value.blur, () => {
    X(() => e.focused, (V) => {
      V || T();
    });
  }), X([m, f], () => {
    i == null || i.update(k.value, m.value, f.value);
  });
  async function S() {
    a.value = null, await Se(), await I();
  }
  async function I() {
    u.value = !0, v.value.lazy ? o.value = [] : await T(!v.value.eager);
  }
  async function T() {
    let V = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
    const C = [];
    y.value = !0;
    for (const B of e.rules) {
      if (C.length >= +(e.maxErrors ?? 1))
        break;
      const w = await (typeof B == "function" ? B : () => B)(l.value);
      if (w !== !0) {
        if (w !== !1 && typeof w != "string") {
          console.warn(`${w} is not a valid value. Rule functions must return boolean true or a string.`);
          continue;
        }
        C.push(w || "");
      }
    }
    return o.value = C, y.value = !1, u.value = V, o.value;
  }
  return {
    errorMessages: f,
    isDirty: s,
    isDisabled: c,
    isReadonly: d,
    isPristine: u,
    isValid: m,
    isValidating: y,
    reset: S,
    resetValidation: I,
    validate: T,
    validationClasses: g
  };
}
const Ot = M({
  id: String,
  appendIcon: re,
  centerAffix: {
    type: Boolean,
    default: !0
  },
  prependIcon: re,
  hideDetails: [Boolean, String],
  hideSpinButtons: Boolean,
  hint: String,
  persistentHint: Boolean,
  messages: {
    type: [Array, String],
    default: () => []
  },
  direction: {
    type: String,
    default: "horizontal",
    validator: (e) => ["horizontal", "vertical"].includes(e)
  },
  "onClick:prepend": Ye(),
  "onClick:append": Ye(),
  ...ee(),
  ...Ge(),
  ...za(He(), ["maxWidth", "minWidth", "width"]),
  ...be(),
  ...zu()
}, "VInput"), et = O()({
  name: "VInput",
  props: {
    ...Ot()
  },
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      slots: a,
      emit: l
    } = n;
    const {
      densityClasses: i
    } = at(e), {
      dimensionStyles: o
    } = ze(e), {
      themeClasses: u
    } = we(e), {
      rtlClasses: s
    } = We(), {
      InputIcon: c
    } = Nu(e), d = qe(), f = b(() => e.id || `input-${d}`), v = b(() => `${f.value}-messages`), {
      errorMessages: m,
      isDirty: y,
      isDisabled: g,
      isReadonly: h,
      isPristine: k,
      isValid: S,
      isValidating: I,
      reset: T,
      resetValidation: V,
      validate: C,
      validationClasses: B
    } = Wu(e, "v-input", f), x = b(() => ({
      id: f,
      messagesId: v,
      isDirty: y,
      isDisabled: g,
      isReadonly: h,
      isPristine: k,
      isValid: S,
      isValidating: I,
      reset: T,
      resetValidation: V,
      validate: C
    })), w = b(() => {
      var A;
      return (A = e.errorMessages) != null && A.length || !k.value && m.value.length ? m.value : e.hint && (e.persistentHint || e.focused) ? e.hint : e.messages;
    });
    return H(() => {
      var $, R, j, q;
      const A = !!(a.prepend || e.prependIcon), _ = !!(a.append || e.appendIcon), P = w.value.length > 0, D = !e.hideDetails || e.hideDetails === "auto" && (P || !!a.details);
      return r("div", {
        class: ["v-input", `v-input--${e.direction}`, {
          "v-input--center-affix": e.centerAffix,
          "v-input--hide-spin-buttons": e.hideSpinButtons
        }, i.value, u.value, s.value, B.value, e.class],
        style: [o.value, e.style]
      }, [A && r("div", {
        key: "prepend",
        class: "v-input__prepend"
      }, [($ = a.prepend) == null ? void 0 : $.call(a, x.value), e.prependIcon && r(c, {
        key: "prepend-icon",
        name: "prepend"
      }, null)]), a.default && r("div", {
        class: "v-input__control"
      }, [(R = a.default) == null ? void 0 : R.call(a, x.value)]), _ && r("div", {
        key: "append",
        class: "v-input__append"
      }, [e.appendIcon && r(c, {
        key: "append-icon",
        name: "append"
      }, null), (j = a.append) == null ? void 0 : j.call(a, x.value)]), D && r("div", {
        class: "v-input__details"
      }, [r(Of, {
        id: v.value,
        active: P,
        messages: w.value
      }, {
        message: a.message
      }), (q = a.details) == null ? void 0 : q.call(a, x.value)])]);
    }), {
      reset: T,
      resetValidation: V,
      validate: C,
      isValid: S,
      errorMessages: m
    };
  }
}), Hf = M({
  ...Ot(),
  ...Ve(Ru(), ["inline"])
}, "VCheckbox"), ik = O()({
  name: "VCheckbox",
  inheritAttrs: !1,
  props: Hf(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:focused": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      slots: a
    } = n;
    const l = le(e, "modelValue"), {
      isFocused: i,
      focus: o,
      blur: u
    } = Et(e), s = qe(), c = b(() => e.id || `checkbox-${s}`);
    return H(() => {
      const [d, f] = Yt(t), v = et.filterProps(e), m = $t.filterProps(e);
      return r(et, N({
        class: ["v-checkbox", e.class]
      }, d, v, {
        modelValue: l.value,
        "onUpdate:modelValue": (y) => l.value = y,
        id: c.value,
        focused: i.value,
        style: e.style
      }), {
        ...a,
        default: (y) => {
          let {
            id: g,
            messagesId: h,
            isDisabled: k,
            isReadonly: S,
            isValid: I
          } = y;
          return r($t, N(m, {
            id: g.value,
            "aria-describedby": h.value,
            disabled: k.value,
            readonly: S.value
          }, f, {
            error: I.value === !1,
            modelValue: l.value,
            "onUpdate:modelValue": (T) => l.value = T,
            onFocus: o,
            onBlur: u
          }), a);
        }
      });
    }), {};
  }
});
function zf(e) {
  let {
    selectedElement: n,
    containerElement: t,
    isRtl: a,
    isHorizontal: l
  } = e;
  const i = na(l, t), o = ju(l, a, t), u = na(l, n), s = Yu(l, n), c = u * 0.4;
  return o > s ? s - c : o + i < s + u ? s - i + u + c : o;
}
function Wf(e) {
  let {
    selectedElement: n,
    containerElement: t,
    isHorizontal: a
  } = e;
  const l = na(a, t), i = Yu(a, n), o = na(a, n);
  return i - l / 2 + o / 2;
}
function Ro(e, n) {
  const t = e ? "scrollWidth" : "scrollHeight";
  return (n == null ? void 0 : n[t]) || 0;
}
function jf(e, n) {
  const t = e ? "clientWidth" : "clientHeight";
  return (n == null ? void 0 : n[t]) || 0;
}
function ju(e, n, t) {
  if (!t)
    return 0;
  const {
    scrollLeft: a,
    offsetWidth: l,
    scrollWidth: i
  } = t;
  return e ? n ? i - l + a : a : t.scrollTop;
}
function na(e, n) {
  const t = e ? "offsetWidth" : "offsetHeight";
  return (n == null ? void 0 : n[t]) || 0;
}
function Yu(e, n) {
  const t = e ? "offsetLeft" : "offsetTop";
  return (n == null ? void 0 : n[t]) || 0;
}
const Gu = Symbol.for("vuetify:v-slide-group"), hi = M({
  centerActive: Boolean,
  direction: {
    type: String,
    default: "horizontal"
  },
  symbol: {
    type: null,
    default: Gu
  },
  nextIcon: {
    type: re,
    default: "$next"
  },
  prevIcon: {
    type: re,
    default: "$prev"
  },
  showArrows: {
    type: [Boolean, String],
    validator: (e) => typeof e == "boolean" || ["always", "desktop", "mobile"].includes(e)
  },
  ...ee(),
  ...dn({
    mobile: null
  }),
  ...ge(),
  ...hn({
    selectedClass: "v-slide-group-item--active"
  })
}, "VSlideGroup"), pa = O()({
  name: "VSlideGroup",
  props: hi(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      isRtl: a
    } = We(), {
      displayClasses: l,
      mobile: i
    } = bt(e), o = Ut(e, e.symbol), u = K(!1), s = K(0), c = K(0), d = K(0), f = b(() => e.direction === "horizontal"), {
      resizeRef: v,
      contentRect: m
    } = wt(), {
      resizeRef: y,
      contentRect: g
    } = wt(), h = zv(), k = b(() => ({
      container: v.el,
      duration: 200,
      easing: "easeOutQuart"
    })), S = b(() => o.selected.value.length ? o.items.value.findIndex((E) => E.id === o.selected.value[0]) : -1), I = b(() => o.selected.value.length ? o.items.value.findIndex((E) => E.id === o.selected.value[o.selected.value.length - 1]) : -1);
    if (xe) {
      let E = -1;
      X(() => [o.selected.value, m.value, g.value, f.value], () => {
        cancelAnimationFrame(E), E = requestAnimationFrame(() => {
          if (m.value && g.value) {
            const L = f.value ? "width" : "height";
            c.value = m.value[L], d.value = g.value[L], u.value = c.value + 1 < d.value;
          }
          if (S.value >= 0 && y.el) {
            const L = y.el.children[I.value];
            V(L, e.centerActive);
          }
        });
      });
    }
    const T = K(!1);
    function V(E, L) {
      let G = 0;
      L ? G = Wf({
        containerElement: v.el,
        isHorizontal: f.value,
        selectedElement: E
      }) : G = zf({
        containerElement: v.el,
        isHorizontal: f.value,
        isRtl: a.value,
        selectedElement: E
      }), C(G);
    }
    function C(E) {
      if (!xe || !v.el) return;
      const L = na(f.value, v.el), G = ju(f.value, a.value, v.el);
      if (!(Ro(f.value, v.el) <= L || // Prevent scrolling by only a couple of pixels, which doesn't look smooth
      Math.abs(E - G) < 16)) {
        if (f.value && a.value && v.el) {
          const {
            scrollWidth: te,
            offsetWidth: ue
          } = v.el;
          E = te - ue - E;
        }
        f.value ? h.horizontal(E, k.value) : h(E, k.value);
      }
    }
    function B(E) {
      const {
        scrollTop: L,
        scrollLeft: G
      } = E.target;
      s.value = f.value ? G : L;
    }
    function x(E) {
      if (T.value = !0, !(!u.value || !y.el)) {
        for (const L of E.composedPath())
          for (const G of y.el.children)
            if (G === L) {
              V(G);
              return;
            }
      }
    }
    function w(E) {
      T.value = !1;
    }
    let A = !1;
    function _(E) {
      var L;
      !A && !T.value && !(E.relatedTarget && ((L = y.el) != null && L.contains(E.relatedTarget))) && $(), A = !1;
    }
    function P() {
      A = !0;
    }
    function D(E) {
      if (!y.el) return;
      function L(G) {
        E.preventDefault(), $(G);
      }
      f.value ? E.key === "ArrowRight" ? L(a.value ? "prev" : "next") : E.key === "ArrowLeft" && L(a.value ? "next" : "prev") : E.key === "ArrowDown" ? L("next") : E.key === "ArrowUp" && L("prev"), E.key === "Home" ? L("first") : E.key === "End" && L("last");
    }
    function $(E) {
      var G, ne;
      if (!y.el) return;
      let L;
      if (!E)
        L = qn(y.el)[0];
      else if (E === "next") {
        if (L = (G = y.el.querySelector(":focus")) == null ? void 0 : G.nextElementSibling, !L) return $("first");
      } else if (E === "prev") {
        if (L = (ne = y.el.querySelector(":focus")) == null ? void 0 : ne.previousElementSibling, !L) return $("last");
      } else E === "first" ? L = y.el.firstElementChild : E === "last" && (L = y.el.lastElementChild);
      L && L.focus({
        preventScroll: !0
      });
    }
    function R(E) {
      const L = f.value && a.value ? -1 : 1, G = (E === "prev" ? -L : L) * c.value;
      let ne = s.value + G;
      if (f.value && a.value && v.el) {
        const {
          scrollWidth: te,
          offsetWidth: ue
        } = v.el;
        ne += te - ue;
      }
      C(ne);
    }
    const j = b(() => ({
      next: o.next,
      prev: o.prev,
      select: o.select,
      isSelected: o.isSelected
    })), q = b(() => {
      switch (e.showArrows) {
        case "always":
          return !0;
        case "desktop":
          return !i.value;
        case !0:
          return u.value || Math.abs(s.value) > 0;
        case "mobile":
          return i.value || u.value || Math.abs(s.value) > 0;
        default:
          return !i.value && (u.value || Math.abs(s.value) > 0);
      }
    }), z = b(() => Math.abs(s.value) > 1), p = b(() => {
      if (!v.value) return !1;
      const E = Ro(f.value, v.el), L = jf(f.value, v.el);
      return E - L - Math.abs(s.value) > 1;
    });
    return H(() => r(e.tag, {
      class: ["v-slide-group", {
        "v-slide-group--vertical": !f.value,
        "v-slide-group--has-affixes": q.value,
        "v-slide-group--is-overflowing": u.value
      }, l.value, e.class],
      style: e.style,
      tabindex: T.value || o.selected.value.length ? -1 : 0,
      onFocus: _
    }, {
      default: () => {
        var E, L, G;
        return [q.value && r("div", {
          key: "prev",
          class: ["v-slide-group__prev", {
            "v-slide-group__prev--disabled": !z.value
          }],
          onMousedown: P,
          onClick: () => z.value && R("prev")
        }, [((E = t.prev) == null ? void 0 : E.call(t, j.value)) ?? r(Ma, null, {
          default: () => [r(ke, {
            icon: a.value ? e.nextIcon : e.prevIcon
          }, null)]
        })]), r("div", {
          key: "container",
          ref: v,
          class: "v-slide-group__container",
          onScroll: B
        }, [r("div", {
          ref: y,
          class: "v-slide-group__content",
          onFocusin: x,
          onFocusout: w,
          onKeydown: D
        }, [(L = t.default) == null ? void 0 : L.call(t, j.value)])]), q.value && r("div", {
          key: "next",
          class: ["v-slide-group__next", {
            "v-slide-group__next--disabled": !p.value
          }],
          onMousedown: P,
          onClick: () => p.value && R("next")
        }, [((G = t.next) == null ? void 0 : G.call(t, j.value)) ?? r(Ma, null, {
          default: () => [r(ke, {
            icon: a.value ? e.prevIcon : e.nextIcon
          }, null)]
        })])];
      }
    })), {
      selected: o.selected,
      scrollTo: R,
      scrollOffset: s,
      focus: $,
      hasPrev: z,
      hasNext: p
    };
  }
}), Uu = Symbol.for("vuetify:v-chip-group"), Yf = M({
  column: Boolean,
  filter: Boolean,
  valueComparator: {
    type: Function,
    default: Tt
  },
  ...hi(),
  ...ee(),
  ...hn({
    selectedClass: "v-chip--selected"
  }),
  ...ge(),
  ...be(),
  ...kt({
    variant: "tonal"
  })
}, "VChipGroup"), ok = O()({
  name: "VChipGroup",
  props: Yf(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      themeClasses: a
    } = we(e), {
      isSelected: l,
      select: i,
      next: o,
      prev: u,
      selected: s
    } = Ut(e, Uu);
    return De({
      VChip: {
        color: F(e, "color"),
        disabled: F(e, "disabled"),
        filter: F(e, "filter"),
        variant: F(e, "variant")
      }
    }), H(() => {
      const c = pa.filterProps(e);
      return r(pa, N(c, {
        class: ["v-chip-group", {
          "v-chip-group--column": e.column
        }, a.value, e.class],
        style: e.style
      }), {
        default: () => {
          var d;
          return [(d = t.default) == null ? void 0 : d.call(t, {
            isSelected: l,
            select: i,
            next: o,
            prev: u,
            selected: s.value
          })];
        }
      });
    }), {};
  }
}), Gf = M({
  activeClass: String,
  appendAvatar: String,
  appendIcon: re,
  closable: Boolean,
  closeIcon: {
    type: re,
    default: "$delete"
  },
  closeLabel: {
    type: String,
    default: "$vuetify.close"
  },
  draggable: Boolean,
  filter: Boolean,
  filterIcon: {
    type: String,
    default: "$complete"
  },
  label: Boolean,
  link: {
    type: Boolean,
    default: void 0
  },
  pill: Boolean,
  prependAvatar: String,
  prependIcon: re,
  ripple: {
    type: [Boolean, Object],
    default: !0
  },
  text: String,
  modelValue: {
    type: Boolean,
    default: !0
  },
  onClick: Ye(),
  onClickOnce: Ye(),
  ...ut(),
  ...ee(),
  ...Ge(),
  ...je(),
  ...yn(),
  ...Me(),
  ...ua(),
  ...Mt(),
  ...ge({
    tag: "span"
  }),
  ...be(),
  ...kt({
    variant: "tonal"
  })
}, "VChip"), jn = O()({
  name: "VChip",
  directives: {
    Ripple: Kt
  },
  props: Gf(),
  emits: {
    "click:close": (e) => !0,
    "update:modelValue": (e) => !0,
    "group:selected": (e) => !0,
    click: (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      emit: a,
      slots: l
    } = n;
    const {
      t: i
    } = Te(), {
      borderClasses: o
    } = mt(e), {
      colorClasses: u,
      colorStyles: s,
      variantClasses: c
    } = gn(e), {
      densityClasses: d
    } = at(e), {
      elevationClasses: f
    } = Xe(e), {
      roundedClasses: v
    } = Le(e), {
      sizeClasses: m
    } = Rn(e), {
      themeClasses: y
    } = we(e), g = le(e, "modelValue"), h = bn(e, Uu, !1), k = zn(e, t), S = b(() => e.link !== !1 && k.isLink.value), I = b(() => !e.disabled && e.link !== !1 && (!!h || e.link || k.isClickable.value)), T = b(() => ({
      "aria-label": i(e.closeLabel),
      onClick(B) {
        B.preventDefault(), B.stopPropagation(), g.value = !1, a("click:close", B);
      }
    }));
    function V(B) {
      var x;
      a("click", B), I.value && ((x = k.navigate) == null || x.call(k, B), h == null || h.toggle());
    }
    function C(B) {
      (B.key === "Enter" || B.key === " ") && (B.preventDefault(), V(B));
    }
    return () => {
      const B = k.isLink.value ? "a" : e.tag, x = !!(e.appendIcon || e.appendAvatar), w = !!(x || l.append), A = !!(l.close || e.closable), _ = !!(l.filter || e.filter) && h, P = !!(e.prependIcon || e.prependAvatar), D = !!(P || l.prepend), $ = !h || h.isSelected.value;
      return g.value && $e(r(B, N({
        class: ["v-chip", {
          "v-chip--disabled": e.disabled,
          "v-chip--label": e.label,
          "v-chip--link": I.value,
          "v-chip--filter": _,
          "v-chip--pill": e.pill
        }, y.value, o.value, $ ? u.value : void 0, d.value, f.value, v.value, m.value, c.value, h == null ? void 0 : h.selectedClass.value, e.class],
        style: [$ ? s.value : void 0, e.style],
        disabled: e.disabled || void 0,
        draggable: e.draggable,
        tabindex: I.value ? 0 : void 0,
        onClick: V,
        onKeydown: I.value && !S.value && C
      }, k.linkProps), {
        default: () => {
          var R;
          return [Gt(I.value, "v-chip"), _ && r(xu, {
            key: "filter"
          }, {
            default: () => [$e(r("div", {
              class: "v-chip__filter"
            }, [l.filter ? r(me, {
              key: "filter-defaults",
              disabled: !e.filterIcon,
              defaults: {
                VIcon: {
                  icon: e.filterIcon
                }
              }
            }, l.filter) : r(ke, {
              key: "filter-icon",
              icon: e.filterIcon
            }, null)]), [[xt, h.isSelected.value]])]
          }), D && r("div", {
            key: "prepend",
            class: "v-chip__prepend"
          }, [l.prepend ? r(me, {
            key: "prepend-defaults",
            disabled: !P,
            defaults: {
              VAvatar: {
                image: e.prependAvatar,
                start: !0
              },
              VIcon: {
                icon: e.prependIcon,
                start: !0
              }
            }
          }, l.prepend) : r(ie, null, [e.prependIcon && r(ke, {
            key: "prepend-icon",
            icon: e.prependIcon,
            start: !0
          }, null), e.prependAvatar && r(yt, {
            key: "prepend-avatar",
            image: e.prependAvatar,
            start: !0
          }, null)])]), r("div", {
            class: "v-chip__content",
            "data-no-activator": ""
          }, [((R = l.default) == null ? void 0 : R.call(l, {
            isSelected: h == null ? void 0 : h.isSelected.value,
            selectedClass: h == null ? void 0 : h.selectedClass.value,
            select: h == null ? void 0 : h.select,
            toggle: h == null ? void 0 : h.toggle,
            value: h == null ? void 0 : h.value.value,
            disabled: e.disabled
          })) ?? e.text]), w && r("div", {
            key: "append",
            class: "v-chip__append"
          }, [l.append ? r(me, {
            key: "append-defaults",
            disabled: !x,
            defaults: {
              VAvatar: {
                end: !0,
                image: e.appendAvatar
              },
              VIcon: {
                end: !0,
                icon: e.appendIcon
              }
            }
          }, l.append) : r(ie, null, [e.appendIcon && r(ke, {
            key: "append-icon",
            end: !0,
            icon: e.appendIcon
          }, null), e.appendAvatar && r(yt, {
            key: "append-avatar",
            end: !0,
            image: e.appendAvatar
          }, null)])]), A && r("button", N({
            key: "close",
            class: "v-chip__close",
            type: "button",
            "data-testid": "close-chip"
          }, T.value), [l.close ? r(me, {
            key: "close-defaults",
            defaults: {
              VIcon: {
                icon: e.closeIcon,
                size: "x-small"
              }
            }
          }, l.close) : r(ke, {
            key: "close-icon",
            icon: e.closeIcon,
            size: "x-small"
          }, null)])];
        }
      }), [[dt("ripple"), I.value && e.ripple, null]]);
    };
  }
}), Ll = Symbol.for("vuetify:list");
function Ku() {
  const e = ye(Ll, {
    hasPrepend: K(!1),
    updateHasPrepend: () => null
  }), n = {
    hasPrepend: K(!1),
    updateHasPrepend: (t) => {
      t && (n.hasPrepend.value = t);
    }
  };
  return Ae(Ll, n), e;
}
function qu() {
  return ye(Ll, null);
}
const yi = (e) => {
  const n = {
    activate: (t) => {
      let {
        id: a,
        value: l,
        activated: i
      } = t;
      return a = Ee(a), e && !l && i.size === 1 && i.has(a) || (l ? i.add(a) : i.delete(a)), i;
    },
    in: (t, a, l) => {
      let i = /* @__PURE__ */ new Set();
      if (t != null)
        for (const o of Be(t))
          i = n.activate({
            id: o,
            value: !0,
            activated: new Set(i),
            children: a,
            parents: l
          });
      return i;
    },
    out: (t) => Array.from(t)
  };
  return n;
}, Xu = (e) => {
  const n = yi(e);
  return {
    activate: (a) => {
      let {
        activated: l,
        id: i,
        ...o
      } = a;
      i = Ee(i);
      const u = l.has(i) ? /* @__PURE__ */ new Set([i]) : /* @__PURE__ */ new Set();
      return n.activate({
        ...o,
        id: i,
        activated: u
      });
    },
    in: (a, l, i) => {
      let o = /* @__PURE__ */ new Set();
      if (a != null) {
        const u = Be(a);
        u.length && (o = n.in(u.slice(0, 1), l, i));
      }
      return o;
    },
    out: (a, l, i) => n.out(a, l, i)
  };
}, Uf = (e) => {
  const n = yi(e);
  return {
    activate: (a) => {
      let {
        id: l,
        activated: i,
        children: o,
        ...u
      } = a;
      return l = Ee(l), o.has(l) ? i : n.activate({
        id: l,
        activated: i,
        children: o,
        ...u
      });
    },
    in: n.in,
    out: n.out
  };
}, Kf = (e) => {
  const n = Xu(e);
  return {
    activate: (a) => {
      let {
        id: l,
        activated: i,
        children: o,
        ...u
      } = a;
      return l = Ee(l), o.has(l) ? i : n.activate({
        id: l,
        activated: i,
        children: o,
        ...u
      });
    },
    in: n.in,
    out: n.out
  };
}, qf = {
  open: (e) => {
    let {
      id: n,
      value: t,
      opened: a,
      parents: l
    } = e;
    if (t) {
      const i = /* @__PURE__ */ new Set();
      i.add(n);
      let o = l.get(n);
      for (; o != null; )
        i.add(o), o = l.get(o);
      return i;
    } else
      return a.delete(n), a;
  },
  select: () => null
}, Zu = {
  open: (e) => {
    let {
      id: n,
      value: t,
      opened: a,
      parents: l
    } = e;
    if (t) {
      let i = l.get(n);
      for (a.add(n); i != null && i !== n; )
        a.add(i), i = l.get(i);
      return a;
    } else
      a.delete(n);
    return a;
  },
  select: () => null
}, Xf = {
  open: Zu.open,
  select: (e) => {
    let {
      id: n,
      value: t,
      opened: a,
      parents: l
    } = e;
    if (!t) return a;
    const i = [];
    let o = l.get(n);
    for (; o != null; )
      i.push(o), o = l.get(o);
    return new Set(i);
  }
}, bi = (e) => {
  const n = {
    select: (t) => {
      let {
        id: a,
        value: l,
        selected: i
      } = t;
      if (a = Ee(a), e && !l) {
        const o = Array.from(i.entries()).reduce((u, s) => {
          let [c, d] = s;
          return d === "on" && u.push(c), u;
        }, []);
        if (o.length === 1 && o[0] === a) return i;
      }
      return i.set(a, l ? "on" : "off"), i;
    },
    in: (t, a, l) => {
      let i = /* @__PURE__ */ new Map();
      for (const o of t || [])
        i = n.select({
          id: o,
          value: !0,
          selected: new Map(i),
          children: a,
          parents: l
        });
      return i;
    },
    out: (t) => {
      const a = [];
      for (const [l, i] of t.entries())
        i === "on" && a.push(l);
      return a;
    }
  };
  return n;
}, Qu = (e) => {
  const n = bi(e);
  return {
    select: (a) => {
      let {
        selected: l,
        id: i,
        ...o
      } = a;
      i = Ee(i);
      const u = l.has(i) ? /* @__PURE__ */ new Map([[i, l.get(i)]]) : /* @__PURE__ */ new Map();
      return n.select({
        ...o,
        id: i,
        selected: u
      });
    },
    in: (a, l, i) => {
      let o = /* @__PURE__ */ new Map();
      return a != null && a.length && (o = n.in(a.slice(0, 1), l, i)), o;
    },
    out: (a, l, i) => n.out(a, l, i)
  };
}, Zf = (e) => {
  const n = bi(e);
  return {
    select: (a) => {
      let {
        id: l,
        selected: i,
        children: o,
        ...u
      } = a;
      return l = Ee(l), o.has(l) ? i : n.select({
        id: l,
        selected: i,
        children: o,
        ...u
      });
    },
    in: n.in,
    out: n.out
  };
}, Qf = (e) => {
  const n = Qu(e);
  return {
    select: (a) => {
      let {
        id: l,
        selected: i,
        children: o,
        ...u
      } = a;
      return l = Ee(l), o.has(l) ? i : n.select({
        id: l,
        selected: i,
        children: o,
        ...u
      });
    },
    in: n.in,
    out: n.out
  };
}, Jf = (e) => {
  const n = {
    select: (t) => {
      let {
        id: a,
        value: l,
        selected: i,
        children: o,
        parents: u
      } = t;
      a = Ee(a);
      const s = new Map(i), c = [a];
      for (; c.length; ) {
        const f = c.shift();
        i.set(Ee(f), l ? "on" : "off"), o.has(f) && c.push(...o.get(f));
      }
      let d = Ee(u.get(a));
      for (; d; ) {
        const f = o.get(d), v = f.every((y) => i.get(Ee(y)) === "on"), m = f.every((y) => !i.has(Ee(y)) || i.get(Ee(y)) === "off");
        i.set(d, v ? "on" : m ? "off" : "indeterminate"), d = Ee(u.get(d));
      }
      return e && !l && Array.from(i.entries()).reduce((v, m) => {
        let [y, g] = m;
        return g === "on" && v.push(y), v;
      }, []).length === 0 ? s : i;
    },
    in: (t, a, l) => {
      let i = /* @__PURE__ */ new Map();
      for (const o of t || [])
        i = n.select({
          id: o,
          value: !0,
          selected: new Map(i),
          children: a,
          parents: l
        });
      return i;
    },
    out: (t, a) => {
      const l = [];
      for (const [i, o] of t.entries())
        o === "on" && !a.has(i) && l.push(i);
      return l;
    }
  };
  return n;
}, aa = Symbol.for("vuetify:nested"), Ju = {
  id: K(),
  root: {
    register: () => null,
    unregister: () => null,
    parents: W(/* @__PURE__ */ new Map()),
    children: W(/* @__PURE__ */ new Map()),
    open: () => null,
    openOnSelect: () => null,
    activate: () => null,
    select: () => null,
    activatable: W(!1),
    selectable: W(!1),
    opened: W(/* @__PURE__ */ new Set()),
    activated: W(/* @__PURE__ */ new Set()),
    selected: W(/* @__PURE__ */ new Map()),
    selectedValues: W([]),
    getPath: () => []
  }
}, em = M({
  activatable: Boolean,
  selectable: Boolean,
  activeStrategy: [String, Function, Object],
  selectStrategy: [String, Function, Object],
  openStrategy: [String, Object],
  opened: null,
  activated: null,
  selected: null,
  mandatory: Boolean
}, "nested"), tm = (e) => {
  let n = !1;
  const t = W(/* @__PURE__ */ new Map()), a = W(/* @__PURE__ */ new Map()), l = le(e, "opened", e.opened, (y) => new Set(y), (y) => [...y.values()]), i = b(() => {
    if (typeof e.activeStrategy == "object") return e.activeStrategy;
    if (typeof e.activeStrategy == "function") return e.activeStrategy(e.mandatory);
    switch (e.activeStrategy) {
      case "leaf":
        return Uf(e.mandatory);
      case "single-leaf":
        return Kf(e.mandatory);
      case "independent":
        return yi(e.mandatory);
      case "single-independent":
      default:
        return Xu(e.mandatory);
    }
  }), o = b(() => {
    if (typeof e.selectStrategy == "object") return e.selectStrategy;
    if (typeof e.selectStrategy == "function") return e.selectStrategy(e.mandatory);
    switch (e.selectStrategy) {
      case "single-leaf":
        return Qf(e.mandatory);
      case "leaf":
        return Zf(e.mandatory);
      case "independent":
        return bi(e.mandatory);
      case "single-independent":
        return Qu(e.mandatory);
      case "classic":
      default:
        return Jf(e.mandatory);
    }
  }), u = b(() => {
    if (typeof e.openStrategy == "object") return e.openStrategy;
    switch (e.openStrategy) {
      case "list":
        return Xf;
      case "single":
        return qf;
      case "multiple":
      default:
        return Zu;
    }
  }), s = le(e, "activated", e.activated, (y) => i.value.in(y, t.value, a.value), (y) => i.value.out(y, t.value, a.value)), c = le(e, "selected", e.selected, (y) => o.value.in(y, t.value, a.value), (y) => o.value.out(y, t.value, a.value));
  nt(() => {
    n = !0;
  });
  function d(y) {
    const g = [];
    let h = y;
    for (; h != null; )
      g.unshift(h), h = a.value.get(h);
    return g;
  }
  const f = Fe("nested"), v = /* @__PURE__ */ new Set(), m = {
    id: K(),
    root: {
      opened: l,
      activatable: F(e, "activatable"),
      selectable: F(e, "selectable"),
      activated: s,
      selected: c,
      selectedValues: b(() => {
        const y = [];
        for (const [g, h] of c.value.entries())
          h === "on" && y.push(g);
        return y;
      }),
      register: (y, g, h) => {
        if (v.has(y)) {
          const k = d(y).map(String).join(" -> "), S = d(g).concat(y).map(String).join(" -> ");
          An(`Multiple nodes with the same ID
	${k}
	${S}`);
          return;
        } else
          v.add(y);
        g && y !== g && a.value.set(y, g), h && t.value.set(y, []), g != null && t.value.set(g, [...t.value.get(g) || [], y]);
      },
      unregister: (y) => {
        if (n) return;
        v.delete(y), t.value.delete(y);
        const g = a.value.get(y);
        if (g) {
          const h = t.value.get(g) ?? [];
          t.value.set(g, h.filter((k) => k !== y));
        }
        a.value.delete(y);
      },
      open: (y, g, h) => {
        f.emit("click:open", {
          id: y,
          value: g,
          path: d(y),
          event: h
        });
        const k = u.value.open({
          id: y,
          value: g,
          opened: new Set(l.value),
          children: t.value,
          parents: a.value,
          event: h
        });
        k && (l.value = k);
      },
      openOnSelect: (y, g, h) => {
        const k = u.value.select({
          id: y,
          value: g,
          selected: new Map(c.value),
          opened: new Set(l.value),
          children: t.value,
          parents: a.value,
          event: h
        });
        k && (l.value = k);
      },
      select: (y, g, h) => {
        f.emit("click:select", {
          id: y,
          value: g,
          path: d(y),
          event: h
        });
        const k = o.value.select({
          id: y,
          value: g,
          selected: new Map(c.value),
          children: t.value,
          parents: a.value,
          event: h
        });
        k && (c.value = k), m.root.openOnSelect(y, g, h);
      },
      activate: (y, g, h) => {
        if (!e.activatable)
          return m.root.select(y, !0, h);
        f.emit("click:activate", {
          id: y,
          value: g,
          path: d(y),
          event: h
        });
        const k = i.value.activate({
          id: y,
          value: g,
          activated: new Set(s.value),
          children: t.value,
          parents: a.value,
          event: h
        });
        k && (s.value = k);
      },
      children: t,
      parents: a,
      getPath: d
    }
  };
  return Ae(aa, m), m.root;
}, es = (e, n) => {
  const t = ye(aa, Ju), a = Symbol(qe()), l = b(() => e.value !== void 0 ? e.value : a), i = {
    ...t,
    id: l,
    open: (o, u) => t.root.open(l.value, o, u),
    openOnSelect: (o, u) => t.root.openOnSelect(l.value, o, u),
    isOpen: b(() => t.root.opened.value.has(l.value)),
    parent: b(() => t.root.parents.value.get(l.value)),
    activate: (o, u) => t.root.activate(l.value, o, u),
    isActivated: b(() => t.root.activated.value.has(Ee(l.value))),
    select: (o, u) => t.root.select(l.value, o, u),
    isSelected: b(() => t.root.selected.value.get(Ee(l.value)) === "on"),
    isIndeterminate: b(() => t.root.selected.value.get(l.value) === "indeterminate"),
    isLeaf: b(() => !t.root.children.value.get(l.value)),
    isGroupActivator: t.isGroupActivator
  };
  return !t.isGroupActivator && t.root.register(l.value, t.id.value, n), nt(() => {
    !t.isGroupActivator && t.root.unregister(l.value);
  }), n && Ae(aa, i), i;
}, nm = () => {
  const e = ye(aa, Ju);
  Ae(aa, {
    ...e,
    isGroupActivator: !0
  });
}, am = vt({
  name: "VListGroupActivator",
  setup(e, n) {
    let {
      slots: t
    } = n;
    return nm(), () => {
      var a;
      return (a = t.default) == null ? void 0 : a.call(t);
    };
  }
}), ts = M({
  /* @deprecated */
  activeColor: String,
  baseColor: String,
  color: String,
  collapseIcon: {
    type: re,
    default: "$collapse"
  },
  expandIcon: {
    type: re,
    default: "$expand"
  },
  prependIcon: re,
  appendIcon: re,
  fluid: Boolean,
  subgroup: Boolean,
  title: String,
  value: null,
  ...ee(),
  ...ge()
}, "VListGroup"), $a = O()({
  name: "VListGroup",
  props: ts(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      isOpen: a,
      open: l,
      id: i
    } = es(F(e, "value"), !0), o = b(() => `v-list-group--id-${String(i.value)}`), u = qu(), {
      isBooted: s
    } = mn();
    function c(m) {
      m.stopPropagation(), l(!a.value, m);
    }
    const d = b(() => ({
      onClick: c,
      class: "v-list-group__header",
      id: o.value
    })), f = b(() => a.value ? e.collapseIcon : e.expandIcon), v = b(() => ({
      VListItem: {
        active: a.value,
        activeColor: e.activeColor,
        baseColor: e.baseColor,
        color: e.color,
        prependIcon: e.prependIcon || e.subgroup && f.value,
        appendIcon: e.appendIcon || !e.subgroup && f.value,
        title: e.title,
        value: e.value
      }
    }));
    return H(() => r(e.tag, {
      class: ["v-list-group", {
        "v-list-group--prepend": u == null ? void 0 : u.hasPrepend.value,
        "v-list-group--fluid": e.fluid,
        "v-list-group--subgroup": e.subgroup,
        "v-list-group--open": a.value
      }, e.class],
      style: e.style
    }, {
      default: () => [t.activator && r(me, {
        defaults: v.value
      }, {
        default: () => [r(am, null, {
          default: () => [t.activator({
            props: d.value,
            isOpen: a.value
          })]
        })]
      }), r(Je, {
        transition: {
          component: di
        },
        disabled: !s.value
      }, {
        default: () => {
          var m;
          return [$e(r("div", {
            class: "v-list-group__items",
            role: "group",
            "aria-labelledby": o.value
          }, [(m = t.default) == null ? void 0 : m.call(t)]), [[xt, a.value]])];
        }
      })]
    })), {
      isOpen: a
    };
  }
}), lm = M({
  opacity: [Number, String],
  ...ee(),
  ...ge()
}, "VListItemSubtitle"), im = O()({
  name: "VListItemSubtitle",
  props: lm(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return H(() => r(e.tag, {
      class: ["v-list-item-subtitle", e.class],
      style: [{
        "--v-list-item-subtitle-opacity": e.opacity
      }, e.style]
    }, t)), {};
  }
}), om = Bt("v-list-item-title"), ns = M({
  active: {
    type: Boolean,
    default: void 0
  },
  activeClass: String,
  /* @deprecated */
  activeColor: String,
  appendAvatar: String,
  appendIcon: re,
  baseColor: String,
  disabled: Boolean,
  lines: [Boolean, String],
  link: {
    type: Boolean,
    default: void 0
  },
  nav: Boolean,
  prependAvatar: String,
  prependIcon: re,
  ripple: {
    type: [Boolean, Object],
    default: !0
  },
  slim: Boolean,
  subtitle: [String, Number],
  title: [String, Number],
  value: null,
  onClick: Ye(),
  onClickOnce: Ye(),
  ...ut(),
  ...ee(),
  ...Ge(),
  ...He(),
  ...je(),
  ...Me(),
  ...ua(),
  ...ge(),
  ...be(),
  ...kt({
    variant: "text"
  })
}, "VListItem"), It = O()({
  name: "VListItem",
  directives: {
    Ripple: Kt
  },
  props: ns(),
  emits: {
    click: (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      slots: a,
      emit: l
    } = n;
    const i = zn(e, t), o = b(() => e.value === void 0 ? i.href.value : e.value), {
      activate: u,
      isActivated: s,
      select: c,
      isOpen: d,
      isSelected: f,
      isIndeterminate: v,
      isGroupActivator: m,
      root: y,
      parent: g,
      openOnSelect: h,
      id: k
    } = es(o, !1), S = qu(), I = b(() => {
      var G;
      return e.active !== !1 && (e.active || ((G = i.isActive) == null ? void 0 : G.value) || (y.activatable.value ? s.value : f.value));
    }), T = b(() => e.link !== !1 && i.isLink.value), V = b(() => !e.disabled && e.link !== !1 && (e.link || i.isClickable.value || !!S && (y.selectable.value || y.activatable.value || e.value != null))), C = b(() => e.rounded || e.nav), B = b(() => e.color ?? e.activeColor), x = b(() => ({
      color: I.value ? B.value ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    X(() => {
      var G;
      return (G = i.isActive) == null ? void 0 : G.value;
    }, (G) => {
      G && g.value != null && y.open(g.value, !0), G && h(G);
    }, {
      immediate: !0
    });
    const {
      themeClasses: w
    } = we(e), {
      borderClasses: A
    } = mt(e), {
      colorClasses: _,
      colorStyles: P,
      variantClasses: D
    } = gn(x), {
      densityClasses: $
    } = at(e), {
      dimensionStyles: R
    } = ze(e), {
      elevationClasses: j
    } = Xe(e), {
      roundedClasses: q
    } = Le(C), z = b(() => e.lines ? `v-list-item--${e.lines}-line` : void 0), p = b(() => ({
      isActive: I.value,
      select: c,
      isOpen: d.value,
      isSelected: f.value,
      isIndeterminate: v.value
    }));
    function E(G) {
      var ne;
      l("click", G), V.value && ((ne = i.navigate) == null || ne.call(i, G), !m && (y.activatable.value ? u(!s.value, G) : (y.selectable.value || e.value != null) && c(!f.value, G)));
    }
    function L(G) {
      (G.key === "Enter" || G.key === " ") && (G.preventDefault(), G.target.dispatchEvent(new MouseEvent("click", G)));
    }
    return H(() => {
      const G = T.value ? "a" : e.tag, ne = a.title || e.title != null, te = a.subtitle || e.subtitle != null, ue = !!(e.appendAvatar || e.appendIcon), Y = !!(ue || a.append), ae = !!(e.prependAvatar || e.prependIcon), oe = !!(ae || a.prepend);
      return S == null || S.updateHasPrepend(oe), e.activeColor && Vd("active-color", ["color", "base-color"]), $e(r(G, N({
        class: ["v-list-item", {
          "v-list-item--active": I.value,
          "v-list-item--disabled": e.disabled,
          "v-list-item--link": V.value,
          "v-list-item--nav": e.nav,
          "v-list-item--prepend": !oe && (S == null ? void 0 : S.hasPrepend.value),
          "v-list-item--slim": e.slim,
          [`${e.activeClass}`]: e.activeClass && I.value
        }, w.value, A.value, _.value, $.value, j.value, z.value, q.value, D.value, e.class],
        style: [P.value, R.value, e.style],
        tabindex: V.value ? S ? -2 : 0 : void 0,
        "aria-selected": y.activatable.value ? s.value : f.value,
        onClick: E,
        onKeydown: V.value && !T.value && L
      }, i.linkProps), {
        default: () => {
          var Pe;
          return [Gt(V.value || I.value, "v-list-item"), oe && r("div", {
            key: "prepend",
            class: "v-list-item__prepend"
          }, [a.prepend ? r(me, {
            key: "prepend-defaults",
            disabled: !ae,
            defaults: {
              VAvatar: {
                density: e.density,
                image: e.prependAvatar
              },
              VIcon: {
                density: e.density,
                icon: e.prependIcon
              },
              VListItemAction: {
                start: !0
              }
            }
          }, {
            default: () => {
              var de;
              return [(de = a.prepend) == null ? void 0 : de.call(a, p.value)];
            }
          }) : r(ie, null, [e.prependAvatar && r(yt, {
            key: "prepend-avatar",
            density: e.density,
            image: e.prependAvatar
          }, null), e.prependIcon && r(ke, {
            key: "prepend-icon",
            density: e.density,
            icon: e.prependIcon
          }, null)]), r("div", {
            class: "v-list-item__spacer"
          }, null)]), r("div", {
            class: "v-list-item__content",
            "data-no-activator": ""
          }, [ne && r(om, {
            key: "title"
          }, {
            default: () => {
              var de;
              return [((de = a.title) == null ? void 0 : de.call(a, {
                title: e.title
              })) ?? e.title];
            }
          }), te && r(im, {
            key: "subtitle"
          }, {
            default: () => {
              var de;
              return [((de = a.subtitle) == null ? void 0 : de.call(a, {
                subtitle: e.subtitle
              })) ?? e.subtitle];
            }
          }), (Pe = a.default) == null ? void 0 : Pe.call(a, p.value)]), Y && r("div", {
            key: "append",
            class: "v-list-item__append"
          }, [a.append ? r(me, {
            key: "append-defaults",
            disabled: !ue,
            defaults: {
              VAvatar: {
                density: e.density,
                image: e.appendAvatar
              },
              VIcon: {
                density: e.density,
                icon: e.appendIcon
              },
              VListItemAction: {
                end: !0
              }
            }
          }, {
            default: () => {
              var de;
              return [(de = a.append) == null ? void 0 : de.call(a, p.value)];
            }
          }) : r(ie, null, [e.appendIcon && r(ke, {
            key: "append-icon",
            density: e.density,
            icon: e.appendIcon
          }, null), e.appendAvatar && r(yt, {
            key: "append-avatar",
            density: e.density,
            image: e.appendAvatar
          }, null)]), r("div", {
            class: "v-list-item__spacer"
          }, null)])];
        }
      }), [[dt("ripple"), V.value && e.ripple]]);
    }), {
      activate: u,
      isActivated: s,
      isGroupActivator: m,
      isSelected: f,
      list: S,
      select: c,
      root: y,
      id: k
    };
  }
}), rm = M({
  color: String,
  inset: Boolean,
  sticky: Boolean,
  title: String,
  ...ee(),
  ...ge()
}, "VListSubheader"), um = O()({
  name: "VListSubheader",
  props: rm(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      textColorClasses: a,
      textColorStyles: l
    } = Ue(F(e, "color"));
    return H(() => {
      const i = !!(t.default || e.title);
      return r(e.tag, {
        class: ["v-list-subheader", {
          "v-list-subheader--inset": e.inset,
          "v-list-subheader--sticky": e.sticky
        }, a.value, e.class],
        style: [{
          textColorStyles: l
        }, e.style]
      }, {
        default: () => {
          var o;
          return [i && r("div", {
            class: "v-list-subheader__text"
          }, [((o = t.default) == null ? void 0 : o.call(t)) ?? e.title])];
        }
      });
    }), {};
  }
}), sm = M({
  color: String,
  inset: Boolean,
  length: [Number, String],
  opacity: [Number, String],
  thickness: [Number, String],
  vertical: Boolean,
  ...ee(),
  ...be()
}, "VDivider"), Nt = O()({
  name: "VDivider",
  props: sm(),
  setup(e, n) {
    let {
      attrs: t,
      slots: a
    } = n;
    const {
      themeClasses: l
    } = we(e), {
      textColorClasses: i,
      textColorStyles: o
    } = Ue(F(e, "color")), u = b(() => {
      const s = {};
      return e.length && (s[e.vertical ? "height" : "width"] = Z(e.length)), e.thickness && (s[e.vertical ? "borderRightWidth" : "borderTopWidth"] = Z(e.thickness)), s;
    });
    return H(() => {
      const s = r("hr", {
        class: [{
          "v-divider": !0,
          "v-divider--inset": e.inset,
          "v-divider--vertical": e.vertical
        }, l.value, i.value, e.class],
        style: [u.value, o.value, {
          "--v-border-opacity": e.opacity
        }, e.style],
        "aria-orientation": !t.role || t.role === "separator" ? e.vertical ? "vertical" : "horizontal" : void 0,
        role: `${t.role || "separator"}`
      }, null);
      return a.default ? r("div", {
        class: ["v-divider__wrapper", {
          "v-divider__wrapper--vertical": e.vertical,
          "v-divider__wrapper--inset": e.inset
        }]
      }, [s, r("div", {
        class: "v-divider__content"
      }, [a.default()]), s]) : s;
    }), {};
  }
}), cm = M({
  items: Array,
  returnObject: Boolean
}, "VListChildren"), as = O()({
  name: "VListChildren",
  props: cm(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return Ku(), () => {
      var a, l;
      return ((a = t.default) == null ? void 0 : a.call(t)) ?? ((l = e.items) == null ? void 0 : l.map((i) => {
        var v, m;
        let {
          children: o,
          props: u,
          type: s,
          raw: c
        } = i;
        if (s === "divider")
          return ((v = t.divider) == null ? void 0 : v.call(t, {
            props: u
          })) ?? r(Nt, u, null);
        if (s === "subheader")
          return ((m = t.subheader) == null ? void 0 : m.call(t, {
            props: u
          })) ?? r(um, u, null);
        const d = {
          subtitle: t.subtitle ? (y) => {
            var g;
            return (g = t.subtitle) == null ? void 0 : g.call(t, {
              ...y,
              item: c
            });
          } : void 0,
          prepend: t.prepend ? (y) => {
            var g;
            return (g = t.prepend) == null ? void 0 : g.call(t, {
              ...y,
              item: c
            });
          } : void 0,
          append: t.append ? (y) => {
            var g;
            return (g = t.append) == null ? void 0 : g.call(t, {
              ...y,
              item: c
            });
          } : void 0,
          title: t.title ? (y) => {
            var g;
            return (g = t.title) == null ? void 0 : g.call(t, {
              ...y,
              item: c
            });
          } : void 0
        }, f = $a.filterProps(u);
        return o ? r($a, N({
          value: u == null ? void 0 : u.value
        }, f), {
          activator: (y) => {
            let {
              props: g
            } = y;
            const h = {
              ...u,
              ...g,
              value: e.returnObject ? c : u.value
            };
            return t.header ? t.header({
              props: h
            }) : r(It, h, d);
          },
          default: () => r(as, {
            items: o,
            returnObject: e.returnObject
          }, t)
        }) : t.item ? t.item({
          props: u
        }) : r(It, N(u, {
          value: e.returnObject ? c : u.value
        }), d);
      }));
    };
  }
}), ls = M({
  items: {
    type: Array,
    default: () => []
  },
  itemTitle: {
    type: [String, Array, Function],
    default: "title"
  },
  itemValue: {
    type: [String, Array, Function],
    default: "value"
  },
  itemChildren: {
    type: [Boolean, String, Array, Function],
    default: "children"
  },
  itemProps: {
    type: [Boolean, String, Array, Function],
    default: "props"
  },
  returnObject: Boolean,
  valueComparator: {
    type: Function,
    default: Tt
  }
}, "list-items");
function Rt(e, n) {
  const t = Re(n, e.itemTitle, n), a = Re(n, e.itemValue, t), l = Re(n, e.itemChildren), i = e.itemProps === !0 ? typeof n == "object" && n != null && !Array.isArray(n) ? "children" in n ? Ve(n, ["children"]) : n : void 0 : Re(n, e.itemProps), o = {
    title: t,
    value: a,
    ...i
  };
  return {
    title: String(o.title ?? ""),
    value: o.value,
    props: o,
    children: Array.isArray(l) ? is(e, l) : void 0,
    raw: n
  };
}
function is(e, n) {
  const t = [];
  for (const a of n)
    t.push(Rt(e, a));
  return t;
}
function ki(e) {
  const n = b(() => is(e, e.items)), t = b(() => n.value.some((i) => i.value === null));
  function a(i) {
    return t.value || (i = i.filter((o) => o !== null)), i.map((o) => e.returnObject && typeof o == "string" ? Rt(e, o) : n.value.find((u) => e.valueComparator(o, u.value)) || Rt(e, o));
  }
  function l(i) {
    return e.returnObject ? i.map((o) => {
      let {
        raw: u
      } = o;
      return u;
    }) : i.map((o) => {
      let {
        value: u
      } = o;
      return u;
    });
  }
  return {
    items: n,
    transformIn: a,
    transformOut: l
  };
}
function dm(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean";
}
function vm(e, n) {
  const t = Re(n, e.itemType, "item"), a = dm(n) ? n : Re(n, e.itemTitle), l = Re(n, e.itemValue, void 0), i = Re(n, e.itemChildren), o = e.itemProps === !0 ? Ve(n, ["children"]) : Re(n, e.itemProps), u = {
    title: a,
    value: l,
    ...o
  };
  return {
    type: t,
    title: u.title,
    value: u.value,
    props: u,
    children: t === "item" && i ? os(e, i) : void 0,
    raw: n
  };
}
function os(e, n) {
  const t = [];
  for (const a of n)
    t.push(vm(e, a));
  return t;
}
function rs(e) {
  return {
    items: b(() => os(e, e.items))
  };
}
const us = M({
  baseColor: String,
  /* @deprecated */
  activeColor: String,
  activeClass: String,
  bgColor: String,
  disabled: Boolean,
  expandIcon: String,
  collapseIcon: String,
  lines: {
    type: [Boolean, String],
    default: "one"
  },
  slim: Boolean,
  nav: Boolean,
  "onClick:open": Ye(),
  "onClick:select": Ye(),
  "onUpdate:opened": Ye(),
  ...em({
    selectStrategy: "single-leaf",
    openStrategy: "list"
  }),
  ...ut(),
  ...ee(),
  ...Ge(),
  ...He(),
  ...je(),
  itemType: {
    type: String,
    default: "type"
  },
  ...ls(),
  ...Me(),
  ...ge(),
  ...be(),
  ...kt({
    variant: "text"
  })
}, "VList"), la = O()({
  name: "VList",
  props: us(),
  emits: {
    "update:selected": (e) => !0,
    "update:activated": (e) => !0,
    "update:opened": (e) => !0,
    "click:open": (e) => !0,
    "click:activate": (e) => !0,
    "click:select": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      items: a
    } = rs(e), {
      themeClasses: l
    } = we(e), {
      backgroundColorClasses: i,
      backgroundColorStyles: o
    } = Ce(F(e, "bgColor")), {
      borderClasses: u
    } = mt(e), {
      densityClasses: s
    } = at(e), {
      dimensionStyles: c
    } = ze(e), {
      elevationClasses: d
    } = Xe(e), {
      roundedClasses: f
    } = Le(e), {
      children: v,
      open: m,
      parents: y,
      select: g,
      getPath: h
    } = tm(e), k = b(() => e.lines ? `v-list--${e.lines}-line` : void 0), S = F(e, "activeColor"), I = F(e, "baseColor"), T = F(e, "color");
    Ku(), De({
      VListGroup: {
        activeColor: S,
        baseColor: I,
        color: T,
        expandIcon: F(e, "expandIcon"),
        collapseIcon: F(e, "collapseIcon")
      },
      VListItem: {
        activeClass: F(e, "activeClass"),
        activeColor: S,
        baseColor: I,
        color: T,
        density: F(e, "density"),
        disabled: F(e, "disabled"),
        lines: F(e, "lines"),
        nav: F(e, "nav"),
        slim: F(e, "slim"),
        variant: F(e, "variant")
      }
    });
    const V = K(!1), C = W();
    function B(D) {
      V.value = !0;
    }
    function x(D) {
      V.value = !1;
    }
    function w(D) {
      var $;
      !V.value && !(D.relatedTarget && (($ = C.value) != null && $.contains(D.relatedTarget))) && P();
    }
    function A(D) {
      const $ = D.target;
      if (!(!C.value || ["INPUT", "TEXTAREA"].includes($.tagName))) {
        if (D.key === "ArrowDown")
          P("next");
        else if (D.key === "ArrowUp")
          P("prev");
        else if (D.key === "Home")
          P("first");
        else if (D.key === "End")
          P("last");
        else
          return;
        D.preventDefault();
      }
    }
    function _(D) {
      V.value = !0;
    }
    function P(D) {
      if (C.value)
        return an(C.value, D);
    }
    return H(() => r(e.tag, {
      ref: C,
      class: ["v-list", {
        "v-list--disabled": e.disabled,
        "v-list--nav": e.nav,
        "v-list--slim": e.slim
      }, l.value, i.value, u.value, s.value, d.value, k.value, f.value, e.class],
      style: [o.value, c.value, e.style],
      tabindex: e.disabled || V.value ? -1 : 0,
      role: "listbox",
      "aria-activedescendant": void 0,
      onFocusin: B,
      onFocusout: x,
      onFocus: w,
      onKeydown: A,
      onMousedown: _
    }, {
      default: () => [r(as, {
        items: a.value,
        returnObject: e.returnObject
      }, t)]
    })), {
      open: m,
      select: g,
      focus: P,
      children: v,
      parents: y,
      getPath: h
    };
  }
}), rk = Bt("v-list-img"), fm = M({
  start: Boolean,
  end: Boolean,
  ...ee(),
  ...ge()
}, "VListItemAction"), mm = O()({
  name: "VListItemAction",
  props: fm(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return H(() => r(e.tag, {
      class: ["v-list-item-action", {
        "v-list-item-action--start": e.start,
        "v-list-item-action--end": e.end
      }, e.class],
      style: e.style
    }, t)), {};
  }
}), gm = M({
  start: Boolean,
  end: Boolean,
  ...ee(),
  ...ge()
}, "VListItemMedia"), uk = O()({
  name: "VListItemMedia",
  props: gm(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return H(() => r(e.tag, {
      class: ["v-list-item-media", {
        "v-list-item-media--start": e.start,
        "v-list-item-media--end": e.end
      }, e.class],
      style: e.style
    }, t)), {};
  }
});
function kl(e, n) {
  return {
    x: e.x + n.x,
    y: e.y + n.y
  };
}
function hm(e, n) {
  return {
    x: e.x - n.x,
    y: e.y - n.y
  };
}
function No(e, n) {
  if (e.side === "top" || e.side === "bottom") {
    const {
      side: t,
      align: a
    } = e, l = a === "left" ? 0 : a === "center" ? n.width / 2 : a === "right" ? n.width : a, i = t === "top" ? 0 : t === "bottom" ? n.height : t;
    return kl({
      x: l,
      y: i
    }, n);
  } else if (e.side === "left" || e.side === "right") {
    const {
      side: t,
      align: a
    } = e, l = t === "left" ? 0 : t === "right" ? n.width : t, i = a === "top" ? 0 : a === "center" ? n.height / 2 : a === "bottom" ? n.height : a;
    return kl({
      x: l,
      y: i
    }, n);
  }
  return kl({
    x: n.width / 2,
    y: n.height / 2
  }, n);
}
const ss = {
  static: km,
  // specific viewport position, usually centered
  connected: wm
  // connected to a certain element
}, ym = M({
  locationStrategy: {
    type: [String, Function],
    default: "static",
    validator: (e) => typeof e == "function" || e in ss
  },
  location: {
    type: String,
    default: "bottom"
  },
  origin: {
    type: String,
    default: "auto"
  },
  offset: [Number, String, Array]
}, "VOverlay-location-strategies");
function bm(e, n) {
  const t = W({}), a = W();
  xe && rt(() => !!(n.isActive.value && e.locationStrategy), (i) => {
    var o, u;
    X(() => e.locationStrategy, i), tt(() => {
      window.removeEventListener("resize", l), a.value = void 0;
    }), window.addEventListener("resize", l, {
      passive: !0
    }), typeof e.locationStrategy == "function" ? a.value = (o = e.locationStrategy(n, e, t)) == null ? void 0 : o.updateLocation : a.value = (u = ss[e.locationStrategy](n, e, t)) == null ? void 0 : u.updateLocation;
  });
  function l(i) {
    var o;
    (o = a.value) == null || o.call(a, i);
  }
  return {
    contentStyles: t,
    updateLocation: a
  };
}
function km() {
}
function Sm(e, n) {
  const t = ai(e);
  return n ? t.x += parseFloat(e.style.right || 0) : t.x -= parseFloat(e.style.left || 0), t.y -= parseFloat(e.style.top || 0), t;
}
function wm(e, n, t) {
  (Array.isArray(e.target.value) || Wd(e.target.value)) && Object.assign(t.value, {
    position: "fixed",
    top: 0,
    [e.isRtl.value ? "right" : "left"]: 0
  });
  const {
    preferredAnchor: l,
    preferredOrigin: i
  } = ti(() => {
    const y = Tl(n.location, e.isRtl.value), g = n.origin === "overlap" ? y : n.origin === "auto" ? ml(y) : Tl(n.origin, e.isRtl.value);
    return y.side === g.side && y.align === gl(g).align ? {
      preferredAnchor: no(y),
      preferredOrigin: no(g)
    } : {
      preferredAnchor: y,
      preferredOrigin: g
    };
  }), [o, u, s, c] = ["minWidth", "minHeight", "maxWidth", "maxHeight"].map((y) => b(() => {
    const g = parseFloat(n[y]);
    return isNaN(g) ? 1 / 0 : g;
  })), d = b(() => {
    if (Array.isArray(n.offset))
      return n.offset;
    if (typeof n.offset == "string") {
      const y = n.offset.split(" ").map(parseFloat);
      return y.length < 2 && y.push(0), y;
    }
    return typeof n.offset == "number" ? [n.offset, 0] : [0, 0];
  });
  let f = !1;
  const v = new ResizeObserver(() => {
    f && m();
  });
  X([e.target, e.contentEl], (y, g) => {
    let [h, k] = y, [S, I] = g;
    S && !Array.isArray(S) && v.unobserve(S), h && !Array.isArray(h) && v.observe(h), I && v.unobserve(I), k && v.observe(k);
  }, {
    immediate: !0
  }), tt(() => {
    v.disconnect();
  });
  function m() {
    if (f = !1, requestAnimationFrame(() => f = !0), !e.target.value || !e.contentEl.value) return;
    const y = Or(e.target.value), g = Sm(e.contentEl.value, e.isRtl.value), h = Zn(e.contentEl.value), k = 12;
    h.length || (h.push(document.documentElement), e.contentEl.value.style.top && e.contentEl.value.style.left || (g.x -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-x") || 0), g.y -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-y") || 0)));
    const S = h.reduce((_, P) => {
      const D = P.getBoundingClientRect(), $ = new ln({
        x: P === document.documentElement ? 0 : D.x,
        y: P === document.documentElement ? 0 : D.y,
        width: P.clientWidth,
        height: P.clientHeight
      });
      return _ ? new ln({
        x: Math.max(_.left, $.left),
        y: Math.max(_.top, $.top),
        width: Math.min(_.right, $.right) - Math.max(_.left, $.left),
        height: Math.min(_.bottom, $.bottom) - Math.max(_.top, $.top)
      }) : $;
    }, void 0);
    S.x += k, S.y += k, S.width -= k * 2, S.height -= k * 2;
    let I = {
      anchor: l.value,
      origin: i.value
    };
    function T(_) {
      const P = new ln(g), D = No(_.anchor, y), $ = No(_.origin, P);
      let {
        x: R,
        y: j
      } = hm(D, $);
      switch (_.anchor.side) {
        case "top":
          j -= d.value[0];
          break;
        case "bottom":
          j += d.value[0];
          break;
        case "left":
          R -= d.value[0];
          break;
        case "right":
          R += d.value[0];
          break;
      }
      switch (_.anchor.align) {
        case "top":
          j -= d.value[1];
          break;
        case "bottom":
          j += d.value[1];
          break;
        case "left":
          R -= d.value[1];
          break;
        case "right":
          R += d.value[1];
          break;
      }
      return P.x += R, P.y += j, P.width = Math.min(P.width, s.value), P.height = Math.min(P.height, c.value), {
        overflows: lo(P, S),
        x: R,
        y: j
      };
    }
    let V = 0, C = 0;
    const B = {
      x: 0,
      y: 0
    }, x = {
      x: !1,
      y: !1
    };
    let w = -1;
    for (; ; ) {
      if (w++ > 10) {
        An("Infinite loop detected in connectedLocationStrategy");
        break;
      }
      const {
        x: _,
        y: P,
        overflows: D
      } = T(I);
      V += _, C += P, g.x += _, g.y += P;
      {
        const $ = ao(I.anchor), R = D.x.before || D.x.after, j = D.y.before || D.y.after;
        let q = !1;
        if (["x", "y"].forEach((z) => {
          if (z === "x" && R && !x.x || z === "y" && j && !x.y) {
            const p = {
              anchor: {
                ...I.anchor
              },
              origin: {
                ...I.origin
              }
            }, E = z === "x" ? $ === "y" ? gl : ml : $ === "y" ? ml : gl;
            p.anchor = E(p.anchor), p.origin = E(p.origin);
            const {
              overflows: L
            } = T(p);
            (L[z].before <= D[z].before && L[z].after <= D[z].after || L[z].before + L[z].after < (D[z].before + D[z].after) / 2) && (I = p, q = x[z] = !0);
          }
        }), q) continue;
      }
      D.x.before && (V += D.x.before, g.x += D.x.before), D.x.after && (V -= D.x.after, g.x -= D.x.after), D.y.before && (C += D.y.before, g.y += D.y.before), D.y.after && (C -= D.y.after, g.y -= D.y.after);
      {
        const $ = lo(g, S);
        B.x = S.width - $.x.before - $.x.after, B.y = S.height - $.y.before - $.y.after, V += $.x.before, g.x += $.x.before, C += $.y.before, g.y += $.y.before;
      }
      break;
    }
    const A = ao(I.anchor);
    return Object.assign(t.value, {
      "--v-overlay-anchor-origin": `${I.anchor.side} ${I.anchor.align}`,
      transformOrigin: `${I.origin.side} ${I.origin.align}`,
      // transform: `translate(${pixelRound(x)}px, ${pixelRound(y)}px)`,
      top: Z(Sl(C)),
      left: e.isRtl.value ? void 0 : Z(Sl(V)),
      right: e.isRtl.value ? Z(Sl(-V)) : void 0,
      minWidth: Z(A === "y" ? Math.min(o.value, y.width) : o.value),
      maxWidth: Z(Ho(pe(B.x, o.value === 1 / 0 ? 0 : o.value, s.value))),
      maxHeight: Z(Ho(pe(B.y, u.value === 1 / 0 ? 0 : u.value, c.value)))
    }), {
      available: B,
      contentBox: g
    };
  }
  return X(() => [l.value, i.value, n.offset, n.minWidth, n.minHeight, n.maxWidth, n.maxHeight], () => m()), Se(() => {
    const y = m();
    if (!y) return;
    const {
      available: g,
      contentBox: h
    } = y;
    h.height > g.y && requestAnimationFrame(() => {
      m(), requestAnimationFrame(() => {
        m();
      });
    });
  }), {
    updateLocation: m
  };
}
function Sl(e) {
  return Math.round(e * devicePixelRatio) / devicePixelRatio;
}
function Ho(e) {
  return Math.ceil(e * devicePixelRatio) / devicePixelRatio;
}
let Ol = !0;
const Fa = [];
function xm(e) {
  !Ol || Fa.length ? (Fa.push(e), Rl()) : (Ol = !1, e(), Rl());
}
let zo = -1;
function Rl() {
  cancelAnimationFrame(zo), zo = requestAnimationFrame(() => {
    const e = Fa.shift();
    e && e(), Fa.length ? Rl() : Ol = !0;
  });
}
const Pa = {
  none: null,
  close: Pm,
  block: Im,
  reposition: _m
}, Vm = M({
  scrollStrategy: {
    type: [String, Function],
    default: "block",
    validator: (e) => typeof e == "function" || e in Pa
  }
}, "VOverlay-scroll-strategies");
function Cm(e, n) {
  if (!xe) return;
  let t;
  Ne(async () => {
    t == null || t.stop(), n.isActive.value && e.scrollStrategy && (t = Ul(), await new Promise((a) => setTimeout(a)), t.active && t.run(() => {
      var a;
      typeof e.scrollStrategy == "function" ? e.scrollStrategy(n, e, t) : (a = Pa[e.scrollStrategy]) == null || a.call(Pa, n, e, t);
    }));
  }), tt(() => {
    t == null || t.stop();
  });
}
function Pm(e) {
  function n(t) {
    e.isActive.value = !1;
  }
  cs(e.targetEl.value ?? e.contentEl.value, n);
}
function Im(e, n) {
  var o;
  const t = (o = e.root.value) == null ? void 0 : o.offsetParent, a = [.../* @__PURE__ */ new Set([...Zn(e.targetEl.value, n.contained ? t : void 0), ...Zn(e.contentEl.value, n.contained ? t : void 0)])].filter((u) => !u.classList.contains("v-overlay-scroll-blocked")), l = window.innerWidth - document.documentElement.offsetWidth, i = ((u) => ui(u) && u)(t || document.documentElement);
  i && e.root.value.classList.add("v-overlay--scroll-blocked"), a.forEach((u, s) => {
    u.style.setProperty("--v-body-scroll-x", Z(-u.scrollLeft)), u.style.setProperty("--v-body-scroll-y", Z(-u.scrollTop)), u !== document.documentElement && u.style.setProperty("--v-scrollbar-offset", Z(l)), u.classList.add("v-overlay-scroll-blocked");
  }), tt(() => {
    a.forEach((u, s) => {
      const c = parseFloat(u.style.getPropertyValue("--v-body-scroll-x")), d = parseFloat(u.style.getPropertyValue("--v-body-scroll-y")), f = u.style.scrollBehavior;
      u.style.scrollBehavior = "auto", u.style.removeProperty("--v-body-scroll-x"), u.style.removeProperty("--v-body-scroll-y"), u.style.removeProperty("--v-scrollbar-offset"), u.classList.remove("v-overlay-scroll-blocked"), u.scrollLeft = -c, u.scrollTop = -d, u.style.scrollBehavior = f;
    }), i && e.root.value.classList.remove("v-overlay--scroll-blocked");
  });
}
function _m(e, n, t) {
  let a = !1, l = -1, i = -1;
  function o(u) {
    xm(() => {
      var d, f;
      const s = performance.now();
      (f = (d = e.updateLocation).value) == null || f.call(d, u), a = (performance.now() - s) / (1e3 / 60) > 2;
    });
  }
  i = (typeof requestIdleCallback > "u" ? (u) => u() : requestIdleCallback)(() => {
    t.run(() => {
      cs(e.targetEl.value ?? e.contentEl.value, (u) => {
        a ? (cancelAnimationFrame(l), l = requestAnimationFrame(() => {
          l = requestAnimationFrame(() => {
            o(u);
          });
        })) : o(u);
      });
    });
  }), tt(() => {
    typeof cancelIdleCallback < "u" && cancelIdleCallback(i), cancelAnimationFrame(l);
  });
}
function cs(e, n) {
  const t = [document, ...Zn(e)];
  t.forEach((a) => {
    a.addEventListener("scroll", n, {
      passive: !0
    });
  }), tt(() => {
    t.forEach((a) => {
      a.removeEventListener("scroll", n);
    });
  });
}
const Nl = Symbol.for("vuetify:v-menu"), Si = M({
  closeDelay: [Number, String],
  openDelay: [Number, String]
}, "delay");
function wi(e, n) {
  let t = () => {
  };
  function a(o) {
    t == null || t();
    const u = Number(o ? e.openDelay : e.closeDelay);
    return new Promise((s) => {
      t = dd(u, () => {
        n == null || n(o), s(o);
      });
    });
  }
  function l() {
    return a(!0);
  }
  function i() {
    return a(!1);
  }
  return {
    clearDelay: t,
    runOpenDelay: l,
    runCloseDelay: i
  };
}
const Tm = M({
  target: [String, Object],
  activator: [String, Object],
  activatorProps: {
    type: Object,
    default: () => ({})
  },
  openOnClick: {
    type: Boolean,
    default: void 0
  },
  openOnHover: Boolean,
  openOnFocus: {
    type: Boolean,
    default: void 0
  },
  closeOnContentClick: Boolean,
  ...Si()
}, "VOverlay-activator");
function Am(e, n) {
  let {
    isActive: t,
    isTop: a,
    contentEl: l
  } = n;
  const i = Fe("useActivator"), o = W();
  let u = !1, s = !1, c = !0;
  const d = b(() => e.openOnFocus || e.openOnFocus == null && e.openOnHover), f = b(() => e.openOnClick || e.openOnClick == null && !e.openOnHover && !d.value), {
    runOpenDelay: v,
    runCloseDelay: m
  } = wi(e, (x) => {
    x === (e.openOnHover && u || d.value && s) && !(e.openOnHover && t.value && !a.value) && (t.value !== x && (c = !0), t.value = x);
  }), y = W(), g = {
    onClick: (x) => {
      x.stopPropagation(), o.value = x.currentTarget || x.target, t.value || (y.value = [x.clientX, x.clientY]), t.value = !t.value;
    },
    onMouseenter: (x) => {
      var w;
      (w = x.sourceCapabilities) != null && w.firesTouchEvents || (u = !0, o.value = x.currentTarget || x.target, v());
    },
    onMouseleave: (x) => {
      u = !1, m();
    },
    onFocus: (x) => {
      Tn(x.target, ":focus-visible") !== !1 && (s = !0, x.stopPropagation(), o.value = x.currentTarget || x.target, v());
    },
    onBlur: (x) => {
      s = !1, x.stopPropagation(), m();
    }
  }, h = b(() => {
    const x = {};
    return f.value && (x.onClick = g.onClick), e.openOnHover && (x.onMouseenter = g.onMouseenter, x.onMouseleave = g.onMouseleave), d.value && (x.onFocus = g.onFocus, x.onBlur = g.onBlur), x;
  }), k = b(() => {
    const x = {};
    if (e.openOnHover && (x.onMouseenter = () => {
      u = !0, v();
    }, x.onMouseleave = () => {
      u = !1, m();
    }), d.value && (x.onFocusin = () => {
      s = !0, v();
    }, x.onFocusout = () => {
      s = !1, m();
    }), e.closeOnContentClick) {
      const w = ye(Nl, null);
      x.onClick = () => {
        t.value = !1, w == null || w.closeParents();
      };
    }
    return x;
  }), S = b(() => {
    const x = {};
    return e.openOnHover && (x.onMouseenter = () => {
      c && (u = !0, c = !1, v());
    }, x.onMouseleave = () => {
      u = !1, m();
    }), x;
  });
  X(a, (x) => {
    var w;
    x && (e.openOnHover && !u && (!d.value || !s) || d.value && !s && (!e.openOnHover || !u)) && !((w = l.value) != null && w.contains(document.activeElement)) && (t.value = !1);
  }), X(t, (x) => {
    x || setTimeout(() => {
      y.value = void 0;
    });
  }, {
    flush: "post"
  });
  const I = Ta();
  Ne(() => {
    I.value && Se(() => {
      o.value = I.el;
    });
  });
  const T = Ta(), V = b(() => e.target === "cursor" && y.value ? y.value : T.value ? T.el : ds(e.target, i) || o.value), C = b(() => Array.isArray(V.value) ? void 0 : V.value);
  let B;
  return X(() => !!e.activator, (x) => {
    x && xe ? (B = Ul(), B.run(() => {
      Bm(e, i, {
        activatorEl: o,
        activatorEvents: h
      });
    })) : B && B.stop();
  }, {
    flush: "post",
    immediate: !0
  }), tt(() => {
    B == null || B.stop();
  }), {
    activatorEl: o,
    activatorRef: I,
    target: V,
    targetEl: C,
    targetRef: T,
    activatorEvents: h,
    contentEvents: k,
    scrimEvents: S
  };
}
function Bm(e, n, t) {
  let {
    activatorEl: a,
    activatorEvents: l
  } = t;
  X(() => e.activator, (s, c) => {
    if (c && s !== c) {
      const d = u(c);
      d && o(d);
    }
    s && Se(() => i());
  }, {
    immediate: !0
  }), X(() => e.activatorProps, () => {
    i();
  }), tt(() => {
    o();
  });
  function i() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : u(), c = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && md(s, N(l.value, c));
  }
  function o() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : u(), c = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && gd(s, N(l.value, c));
  }
  function u() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : e.activator;
    const c = ds(s, n);
    return a.value = (c == null ? void 0 : c.nodeType) === Node.ELEMENT_NODE ? c : void 0, a.value;
  }
}
function ds(e, n) {
  var a, l;
  if (!e) return;
  let t;
  if (e === "parent") {
    let i = (l = (a = n == null ? void 0 : n.proxy) == null ? void 0 : a.$el) == null ? void 0 : l.parentNode;
    for (; i != null && i.hasAttribute("data-no-activator"); )
      i = i.parentNode;
    t = i;
  } else typeof e == "string" ? t = document.querySelector(e) : "$el" in e ? t = e.$el : t = e;
  return t;
}
function vs() {
  if (!xe) return K(!1);
  const {
    ssr: e
  } = bt();
  if (e) {
    const n = K(!1);
    return Ke(() => {
      n.value = !0;
    }), n;
  } else
    return K(!0);
}
const xi = M({
  eager: Boolean
}, "lazy");
function Vi(e, n) {
  const t = K(!1), a = b(() => t.value || e.eager || n.value);
  X(n, () => t.value = !0);
  function l() {
    e.eager || (t.value = !1);
  }
  return {
    isBooted: t,
    hasContent: a,
    onAfterLeave: l
  };
}
function Sn() {
  const n = Fe("useScopeId").vnode.scopeId;
  return {
    scopeId: n ? {
      [n]: ""
    } : void 0
  };
}
const Wo = Symbol.for("vuetify:stack"), Kn = it([]);
function Dm(e, n, t) {
  const a = Fe("useStack"), l = !t, i = ye(Wo, void 0), o = it({
    activeChildren: /* @__PURE__ */ new Set()
  });
  Ae(Wo, o);
  const u = K(+n.value);
  rt(e, () => {
    var f;
    const d = (f = Kn.at(-1)) == null ? void 0 : f[1];
    u.value = d ? d + 10 : +n.value, l && Kn.push([a.uid, u.value]), i == null || i.activeChildren.add(a.uid), tt(() => {
      if (l) {
        const v = Ee(Kn).findIndex((m) => m[0] === a.uid);
        Kn.splice(v, 1);
      }
      i == null || i.activeChildren.delete(a.uid);
    });
  });
  const s = K(!0);
  l && Ne(() => {
    var f;
    const d = ((f = Kn.at(-1)) == null ? void 0 : f[0]) === a.uid;
    setTimeout(() => s.value = d);
  });
  const c = b(() => !o.activeChildren.size);
  return {
    globalTop: Kl(s),
    localTop: c,
    stackStyles: b(() => ({
      zIndex: u.value
    }))
  };
}
function Mm(e) {
  return {
    teleportTarget: b(() => {
      const t = e();
      if (t === !0 || !xe) return;
      const a = t === !1 ? document.body : typeof t == "string" ? document.querySelector(t) : t;
      if (a == null) {
        Ha(`Unable to locate target ${t}`);
        return;
      }
      let l = [...a.children].find((i) => i.matches(".v-overlay-container"));
      return l || (l = document.createElement("div"), l.className = "v-overlay-container", a.appendChild(l)), l;
    })
  };
}
function Em() {
  return !0;
}
function fs(e, n, t) {
  if (!e || ms(e, t) === !1) return !1;
  const a = Qr(n);
  if (typeof ShadowRoot < "u" && a instanceof ShadowRoot && a.host === e.target) return !1;
  const l = (typeof t.value == "object" && t.value.include || (() => []))();
  return l.push(n), !l.some((i) => i == null ? void 0 : i.contains(e.target));
}
function ms(e, n) {
  return (typeof n.value == "object" && n.value.closeConditional || Em)(e);
}
function pm(e, n, t) {
  const a = typeof t.value == "function" ? t.value : t.value.handler;
  e.shadowTarget = e.target, n._clickOutside.lastMousedownWasOutside && fs(e, n, t) && setTimeout(() => {
    ms(e, t) && a && a(e);
  }, 0);
}
function jo(e, n) {
  const t = Qr(e);
  n(document), typeof ShadowRoot < "u" && t instanceof ShadowRoot && n(t);
}
const $m = {
  // [data-app] may not be found
  // if using bind, inserted makes
  // sure that the root element is
  // available, iOS does not support
  // clicks on body
  mounted(e, n) {
    const t = (l) => pm(l, e, n), a = (l) => {
      e._clickOutside.lastMousedownWasOutside = fs(l, e, n);
    };
    jo(e, (l) => {
      l.addEventListener("click", t, !0), l.addEventListener("mousedown", a, !0);
    }), e._clickOutside || (e._clickOutside = {
      lastMousedownWasOutside: !1
    }), e._clickOutside[n.instance.$.uid] = {
      onClick: t,
      onMousedown: a
    };
  },
  beforeUnmount(e, n) {
    e._clickOutside && (jo(e, (t) => {
      var i;
      if (!t || !((i = e._clickOutside) != null && i[n.instance.$.uid])) return;
      const {
        onClick: a,
        onMousedown: l
      } = e._clickOutside[n.instance.$.uid];
      t.removeEventListener("click", a, !0), t.removeEventListener("mousedown", l, !0);
    }), delete e._clickOutside[n.instance.$.uid]);
  }
};
function Fm(e) {
  const {
    modelValue: n,
    color: t,
    ...a
  } = e;
  return r(Ht, {
    name: "fade-transition",
    appear: !0
  }, {
    default: () => [e.modelValue && r("div", N({
      class: ["v-overlay__scrim", e.color.backgroundColorClasses.value],
      style: e.color.backgroundColorStyles.value
    }, a), null)]
  });
}
const da = M({
  absolute: Boolean,
  attach: [Boolean, String, Object],
  closeOnBack: {
    type: Boolean,
    default: !0
  },
  contained: Boolean,
  contentClass: null,
  contentProps: null,
  disabled: Boolean,
  opacity: [Number, String],
  noClickAnimation: Boolean,
  modelValue: Boolean,
  persistent: Boolean,
  scrim: {
    type: [Boolean, String],
    default: !0
  },
  zIndex: {
    type: [Number, String],
    default: 2e3
  },
  ...Tm(),
  ...ee(),
  ...He(),
  ...xi(),
  ...ym(),
  ...Vm(),
  ...be(),
  ...Vt()
}, "VOverlay"), Ft = O()({
  name: "VOverlay",
  directives: {
    ClickOutside: $m
  },
  inheritAttrs: !1,
  props: {
    _disableGlobalStack: Boolean,
    ...da()
  },
  emits: {
    "click:outside": (e) => !0,
    "update:modelValue": (e) => !0,
    afterEnter: () => !0,
    afterLeave: () => !0
  },
  setup(e, n) {
    let {
      slots: t,
      attrs: a,
      emit: l
    } = n;
    const i = Fe("VOverlay"), o = W(), u = W(), s = W(), c = le(e, "modelValue"), d = b({
      get: () => c.value,
      set: (Y) => {
        Y && e.disabled || (c.value = Y);
      }
    }), {
      themeClasses: f
    } = we(e), {
      rtlClasses: v,
      isRtl: m
    } = We(), {
      hasContent: y,
      onAfterLeave: g
    } = Vi(e, d), h = Ce(b(() => typeof e.scrim == "string" ? e.scrim : null)), {
      globalTop: k,
      localTop: S,
      stackStyles: I
    } = Dm(d, F(e, "zIndex"), e._disableGlobalStack), {
      activatorEl: T,
      activatorRef: V,
      target: C,
      targetEl: B,
      targetRef: x,
      activatorEvents: w,
      contentEvents: A,
      scrimEvents: _
    } = Am(e, {
      isActive: d,
      isTop: S,
      contentEl: s
    }), {
      teleportTarget: P
    } = Mm(() => {
      var oe, Pe, de;
      const Y = e.attach || e.contained;
      if (Y) return Y;
      const ae = ((oe = T == null ? void 0 : T.value) == null ? void 0 : oe.getRootNode()) || ((de = (Pe = i.proxy) == null ? void 0 : Pe.$el) == null ? void 0 : de.getRootNode());
      return ae instanceof ShadowRoot ? ae : !1;
    }), {
      dimensionStyles: D
    } = ze(e), $ = vs(), {
      scopeId: R
    } = Sn();
    X(() => e.disabled, (Y) => {
      Y && (d.value = !1);
    });
    const {
      contentStyles: j,
      updateLocation: q
    } = bm(e, {
      isRtl: m,
      contentEl: s,
      target: C,
      isActive: d
    });
    Cm(e, {
      root: o,
      contentEl: s,
      targetEl: B,
      isActive: d,
      updateLocation: q
    });
    function z(Y) {
      l("click:outside", Y), e.persistent ? ne() : d.value = !1;
    }
    function p(Y) {
      return d.value && k.value && // If using scrim, only close if clicking on it rather than anything opened on top
      (!e.scrim || Y.target === u.value || Y instanceof MouseEvent && Y.shadowTarget === u.value);
    }
    xe && X(d, (Y) => {
      Y ? window.addEventListener("keydown", E) : window.removeEventListener("keydown", E);
    }, {
      immediate: !0
    }), nt(() => {
      xe && window.removeEventListener("keydown", E);
    });
    function E(Y) {
      var ae, oe;
      Y.key === "Escape" && k.value && (e.persistent ? ne() : (d.value = !1, (ae = s.value) != null && ae.contains(document.activeElement) && ((oe = T.value) == null || oe.focus())));
    }
    const L = Au();
    rt(() => e.closeOnBack, () => {
      wf(L, (Y) => {
        k.value && d.value ? (Y(!1), e.persistent ? ne() : d.value = !1) : Y();
      });
    });
    const G = W();
    X(() => d.value && (e.absolute || e.contained) && P.value == null, (Y) => {
      if (Y) {
        const ae = ri(o.value);
        ae && ae !== document.scrollingElement && (G.value = ae.scrollTop);
      }
    });
    function ne() {
      e.noClickAnimation || s.value && en(s.value, [{
        transformOrigin: "center"
      }, {
        transform: "scale(1.03)"
      }, {
        transformOrigin: "center"
      }], {
        duration: 150,
        easing: Xn
      });
    }
    function te() {
      l("afterEnter");
    }
    function ue() {
      g(), l("afterLeave");
    }
    return H(() => {
      var Y;
      return r(ie, null, [(Y = t.activator) == null ? void 0 : Y.call(t, {
        isActive: d.value,
        targetRef: x,
        props: N({
          ref: V
        }, w.value, e.activatorProps)
      }), $.value && y.value && r(Uc, {
        disabled: !P.value,
        to: P.value
      }, {
        default: () => [r("div", N({
          class: ["v-overlay", {
            "v-overlay--absolute": e.absolute || e.contained,
            "v-overlay--active": d.value,
            "v-overlay--contained": e.contained
          }, f.value, v.value, e.class],
          style: [I.value, {
            "--v-overlay-opacity": e.opacity,
            top: Z(G.value)
          }, e.style],
          ref: o
        }, R, a), [r(Fm, N({
          color: h,
          modelValue: d.value && !!e.scrim,
          ref: u
        }, _.value), null), r(Je, {
          appear: !0,
          persisted: !0,
          transition: e.transition,
          target: C.value,
          onAfterEnter: te,
          onAfterLeave: ue
        }, {
          default: () => {
            var ae;
            return [$e(r("div", N({
              ref: s,
              class: ["v-overlay__content", e.contentClass],
              style: [D.value, j.value]
            }, A.value, e.contentProps), [(ae = t.default) == null ? void 0 : ae.call(t, {
              isActive: d
            })]), [[xt, d.value], [dt("click-outside"), {
              handler: z,
              closeConditional: p,
              include: () => [T.value]
            }]])];
          }
        })])]
      })]);
    }), {
      activatorEl: T,
      scrimEl: u,
      target: C,
      animateClick: ne,
      contentEl: s,
      globalTop: k,
      localTop: S,
      updateLocation: q
    };
  }
}), wl = Symbol("Forwarded refs");
function xl(e, n) {
  let t = e;
  for (; t; ) {
    const a = Reflect.getOwnPropertyDescriptor(t, n);
    if (a) return a;
    t = Object.getPrototypeOf(t);
  }
}
function gt(e) {
  for (var n = arguments.length, t = new Array(n > 1 ? n - 1 : 0), a = 1; a < n; a++)
    t[a - 1] = arguments[a];
  return e[wl] = t, new Proxy(e, {
    get(l, i) {
      if (Reflect.has(l, i))
        return Reflect.get(l, i);
      if (!(typeof i == "symbol" || i.startsWith("$") || i.startsWith("__"))) {
        for (const o of t)
          if (o.value && Reflect.has(o.value, i)) {
            const u = Reflect.get(o.value, i);
            return typeof u == "function" ? u.bind(o.value) : u;
          }
      }
    },
    has(l, i) {
      if (Reflect.has(l, i))
        return !0;
      if (typeof i == "symbol" || i.startsWith("$") || i.startsWith("__")) return !1;
      for (const o of t)
        if (o.value && Reflect.has(o.value, i))
          return !0;
      return !1;
    },
    set(l, i, o) {
      if (Reflect.has(l, i))
        return Reflect.set(l, i, o);
      if (typeof i == "symbol" || i.startsWith("$") || i.startsWith("__")) return !1;
      for (const u of t)
        if (u.value && Reflect.has(u.value, i))
          return Reflect.set(u.value, i, o);
      return !1;
    },
    getOwnPropertyDescriptor(l, i) {
      var u;
      const o = Reflect.getOwnPropertyDescriptor(l, i);
      if (o) return o;
      if (!(typeof i == "symbol" || i.startsWith("$") || i.startsWith("__"))) {
        for (const s of t) {
          if (!s.value) continue;
          const c = xl(s.value, i) ?? ("_" in s.value ? xl((u = s.value._) == null ? void 0 : u.setupState, i) : void 0);
          if (c) return c;
        }
        for (const s of t) {
          const c = s.value && s.value[wl];
          if (!c) continue;
          const d = c.slice();
          for (; d.length; ) {
            const f = d.shift(), v = xl(f.value, i);
            if (v) return v;
            const m = f.value && f.value[wl];
            m && d.push(...m);
          }
        }
      }
    }
  });
}
const gs = M({
  // TODO
  // disableKeys: Boolean,
  id: String,
  submenu: Boolean,
  ...Ve(da({
    closeDelay: 250,
    closeOnContentClick: !0,
    locationStrategy: "connected",
    location: void 0,
    openDelay: 300,
    scrim: !1,
    scrollStrategy: "reposition",
    transition: {
      component: ci
    }
  }), ["absolute"])
}, "VMenu"), Mn = O()({
  name: "VMenu",
  props: gs(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = le(e, "modelValue"), {
      scopeId: l
    } = Sn(), {
      isRtl: i
    } = We(), o = qe(), u = b(() => e.id || `v-menu-${o}`), s = W(), c = ye(Nl, null), d = K(/* @__PURE__ */ new Set());
    Ae(Nl, {
      register() {
        d.value.add(o);
      },
      unregister() {
        d.value.delete(o);
      },
      closeParents(h) {
        setTimeout(() => {
          var k;
          !d.value.size && !e.persistent && (h == null || (k = s.value) != null && k.contentEl && !vd(h, s.value.contentEl)) && (a.value = !1, c == null || c.closeParents());
        }, 40);
      }
    }), nt(() => c == null ? void 0 : c.unregister()), _r(() => a.value = !1);
    async function f(h) {
      var I, T, V;
      const k = h.relatedTarget, S = h.target;
      await Se(), a.value && k !== S && ((I = s.value) != null && I.contentEl) && // We're the topmost menu
      ((T = s.value) != null && T.globalTop) && // It isn't the document or the menu body
      ![document, s.value.contentEl].includes(S) && // It isn't inside the menu body
      !s.value.contentEl.contains(S) && ((V = qn(s.value.contentEl)[0]) == null || V.focus());
    }
    X(a, (h) => {
      h ? (c == null || c.register(), document.addEventListener("focusin", f, {
        once: !0
      })) : (c == null || c.unregister(), document.removeEventListener("focusin", f));
    });
    function v(h) {
      c == null || c.closeParents(h);
    }
    function m(h) {
      var k, S, I, T, V;
      if (!e.disabled)
        if (h.key === "Tab" || h.key === "Enter" && !e.closeOnContentClick) {
          if (h.key === "Enter" && (h.target instanceof HTMLTextAreaElement || h.target instanceof HTMLInputElement && h.target.closest("form"))) return;
          h.key === "Enter" && h.preventDefault(), $r(qn((k = s.value) == null ? void 0 : k.contentEl, !1), h.shiftKey ? "prev" : "next", (B) => B.tabIndex >= 0) || (a.value = !1, (I = (S = s.value) == null ? void 0 : S.activatorEl) == null || I.focus());
        } else e.submenu && h.key === (i.value ? "ArrowRight" : "ArrowLeft") && (a.value = !1, (V = (T = s.value) == null ? void 0 : T.activatorEl) == null || V.focus());
    }
    function y(h) {
      var S;
      if (e.disabled) return;
      const k = (S = s.value) == null ? void 0 : S.contentEl;
      k && a.value ? h.key === "ArrowDown" ? (h.preventDefault(), h.stopImmediatePropagation(), an(k, "next")) : h.key === "ArrowUp" ? (h.preventDefault(), h.stopImmediatePropagation(), an(k, "prev")) : e.submenu && (h.key === (i.value ? "ArrowRight" : "ArrowLeft") ? a.value = !1 : h.key === (i.value ? "ArrowLeft" : "ArrowRight") && (h.preventDefault(), an(k, "first"))) : (e.submenu ? h.key === (i.value ? "ArrowLeft" : "ArrowRight") : ["ArrowDown", "ArrowUp"].includes(h.key)) && (a.value = !0, h.preventDefault(), setTimeout(() => setTimeout(() => y(h))));
    }
    const g = b(() => N({
      "aria-haspopup": "menu",
      "aria-expanded": String(a.value),
      "aria-owns": u.value,
      onKeydown: y
    }, e.activatorProps));
    return H(() => {
      const h = Ft.filterProps(e);
      return r(Ft, N({
        ref: s,
        id: u.value,
        class: ["v-menu", e.class],
        style: e.style
      }, h, {
        modelValue: a.value,
        "onUpdate:modelValue": (k) => a.value = k,
        absolute: !0,
        activatorProps: g.value,
        location: e.location ?? (e.submenu ? "end" : "bottom"),
        "onClick:outside": v,
        onKeydown: m
      }, l), {
        activator: t.activator,
        default: function() {
          for (var k = arguments.length, S = new Array(k), I = 0; I < k; I++)
            S[I] = arguments[I];
          return r(me, {
            root: "VMenu"
          }, {
            default: () => {
              var T;
              return [(T = t.default) == null ? void 0 : T.call(t, ...S)];
            }
          });
        }
      });
    }), gt({
      id: u,
      ΨopenChildren: d
    }, s);
  }
}), Lm = M({
  active: Boolean,
  disabled: Boolean,
  max: [Number, String],
  value: {
    type: [Number, String],
    default: 0
  },
  ...ee(),
  ...Vt({
    transition: {
      component: wu
    }
  })
}, "VCounter"), Ci = O()({
  name: "VCounter",
  functional: !0,
  props: Lm(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = b(() => e.max ? `${e.value} / ${e.max}` : String(e.value));
    return H(() => r(Je, {
      transition: e.transition
    }, {
      default: () => [$e(r("div", {
        class: ["v-counter", {
          "text-error": e.max && !e.disabled && parseFloat(e.value) > parseFloat(e.max)
        }, e.class],
        style: e.style
      }, [t.default ? t.default({
        counter: a.value,
        max: e.max,
        value: e.value
      }) : a.value]), [[xt, e.active]])]
    })), {};
  }
}), Om = M({
  floating: Boolean,
  ...ee()
}, "VFieldLabel"), wa = O()({
  name: "VFieldLabel",
  props: Om(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return H(() => r(sa, {
      class: ["v-field-label", {
        "v-field-label--floating": e.floating
      }, e.class],
      style: e.style,
      "aria-hidden": e.floating || void 0
    }, t)), {};
  }
}), Rm = ["underlined", "outlined", "filled", "solo", "solo-inverted", "solo-filled", "plain"], va = M({
  appendInnerIcon: re,
  bgColor: String,
  clearable: Boolean,
  clearIcon: {
    type: re,
    default: "$clear"
  },
  active: Boolean,
  centerAffix: {
    type: Boolean,
    default: void 0
  },
  color: String,
  baseColor: String,
  dirty: Boolean,
  disabled: {
    type: Boolean,
    default: null
  },
  error: Boolean,
  flat: Boolean,
  label: String,
  persistentClear: Boolean,
  prependInnerIcon: re,
  reverse: Boolean,
  singleLine: Boolean,
  variant: {
    type: String,
    default: "filled",
    validator: (e) => Rm.includes(e)
  },
  "onClick:clear": Ye(),
  "onClick:appendInner": Ye(),
  "onClick:prependInner": Ye(),
  ...ee(),
  ...Qa(),
  ...Me(),
  ...be()
}, "VField"), fa = O()({
  name: "VField",
  inheritAttrs: !1,
  props: {
    id: String,
    ...Wn(),
    ...va()
  },
  emits: {
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      emit: a,
      slots: l
    } = n;
    const {
      themeClasses: i
    } = we(e), {
      loaderClasses: o
    } = oa(e), {
      focusClasses: u,
      isFocused: s,
      focus: c,
      blur: d
    } = Et(e), {
      InputIcon: f
    } = Nu(e), {
      roundedClasses: v
    } = Le(e), {
      rtlClasses: m
    } = We(), y = b(() => e.dirty || e.active), g = b(() => !e.singleLine && !!(e.label || l.label)), h = qe(), k = b(() => e.id || `input-${h}`), S = b(() => `${k.value}-messages`), I = W(), T = W(), V = W(), C = b(() => ["plain", "underlined"].includes(e.variant)), {
      backgroundColorClasses: B,
      backgroundColorStyles: x
    } = Ce(F(e, "bgColor")), {
      textColorClasses: w,
      textColorStyles: A
    } = Ue(b(() => e.error || e.disabled ? void 0 : y.value && s.value ? e.color : e.baseColor));
    X(y, ($) => {
      if (g.value) {
        const R = I.value.$el, j = T.value.$el;
        requestAnimationFrame(() => {
          const q = ai(R), z = j.getBoundingClientRect(), p = z.x - q.x, E = z.y - q.y - (q.height / 2 - z.height / 2), L = z.width / 0.75, G = Math.abs(L - q.width) > 1 ? {
            maxWidth: Z(L)
          } : void 0, ne = getComputedStyle(R), te = getComputedStyle(j), ue = parseFloat(ne.transitionDuration) * 1e3 || 150, Y = parseFloat(te.getPropertyValue("--v-field-label-scale")), ae = te.getPropertyValue("color");
          R.style.visibility = "visible", j.style.visibility = "hidden", en(R, {
            transform: `translate(${p}px, ${E}px) scale(${Y})`,
            color: ae,
            ...G
          }, {
            duration: ue,
            easing: Xn,
            direction: $ ? "normal" : "reverse"
          }).finished.then(() => {
            R.style.removeProperty("visibility"), j.style.removeProperty("visibility");
          });
        });
      }
    }, {
      flush: "post"
    });
    const _ = b(() => ({
      isActive: y,
      isFocused: s,
      controlRef: V,
      blur: d,
      focus: c
    }));
    function P($) {
      $.target !== document.activeElement && $.preventDefault();
    }
    function D($) {
      var R;
      $.key !== "Enter" && $.key !== " " || ($.preventDefault(), $.stopPropagation(), (R = e["onClick:clear"]) == null || R.call(e, new MouseEvent("click")));
    }
    return H(() => {
      var p, E, L;
      const $ = e.variant === "outlined", R = !!(l["prepend-inner"] || e.prependInnerIcon), j = !!(e.clearable || l.clear), q = !!(l["append-inner"] || e.appendInnerIcon || j), z = () => l.label ? l.label({
        ..._.value,
        label: e.label,
        props: {
          for: k.value
        }
      }) : e.label;
      return r("div", N({
        class: ["v-field", {
          "v-field--active": y.value,
          "v-field--appended": q,
          "v-field--center-affix": e.centerAffix ?? !C.value,
          "v-field--disabled": e.disabled,
          "v-field--dirty": e.dirty,
          "v-field--error": e.error,
          "v-field--flat": e.flat,
          "v-field--has-background": !!e.bgColor,
          "v-field--persistent-clear": e.persistentClear,
          "v-field--prepended": R,
          "v-field--reverse": e.reverse,
          "v-field--single-line": e.singleLine,
          "v-field--no-label": !z(),
          [`v-field--variant-${e.variant}`]: !0
        }, i.value, B.value, u.value, o.value, v.value, m.value, e.class],
        style: [x.value, e.style],
        onClick: P
      }, t), [r("div", {
        class: "v-field__overlay"
      }, null), r(ra, {
        name: "v-field",
        active: !!e.loading,
        color: e.error ? "error" : typeof e.loading == "string" ? e.loading : e.color
      }, {
        default: l.loader
      }), R && r("div", {
        key: "prepend",
        class: "v-field__prepend-inner"
      }, [e.prependInnerIcon && r(f, {
        key: "prepend-icon",
        name: "prependInner"
      }, null), (p = l["prepend-inner"]) == null ? void 0 : p.call(l, _.value)]), r("div", {
        class: "v-field__field",
        "data-no-activator": ""
      }, [["filled", "solo", "solo-inverted", "solo-filled"].includes(e.variant) && g.value && r(wa, {
        key: "floating-label",
        ref: T,
        class: [w.value],
        floating: !0,
        for: k.value,
        style: A.value
      }, {
        default: () => [z()]
      }), r(wa, {
        ref: I,
        for: k.value
      }, {
        default: () => [z()]
      }), (E = l.default) == null ? void 0 : E.call(l, {
        ..._.value,
        props: {
          id: k.value,
          class: "v-field__input",
          "aria-describedby": S.value
        },
        focus: c,
        blur: d
      })]), j && r(xu, {
        key: "clear"
      }, {
        default: () => [$e(r("div", {
          class: "v-field__clearable",
          onMousedown: (G) => {
            G.preventDefault(), G.stopPropagation();
          }
        }, [r(me, {
          defaults: {
            VIcon: {
              icon: e.clearIcon
            }
          }
        }, {
          default: () => [l.clear ? l.clear({
            ..._.value,
            props: {
              onKeydown: D,
              onFocus: c,
              onBlur: d,
              onClick: e["onClick:clear"]
            }
          }) : r(f, {
            name: "clear",
            onKeydown: D,
            onFocus: c,
            onBlur: d
          }, null)]
        })]), [[xt, e.dirty]])]
      }), q && r("div", {
        key: "append",
        class: "v-field__append-inner"
      }, [(L = l["append-inner"]) == null ? void 0 : L.call(l, _.value), e.appendInnerIcon && r(f, {
        key: "append-icon",
        name: "appendInner"
      }, null)]), r("div", {
        class: ["v-field__outline", w.value],
        style: A.value
      }, [$ && r(ie, null, [r("div", {
        class: "v-field__outline__start"
      }, null), g.value && r("div", {
        class: "v-field__outline__notch"
      }, [r(wa, {
        ref: T,
        floating: !0,
        for: k.value
      }, {
        default: () => [z()]
      })]), r("div", {
        class: "v-field__outline__end"
      }, null)]), C.value && g.value && r(wa, {
        ref: T,
        floating: !0,
        for: k.value
      }, {
        default: () => [z()]
      })])]);
    }), {
      controlRef: V
    };
  }
});
function Pi(e) {
  const n = Object.keys(fa.props).filter((t) => !Wa(t) && t !== "class" && t !== "style");
  return ei(e, n);
}
const Nm = ["color", "file", "time", "date", "datetime-local", "week", "month"], Yn = M({
  autofocus: Boolean,
  counter: [Boolean, Number, String],
  counterValue: [Number, Function],
  prefix: String,
  placeholder: String,
  persistentPlaceholder: Boolean,
  persistentCounter: Boolean,
  suffix: String,
  role: String,
  type: {
    type: String,
    default: "text"
  },
  modelModifiers: Object,
  ...Ot(),
  ...va()
}, "VTextField"), _t = O()({
  name: "VTextField",
  directives: {
    Intersect: Xa
  },
  inheritAttrs: !1,
  props: Yn(),
  emits: {
    "click:control": (e) => !0,
    "mousedown:control": (e) => !0,
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      emit: a,
      slots: l
    } = n;
    const i = le(e, "modelValue"), {
      isFocused: o,
      focus: u,
      blur: s
    } = Et(e), c = b(() => typeof e.counterValue == "function" ? e.counterValue(i.value) : typeof e.counterValue == "number" ? e.counterValue : (i.value ?? "").toString().length), d = b(() => {
      if (t.maxlength) return t.maxlength;
      if (!(!e.counter || typeof e.counter != "number" && typeof e.counter != "string"))
        return e.counter;
    }), f = b(() => ["plain", "underlined"].includes(e.variant));
    function v(C, B) {
      var x, w;
      !e.autofocus || !C || (w = (x = B[0].target) == null ? void 0 : x.focus) == null || w.call(x);
    }
    const m = W(), y = W(), g = W(), h = b(() => Nm.includes(e.type) || e.persistentPlaceholder || o.value || e.active);
    function k() {
      var C;
      g.value !== document.activeElement && ((C = g.value) == null || C.focus()), o.value || u();
    }
    function S(C) {
      a("mousedown:control", C), C.target !== g.value && (k(), C.preventDefault());
    }
    function I(C) {
      k(), a("click:control", C);
    }
    function T(C) {
      C.stopPropagation(), k(), Se(() => {
        i.value = null, ni(e["onClick:clear"], C);
      });
    }
    function V(C) {
      var x;
      const B = C.target;
      if (i.value = B.value, (x = e.modelModifiers) != null && x.trim && ["text", "search", "password", "tel", "url"].includes(e.type)) {
        const w = [B.selectionStart, B.selectionEnd];
        Se(() => {
          B.selectionStart = w[0], B.selectionEnd = w[1];
        });
      }
    }
    return H(() => {
      const C = !!(l.counter || e.counter !== !1 && e.counter != null), B = !!(C || l.details), [x, w] = Yt(t), {
        modelValue: A,
        ..._
      } = et.filterProps(e), P = Pi(e);
      return r(et, N({
        ref: m,
        modelValue: i.value,
        "onUpdate:modelValue": (D) => i.value = D,
        class: ["v-text-field", {
          "v-text-field--prefixed": e.prefix,
          "v-text-field--suffixed": e.suffix,
          "v-input--plain-underlined": f.value
        }, e.class],
        style: e.style
      }, x, _, {
        centerAffix: !f.value,
        focused: o.value
      }), {
        ...l,
        default: (D) => {
          let {
            id: $,
            isDisabled: R,
            isDirty: j,
            isReadonly: q,
            isValid: z
          } = D;
          return r(fa, N({
            ref: y,
            onMousedown: S,
            onClick: I,
            "onClick:clear": T,
            "onClick:prependInner": e["onClick:prependInner"],
            "onClick:appendInner": e["onClick:appendInner"],
            role: e.role
          }, P, {
            id: $.value,
            active: h.value || j.value,
            dirty: j.value || e.dirty,
            disabled: R.value,
            focused: o.value,
            error: z.value === !1
          }), {
            ...l,
            default: (p) => {
              let {
                props: {
                  class: E,
                  ...L
                }
              } = p;
              const G = $e(r("input", N({
                ref: g,
                value: i.value,
                onInput: V,
                autofocus: e.autofocus,
                readonly: q.value,
                disabled: R.value,
                name: e.name,
                placeholder: e.placeholder,
                size: 1,
                type: e.type,
                onFocus: k,
                onBlur: s
              }, L, w), null), [[dt("intersect"), {
                handler: v
              }, null, {
                once: !0
              }]]);
              return r(ie, null, [e.prefix && r("span", {
                class: "v-text-field__prefix"
              }, [r("span", {
                class: "v-text-field__prefix__text"
              }, [e.prefix])]), l.default ? r("div", {
                class: E,
                "data-no-activator": ""
              }, [l.default(), G]) : Kc(G, {
                class: E
              }), e.suffix && r("span", {
                class: "v-text-field__suffix"
              }, [r("span", {
                class: "v-text-field__suffix__text"
              }, [e.suffix])])]);
            }
          });
        },
        details: B ? (D) => {
          var $;
          return r(ie, null, [($ = l.details) == null ? void 0 : $.call(l, D), C && r(ie, null, [r("span", null, null), r(Ci, {
            active: e.persistentCounter || o.value,
            value: c.value,
            max: d.value,
            disabled: e.disabled
          }, l.counter)])]);
        } : void 0
      });
    }), gt({}, m, y, g);
  }
}), Hm = M({
  renderless: Boolean,
  ...ee()
}, "VVirtualScrollItem"), hs = O()({
  name: "VVirtualScrollItem",
  inheritAttrs: !1,
  props: Hm(),
  emits: {
    "update:height": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      emit: a,
      slots: l
    } = n;
    const {
      resizeRef: i,
      contentRect: o
    } = wt(void 0, "border");
    X(() => {
      var u;
      return (u = o.value) == null ? void 0 : u.height;
    }, (u) => {
      u != null && a("update:height", u);
    }), H(() => {
      var u, s;
      return e.renderless ? r(ie, null, [(u = l.default) == null ? void 0 : u.call(l, {
        itemRef: i
      })]) : r("div", N({
        ref: i,
        class: ["v-virtual-scroll__item", e.class],
        style: e.style
      }, t), [(s = l.default) == null ? void 0 : s.call(l)]);
    });
  }
}), zm = -1, Wm = 1, Vl = 100, ys = M({
  itemHeight: {
    type: [Number, String],
    default: null
  },
  height: [Number, String]
}, "virtual");
function bs(e, n) {
  const t = bt(), a = K(0);
  Ne(() => {
    a.value = parseFloat(e.itemHeight || 0);
  });
  const l = K(0), i = K(Math.ceil(
    // Assume 16px items filling the entire screen height if
    // not provided. This is probably incorrect but it minimises
    // the chance of ending up with empty space at the bottom.
    // The default value is set here to avoid poisoning getSize()
    (parseInt(e.height) || t.height.value) / (a.value || 16)
  ) || 1), o = K(0), u = K(0), s = W(), c = W();
  let d = 0;
  const {
    resizeRef: f,
    contentRect: v
  } = wt();
  Ne(() => {
    f.value = s.value;
  });
  const m = b(() => {
    var p;
    return s.value === document.documentElement ? t.height.value : ((p = v.value) == null ? void 0 : p.height) || parseInt(e.height) || 0;
  }), y = b(() => !!(s.value && c.value && m.value && a.value));
  let g = Array.from({
    length: n.value.length
  }), h = Array.from({
    length: n.value.length
  });
  const k = K(0);
  let S = -1;
  function I(p) {
    return g[p] || a.value;
  }
  const T = od(() => {
    const p = performance.now();
    h[0] = 0;
    const E = n.value.length;
    for (let L = 1; L <= E - 1; L++)
      h[L] = (h[L - 1] || 0) + I(L - 1);
    k.value = Math.max(k.value, performance.now() - p);
  }, k), V = X(y, (p) => {
    p && (V(), d = c.value.offsetTop, T.immediate(), R(), ~S && Se(() => {
      xe && window.requestAnimationFrame(() => {
        q(S), S = -1;
      });
    }));
  });
  tt(() => {
    T.clear();
  });
  function C(p, E) {
    const L = g[p], G = a.value;
    a.value = G ? Math.min(a.value, E) : E, (L !== E || G !== a.value) && (g[p] = E, T());
  }
  function B(p) {
    return p = pe(p, 0, n.value.length - 1), h[p] || 0;
  }
  function x(p) {
    return jm(h, p);
  }
  let w = 0, A = 0, _ = 0;
  X(m, (p, E) => {
    E && (R(), p < E && requestAnimationFrame(() => {
      A = 0, R();
    }));
  });
  function P() {
    if (!s.value || !c.value) return;
    const p = s.value.scrollTop, E = performance.now();
    E - _ > 500 ? (A = Math.sign(p - w), d = c.value.offsetTop) : A = p - w, w = p, _ = E, R();
  }
  function D() {
    !s.value || !c.value || (A = 0, _ = 0, R());
  }
  let $ = -1;
  function R() {
    cancelAnimationFrame($), $ = requestAnimationFrame(j);
  }
  function j() {
    if (!s.value || !m.value) return;
    const p = w - d, E = Math.sign(A), L = Math.max(0, p - Vl), G = pe(x(L), 0, n.value.length), ne = p + m.value + Vl, te = pe(x(ne) + 1, G + 1, n.value.length);
    if (
      // Only update the side we're scrolling towards,
      // the other side will be updated incidentally
      (E !== zm || G < l.value) && (E !== Wm || te > i.value)
    ) {
      const ue = B(l.value) - B(G), Y = B(te) - B(i.value);
      Math.max(ue, Y) > Vl ? (l.value = G, i.value = te) : (G <= 0 && (l.value = G), te >= n.value.length && (i.value = te));
    }
    o.value = B(l.value), u.value = B(n.value.length) - B(i.value);
  }
  function q(p) {
    const E = B(p);
    !s.value || p && !E ? S = p : s.value.scrollTop = E;
  }
  const z = b(() => n.value.slice(l.value, i.value).map((p, E) => ({
    raw: p,
    index: E + l.value
  })));
  return X(n, () => {
    g = Array.from({
      length: n.value.length
    }), h = Array.from({
      length: n.value.length
    }), T.immediate(), R();
  }, {
    deep: !0
  }), {
    calculateVisibleItems: R,
    containerRef: s,
    markerRef: c,
    computedItems: z,
    paddingTop: o,
    paddingBottom: u,
    scrollToIndex: q,
    handleScroll: P,
    handleScrollend: D,
    handleItemResize: C
  };
}
function jm(e, n) {
  let t = e.length - 1, a = 0, l = 0, i = null, o = -1;
  if (e[t] < n)
    return t;
  for (; a <= t; )
    if (l = a + t >> 1, i = e[l], i > n)
      t = l - 1;
    else if (i < n)
      o = l, a = l + 1;
    else return i === n ? l : a;
  return o;
}
const Ym = M({
  items: {
    type: Array,
    default: () => []
  },
  renderless: Boolean,
  ...ys(),
  ...ee(),
  ...He()
}, "VVirtualScroll"), Ii = O()({
  name: "VVirtualScroll",
  props: Ym(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = Fe("VVirtualScroll"), {
      dimensionStyles: l
    } = ze(e), {
      calculateVisibleItems: i,
      containerRef: o,
      markerRef: u,
      handleScroll: s,
      handleScrollend: c,
      handleItemResize: d,
      scrollToIndex: f,
      paddingTop: v,
      paddingBottom: m,
      computedItems: y
    } = bs(e, F(e, "items"));
    return rt(() => e.renderless, () => {
      function g() {
        var S, I;
        const k = (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1) ? "addEventListener" : "removeEventListener";
        o.value === document.documentElement ? (document[k]("scroll", s, {
          passive: !0
        }), document[k]("scrollend", c)) : ((S = o.value) == null || S[k]("scroll", s, {
          passive: !0
        }), (I = o.value) == null || I[k]("scrollend", c));
      }
      Ke(() => {
        o.value = ri(a.vnode.el, !0), g(!0);
      }), tt(g);
    }), H(() => {
      const g = y.value.map((h) => r(hs, {
        key: h.index,
        renderless: e.renderless,
        "onUpdate:height": (k) => d(h.index, k)
      }, {
        default: (k) => {
          var S;
          return (S = t.default) == null ? void 0 : S.call(t, {
            item: h.raw,
            index: h.index,
            ...k
          });
        }
      }));
      return e.renderless ? r(ie, null, [r("div", {
        ref: u,
        class: "v-virtual-scroll__spacer",
        style: {
          paddingTop: Z(v.value)
        }
      }, null), g, r("div", {
        class: "v-virtual-scroll__spacer",
        style: {
          paddingBottom: Z(m.value)
        }
      }, null)]) : r("div", {
        ref: o,
        class: ["v-virtual-scroll", e.class],
        onScrollPassive: s,
        onScrollend: c,
        style: [l.value, e.style]
      }, [r("div", {
        ref: u,
        class: "v-virtual-scroll__container",
        style: {
          paddingTop: Z(v.value),
          paddingBottom: Z(m.value)
        }
      }, [g])]);
    }), {
      calculateVisibleItems: i,
      scrollToIndex: f
    };
  }
});
function _i(e, n) {
  const t = K(!1);
  let a;
  function l(u) {
    cancelAnimationFrame(a), t.value = !0, a = requestAnimationFrame(() => {
      a = requestAnimationFrame(() => {
        t.value = !1;
      });
    });
  }
  async function i() {
    await new Promise((u) => requestAnimationFrame(u)), await new Promise((u) => requestAnimationFrame(u)), await new Promise((u) => requestAnimationFrame(u)), await new Promise((u) => {
      if (t.value) {
        const s = X(t, () => {
          s(), u();
        });
      } else u();
    });
  }
  async function o(u) {
    var d, f;
    if (u.key === "Tab" && ((d = n.value) == null || d.focus()), !["PageDown", "PageUp", "Home", "End"].includes(u.key)) return;
    const s = (f = e.value) == null ? void 0 : f.$el;
    if (!s) return;
    (u.key === "Home" || u.key === "End") && s.scrollTo({
      top: u.key === "Home" ? 0 : s.scrollHeight,
      behavior: "smooth"
    }), await i();
    const c = s.querySelectorAll(":scope > :not(.v-virtual-scroll__spacer)");
    if (u.key === "PageDown" || u.key === "Home") {
      const v = s.getBoundingClientRect().top;
      for (const m of c)
        if (m.getBoundingClientRect().top >= v) {
          m.focus();
          break;
        }
    } else {
      const v = s.getBoundingClientRect().bottom;
      for (const m of [...c].reverse())
        if (m.getBoundingClientRect().bottom <= v) {
          m.focus();
          break;
        }
    }
  }
  return {
    onScrollPassive: l,
    onKeydown: o
  };
}
const Ti = M({
  chips: Boolean,
  closableChips: Boolean,
  closeText: {
    type: String,
    default: "$vuetify.close"
  },
  openText: {
    type: String,
    default: "$vuetify.open"
  },
  eager: Boolean,
  hideNoData: Boolean,
  hideSelected: Boolean,
  listProps: {
    type: Object
  },
  menu: Boolean,
  menuIcon: {
    type: re,
    default: "$dropdown"
  },
  menuProps: {
    type: Object
  },
  multiple: Boolean,
  noDataText: {
    type: String,
    default: "$vuetify.noDataText"
  },
  openOnClear: Boolean,
  itemColor: String,
  ...ls({
    itemChildren: !1
  })
}, "Select"), Gm = M({
  ...Ti(),
  ...Ve(Yn({
    modelValue: null,
    role: "combobox"
  }), ["validationValue", "dirty", "appendInnerIcon"]),
  ...Vt({
    transition: {
      component: ci
    }
  })
}, "VSelect"), ks = O()({
  name: "VSelect",
  props: Gm(),
  emits: {
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0,
    "update:menu": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      t: a
    } = Te(), l = W(), i = W(), o = W(), u = le(e, "menu"), s = b({
      get: () => u.value,
      set: (p) => {
        var E;
        u.value && !p && ((E = i.value) != null && E.ΨopenChildren.size) || (u.value = p);
      }
    }), {
      items: c,
      transformIn: d,
      transformOut: f
    } = ki(e), v = le(e, "modelValue", [], (p) => d(p === null ? [null] : Be(p)), (p) => {
      const E = f(p);
      return e.multiple ? E : E[0] ?? null;
    }), m = b(() => typeof e.counterValue == "function" ? e.counterValue(v.value) : typeof e.counterValue == "number" ? e.counterValue : v.value.length), y = ca(), g = b(() => v.value.map((p) => p.value)), h = K(!1), k = b(() => s.value ? e.closeText : e.openText);
    let S = "", I;
    const T = b(() => e.hideSelected ? c.value.filter((p) => !v.value.some((E) => e.valueComparator(E, p))) : c.value), V = b(() => e.hideNoData && !T.value.length || e.readonly || (y == null ? void 0 : y.isReadonly.value)), C = b(() => {
      var p;
      return {
        ...e.menuProps,
        activatorProps: {
          ...((p = e.menuProps) == null ? void 0 : p.activatorProps) || {},
          "aria-haspopup": "listbox"
          // Set aria-haspopup to 'listbox'
        }
      };
    }), B = W(), x = _i(B, l);
    function w(p) {
      e.openOnClear && (s.value = !0);
    }
    function A() {
      V.value || (s.value = !s.value);
    }
    function _(p) {
      Aa(p) && P(p);
    }
    function P(p) {
      var ne, te;
      if (!p.key || e.readonly || y != null && y.isReadonly.value) return;
      ["Enter", " ", "ArrowDown", "ArrowUp", "Home", "End"].includes(p.key) && p.preventDefault(), ["Enter", "ArrowDown", " "].includes(p.key) && (s.value = !0), ["Escape", "Tab"].includes(p.key) && (s.value = !1), p.key === "Home" ? (ne = B.value) == null || ne.focus("first") : p.key === "End" && ((te = B.value) == null || te.focus("last"));
      const E = 1e3;
      if (e.multiple || !Aa(p)) return;
      const L = performance.now();
      L - I > E && (S = ""), S += p.key.toLowerCase(), I = L;
      const G = c.value.find((ue) => ue.title.toLowerCase().startsWith(S));
      if (G !== void 0) {
        v.value = [G];
        const ue = T.value.indexOf(G);
        xe && window.requestAnimationFrame(() => {
          var Y;
          ue >= 0 && ((Y = o.value) == null || Y.scrollToIndex(ue));
        });
      }
    }
    function D(p) {
      let E = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      if (!p.props.disabled)
        if (e.multiple) {
          const L = v.value.findIndex((ne) => e.valueComparator(ne.value, p.value)), G = E ?? !~L;
          if (~L) {
            const ne = G ? [...v.value, p] : [...v.value];
            ne.splice(L, 1), v.value = ne;
          } else G && (v.value = [...v.value, p]);
        } else {
          const L = E !== !1;
          v.value = L ? [p] : [], Se(() => {
            s.value = !1;
          });
        }
    }
    function $(p) {
      var E;
      (E = B.value) != null && E.$el.contains(p.relatedTarget) || (s.value = !1);
    }
    function R() {
      var p;
      e.eager && ((p = o.value) == null || p.calculateVisibleItems());
    }
    function j() {
      var p;
      h.value && ((p = l.value) == null || p.focus());
    }
    function q(p) {
      h.value = !0;
    }
    function z(p) {
      if (p == null) v.value = [];
      else if (Tn(l.value, ":autofill") || Tn(l.value, ":-webkit-autofill")) {
        const E = c.value.find((L) => L.title === p);
        E && D(E);
      } else l.value && (l.value.value = "");
    }
    return X(s, () => {
      if (!e.hideSelected && s.value && v.value.length) {
        const p = T.value.findIndex((E) => v.value.some((L) => e.valueComparator(L.value, E.value)));
        xe && window.requestAnimationFrame(() => {
          var E;
          p >= 0 && ((E = o.value) == null || E.scrollToIndex(p));
        });
      }
    }), X(() => e.items, (p, E) => {
      s.value || h.value && !E.length && p.length && (s.value = !0);
    }), H(() => {
      const p = !!(e.chips || t.chip), E = !!(!e.hideNoData || T.value.length || t["prepend-item"] || t["append-item"] || t["no-data"]), L = v.value.length > 0, G = _t.filterProps(e), ne = L || !h.value && e.label && !e.persistentPlaceholder ? void 0 : e.placeholder;
      return r(_t, N({
        ref: l
      }, G, {
        modelValue: v.value.map((te) => te.props.value).join(", "),
        "onUpdate:modelValue": z,
        focused: h.value,
        "onUpdate:focused": (te) => h.value = te,
        validationValue: v.externalValue,
        counterValue: m.value,
        dirty: L,
        class: ["v-select", {
          "v-select--active-menu": s.value,
          "v-select--chips": !!e.chips,
          [`v-select--${e.multiple ? "multiple" : "single"}`]: !0,
          "v-select--selected": v.value.length,
          "v-select--selection-slot": !!t.selection
        }, e.class],
        style: e.style,
        inputmode: "none",
        placeholder: ne,
        "onClick:clear": w,
        "onMousedown:control": A,
        onBlur: $,
        onKeydown: P,
        "aria-label": a(k.value),
        title: a(k.value)
      }), {
        ...t,
        default: () => r(ie, null, [r(Mn, N({
          ref: i,
          modelValue: s.value,
          "onUpdate:modelValue": (te) => s.value = te,
          activator: "parent",
          contentClass: "v-select__content",
          disabled: V.value,
          eager: e.eager,
          maxHeight: 310,
          openOnClick: !1,
          closeOnContentClick: !1,
          transition: e.transition,
          onAfterEnter: R,
          onAfterLeave: j
        }, C.value), {
          default: () => [E && r(la, N({
            ref: B,
            selected: g.value,
            selectStrategy: e.multiple ? "independent" : "single-independent",
            onMousedown: (te) => te.preventDefault(),
            onKeydown: _,
            onFocusin: q,
            tabindex: "-1",
            "aria-live": "polite",
            color: e.itemColor ?? e.color
          }, x, e.listProps), {
            default: () => {
              var te, ue, Y;
              return [(te = t["prepend-item"]) == null ? void 0 : te.call(t), !T.value.length && !e.hideNoData && (((ue = t["no-data"]) == null ? void 0 : ue.call(t)) ?? r(It, {
                title: a(e.noDataText)
              }, null)), r(Ii, {
                ref: o,
                renderless: !0,
                items: T.value
              }, {
                default: (ae) => {
                  var ve;
                  let {
                    item: oe,
                    index: Pe,
                    itemRef: de
                  } = ae;
                  const Q = N(oe.props, {
                    ref: de,
                    key: Pe,
                    onClick: () => D(oe, null)
                  });
                  return ((ve = t.item) == null ? void 0 : ve.call(t, {
                    item: oe,
                    index: Pe,
                    props: Q
                  })) ?? r(It, N(Q, {
                    role: "option"
                  }), {
                    prepend: (U) => {
                      let {
                        isSelected: J
                      } = U;
                      return r(ie, null, [e.multiple && !e.hideSelected ? r($t, {
                        key: oe.value,
                        modelValue: J,
                        ripple: !1,
                        tabindex: "-1"
                      }, null) : void 0, oe.props.prependAvatar && r(yt, {
                        image: oe.props.prependAvatar
                      }, null), oe.props.prependIcon && r(ke, {
                        icon: oe.props.prependIcon
                      }, null)]);
                    }
                  });
                }
              }), (Y = t["append-item"]) == null ? void 0 : Y.call(t)];
            }
          })]
        }), v.value.map((te, ue) => {
          function Y(de) {
            de.stopPropagation(), de.preventDefault(), D(te, !1);
          }
          const ae = {
            "onClick:close": Y,
            onKeydown(de) {
              de.key !== "Enter" && de.key !== " " || (de.preventDefault(), de.stopPropagation(), Y(de));
            },
            onMousedown(de) {
              de.preventDefault(), de.stopPropagation();
            },
            modelValue: !0,
            "onUpdate:modelValue": void 0
          }, oe = p ? !!t.chip : !!t.selection, Pe = oe ? ja(p ? t.chip({
            item: te,
            index: ue,
            props: ae
          }) : t.selection({
            item: te,
            index: ue
          })) : void 0;
          if (!(oe && !Pe))
            return r("div", {
              key: te.value,
              class: "v-select__selection"
            }, [p ? t.chip ? r(me, {
              key: "chip-defaults",
              defaults: {
                VChip: {
                  closable: e.closableChips,
                  size: "small",
                  text: te.title
                }
              }
            }, {
              default: () => [Pe]
            }) : r(jn, N({
              key: "chip",
              closable: e.closableChips,
              size: "small",
              text: te.title,
              disabled: te.props.disabled
            }, ae), null) : Pe ?? r("span", {
              class: "v-select__selection-text"
            }, [te.title, e.multiple && ue < v.value.length - 1 && r("span", {
              class: "v-select__selection-comma"
            }, [Pt(",")])])]);
        })]),
        "append-inner": function() {
          var ae;
          for (var te = arguments.length, ue = new Array(te), Y = 0; Y < te; Y++)
            ue[Y] = arguments[Y];
          return r(ie, null, [(ae = t["append-inner"]) == null ? void 0 : ae.call(t, ...ue), e.menuIcon ? r(ke, {
            class: "v-select__menu-icon",
            icon: e.menuIcon
          }, null) : void 0]);
        }
      });
    }), gt({
      isFocused: h,
      menu: s,
      select: D
    }, l);
  }
}), Um = (e, n, t) => e == null || n == null ? -1 : e.toString().toLocaleLowerCase().indexOf(n.toString().toLocaleLowerCase()), Gn = M({
  customFilter: Function,
  customKeyFilter: Object,
  filterKeys: [Array, String],
  filterMode: {
    type: String,
    default: "intersection"
  },
  noFilter: Boolean
}, "filter");
function Km(e, n, t) {
  var u;
  const a = [], l = (t == null ? void 0 : t.default) ?? Um, i = t != null && t.filterKeys ? Be(t.filterKeys) : !1, o = Object.keys((t == null ? void 0 : t.customKeyFilter) ?? {}).length;
  if (!(e != null && e.length)) return a;
  e: for (let s = 0; s < e.length; s++) {
    const [c, d = c] = Be(e[s]), f = {}, v = {};
    let m = -1;
    if ((n || o > 0) && !(t != null && t.noFilter)) {
      if (typeof c == "object") {
        const h = i || Object.keys(d);
        for (const k of h) {
          const S = Re(d, k), I = (u = t == null ? void 0 : t.customKeyFilter) == null ? void 0 : u[k];
          if (m = I ? I(S, n, c) : l(S, n, c), m !== -1 && m !== !1)
            I ? f[k] = m : v[k] = m;
          else if ((t == null ? void 0 : t.filterMode) === "every")
            continue e;
        }
      } else
        m = l(c, n, c), m !== -1 && m !== !1 && (v.title = m);
      const y = Object.keys(v).length, g = Object.keys(f).length;
      if (!y && !g || (t == null ? void 0 : t.filterMode) === "union" && g !== o && !y || (t == null ? void 0 : t.filterMode) === "intersection" && (g !== o || !y)) continue;
    }
    a.push({
      index: s,
      matches: {
        ...v,
        ...f
      }
    });
  }
  return a;
}
function Un(e, n, t, a) {
  const l = W([]), i = W(/* @__PURE__ */ new Map()), o = b(() => a != null && a.transform ? ot(n).map((s) => [s, a.transform(s)]) : ot(n));
  Ne(() => {
    const s = typeof t == "function" ? t() : ot(t), c = typeof s != "string" && typeof s != "number" ? "" : String(s), d = Km(o.value, c, {
      customKeyFilter: {
        ...e.customKeyFilter,
        ...ot(a == null ? void 0 : a.customKeyFilter)
      },
      default: e.customFilter,
      filterKeys: e.filterKeys,
      filterMode: e.filterMode,
      noFilter: e.noFilter
    }), f = ot(n), v = [], m = /* @__PURE__ */ new Map();
    d.forEach((y) => {
      let {
        index: g,
        matches: h
      } = y;
      const k = f[g];
      v.push(k), m.set(k.value, h);
    }), l.value = v, i.value = m;
  });
  function u(s) {
    return i.value.get(s.value);
  }
  return {
    filteredItems: l,
    filteredMatches: i,
    getMatches: u
  };
}
function qm(e, n, t) {
  if (n == null) return e;
  if (Array.isArray(n)) throw new Error("Multiple matches is not implemented");
  return typeof n == "number" && ~n ? r(ie, null, [r("span", {
    class: "v-autocomplete__unmask"
  }, [e.substr(0, n)]), r("span", {
    class: "v-autocomplete__mask"
  }, [e.substr(n, t)]), r("span", {
    class: "v-autocomplete__unmask"
  }, [e.substr(n + t)])]) : e;
}
const Xm = M({
  autoSelectFirst: {
    type: [Boolean, String]
  },
  clearOnSelect: Boolean,
  search: String,
  ...Gn({
    filterKeys: ["title"]
  }),
  ...Ti(),
  ...Ve(Yn({
    modelValue: null,
    role: "combobox"
  }), ["validationValue", "dirty", "appendInnerIcon"]),
  ...Vt({
    transition: !1
  })
}, "VAutocomplete"), sk = O()({
  name: "VAutocomplete",
  props: Xm(),
  emits: {
    "update:focused": (e) => !0,
    "update:search": (e) => !0,
    "update:modelValue": (e) => !0,
    "update:menu": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      t: a
    } = Te(), l = W(), i = K(!1), o = K(!0), u = K(!1), s = W(), c = W(), d = le(e, "menu"), f = b({
      get: () => d.value,
      set: (Q) => {
        var ve;
        d.value && !Q && ((ve = s.value) != null && ve.ΨopenChildren.size) || (d.value = Q);
      }
    }), v = K(-1), m = b(() => {
      var Q;
      return (Q = l.value) == null ? void 0 : Q.color;
    }), y = b(() => f.value ? e.closeText : e.openText), {
      items: g,
      transformIn: h,
      transformOut: k
    } = ki(e), {
      textColorClasses: S,
      textColorStyles: I
    } = Ue(m), T = le(e, "search", ""), V = le(e, "modelValue", [], (Q) => h(Q === null ? [null] : Be(Q)), (Q) => {
      const ve = k(Q);
      return e.multiple ? ve : ve[0] ?? null;
    }), C = b(() => typeof e.counterValue == "function" ? e.counterValue(V.value) : typeof e.counterValue == "number" ? e.counterValue : V.value.length), B = ca(), {
      filteredItems: x,
      getMatches: w
    } = Un(e, g, () => o.value ? "" : T.value), A = b(() => e.hideSelected ? x.value.filter((Q) => !V.value.some((ve) => ve.value === Q.value)) : x.value), _ = b(() => !!(e.chips || t.chip)), P = b(() => _.value || !!t.selection), D = b(() => V.value.map((Q) => Q.props.value)), $ = b(() => {
      var ve;
      return (e.autoSelectFirst === !0 || e.autoSelectFirst === "exact" && T.value === ((ve = A.value[0]) == null ? void 0 : ve.title)) && A.value.length > 0 && !o.value && !u.value;
    }), R = b(() => e.hideNoData && !A.value.length || e.readonly || (B == null ? void 0 : B.isReadonly.value)), j = W(), q = _i(j, l);
    function z(Q) {
      e.openOnClear && (f.value = !0), T.value = "";
    }
    function p() {
      R.value || (f.value = !0);
    }
    function E(Q) {
      R.value || (i.value && (Q.preventDefault(), Q.stopPropagation()), f.value = !f.value);
    }
    function L(Q) {
      var ve;
      Aa(Q) && ((ve = l.value) == null || ve.focus());
    }
    function G(Q) {
      var J, ce, se;
      if (e.readonly || B != null && B.isReadonly.value) return;
      const ve = l.value.selectionStart, U = V.value.length;
      if ((v.value > -1 || ["Enter", "ArrowDown", "ArrowUp"].includes(Q.key)) && Q.preventDefault(), ["Enter", "ArrowDown"].includes(Q.key) && (f.value = !0), ["Escape"].includes(Q.key) && (f.value = !1), $.value && ["Enter", "Tab"].includes(Q.key) && !V.value.some((fe) => {
        let {
          value: Ie
        } = fe;
        return Ie === A.value[0].value;
      }) && de(A.value[0]), Q.key === "ArrowDown" && $.value && ((J = j.value) == null || J.focus("next")), ["Backspace", "Delete"].includes(Q.key)) {
        if (!e.multiple && P.value && V.value.length > 0 && !T.value) return de(V.value[0], !1);
        if (~v.value) {
          const fe = v.value;
          de(V.value[v.value], !1), v.value = fe >= U - 1 ? U - 2 : fe;
        } else Q.key === "Backspace" && !T.value && (v.value = U - 1);
      }
      if (e.multiple) {
        if (Q.key === "ArrowLeft") {
          if (v.value < 0 && ve > 0) return;
          const fe = v.value > -1 ? v.value - 1 : U - 1;
          V.value[fe] ? v.value = fe : (v.value = -1, l.value.setSelectionRange((ce = T.value) == null ? void 0 : ce.length, (se = T.value) == null ? void 0 : se.length));
        }
        if (Q.key === "ArrowRight") {
          if (v.value < 0) return;
          const fe = v.value + 1;
          V.value[fe] ? v.value = fe : (v.value = -1, l.value.setSelectionRange(0, 0));
        }
      }
    }
    function ne(Q) {
      if (Tn(l.value, ":autofill") || Tn(l.value, ":-webkit-autofill")) {
        const ve = g.value.find((U) => U.title === Q.target.value);
        ve && de(ve);
      }
    }
    function te() {
      var Q;
      e.eager && ((Q = c.value) == null || Q.calculateVisibleItems());
    }
    function ue() {
      var Q;
      i.value && (o.value = !0, (Q = l.value) == null || Q.focus());
    }
    function Y(Q) {
      i.value = !0, setTimeout(() => {
        u.value = !0;
      });
    }
    function ae(Q) {
      u.value = !1;
    }
    function oe(Q) {
      (Q == null || Q === "" && !e.multiple && !P.value) && (V.value = []);
    }
    const Pe = K(!1);
    function de(Q) {
      let ve = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      if (!(!Q || Q.props.disabled))
        if (e.multiple) {
          const U = V.value.findIndex((ce) => e.valueComparator(ce.value, Q.value)), J = ve ?? !~U;
          if (~U) {
            const ce = J ? [...V.value, Q] : [...V.value];
            ce.splice(U, 1), V.value = ce;
          } else J && (V.value = [...V.value, Q]);
          e.clearOnSelect && (T.value = "");
        } else {
          const U = ve !== !1;
          V.value = U ? [Q] : [], T.value = U && !P.value ? Q.title : "", Se(() => {
            f.value = !1, o.value = !0;
          });
        }
    }
    return X(i, (Q, ve) => {
      var U;
      Q !== ve && (Q ? (Pe.value = !0, T.value = e.multiple || P.value ? "" : String(((U = V.value.at(-1)) == null ? void 0 : U.props.title) ?? ""), o.value = !0, Se(() => Pe.value = !1)) : (!e.multiple && T.value == null && (V.value = []), f.value = !1, V.value.some((J) => {
        let {
          title: ce
        } = J;
        return ce === T.value;
      }) || (T.value = ""), v.value = -1));
    }), X(T, (Q) => {
      !i.value || Pe.value || (Q && (f.value = !0), o.value = !Q);
    }), X(f, () => {
      if (!e.hideSelected && f.value && V.value.length) {
        const Q = A.value.findIndex((ve) => V.value.some((U) => ve.value === U.value));
        xe && window.requestAnimationFrame(() => {
          var ve;
          Q >= 0 && ((ve = c.value) == null || ve.scrollToIndex(Q));
        });
      }
    }), X(() => e.items, (Q, ve) => {
      f.value || i.value && !ve.length && Q.length && (f.value = !0);
    }), H(() => {
      const Q = !!(!e.hideNoData || A.value.length || t["prepend-item"] || t["append-item"] || t["no-data"]), ve = V.value.length > 0, U = _t.filterProps(e);
      return r(_t, N({
        ref: l
      }, U, {
        modelValue: T.value,
        "onUpdate:modelValue": [(J) => T.value = J, oe],
        focused: i.value,
        "onUpdate:focused": (J) => i.value = J,
        validationValue: V.externalValue,
        counterValue: C.value,
        dirty: ve,
        onChange: ne,
        class: ["v-autocomplete", `v-autocomplete--${e.multiple ? "multiple" : "single"}`, {
          "v-autocomplete--active-menu": f.value,
          "v-autocomplete--chips": !!e.chips,
          "v-autocomplete--selection-slot": !!P.value,
          "v-autocomplete--selecting-index": v.value > -1
        }, e.class],
        style: e.style,
        readonly: e.readonly,
        placeholder: ve ? void 0 : e.placeholder,
        "onClick:clear": z,
        "onMousedown:control": p,
        onKeydown: G
      }), {
        ...t,
        default: () => r(ie, null, [r(Mn, N({
          ref: s,
          modelValue: f.value,
          "onUpdate:modelValue": (J) => f.value = J,
          activator: "parent",
          contentClass: "v-autocomplete__content",
          disabled: R.value,
          eager: e.eager,
          maxHeight: 310,
          openOnClick: !1,
          closeOnContentClick: !1,
          transition: e.transition,
          onAfterEnter: te,
          onAfterLeave: ue
        }, e.menuProps), {
          default: () => [Q && r(la, N({
            ref: j,
            selected: D.value,
            selectStrategy: e.multiple ? "independent" : "single-independent",
            onMousedown: (J) => J.preventDefault(),
            onKeydown: L,
            onFocusin: Y,
            onFocusout: ae,
            tabindex: "-1",
            "aria-live": "polite",
            color: e.itemColor ?? e.color
          }, q, e.listProps), {
            default: () => {
              var J, ce, se;
              return [(J = t["prepend-item"]) == null ? void 0 : J.call(t), !A.value.length && !e.hideNoData && (((ce = t["no-data"]) == null ? void 0 : ce.call(t)) ?? r(It, {
                title: a(e.noDataText)
              }, null)), r(Ii, {
                ref: c,
                renderless: !0,
                items: A.value
              }, {
                default: (fe) => {
                  var Ze;
                  let {
                    item: Ie,
                    index: lt,
                    itemRef: _e
                  } = fe;
                  const Ct = N(Ie.props, {
                    ref: _e,
                    key: lt,
                    active: $.value && lt === 0 ? !0 : void 0,
                    onClick: () => de(Ie, null)
                  });
                  return ((Ze = t.item) == null ? void 0 : Ze.call(t, {
                    item: Ie,
                    index: lt,
                    props: Ct
                  })) ?? r(It, N(Ct, {
                    role: "option"
                  }), {
                    prepend: (qt) => {
                      let {
                        isSelected: Xt
                      } = qt;
                      return r(ie, null, [e.multiple && !e.hideSelected ? r($t, {
                        key: Ie.value,
                        modelValue: Xt,
                        ripple: !1,
                        tabindex: "-1"
                      }, null) : void 0, Ie.props.prependAvatar && r(yt, {
                        image: Ie.props.prependAvatar
                      }, null), Ie.props.prependIcon && r(ke, {
                        icon: Ie.props.prependIcon
                      }, null)]);
                    },
                    title: () => {
                      var qt, Xt;
                      return o.value ? Ie.title : qm(Ie.title, (qt = w(Ie)) == null ? void 0 : qt.title, ((Xt = T.value) == null ? void 0 : Xt.length) ?? 0);
                    }
                  });
                }
              }), (se = t["append-item"]) == null ? void 0 : se.call(t)];
            }
          })]
        }), V.value.map((J, ce) => {
          function se(_e) {
            _e.stopPropagation(), _e.preventDefault(), de(J, !1);
          }
          const fe = {
            "onClick:close": se,
            onKeydown(_e) {
              _e.key !== "Enter" && _e.key !== " " || (_e.preventDefault(), _e.stopPropagation(), se(_e));
            },
            onMousedown(_e) {
              _e.preventDefault(), _e.stopPropagation();
            },
            modelValue: !0,
            "onUpdate:modelValue": void 0
          }, Ie = _.value ? !!t.chip : !!t.selection, lt = Ie ? ja(_.value ? t.chip({
            item: J,
            index: ce,
            props: fe
          }) : t.selection({
            item: J,
            index: ce
          })) : void 0;
          if (!(Ie && !lt))
            return r("div", {
              key: J.value,
              class: ["v-autocomplete__selection", ce === v.value && ["v-autocomplete__selection--selected", S.value]],
              style: ce === v.value ? I.value : {}
            }, [_.value ? t.chip ? r(me, {
              key: "chip-defaults",
              defaults: {
                VChip: {
                  closable: e.closableChips,
                  size: "small",
                  text: J.title
                }
              }
            }, {
              default: () => [lt]
            }) : r(jn, N({
              key: "chip",
              closable: e.closableChips,
              size: "small",
              text: J.title,
              disabled: J.props.disabled
            }, fe), null) : lt ?? r("span", {
              class: "v-autocomplete__selection-text"
            }, [J.title, e.multiple && ce < V.value.length - 1 && r("span", {
              class: "v-autocomplete__selection-comma"
            }, [Pt(",")])])]);
        })]),
        "append-inner": function() {
          var fe;
          for (var J = arguments.length, ce = new Array(J), se = 0; se < J; se++)
            ce[se] = arguments[se];
          return r(ie, null, [(fe = t["append-inner"]) == null ? void 0 : fe.call(t, ...ce), e.menuIcon ? r(ke, {
            class: "v-autocomplete__menu-icon",
            icon: e.menuIcon,
            onMousedown: E,
            onClick: Fr,
            "aria-label": a(y.value),
            title: a(y.value),
            tabindex: "-1"
          }, null) : void 0]);
        }
      });
    }), gt({
      isFocused: i,
      isPristine: o,
      menu: f,
      search: T,
      filteredItems: x,
      select: de
    }, l);
  }
}), Zm = M({
  bordered: Boolean,
  color: String,
  content: [Number, String],
  dot: Boolean,
  floating: Boolean,
  icon: re,
  inline: Boolean,
  label: {
    type: String,
    default: "$vuetify.badge"
  },
  max: [Number, String],
  modelValue: {
    type: Boolean,
    default: !0
  },
  offsetX: [Number, String],
  offsetY: [Number, String],
  textColor: String,
  ...ee(),
  ...Lt({
    location: "top end"
  }),
  ...Me(),
  ...ge(),
  ...be(),
  ...Vt({
    transition: "scale-rotate-transition"
  })
}, "VBadge"), Qm = O()({
  name: "VBadge",
  inheritAttrs: !1,
  props: Zm(),
  setup(e, n) {
    const {
      backgroundColorClasses: t,
      backgroundColorStyles: a
    } = Ce(F(e, "color")), {
      roundedClasses: l
    } = Le(e), {
      t: i
    } = Te(), {
      textColorClasses: o,
      textColorStyles: u
    } = Ue(F(e, "textColor")), {
      themeClasses: s
    } = du(), {
      locationStyles: c
    } = kn(e, !0, (d) => (e.floating ? e.dot ? 2 : 4 : e.dot ? 8 : 12) + (["top", "bottom"].includes(d) ? +(e.offsetY ?? 0) : ["left", "right"].includes(d) ? +(e.offsetX ?? 0) : 0));
    return H(() => {
      const d = Number(e.content), f = !e.max || isNaN(d) ? e.content : d <= +e.max ? d : `${e.max}+`, [v, m] = _l(n.attrs, ["aria-atomic", "aria-label", "aria-live", "role", "title"]);
      return r(e.tag, N({
        class: ["v-badge", {
          "v-badge--bordered": e.bordered,
          "v-badge--dot": e.dot,
          "v-badge--floating": e.floating,
          "v-badge--inline": e.inline
        }, e.class]
      }, m, {
        style: e.style
      }), {
        default: () => {
          var y, g;
          return [r("div", {
            class: "v-badge__wrapper"
          }, [(g = (y = n.slots).default) == null ? void 0 : g.call(y), r(Je, {
            transition: e.transition
          }, {
            default: () => {
              var h, k;
              return [$e(r("span", N({
                class: ["v-badge__badge", s.value, t.value, l.value, o.value],
                style: [a.value, u.value, e.inline ? {} : c.value],
                "aria-atomic": "true",
                "aria-label": i(e.label, d),
                "aria-live": "polite",
                role: "status"
              }, v), [e.dot ? void 0 : n.slots.badge ? (k = (h = n.slots).badge) == null ? void 0 : k.call(h) : e.icon ? r(ke, {
                icon: e.icon
              }, null) : f]), [[xt, e.modelValue]])];
            }
          })])];
        }
      });
    }), {};
  }
}), Jm = M({
  color: String,
  density: String,
  ...ee()
}, "VBannerActions"), eg = O()({
  name: "VBannerActions",
  props: Jm(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return De({
      VBtn: {
        color: e.color,
        density: e.density,
        slim: !0,
        variant: "text"
      }
    }), H(() => {
      var a;
      return r("div", {
        class: ["v-banner-actions", e.class],
        style: e.style
      }, [(a = t.default) == null ? void 0 : a.call(t)]);
    }), {};
  }
}), tg = Bt("v-banner-text"), ng = M({
  avatar: String,
  bgColor: String,
  color: String,
  icon: re,
  lines: String,
  stacked: Boolean,
  sticky: Boolean,
  text: String,
  ...ut(),
  ...ee(),
  ...Ge(),
  ...He(),
  ...dn({
    mobile: null
  }),
  ...je(),
  ...Lt(),
  ...Nn(),
  ...Me(),
  ...ge(),
  ...be()
}, "VBanner"), ck = O()({
  name: "VBanner",
  props: ng(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: l
    } = Ce(e, "bgColor"), {
      borderClasses: i
    } = mt(e), {
      densityClasses: o
    } = at(e), {
      displayClasses: u,
      mobile: s
    } = bt(e), {
      dimensionStyles: c
    } = ze(e), {
      elevationClasses: d
    } = Xe(e), {
      locationStyles: f
    } = kn(e), {
      positionClasses: v
    } = Hn(e), {
      roundedClasses: m
    } = Le(e), {
      themeClasses: y
    } = we(e), g = F(e, "color"), h = F(e, "density");
    De({
      VBannerActions: {
        color: g,
        density: h
      }
    }), H(() => {
      const k = !!(e.text || t.text), S = !!(e.avatar || e.icon), I = !!(S || t.prepend);
      return r(e.tag, {
        class: ["v-banner", {
          "v-banner--stacked": e.stacked || s.value,
          "v-banner--sticky": e.sticky,
          [`v-banner--${e.lines}-line`]: !!e.lines
        }, y.value, a.value, i.value, o.value, u.value, d.value, v.value, m.value, e.class],
        style: [l.value, c.value, f.value, e.style],
        role: "banner"
      }, {
        default: () => {
          var T;
          return [I && r("div", {
            key: "prepend",
            class: "v-banner__prepend"
          }, [t.prepend ? r(me, {
            key: "prepend-defaults",
            disabled: !S,
            defaults: {
              VAvatar: {
                color: g.value,
                density: h.value,
                icon: e.icon,
                image: e.avatar
              }
            }
          }, t.prepend) : r(yt, {
            key: "prepend-avatar",
            color: g.value,
            density: h.value,
            icon: e.icon,
            image: e.avatar
          }, null)]), r("div", {
            class: "v-banner__content"
          }, [k && r(tg, {
            key: "text"
          }, {
            default: () => {
              var V;
              return [((V = t.text) == null ? void 0 : V.call(t)) ?? e.text];
            }
          }), (T = t.default) == null ? void 0 : T.call(t)]), t.actions && r(eg, {
            key: "actions"
          }, t.actions)];
        }
      });
    });
  }
}), ag = M({
  baseColor: String,
  bgColor: String,
  color: String,
  grow: Boolean,
  mode: {
    type: String,
    validator: (e) => !e || ["horizontal", "shift"].includes(e)
  },
  height: {
    type: [Number, String],
    default: 56
  },
  active: {
    type: Boolean,
    default: !0
  },
  ...ut(),
  ...ee(),
  ...Ge(),
  ...je(),
  ...Me(),
  ...vn({
    name: "bottom-navigation"
  }),
  ...ge({
    tag: "header"
  }),
  ...hn({
    selectedClass: "v-btn--selected"
  }),
  ...be()
}, "VBottomNavigation"), dk = O()({
  name: "VBottomNavigation",
  props: ag(),
  emits: {
    "update:active": (e) => !0,
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      themeClasses: a
    } = du(), {
      borderClasses: l
    } = mt(e), {
      backgroundColorClasses: i,
      backgroundColorStyles: o
    } = Ce(F(e, "bgColor")), {
      densityClasses: u
    } = at(e), {
      elevationClasses: s
    } = Xe(e), {
      roundedClasses: c
    } = Le(e), {
      ssrBootStyles: d
    } = mn(), f = b(() => Number(e.height) - (e.density === "comfortable" ? 8 : 0) - (e.density === "compact" ? 16 : 0)), v = le(e, "active", e.active), {
      layoutItemStyles: m
    } = fn({
      id: e.name,
      order: b(() => parseInt(e.order, 10)),
      position: b(() => "bottom"),
      layoutSize: b(() => v.value ? f.value : 0),
      elementSize: f,
      active: v,
      absolute: F(e, "absolute")
    });
    return Ut(e, fi), De({
      VBtn: {
        baseColor: F(e, "baseColor"),
        color: F(e, "color"),
        density: F(e, "density"),
        stacked: b(() => e.mode !== "horizontal"),
        variant: "text"
      }
    }, {
      scoped: !0
    }), H(() => r(e.tag, {
      class: ["v-bottom-navigation", {
        "v-bottom-navigation--active": v.value,
        "v-bottom-navigation--grow": e.grow,
        "v-bottom-navigation--shift": e.mode === "shift"
      }, a.value, i.value, l.value, u.value, s.value, c.value, e.class],
      style: [o.value, m.value, {
        height: Z(f.value)
      }, d.value, e.style]
    }, {
      default: () => [t.default && r("div", {
        class: "v-bottom-navigation__content"
      }, [t.default()])]
    })), {};
  }
}), Ss = M({
  fullscreen: Boolean,
  retainFocus: {
    type: Boolean,
    default: !0
  },
  scrollable: Boolean,
  ...da({
    origin: "center center",
    scrollStrategy: "block",
    transition: {
      component: ci
    },
    zIndex: 2400
  })
}, "VDialog"), Yo = O()({
  name: "VDialog",
  props: Ss(),
  emits: {
    "update:modelValue": (e) => !0,
    afterEnter: () => !0,
    afterLeave: () => !0
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    const l = le(e, "modelValue"), {
      scopeId: i
    } = Sn(), o = W();
    function u(d) {
      var m, y;
      const f = d.relatedTarget, v = d.target;
      if (f !== v && ((m = o.value) != null && m.contentEl) && // We're the topmost dialog
      ((y = o.value) != null && y.globalTop) && // It isn't the document or the dialog body
      ![document, o.value.contentEl].includes(v) && // It isn't inside the dialog body
      !o.value.contentEl.contains(v)) {
        const g = qn(o.value.contentEl);
        if (!g.length) return;
        const h = g[0], k = g[g.length - 1];
        f === h ? k.focus() : h.focus();
      }
    }
    xe && X(() => l.value && e.retainFocus, (d) => {
      d ? document.addEventListener("focusin", u) : document.removeEventListener("focusin", u);
    }, {
      immediate: !0
    });
    function s() {
      var d;
      t("afterEnter"), (d = o.value) != null && d.contentEl && !o.value.contentEl.contains(document.activeElement) && o.value.contentEl.focus({
        preventScroll: !0
      });
    }
    function c() {
      t("afterLeave");
    }
    return X(l, async (d) => {
      var f;
      d || (await Se(), (f = o.value.activatorEl) == null || f.focus({
        preventScroll: !0
      }));
    }), H(() => {
      const d = Ft.filterProps(e), f = N({
        "aria-haspopup": "dialog"
      }, e.activatorProps), v = N({
        tabindex: -1
      }, e.contentProps);
      return r(Ft, N({
        ref: o,
        class: ["v-dialog", {
          "v-dialog--fullscreen": e.fullscreen,
          "v-dialog--scrollable": e.scrollable
        }, e.class],
        style: e.style
      }, d, {
        modelValue: l.value,
        "onUpdate:modelValue": (m) => l.value = m,
        "aria-modal": "true",
        activatorProps: f,
        contentProps: v,
        role: "dialog",
        onAfterEnter: s,
        onAfterLeave: c
      }, i), {
        activator: a.activator,
        default: function() {
          for (var m = arguments.length, y = new Array(m), g = 0; g < m; g++)
            y[g] = arguments[g];
          return r(me, {
            root: "VDialog"
          }, {
            default: () => {
              var h;
              return [(h = a.default) == null ? void 0 : h.call(a, ...y)];
            }
          });
        }
      });
    }), gt({}, o);
  }
}), lg = M({
  inset: Boolean,
  ...Ss({
    transition: "bottom-sheet-transition"
  })
}, "VBottomSheet"), vk = O()({
  name: "VBottomSheet",
  props: lg(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = le(e, "modelValue");
    return H(() => {
      const l = Yo.filterProps(e);
      return r(Yo, N(l, {
        contentClass: ["v-bottom-sheet__content", e.contentClass],
        modelValue: a.value,
        "onUpdate:modelValue": (i) => a.value = i,
        class: ["v-bottom-sheet", {
          "v-bottom-sheet--inset": e.inset
        }, e.class],
        style: e.style
      }), t);
    }), {};
  }
}), ig = M({
  divider: [Number, String],
  ...ee()
}, "VBreadcrumbsDivider"), og = O()({
  name: "VBreadcrumbsDivider",
  props: ig(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return H(() => {
      var a;
      return r("li", {
        class: ["v-breadcrumbs-divider", e.class],
        style: e.style
      }, [((a = t == null ? void 0 : t.default) == null ? void 0 : a.call(t)) ?? e.divider]);
    }), {};
  }
}), rg = M({
  active: Boolean,
  activeClass: String,
  activeColor: String,
  color: String,
  disabled: Boolean,
  title: String,
  ...ee(),
  ...ua(),
  ...ge({
    tag: "li"
  })
}, "VBreadcrumbsItem"), ug = O()({
  name: "VBreadcrumbsItem",
  props: rg(),
  setup(e, n) {
    let {
      slots: t,
      attrs: a
    } = n;
    const l = zn(e, a), i = b(() => {
      var c;
      return e.active || ((c = l.isActive) == null ? void 0 : c.value);
    }), o = b(() => i.value ? e.activeColor : e.color), {
      textColorClasses: u,
      textColorStyles: s
    } = Ue(o);
    return H(() => r(e.tag, {
      class: ["v-breadcrumbs-item", {
        "v-breadcrumbs-item--active": i.value,
        "v-breadcrumbs-item--disabled": e.disabled,
        [`${e.activeClass}`]: i.value && e.activeClass
      }, u.value, e.class],
      style: [s.value, e.style],
      "aria-current": i.value ? "page" : void 0
    }, {
      default: () => {
        var c, d;
        return [l.isLink.value ? r("a", N({
          class: "v-breadcrumbs-item--link",
          onClick: l.navigate
        }, l.linkProps), [((d = t.default) == null ? void 0 : d.call(t)) ?? e.title]) : ((c = t.default) == null ? void 0 : c.call(t)) ?? e.title];
      }
    })), {};
  }
}), sg = M({
  activeClass: String,
  activeColor: String,
  bgColor: String,
  color: String,
  disabled: Boolean,
  divider: {
    type: String,
    default: "/"
  },
  icon: re,
  items: {
    type: Array,
    default: () => []
  },
  ...ee(),
  ...Ge(),
  ...Me(),
  ...ge({
    tag: "ul"
  })
}, "VBreadcrumbs"), fk = O()({
  name: "VBreadcrumbs",
  props: sg(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: l
    } = Ce(F(e, "bgColor")), {
      densityClasses: i
    } = at(e), {
      roundedClasses: o
    } = Le(e);
    De({
      VBreadcrumbsDivider: {
        divider: F(e, "divider")
      },
      VBreadcrumbsItem: {
        activeClass: F(e, "activeClass"),
        activeColor: F(e, "activeColor"),
        color: F(e, "color"),
        disabled: F(e, "disabled")
      }
    });
    const u = b(() => e.items.map((s) => typeof s == "string" ? {
      item: {
        title: s
      },
      raw: s
    } : {
      item: s,
      raw: s
    }));
    return H(() => {
      const s = !!(t.prepend || e.icon);
      return r(e.tag, {
        class: ["v-breadcrumbs", a.value, i.value, o.value, e.class],
        style: [l.value, e.style]
      }, {
        default: () => {
          var c;
          return [s && r("li", {
            key: "prepend",
            class: "v-breadcrumbs__prepend"
          }, [t.prepend ? r(me, {
            key: "prepend-defaults",
            disabled: !e.icon,
            defaults: {
              VIcon: {
                icon: e.icon,
                start: !0
              }
            }
          }, t.prepend) : r(ke, {
            key: "prepend-icon",
            start: !0,
            icon: e.icon
          }, null)]), u.value.map((d, f, v) => {
            var g;
            let {
              item: m,
              raw: y
            } = d;
            return r(ie, null, [((g = t.item) == null ? void 0 : g.call(t, {
              item: m,
              index: f
            })) ?? r(ug, N({
              key: f,
              disabled: f >= v.length - 1
            }, typeof m == "string" ? {
              title: m
            } : m), {
              default: t.title ? () => {
                var h;
                return (h = t.title) == null ? void 0 : h.call(t, {
                  item: m,
                  index: f
                });
              } : void 0
            }), f < v.length - 1 && r(og, null, {
              default: t.divider ? () => {
                var h;
                return (h = t.divider) == null ? void 0 : h.call(t, {
                  item: y,
                  index: f
                });
              } : void 0
            })]);
          }), (c = t.default) == null ? void 0 : c.call(t)];
        }
      });
    }), {};
  }
}), cg = O()({
  name: "VCardActions",
  props: ee(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return De({
      VBtn: {
        slim: !0,
        variant: "text"
      }
    }), H(() => {
      var a;
      return r("div", {
        class: ["v-card-actions", e.class],
        style: e.style
      }, [(a = t.default) == null ? void 0 : a.call(t)]);
    }), {};
  }
}), dg = M({
  opacity: [Number, String],
  ...ee(),
  ...ge()
}, "VCardSubtitle"), vg = O()({
  name: "VCardSubtitle",
  props: dg(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return H(() => r(e.tag, {
      class: ["v-card-subtitle", e.class],
      style: [{
        "--v-card-subtitle-opacity": e.opacity
      }, e.style]
    }, t)), {};
  }
}), fg = Bt("v-card-title"), mg = M({
  appendAvatar: String,
  appendIcon: re,
  prependAvatar: String,
  prependIcon: re,
  subtitle: [String, Number],
  title: [String, Number],
  ...ee(),
  ...Ge()
}, "VCardItem"), gg = O()({
  name: "VCardItem",
  props: mg(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return H(() => {
      var c;
      const a = !!(e.prependAvatar || e.prependIcon), l = !!(a || t.prepend), i = !!(e.appendAvatar || e.appendIcon), o = !!(i || t.append), u = !!(e.title != null || t.title), s = !!(e.subtitle != null || t.subtitle);
      return r("div", {
        class: ["v-card-item", e.class],
        style: e.style
      }, [l && r("div", {
        key: "prepend",
        class: "v-card-item__prepend"
      }, [t.prepend ? r(me, {
        key: "prepend-defaults",
        disabled: !a,
        defaults: {
          VAvatar: {
            density: e.density,
            image: e.prependAvatar
          },
          VIcon: {
            density: e.density,
            icon: e.prependIcon
          }
        }
      }, t.prepend) : r(ie, null, [e.prependAvatar && r(yt, {
        key: "prepend-avatar",
        density: e.density,
        image: e.prependAvatar
      }, null), e.prependIcon && r(ke, {
        key: "prepend-icon",
        density: e.density,
        icon: e.prependIcon
      }, null)])]), r("div", {
        class: "v-card-item__content"
      }, [u && r(fg, {
        key: "title"
      }, {
        default: () => {
          var d;
          return [((d = t.title) == null ? void 0 : d.call(t)) ?? e.title];
        }
      }), s && r(vg, {
        key: "subtitle"
      }, {
        default: () => {
          var d;
          return [((d = t.subtitle) == null ? void 0 : d.call(t)) ?? e.subtitle];
        }
      }), (c = t.default) == null ? void 0 : c.call(t)]), o && r("div", {
        key: "append",
        class: "v-card-item__append"
      }, [t.append ? r(me, {
        key: "append-defaults",
        disabled: !i,
        defaults: {
          VAvatar: {
            density: e.density,
            image: e.appendAvatar
          },
          VIcon: {
            density: e.density,
            icon: e.appendIcon
          }
        }
      }, t.append) : r(ie, null, [e.appendIcon && r(ke, {
        key: "append-icon",
        density: e.density,
        icon: e.appendIcon
      }, null), e.appendAvatar && r(yt, {
        key: "append-avatar",
        density: e.density,
        image: e.appendAvatar
      }, null)])])]);
    }), {};
  }
}), hg = M({
  opacity: [Number, String],
  ...ee(),
  ...ge()
}, "VCardText"), yg = O()({
  name: "VCardText",
  props: hg(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return H(() => r(e.tag, {
      class: ["v-card-text", e.class],
      style: [{
        "--v-card-text-opacity": e.opacity
      }, e.style]
    }, t)), {};
  }
}), bg = M({
  appendAvatar: String,
  appendIcon: re,
  disabled: Boolean,
  flat: Boolean,
  hover: Boolean,
  image: String,
  link: {
    type: Boolean,
    default: void 0
  },
  prependAvatar: String,
  prependIcon: re,
  ripple: {
    type: [Boolean, Object],
    default: !0
  },
  subtitle: [String, Number],
  text: [String, Number],
  title: [String, Number],
  ...ut(),
  ...ee(),
  ...Ge(),
  ...He(),
  ...je(),
  ...Qa(),
  ...Lt(),
  ...Nn(),
  ...Me(),
  ...ua(),
  ...ge(),
  ...be(),
  ...kt({
    variant: "elevated"
  })
}, "VCard"), mk = O()({
  name: "VCard",
  directives: {
    Ripple: Kt
  },
  props: bg(),
  setup(e, n) {
    let {
      attrs: t,
      slots: a
    } = n;
    const {
      themeClasses: l
    } = we(e), {
      borderClasses: i
    } = mt(e), {
      colorClasses: o,
      colorStyles: u,
      variantClasses: s
    } = gn(e), {
      densityClasses: c
    } = at(e), {
      dimensionStyles: d
    } = ze(e), {
      elevationClasses: f
    } = Xe(e), {
      loaderClasses: v
    } = oa(e), {
      locationStyles: m
    } = kn(e), {
      positionClasses: y
    } = Hn(e), {
      roundedClasses: g
    } = Le(e), h = zn(e, t), k = b(() => e.link !== !1 && h.isLink.value), S = b(() => !e.disabled && e.link !== !1 && (e.link || h.isClickable.value));
    return H(() => {
      const I = k.value ? "a" : e.tag, T = !!(a.title || e.title != null), V = !!(a.subtitle || e.subtitle != null), C = T || V, B = !!(a.append || e.appendAvatar || e.appendIcon), x = !!(a.prepend || e.prependAvatar || e.prependIcon), w = !!(a.image || e.image), A = C || x || B, _ = !!(a.text || e.text != null);
      return $e(r(I, N({
        class: ["v-card", {
          "v-card--disabled": e.disabled,
          "v-card--flat": e.flat,
          "v-card--hover": e.hover && !(e.disabled || e.flat),
          "v-card--link": S.value
        }, l.value, i.value, o.value, c.value, f.value, v.value, y.value, g.value, s.value, e.class],
        style: [u.value, d.value, m.value, e.style],
        onClick: S.value && h.navigate,
        tabindex: e.disabled ? -1 : void 0
      }, h.linkProps), {
        default: () => {
          var P;
          return [w && r("div", {
            key: "image",
            class: "v-card__image"
          }, [a.image ? r(me, {
            key: "image-defaults",
            disabled: !e.image,
            defaults: {
              VImg: {
                cover: !0,
                src: e.image
              }
            }
          }, a.image) : r(zt, {
            key: "image-img",
            cover: !0,
            src: e.image
          }, null)]), r(ra, {
            name: "v-card",
            active: !!e.loading,
            color: typeof e.loading == "boolean" ? void 0 : e.loading
          }, {
            default: a.loader
          }), A && r(gg, {
            key: "item",
            prependAvatar: e.prependAvatar,
            prependIcon: e.prependIcon,
            title: e.title,
            subtitle: e.subtitle,
            appendAvatar: e.appendAvatar,
            appendIcon: e.appendIcon
          }, {
            default: a.item,
            prepend: a.prepend,
            title: a.title,
            subtitle: a.subtitle,
            append: a.append
          }), _ && r(yg, {
            key: "text"
          }, {
            default: () => {
              var D;
              return [((D = a.text) == null ? void 0 : D.call(a)) ?? e.text];
            }
          }), (P = a.default) == null ? void 0 : P.call(a), a.actions && r(cg, null, {
            default: a.actions
          }), Gt(S.value, "v-card")];
        }
      }), [[dt("ripple"), S.value && e.ripple]]);
    }), {};
  }
}), kg = (e) => {
  const {
    touchstartX: n,
    touchendX: t,
    touchstartY: a,
    touchendY: l
  } = e, i = 0.5, o = 16;
  e.offsetX = t - n, e.offsetY = l - a, Math.abs(e.offsetY) < i * Math.abs(e.offsetX) && (e.left && t < n - o && e.left(e), e.right && t > n + o && e.right(e)), Math.abs(e.offsetX) < i * Math.abs(e.offsetY) && (e.up && l < a - o && e.up(e), e.down && l > a + o && e.down(e));
};
function Sg(e, n) {
  var a;
  const t = e.changedTouches[0];
  n.touchstartX = t.clientX, n.touchstartY = t.clientY, (a = n.start) == null || a.call(n, {
    originalEvent: e,
    ...n
  });
}
function wg(e, n) {
  var a;
  const t = e.changedTouches[0];
  n.touchendX = t.clientX, n.touchendY = t.clientY, (a = n.end) == null || a.call(n, {
    originalEvent: e,
    ...n
  }), kg(n);
}
function xg(e, n) {
  var a;
  const t = e.changedTouches[0];
  n.touchmoveX = t.clientX, n.touchmoveY = t.clientY, (a = n.move) == null || a.call(n, {
    originalEvent: e,
    ...n
  });
}
function Vg() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const n = {
    touchstartX: 0,
    touchstartY: 0,
    touchendX: 0,
    touchendY: 0,
    touchmoveX: 0,
    touchmoveY: 0,
    offsetX: 0,
    offsetY: 0,
    left: e.left,
    right: e.right,
    up: e.up,
    down: e.down,
    start: e.start,
    move: e.move,
    end: e.end
  };
  return {
    touchstart: (t) => Sg(t, n),
    touchend: (t) => wg(t, n),
    touchmove: (t) => xg(t, n)
  };
}
function Cg(e, n) {
  var u;
  const t = n.value, a = t != null && t.parent ? e.parentElement : e, l = (t == null ? void 0 : t.options) ?? {
    passive: !0
  }, i = (u = n.instance) == null ? void 0 : u.$.uid;
  if (!a || !i) return;
  const o = Vg(n.value);
  a._touchHandlers = a._touchHandlers ?? /* @__PURE__ */ Object.create(null), a._touchHandlers[i] = o, Dr(o).forEach((s) => {
    a.addEventListener(s, o[s], l);
  });
}
function Pg(e, n) {
  var i, o;
  const t = (i = n.value) != null && i.parent ? e.parentElement : e, a = (o = n.instance) == null ? void 0 : o.$.uid;
  if (!(t != null && t._touchHandlers) || !a) return;
  const l = t._touchHandlers[a];
  Dr(l).forEach((u) => {
    t.removeEventListener(u, l[u]);
  }), delete t._touchHandlers[a];
}
const ws = {
  mounted: Cg,
  unmounted: Pg
}, xs = Symbol.for("vuetify:v-window"), Vs = Symbol.for("vuetify:v-window-group"), tl = M({
  continuous: Boolean,
  nextIcon: {
    type: [Boolean, String, Function, Object],
    default: "$next"
  },
  prevIcon: {
    type: [Boolean, String, Function, Object],
    default: "$prev"
  },
  reverse: Boolean,
  showArrows: {
    type: [Boolean, String],
    validator: (e) => typeof e == "boolean" || e === "hover"
  },
  touch: {
    type: [Object, Boolean],
    default: void 0
  },
  direction: {
    type: String,
    default: "horizontal"
  },
  modelValue: null,
  disabled: Boolean,
  selectedClass: {
    type: String,
    default: "v-window-item--active"
  },
  // TODO: mandatory should probably not be exposed but do this for now
  mandatory: {
    type: [Boolean, String],
    default: "force"
  },
  ...ee(),
  ...ge(),
  ...be()
}, "VWindow"), En = O()({
  name: "VWindow",
  directives: {
    Touch: ws
  },
  props: tl(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      themeClasses: a
    } = we(e), {
      isRtl: l
    } = We(), {
      t: i
    } = Te(), o = Ut(e, Vs), u = W(), s = b(() => l.value ? !e.reverse : e.reverse), c = K(!1), d = b(() => {
      const T = e.direction === "vertical" ? "y" : "x", C = (s.value ? !c.value : c.value) ? "-reverse" : "";
      return `v-window-${T}${C}-transition`;
    }), f = K(0), v = W(void 0), m = b(() => o.items.value.findIndex((T) => o.selected.value.includes(T.id)));
    X(m, (T, V) => {
      const C = o.items.value.length, B = C - 1;
      C <= 2 ? c.value = T < V : T === B && V === 0 ? c.value = !0 : T === 0 && V === B ? c.value = !1 : c.value = T < V;
    }), Ae(xs, {
      transition: d,
      isReversed: c,
      transitionCount: f,
      transitionHeight: v,
      rootRef: u
    });
    const y = b(() => e.continuous || m.value !== 0), g = b(() => e.continuous || m.value !== o.items.value.length - 1);
    function h() {
      y.value && o.prev();
    }
    function k() {
      g.value && o.next();
    }
    const S = b(() => {
      const T = [], V = {
        icon: l.value ? e.nextIcon : e.prevIcon,
        class: `v-window__${s.value ? "right" : "left"}`,
        onClick: o.prev,
        "aria-label": i("$vuetify.carousel.prev")
      };
      T.push(y.value ? t.prev ? t.prev({
        props: V
      }) : r(he, V, null) : r("div", null, null));
      const C = {
        icon: l.value ? e.prevIcon : e.nextIcon,
        class: `v-window__${s.value ? "left" : "right"}`,
        onClick: o.next,
        "aria-label": i("$vuetify.carousel.next")
      };
      return T.push(g.value ? t.next ? t.next({
        props: C
      }) : r(he, C, null) : r("div", null, null)), T;
    }), I = b(() => e.touch === !1 ? e.touch : {
      ...{
        left: () => {
          s.value ? h() : k();
        },
        right: () => {
          s.value ? k() : h();
        },
        start: (V) => {
          let {
            originalEvent: C
          } = V;
          C.stopPropagation();
        }
      },
      ...e.touch === !0 ? {} : e.touch
    });
    return H(() => $e(r(e.tag, {
      ref: u,
      class: ["v-window", {
        "v-window--show-arrows-on-hover": e.showArrows === "hover"
      }, a.value, e.class],
      style: e.style
    }, {
      default: () => {
        var T, V;
        return [r("div", {
          class: "v-window__container",
          style: {
            height: v.value
          }
        }, [(T = t.default) == null ? void 0 : T.call(t, {
          group: o
        }), e.showArrows !== !1 && r("div", {
          class: "v-window__controls"
        }, [S.value])]), (V = t.additional) == null ? void 0 : V.call(t, {
          group: o
        })];
      }
    }), [[dt("touch"), I.value]])), {
      group: o
    };
  }
}), Ig = M({
  color: String,
  cycle: Boolean,
  delimiterIcon: {
    type: re,
    default: "$delimiter"
  },
  height: {
    type: [Number, String],
    default: 500
  },
  hideDelimiters: Boolean,
  hideDelimiterBackground: Boolean,
  interval: {
    type: [Number, String],
    default: 6e3,
    validator: (e) => Number(e) > 0
  },
  progress: [Boolean, String],
  verticalDelimiters: [Boolean, String],
  ...tl({
    continuous: !0,
    mandatory: "force",
    showArrows: !0
  })
}, "VCarousel"), gk = O()({
  name: "VCarousel",
  props: Ig(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = le(e, "modelValue"), {
      t: l
    } = Te(), i = W();
    let o = -1;
    X(a, s), X(() => e.interval, s), X(() => e.cycle, (c) => {
      c ? s() : window.clearTimeout(o);
    }), Ke(u);
    function u() {
      !e.cycle || !i.value || (o = window.setTimeout(i.value.group.next, +e.interval > 0 ? +e.interval : 6e3));
    }
    function s() {
      window.clearTimeout(o), window.requestAnimationFrame(u);
    }
    return H(() => {
      const c = En.filterProps(e);
      return r(En, N({
        ref: i
      }, c, {
        modelValue: a.value,
        "onUpdate:modelValue": (d) => a.value = d,
        class: ["v-carousel", {
          "v-carousel--hide-delimiter-background": e.hideDelimiterBackground,
          "v-carousel--vertical-delimiters": e.verticalDelimiters
        }, e.class],
        style: [{
          height: Z(e.height)
        }, e.style]
      }), {
        default: t.default,
        additional: (d) => {
          let {
            group: f
          } = d;
          return r(ie, null, [!e.hideDelimiters && r("div", {
            class: "v-carousel__controls",
            style: {
              left: e.verticalDelimiters === "left" && e.verticalDelimiters ? 0 : "auto",
              right: e.verticalDelimiters === "right" ? 0 : "auto"
            }
          }, [f.items.value.length > 0 && r(me, {
            defaults: {
              VBtn: {
                color: e.color,
                icon: e.delimiterIcon,
                size: "x-small",
                variant: "text"
              }
            },
            scoped: !0
          }, {
            default: () => [f.items.value.map((v, m) => {
              const y = {
                id: `carousel-item-${v.id}`,
                "aria-label": l("$vuetify.carousel.ariaLabel.delimiter", m + 1, f.items.value.length),
                class: ["v-carousel__controls__item", f.isSelected(v.id) && "v-btn--active"],
                onClick: () => f.select(v.id, !0)
              };
              return t.item ? t.item({
                props: y,
                item: v
              }) : r(he, N(v, y), null);
            })]
          })]), e.progress && r(mi, {
            class: "v-carousel__progress",
            color: typeof e.progress == "string" ? e.progress : void 0,
            modelValue: (f.getItemIndex(a.value) + 1) / f.items.value.length * 100
          }, null)]);
        },
        prev: t.prev,
        next: t.next
      });
    }), {};
  }
}), nl = M({
  reverseTransition: {
    type: [Boolean, String],
    default: void 0
  },
  transition: {
    type: [Boolean, String],
    default: void 0
  },
  ...ee(),
  ...yn(),
  ...xi()
}, "VWindowItem"), pn = O()({
  name: "VWindowItem",
  directives: {
    Touch: ws
  },
  props: nl(),
  emits: {
    "group:selected": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = ye(xs), l = bn(e, Vs), {
      isBooted: i
    } = mn();
    if (!a || !l) throw new Error("[Vuetify] VWindowItem must be used inside VWindow");
    const o = K(!1), u = b(() => i.value && (a.isReversed.value ? e.reverseTransition !== !1 : e.transition !== !1));
    function s() {
      !o.value || !a || (o.value = !1, a.transitionCount.value > 0 && (a.transitionCount.value -= 1, a.transitionCount.value === 0 && (a.transitionHeight.value = void 0)));
    }
    function c() {
      var y;
      o.value || !a || (o.value = !0, a.transitionCount.value === 0 && (a.transitionHeight.value = Z((y = a.rootRef.value) == null ? void 0 : y.clientHeight)), a.transitionCount.value += 1);
    }
    function d() {
      s();
    }
    function f(y) {
      o.value && Se(() => {
        !u.value || !o.value || !a || (a.transitionHeight.value = Z(y.clientHeight));
      });
    }
    const v = b(() => {
      const y = a.isReversed.value ? e.reverseTransition : e.transition;
      return u.value ? {
        name: typeof y != "string" ? a.transition.value : y,
        onBeforeEnter: c,
        onAfterEnter: s,
        onEnterCancelled: d,
        onBeforeLeave: c,
        onAfterLeave: s,
        onLeaveCancelled: d,
        onEnter: f
      } : !1;
    }), {
      hasContent: m
    } = Vi(e, l.isSelected);
    return H(() => r(Je, {
      transition: v.value,
      disabled: !i.value
    }, {
      default: () => {
        var y;
        return [$e(r("div", {
          class: ["v-window-item", l.selectedClass.value, e.class],
          style: e.style
        }, [m.value && ((y = t.default) == null ? void 0 : y.call(t))]), [[xt, l.isSelected.value]])];
      }
    })), {
      groupItem: l
    };
  }
}), _g = M({
  ...Pu(),
  ...nl()
}, "VCarouselItem"), hk = O()({
  name: "VCarouselItem",
  inheritAttrs: !1,
  props: _g(),
  setup(e, n) {
    let {
      slots: t,
      attrs: a
    } = n;
    H(() => {
      const l = zt.filterProps(e), i = pn.filterProps(e);
      return r(pn, N({
        class: ["v-carousel-item", e.class]
      }, i), {
        default: () => [r(zt, N(a, l), t)]
      });
    });
  }
}), yk = Bt("v-code"), Tg = M({
  color: {
    type: Object
  },
  disabled: Boolean,
  dotSize: {
    type: [Number, String],
    default: 10
  },
  height: {
    type: [Number, String],
    default: 150
  },
  width: {
    type: [Number, String],
    default: 300
  },
  ...ee()
}, "VColorPickerCanvas"), Ag = vt({
  name: "VColorPickerCanvas",
  props: Tg(),
  emits: {
    "update:color": (e) => !0,
    "update:position": (e) => !0
  },
  setup(e, n) {
    let {
      emit: t
    } = n;
    const a = K(!1), l = W(), i = K(parseFloat(e.width)), o = K(parseFloat(e.height)), u = W({
      x: 0,
      y: 0
    }), s = b({
      get: () => u.value,
      set(h) {
        var I, T;
        if (!l.value) return;
        const {
          x: k,
          y: S
        } = h;
        u.value = h, t("update:color", {
          h: ((I = e.color) == null ? void 0 : I.h) ?? 0,
          s: pe(k, 0, i.value) / i.value,
          v: 1 - pe(S, 0, o.value) / o.value,
          a: ((T = e.color) == null ? void 0 : T.a) ?? 1
        });
      }
    }), c = b(() => {
      const {
        x: h,
        y: k
      } = s.value, S = parseInt(e.dotSize, 10) / 2;
      return {
        width: Z(e.dotSize),
        height: Z(e.dotSize),
        transform: `translate(${Z(h - S)}, ${Z(k - S)})`
      };
    }), {
      resizeRef: d
    } = wt((h) => {
      var I;
      if (!((I = d.el) != null && I.offsetParent)) return;
      const {
        width: k,
        height: S
      } = h[0].contentRect;
      i.value = k, o.value = S;
    });
    function f(h, k, S) {
      const {
        left: I,
        top: T,
        width: V,
        height: C
      } = S;
      s.value = {
        x: pe(h - I, 0, V),
        y: pe(k - T, 0, C)
      };
    }
    function v(h) {
      h.type === "mousedown" && h.preventDefault(), !e.disabled && (m(h), window.addEventListener("mousemove", m), window.addEventListener("mouseup", y), window.addEventListener("touchmove", m), window.addEventListener("touchend", y));
    }
    function m(h) {
      if (e.disabled || !l.value) return;
      a.value = !0;
      const k = cd(h);
      f(k.clientX, k.clientY, l.value.getBoundingClientRect());
    }
    function y() {
      window.removeEventListener("mousemove", m), window.removeEventListener("mouseup", y), window.removeEventListener("touchmove", m), window.removeEventListener("touchend", y);
    }
    function g() {
      var T;
      if (!l.value) return;
      const h = l.value, k = h.getContext("2d");
      if (!k) return;
      const S = k.createLinearGradient(0, 0, h.width, 0);
      S.addColorStop(0, "hsla(0, 0%, 100%, 1)"), S.addColorStop(1, `hsla(${((T = e.color) == null ? void 0 : T.h) ?? 0}, 100%, 50%, 1)`), k.fillStyle = S, k.fillRect(0, 0, h.width, h.height);
      const I = k.createLinearGradient(0, 0, 0, h.height);
      I.addColorStop(0, "hsla(0, 0%, 0%, 0)"), I.addColorStop(1, "hsla(0, 0%, 0%, 1)"), k.fillStyle = I, k.fillRect(0, 0, h.width, h.height);
    }
    return X(() => {
      var h;
      return (h = e.color) == null ? void 0 : h.h;
    }, g, {
      immediate: !0
    }), X(() => [i.value, o.value], (h, k) => {
      g(), u.value = {
        x: s.value.x * h[0] / k[0],
        y: s.value.y * h[1] / k[1]
      };
    }, {
      flush: "post"
    }), X(() => e.color, () => {
      if (a.value) {
        a.value = !1;
        return;
      }
      u.value = e.color ? {
        x: e.color.s * i.value,
        y: (1 - e.color.v) * o.value
      } : {
        x: 0,
        y: 0
      };
    }, {
      deep: !0,
      immediate: !0
    }), Ke(() => g()), H(() => r("div", {
      ref: d,
      class: ["v-color-picker-canvas", e.class],
      style: e.style,
      onMousedown: v,
      onTouchstartPassive: v
    }, [r("canvas", {
      ref: l,
      width: i.value,
      height: o.value
    }, null), e.color && r("div", {
      class: ["v-color-picker-canvas__dot", {
        "v-color-picker-canvas__dot--disabled": e.disabled
      }],
      style: c.value
    }, null)])), {};
  }
});
function Bg(e, n) {
  if (n) {
    const {
      a: t,
      ...a
    } = e;
    return a;
  }
  return e;
}
function Dg(e, n) {
  if (n == null || typeof n == "string") {
    const t = Kr(e);
    return e.a === 1 ? t.slice(0, 7) : t;
  }
  if (typeof n == "object") {
    let t;
    return Jt(n, ["r", "g", "b"]) ? t = pt(e) : Jt(n, ["h", "s", "l"]) ? t = zr(e) : Jt(n, ["h", "s", "v"]) && (t = e), Bg(t, !Jt(n, ["a"]) && e.a === 1);
  }
  return e;
}
const In = {
  h: 0,
  s: 0,
  v: 0,
  a: 1
}, Hl = {
  inputProps: {
    type: "number",
    min: 0
  },
  inputs: [{
    label: "R",
    max: 255,
    step: 1,
    getValue: (e) => Math.round(e.r),
    getColor: (e, n) => ({
      ...e,
      r: Number(n)
    })
  }, {
    label: "G",
    max: 255,
    step: 1,
    getValue: (e) => Math.round(e.g),
    getColor: (e, n) => ({
      ...e,
      g: Number(n)
    })
  }, {
    label: "B",
    max: 255,
    step: 1,
    getValue: (e) => Math.round(e.b),
    getColor: (e, n) => ({
      ...e,
      b: Number(n)
    })
  }, {
    label: "A",
    max: 1,
    step: 0.01,
    getValue: (e) => {
      let {
        a: n
      } = e;
      return n != null ? Math.round(n * 100) / 100 : 1;
    },
    getColor: (e, n) => ({
      ...e,
      a: Number(n)
    })
  }],
  to: pt,
  from: Ya
};
var Pr;
const Mg = {
  ...Hl,
  inputs: (Pr = Hl.inputs) == null ? void 0 : Pr.slice(0, 3)
}, zl = {
  inputProps: {
    type: "number",
    min: 0
  },
  inputs: [{
    label: "H",
    max: 360,
    step: 1,
    getValue: (e) => Math.round(e.h),
    getColor: (e, n) => ({
      ...e,
      h: Number(n)
    })
  }, {
    label: "S",
    max: 1,
    step: 0.01,
    getValue: (e) => Math.round(e.s * 100) / 100,
    getColor: (e, n) => ({
      ...e,
      s: Number(n)
    })
  }, {
    label: "L",
    max: 1,
    step: 0.01,
    getValue: (e) => Math.round(e.l * 100) / 100,
    getColor: (e, n) => ({
      ...e,
      l: Number(n)
    })
  }, {
    label: "A",
    max: 1,
    step: 0.01,
    getValue: (e) => {
      let {
        a: n
      } = e;
      return n != null ? Math.round(n * 100) / 100 : 1;
    },
    getColor: (e, n) => ({
      ...e,
      a: Number(n)
    })
  }],
  to: zr,
  from: ii
}, Eg = {
  ...zl,
  inputs: zl.inputs.slice(0, 3)
}, Cs = {
  inputProps: {
    type: "text"
  },
  inputs: [{
    label: "HEXA",
    getValue: (e) => e,
    getColor: (e, n) => n
  }],
  to: Kr,
  from: Ur
}, pg = {
  ...Cs,
  inputs: [{
    label: "HEX",
    getValue: (e) => e.slice(0, 7),
    getColor: (e, n) => n
  }]
}, on = {
  rgb: Mg,
  rgba: Hl,
  hsl: Eg,
  hsla: zl,
  hex: pg,
  hexa: Cs
}, $g = (e) => {
  let {
    label: n,
    ...t
  } = e;
  return r("div", {
    class: "v-color-picker-edit__input"
  }, [r("input", t, null), r("span", null, [n])]);
}, Fg = M({
  color: Object,
  disabled: Boolean,
  mode: {
    type: String,
    default: "rgba",
    validator: (e) => Object.keys(on).includes(e)
  },
  modes: {
    type: Array,
    default: () => Object.keys(on),
    validator: (e) => Array.isArray(e) && e.every((n) => Object.keys(on).includes(n))
  },
  ...ee()
}, "VColorPickerEdit"), Lg = vt({
  name: "VColorPickerEdit",
  props: Fg(),
  emits: {
    "update:color": (e) => !0,
    "update:mode": (e) => !0
  },
  setup(e, n) {
    let {
      emit: t
    } = n;
    const a = b(() => e.modes.map((i) => ({
      ...on[i],
      name: i
    }))), l = b(() => {
      var u;
      const i = a.value.find((s) => s.name === e.mode);
      if (!i) return [];
      const o = e.color ? i.to(e.color) : null;
      return (u = i.inputs) == null ? void 0 : u.map((s) => {
        let {
          getValue: c,
          getColor: d,
          ...f
        } = s;
        return {
          ...i.inputProps,
          ...f,
          disabled: e.disabled,
          value: o && c(o),
          onChange: (v) => {
            const m = v.target;
            m && t("update:color", i.from(d(o ?? i.to(In), m.value)));
          }
        };
      });
    });
    return H(() => {
      var i;
      return r("div", {
        class: ["v-color-picker-edit", e.class],
        style: e.style
      }, [(i = l.value) == null ? void 0 : i.map((o) => r($g, o, null)), a.value.length > 1 && r(he, {
        icon: "$unfold",
        size: "x-small",
        variant: "plain",
        onClick: () => {
          const o = a.value.findIndex((u) => u.name === e.mode);
          t("update:mode", a.value[(o + 1) % a.value.length].name);
        }
      }, null)]);
    }), {};
  }
}), Ai = Symbol.for("vuetify:v-slider");
function Wl(e, n, t) {
  const a = t === "vertical", l = n.getBoundingClientRect(), i = "touches" in e ? e.touches[0] : e;
  return a ? i.clientY - (l.top + l.height / 2) : i.clientX - (l.left + l.width / 2);
}
function Og(e, n) {
  return "touches" in e && e.touches.length ? e.touches[0][n] : "changedTouches" in e && e.changedTouches.length ? e.changedTouches[0][n] : e[n];
}
const Ps = M({
  disabled: {
    type: Boolean,
    default: null
  },
  error: Boolean,
  readonly: {
    type: Boolean,
    default: null
  },
  max: {
    type: [Number, String],
    default: 100
  },
  min: {
    type: [Number, String],
    default: 0
  },
  step: {
    type: [Number, String],
    default: 0
  },
  thumbColor: String,
  thumbLabel: {
    type: [Boolean, String],
    default: void 0,
    validator: (e) => typeof e == "boolean" || e === "always"
  },
  thumbSize: {
    type: [Number, String],
    default: 20
  },
  showTicks: {
    type: [Boolean, String],
    default: !1,
    validator: (e) => typeof e == "boolean" || e === "always"
  },
  ticks: {
    type: [Array, Object]
  },
  tickSize: {
    type: [Number, String],
    default: 2
  },
  color: String,
  trackColor: String,
  trackFillColor: String,
  trackSize: {
    type: [Number, String],
    default: 4
  },
  direction: {
    type: String,
    default: "horizontal",
    validator: (e) => ["vertical", "horizontal"].includes(e)
  },
  reverse: Boolean,
  ...Me(),
  ...je({
    elevation: 2
  }),
  ripple: {
    type: Boolean,
    default: !0
  }
}, "Slider"), Is = (e) => {
  const n = b(() => parseFloat(e.min)), t = b(() => parseFloat(e.max)), a = b(() => +e.step > 0 ? parseFloat(e.step) : 0), l = b(() => Math.max(Ia(a.value), Ia(n.value)));
  function i(o) {
    if (o = parseFloat(o), a.value <= 0) return o;
    const u = pe(o, n.value, t.value), s = n.value % a.value, c = Math.round((u - s) / a.value) * a.value + s;
    return parseFloat(Math.min(c, t.value).toFixed(l.value));
  }
  return {
    min: n,
    max: t,
    step: a,
    decimals: l,
    roundValue: i
  };
}, _s = (e) => {
  let {
    props: n,
    steps: t,
    onSliderStart: a,
    onSliderMove: l,
    onSliderEnd: i,
    getActiveThumb: o
  } = e;
  const {
    isRtl: u
  } = We(), s = F(n, "reverse"), c = b(() => n.direction === "vertical"), d = b(() => c.value !== s.value), {
    min: f,
    max: v,
    step: m,
    decimals: y,
    roundValue: g
  } = t, h = b(() => parseInt(n.thumbSize, 10)), k = b(() => parseInt(n.tickSize, 10)), S = b(() => parseInt(n.trackSize, 10)), I = b(() => (v.value - f.value) / m.value), T = F(n, "disabled"), V = b(() => n.error || n.disabled ? void 0 : n.thumbColor ?? n.color), C = b(() => n.error || n.disabled ? void 0 : n.trackColor ?? n.color), B = b(() => n.error || n.disabled ? void 0 : n.trackFillColor ?? n.color), x = K(!1), w = K(0), A = W(), _ = W();
  function P(Y) {
    var ce;
    const ae = n.direction === "vertical", oe = ae ? "top" : "left", Pe = ae ? "height" : "width", de = ae ? "clientY" : "clientX", {
      [oe]: Q,
      [Pe]: ve
    } = (ce = A.value) == null ? void 0 : ce.$el.getBoundingClientRect(), U = Og(Y, de);
    let J = Math.min(Math.max((U - Q - w.value) / ve, 0), 1) || 0;
    return (ae ? d.value : d.value !== u.value) && (J = 1 - J), g(f.value + J * (v.value - f.value));
  }
  const D = (Y) => {
    i({
      value: P(Y)
    }), x.value = !1, w.value = 0;
  }, $ = (Y) => {
    _.value = o(Y), _.value && (_.value.focus(), x.value = !0, _.value.contains(Y.target) ? w.value = Wl(Y, _.value, n.direction) : (w.value = 0, l({
      value: P(Y)
    })), a({
      value: P(Y)
    }));
  }, R = {
    passive: !0,
    capture: !0
  };
  function j(Y) {
    l({
      value: P(Y)
    });
  }
  function q(Y) {
    Y.stopPropagation(), Y.preventDefault(), D(Y), window.removeEventListener("mousemove", j, R), window.removeEventListener("mouseup", q);
  }
  function z(Y) {
    var ae;
    D(Y), window.removeEventListener("touchmove", j, R), (ae = Y.target) == null || ae.removeEventListener("touchend", z);
  }
  function p(Y) {
    var ae;
    $(Y), window.addEventListener("touchmove", j, R), (ae = Y.target) == null || ae.addEventListener("touchend", z, {
      passive: !1
    });
  }
  function E(Y) {
    Y.preventDefault(), $(Y), window.addEventListener("mousemove", j, R), window.addEventListener("mouseup", q, {
      passive: !1
    });
  }
  const L = (Y) => {
    const ae = (Y - f.value) / (v.value - f.value) * 100;
    return pe(isNaN(ae) ? 0 : ae, 0, 100);
  }, G = F(n, "showTicks"), ne = b(() => G.value ? n.ticks ? Array.isArray(n.ticks) ? n.ticks.map((Y) => ({
    value: Y,
    position: L(Y),
    label: Y.toString()
  })) : Object.keys(n.ticks).map((Y) => ({
    value: parseFloat(Y),
    position: L(parseFloat(Y)),
    label: n.ticks[Y]
  })) : I.value !== 1 / 0 ? ct(I.value + 1).map((Y) => {
    const ae = f.value + Y * m.value;
    return {
      value: ae,
      position: L(ae)
    };
  }) : [] : []), te = b(() => ne.value.some((Y) => {
    let {
      label: ae
    } = Y;
    return !!ae;
  })), ue = {
    activeThumbRef: _,
    color: F(n, "color"),
    decimals: y,
    disabled: T,
    direction: F(n, "direction"),
    elevation: F(n, "elevation"),
    hasLabels: te,
    isReversed: s,
    indexFromEnd: d,
    min: f,
    max: v,
    mousePressed: x,
    numTicks: I,
    onSliderMousedown: E,
    onSliderTouchstart: p,
    parsedTicks: ne,
    parseMouseMove: P,
    position: L,
    readonly: F(n, "readonly"),
    rounded: F(n, "rounded"),
    roundValue: g,
    showTicks: G,
    startOffset: w,
    step: m,
    thumbSize: h,
    thumbColor: V,
    thumbLabel: F(n, "thumbLabel"),
    ticks: F(n, "ticks"),
    tickSize: k,
    trackColor: C,
    trackContainerRef: A,
    trackFillColor: B,
    trackSize: S,
    vertical: c
  };
  return Ae(Ai, ue), ue;
}, Rg = M({
  focused: Boolean,
  max: {
    type: Number,
    required: !0
  },
  min: {
    type: Number,
    required: !0
  },
  modelValue: {
    type: Number,
    required: !0
  },
  position: {
    type: Number,
    required: !0
  },
  ripple: {
    type: [Boolean, Object],
    default: !0
  },
  name: String,
  ...ee()
}, "VSliderThumb"), jl = O()({
  name: "VSliderThumb",
  directives: {
    Ripple: Kt
  },
  props: Rg(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t,
      emit: a
    } = n;
    const l = ye(Ai), {
      isRtl: i,
      rtlClasses: o
    } = We();
    if (!l) throw new Error("[Vuetify] v-slider-thumb must be used inside v-slider or v-range-slider");
    const {
      thumbColor: u,
      step: s,
      disabled: c,
      thumbSize: d,
      thumbLabel: f,
      direction: v,
      isReversed: m,
      vertical: y,
      readonly: g,
      elevation: h,
      mousePressed: k,
      decimals: S,
      indexFromEnd: I
    } = l, T = b(() => c.value ? void 0 : h.value), {
      elevationClasses: V
    } = Xe(T), {
      textColorClasses: C,
      textColorStyles: B
    } = Ue(u), {
      pageup: x,
      pagedown: w,
      end: A,
      home: _,
      left: P,
      right: D,
      down: $,
      up: R
    } = Il, j = [x, w, A, _, P, D, $, R], q = b(() => s.value ? [1, 2, 3] : [1, 5, 10]);
    function z(E, L) {
      if (!j.includes(E.key)) return;
      E.preventDefault();
      const G = s.value || 0.1, ne = (e.max - e.min) / G;
      if ([P, D, $, R].includes(E.key)) {
        const ue = (y.value ? [i.value ? P : D, m.value ? $ : R] : I.value !== i.value ? [P, R] : [D, R]).includes(E.key) ? 1 : -1, Y = E.shiftKey ? 2 : E.ctrlKey ? 1 : 0;
        L = L + ue * G * q.value[Y];
      } else if (E.key === _)
        L = e.min;
      else if (E.key === A)
        L = e.max;
      else {
        const te = E.key === w ? 1 : -1;
        L = L - te * G * (ne > 100 ? ne / 10 : 10);
      }
      return Math.max(e.min, Math.min(e.max, L));
    }
    function p(E) {
      const L = z(E, e.modelValue);
      L != null && a("update:modelValue", L);
    }
    return H(() => {
      const E = Z(I.value ? 100 - e.position : e.position, "%");
      return r("div", {
        class: ["v-slider-thumb", {
          "v-slider-thumb--focused": e.focused,
          "v-slider-thumb--pressed": e.focused && k.value
        }, e.class, o.value],
        style: [{
          "--v-slider-thumb-position": E,
          "--v-slider-thumb-size": Z(d.value)
        }, e.style],
        role: "slider",
        tabindex: c.value ? -1 : 0,
        "aria-label": e.name,
        "aria-valuemin": e.min,
        "aria-valuemax": e.max,
        "aria-valuenow": e.modelValue,
        "aria-readonly": !!g.value,
        "aria-orientation": v.value,
        onKeydown: g.value ? void 0 : p
      }, [r("div", {
        class: ["v-slider-thumb__surface", C.value, V.value],
        style: {
          ...B.value
        }
      }, null), $e(r("div", {
        class: ["v-slider-thumb__ripple", C.value],
        style: B.value
      }, null), [[dt("ripple"), e.ripple, null, {
        circle: !0,
        center: !0
      }]]), r(Su, {
        origin: "bottom center"
      }, {
        default: () => {
          var L;
          return [$e(r("div", {
            class: "v-slider-thumb__label-container"
          }, [r("div", {
            class: ["v-slider-thumb__label"]
          }, [r("div", null, [((L = t["thumb-label"]) == null ? void 0 : L.call(t, {
            modelValue: e.modelValue
          })) ?? e.modelValue.toFixed(s.value ? S.value : 1)])])]), [[xt, f.value && e.focused || f.value === "always"]])];
        }
      })]);
    }), {};
  }
}), Ng = M({
  start: {
    type: Number,
    required: !0
  },
  stop: {
    type: Number,
    required: !0
  },
  ...ee()
}, "VSliderTrack"), Ts = O()({
  name: "VSliderTrack",
  props: Ng(),
  emits: {},
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = ye(Ai);
    if (!a) throw new Error("[Vuetify] v-slider-track must be inside v-slider or v-range-slider");
    const {
      color: l,
      parsedTicks: i,
      rounded: o,
      showTicks: u,
      tickSize: s,
      trackColor: c,
      trackFillColor: d,
      trackSize: f,
      vertical: v,
      min: m,
      max: y,
      indexFromEnd: g
    } = a, {
      roundedClasses: h
    } = Le(o), {
      backgroundColorClasses: k,
      backgroundColorStyles: S
    } = Ce(d), {
      backgroundColorClasses: I,
      backgroundColorStyles: T
    } = Ce(c), V = b(() => `inset-${v.value ? "block" : "inline"}-${g.value ? "end" : "start"}`), C = b(() => v.value ? "height" : "width"), B = b(() => ({
      [V.value]: "0%",
      [C.value]: "100%"
    })), x = b(() => e.stop - e.start), w = b(() => ({
      [V.value]: Z(e.start, "%"),
      [C.value]: Z(x.value, "%")
    })), A = b(() => u.value ? (v.value ? i.value.slice().reverse() : i.value).map((P, D) => {
      var R;
      const $ = P.value !== m.value && P.value !== y.value ? Z(P.position, "%") : void 0;
      return r("div", {
        key: P.value,
        class: ["v-slider-track__tick", {
          "v-slider-track__tick--filled": P.position >= e.start && P.position <= e.stop,
          "v-slider-track__tick--first": P.value === m.value,
          "v-slider-track__tick--last": P.value === y.value
        }],
        style: {
          [V.value]: $
        }
      }, [(P.label || t["tick-label"]) && r("div", {
        class: "v-slider-track__tick-label"
      }, [((R = t["tick-label"]) == null ? void 0 : R.call(t, {
        tick: P,
        index: D
      })) ?? P.label])]);
    }) : []);
    return H(() => r("div", {
      class: ["v-slider-track", h.value, e.class],
      style: [{
        "--v-slider-track-size": Z(f.value),
        "--v-slider-tick-size": Z(s.value)
      }, e.style]
    }, [r("div", {
      class: ["v-slider-track__background", I.value, {
        "v-slider-track__background--opacity": !!l.value || !d.value
      }],
      style: {
        ...B.value,
        ...T.value
      }
    }, null), r("div", {
      class: ["v-slider-track__fill", k.value],
      style: {
        ...w.value,
        ...S.value
      }
    }, null), u.value && r("div", {
      class: ["v-slider-track__ticks", {
        "v-slider-track__ticks--always-show": u.value === "always"
      }]
    }, [A.value])])), {};
  }
}), Hg = M({
  ...Wn(),
  ...Ps(),
  ...Ot(),
  modelValue: {
    type: [Number, String],
    default: 0
  }
}, "VSlider"), Go = O()({
  name: "VSlider",
  props: Hg(),
  emits: {
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0,
    start: (e) => !0,
    end: (e) => !0
  },
  setup(e, n) {
    let {
      slots: t,
      emit: a
    } = n;
    const l = W(), {
      rtlClasses: i
    } = We(), o = Is(e), u = le(e, "modelValue", void 0, (C) => o.roundValue(C ?? o.min.value)), {
      min: s,
      max: c,
      mousePressed: d,
      roundValue: f,
      onSliderMousedown: v,
      onSliderTouchstart: m,
      trackContainerRef: y,
      position: g,
      hasLabels: h,
      readonly: k
    } = _s({
      props: e,
      steps: o,
      onSliderStart: () => {
        a("start", u.value);
      },
      onSliderEnd: (C) => {
        let {
          value: B
        } = C;
        const x = f(B);
        u.value = x, a("end", x);
      },
      onSliderMove: (C) => {
        let {
          value: B
        } = C;
        return u.value = f(B);
      },
      getActiveThumb: () => {
        var C;
        return (C = l.value) == null ? void 0 : C.$el;
      }
    }), {
      isFocused: S,
      focus: I,
      blur: T
    } = Et(e), V = b(() => g(u.value));
    return H(() => {
      const C = et.filterProps(e), B = !!(e.label || t.label || t.prepend);
      return r(et, N({
        class: ["v-slider", {
          "v-slider--has-labels": !!t["tick-label"] || h.value,
          "v-slider--focused": S.value,
          "v-slider--pressed": d.value,
          "v-slider--disabled": e.disabled
        }, i.value, e.class],
        style: e.style
      }, C, {
        focused: S.value
      }), {
        ...t,
        prepend: B ? (x) => {
          var w, A;
          return r(ie, null, [((w = t.label) == null ? void 0 : w.call(t, x)) ?? (e.label ? r(sa, {
            id: x.id.value,
            class: "v-slider__label",
            text: e.label
          }, null) : void 0), (A = t.prepend) == null ? void 0 : A.call(t, x)]);
        } : void 0,
        default: (x) => {
          let {
            id: w,
            messagesId: A
          } = x;
          return r("div", {
            class: "v-slider__container",
            onMousedown: k.value ? void 0 : v,
            onTouchstartPassive: k.value ? void 0 : m
          }, [r("input", {
            id: w.value,
            name: e.name || w.value,
            disabled: !!e.disabled,
            readonly: !!e.readonly,
            tabindex: "-1",
            value: u.value
          }, null), r(Ts, {
            ref: y,
            start: 0,
            stop: V.value
          }, {
            "tick-label": t["tick-label"]
          }), r(jl, {
            ref: l,
            "aria-describedby": A.value,
            focused: S.value,
            min: s.value,
            max: c.value,
            modelValue: u.value,
            "onUpdate:modelValue": (_) => u.value = _,
            position: V.value,
            elevation: e.elevation,
            onFocus: I,
            onBlur: T,
            ripple: e.ripple,
            name: e.name
          }, {
            "thumb-label": t["thumb-label"]
          })]);
        }
      });
    }), {};
  }
}), zg = M({
  color: {
    type: Object
  },
  disabled: Boolean,
  hideAlpha: Boolean,
  ...ee()
}, "VColorPickerPreview"), Wg = vt({
  name: "VColorPickerPreview",
  props: zg(),
  emits: {
    "update:color": (e) => !0
  },
  setup(e, n) {
    let {
      emit: t
    } = n;
    const a = new AbortController();
    qc(() => a.abort());
    async function l() {
      if (!Ki) return;
      const i = new window.EyeDropper();
      try {
        const o = await i.open({
          signal: a.signal
        }), u = Ur(o.sRGBHex);
        t("update:color", {
          ...e.color ?? In,
          ...u
        });
      } catch {
      }
    }
    return H(() => {
      var i, o;
      return r("div", {
        class: ["v-color-picker-preview", {
          "v-color-picker-preview--hide-alpha": e.hideAlpha
        }, e.class],
        style: e.style
      }, [Ki && r("div", {
        class: "v-color-picker-preview__eye-dropper",
        key: "eyeDropper"
      }, [r(he, {
        onClick: l,
        icon: "$eyeDropper",
        variant: "plain",
        density: "comfortable"
      }, null)]), r("div", {
        class: "v-color-picker-preview__dot"
      }, [r("div", {
        style: {
          background: jr(e.color ?? In)
        }
      }, null)]), r("div", {
        class: "v-color-picker-preview__sliders"
      }, [r(Go, {
        class: "v-color-picker-preview__track v-color-picker-preview__hue",
        modelValue: (i = e.color) == null ? void 0 : i.h,
        "onUpdate:modelValue": (u) => t("update:color", {
          ...e.color ?? In,
          h: u
        }),
        step: 0,
        min: 0,
        max: 360,
        disabled: e.disabled,
        thumbSize: 14,
        trackSize: 8,
        trackFillColor: "white",
        hideDetails: !0
      }, null), !e.hideAlpha && r(Go, {
        class: "v-color-picker-preview__track v-color-picker-preview__alpha",
        modelValue: ((o = e.color) == null ? void 0 : o.a) ?? 1,
        "onUpdate:modelValue": (u) => t("update:color", {
          ...e.color ?? In,
          a: u
        }),
        step: 1 / 256,
        min: 0,
        max: 1,
        disabled: e.disabled,
        thumbSize: 14,
        trackSize: 8,
        trackFillColor: "white",
        hideDetails: !0
      }, null)])]);
    }), {};
  }
}), jg = {
  base: "#f44336",
  lighten5: "#ffebee",
  lighten4: "#ffcdd2",
  lighten3: "#ef9a9a",
  lighten2: "#e57373",
  lighten1: "#ef5350",
  darken1: "#e53935",
  darken2: "#d32f2f",
  darken3: "#c62828",
  darken4: "#b71c1c",
  accent1: "#ff8a80",
  accent2: "#ff5252",
  accent3: "#ff1744",
  accent4: "#d50000"
}, Yg = {
  base: "#e91e63",
  lighten5: "#fce4ec",
  lighten4: "#f8bbd0",
  lighten3: "#f48fb1",
  lighten2: "#f06292",
  lighten1: "#ec407a",
  darken1: "#d81b60",
  darken2: "#c2185b",
  darken3: "#ad1457",
  darken4: "#880e4f",
  accent1: "#ff80ab",
  accent2: "#ff4081",
  accent3: "#f50057",
  accent4: "#c51162"
}, Gg = {
  base: "#9c27b0",
  lighten5: "#f3e5f5",
  lighten4: "#e1bee7",
  lighten3: "#ce93d8",
  lighten2: "#ba68c8",
  lighten1: "#ab47bc",
  darken1: "#8e24aa",
  darken2: "#7b1fa2",
  darken3: "#6a1b9a",
  darken4: "#4a148c",
  accent1: "#ea80fc",
  accent2: "#e040fb",
  accent3: "#d500f9",
  accent4: "#aa00ff"
}, Ug = {
  base: "#673ab7",
  lighten5: "#ede7f6",
  lighten4: "#d1c4e9",
  lighten3: "#b39ddb",
  lighten2: "#9575cd",
  lighten1: "#7e57c2",
  darken1: "#5e35b1",
  darken2: "#512da8",
  darken3: "#4527a0",
  darken4: "#311b92",
  accent1: "#b388ff",
  accent2: "#7c4dff",
  accent3: "#651fff",
  accent4: "#6200ea"
}, Kg = {
  base: "#3f51b5",
  lighten5: "#e8eaf6",
  lighten4: "#c5cae9",
  lighten3: "#9fa8da",
  lighten2: "#7986cb",
  lighten1: "#5c6bc0",
  darken1: "#3949ab",
  darken2: "#303f9f",
  darken3: "#283593",
  darken4: "#1a237e",
  accent1: "#8c9eff",
  accent2: "#536dfe",
  accent3: "#3d5afe",
  accent4: "#304ffe"
}, qg = {
  base: "#2196f3",
  lighten5: "#e3f2fd",
  lighten4: "#bbdefb",
  lighten3: "#90caf9",
  lighten2: "#64b5f6",
  lighten1: "#42a5f5",
  darken1: "#1e88e5",
  darken2: "#1976d2",
  darken3: "#1565c0",
  darken4: "#0d47a1",
  accent1: "#82b1ff",
  accent2: "#448aff",
  accent3: "#2979ff",
  accent4: "#2962ff"
}, Xg = {
  base: "#03a9f4",
  lighten5: "#e1f5fe",
  lighten4: "#b3e5fc",
  lighten3: "#81d4fa",
  lighten2: "#4fc3f7",
  lighten1: "#29b6f6",
  darken1: "#039be5",
  darken2: "#0288d1",
  darken3: "#0277bd",
  darken4: "#01579b",
  accent1: "#80d8ff",
  accent2: "#40c4ff",
  accent3: "#00b0ff",
  accent4: "#0091ea"
}, Zg = {
  base: "#00bcd4",
  lighten5: "#e0f7fa",
  lighten4: "#b2ebf2",
  lighten3: "#80deea",
  lighten2: "#4dd0e1",
  lighten1: "#26c6da",
  darken1: "#00acc1",
  darken2: "#0097a7",
  darken3: "#00838f",
  darken4: "#006064",
  accent1: "#84ffff",
  accent2: "#18ffff",
  accent3: "#00e5ff",
  accent4: "#00b8d4"
}, Qg = {
  base: "#009688",
  lighten5: "#e0f2f1",
  lighten4: "#b2dfdb",
  lighten3: "#80cbc4",
  lighten2: "#4db6ac",
  lighten1: "#26a69a",
  darken1: "#00897b",
  darken2: "#00796b",
  darken3: "#00695c",
  darken4: "#004d40",
  accent1: "#a7ffeb",
  accent2: "#64ffda",
  accent3: "#1de9b6",
  accent4: "#00bfa5"
}, Jg = {
  base: "#4caf50",
  lighten5: "#e8f5e9",
  lighten4: "#c8e6c9",
  lighten3: "#a5d6a7",
  lighten2: "#81c784",
  lighten1: "#66bb6a",
  darken1: "#43a047",
  darken2: "#388e3c",
  darken3: "#2e7d32",
  darken4: "#1b5e20",
  accent1: "#b9f6ca",
  accent2: "#69f0ae",
  accent3: "#00e676",
  accent4: "#00c853"
}, eh = {
  base: "#8bc34a",
  lighten5: "#f1f8e9",
  lighten4: "#dcedc8",
  lighten3: "#c5e1a5",
  lighten2: "#aed581",
  lighten1: "#9ccc65",
  darken1: "#7cb342",
  darken2: "#689f38",
  darken3: "#558b2f",
  darken4: "#33691e",
  accent1: "#ccff90",
  accent2: "#b2ff59",
  accent3: "#76ff03",
  accent4: "#64dd17"
}, th = {
  base: "#cddc39",
  lighten5: "#f9fbe7",
  lighten4: "#f0f4c3",
  lighten3: "#e6ee9c",
  lighten2: "#dce775",
  lighten1: "#d4e157",
  darken1: "#c0ca33",
  darken2: "#afb42b",
  darken3: "#9e9d24",
  darken4: "#827717",
  accent1: "#f4ff81",
  accent2: "#eeff41",
  accent3: "#c6ff00",
  accent4: "#aeea00"
}, nh = {
  base: "#ffeb3b",
  lighten5: "#fffde7",
  lighten4: "#fff9c4",
  lighten3: "#fff59d",
  lighten2: "#fff176",
  lighten1: "#ffee58",
  darken1: "#fdd835",
  darken2: "#fbc02d",
  darken3: "#f9a825",
  darken4: "#f57f17",
  accent1: "#ffff8d",
  accent2: "#ffff00",
  accent3: "#ffea00",
  accent4: "#ffd600"
}, ah = {
  base: "#ffc107",
  lighten5: "#fff8e1",
  lighten4: "#ffecb3",
  lighten3: "#ffe082",
  lighten2: "#ffd54f",
  lighten1: "#ffca28",
  darken1: "#ffb300",
  darken2: "#ffa000",
  darken3: "#ff8f00",
  darken4: "#ff6f00",
  accent1: "#ffe57f",
  accent2: "#ffd740",
  accent3: "#ffc400",
  accent4: "#ffab00"
}, lh = {
  base: "#ff9800",
  lighten5: "#fff3e0",
  lighten4: "#ffe0b2",
  lighten3: "#ffcc80",
  lighten2: "#ffb74d",
  lighten1: "#ffa726",
  darken1: "#fb8c00",
  darken2: "#f57c00",
  darken3: "#ef6c00",
  darken4: "#e65100",
  accent1: "#ffd180",
  accent2: "#ffab40",
  accent3: "#ff9100",
  accent4: "#ff6d00"
}, ih = {
  base: "#ff5722",
  lighten5: "#fbe9e7",
  lighten4: "#ffccbc",
  lighten3: "#ffab91",
  lighten2: "#ff8a65",
  lighten1: "#ff7043",
  darken1: "#f4511e",
  darken2: "#e64a19",
  darken3: "#d84315",
  darken4: "#bf360c",
  accent1: "#ff9e80",
  accent2: "#ff6e40",
  accent3: "#ff3d00",
  accent4: "#dd2c00"
}, oh = {
  base: "#795548",
  lighten5: "#efebe9",
  lighten4: "#d7ccc8",
  lighten3: "#bcaaa4",
  lighten2: "#a1887f",
  lighten1: "#8d6e63",
  darken1: "#6d4c41",
  darken2: "#5d4037",
  darken3: "#4e342e",
  darken4: "#3e2723"
}, rh = {
  base: "#607d8b",
  lighten5: "#eceff1",
  lighten4: "#cfd8dc",
  lighten3: "#b0bec5",
  lighten2: "#90a4ae",
  lighten1: "#78909c",
  darken1: "#546e7a",
  darken2: "#455a64",
  darken3: "#37474f",
  darken4: "#263238"
}, uh = {
  base: "#9e9e9e",
  lighten5: "#fafafa",
  lighten4: "#f5f5f5",
  lighten3: "#eeeeee",
  lighten2: "#e0e0e0",
  lighten1: "#bdbdbd",
  darken1: "#757575",
  darken2: "#616161",
  darken3: "#424242",
  darken4: "#212121"
}, sh = {
  black: "#000000",
  white: "#ffffff",
  transparent: "#ffffff00"
}, ch = {
  red: jg,
  pink: Yg,
  purple: Gg,
  deepPurple: Ug,
  indigo: Kg,
  blue: qg,
  lightBlue: Xg,
  cyan: Zg,
  teal: Qg,
  green: Jg,
  lightGreen: eh,
  lime: th,
  yellow: nh,
  amber: ah,
  orange: lh,
  deepOrange: ih,
  brown: oh,
  blueGrey: rh,
  grey: uh,
  shades: sh
}, dh = M({
  swatches: {
    type: Array,
    default: () => vh(ch)
  },
  disabled: Boolean,
  color: Object,
  maxHeight: [Number, String],
  ...ee()
}, "VColorPickerSwatches");
function vh(e) {
  return Object.keys(e).map((n) => {
    const t = e[n];
    return t.base ? [t.base, t.darken4, t.darken3, t.darken2, t.darken1, t.lighten1, t.lighten2, t.lighten3, t.lighten4, t.lighten5] : [t.black, t.white, t.transparent];
  });
}
const fh = vt({
  name: "VColorPickerSwatches",
  props: dh(),
  emits: {
    "update:color": (e) => !0
  },
  setup(e, n) {
    let {
      emit: t
    } = n;
    return H(() => r("div", {
      class: ["v-color-picker-swatches", e.class],
      style: [{
        maxHeight: Z(e.maxHeight)
      }, e.style]
    }, [r("div", null, [e.swatches.map((a) => r("div", {
      class: "v-color-picker-swatches__swatch"
    }, [a.map((l) => {
      const i = ht(l), o = Ya(i), u = Wr(i);
      return r("div", {
        class: "v-color-picker-swatches__color",
        onClick: () => o && t("update:color", o)
      }, [r("div", {
        style: {
          background: u
        }
      }, [e.color && Tt(e.color, o) ? r(ke, {
        size: "x-small",
        icon: "$success",
        color: $d(l, "#FFFFFF") > 2 ? "white" : "black"
      }, null) : void 0])]);
    })]))])])), {};
  }
}), al = M({
  color: String,
  ...ut(),
  ...ee(),
  ...He(),
  ...je(),
  ...Lt(),
  ...Nn(),
  ...Me(),
  ...ge(),
  ...be()
}, "VSheet"), cn = O()({
  name: "VSheet",
  props: al(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      themeClasses: a
    } = we(e), {
      backgroundColorClasses: l,
      backgroundColorStyles: i
    } = Ce(F(e, "color")), {
      borderClasses: o
    } = mt(e), {
      dimensionStyles: u
    } = ze(e), {
      elevationClasses: s
    } = Xe(e), {
      locationStyles: c
    } = kn(e), {
      positionClasses: d
    } = Hn(e), {
      roundedClasses: f
    } = Le(e);
    return H(() => r(e.tag, {
      class: ["v-sheet", a.value, l.value, o.value, s.value, d.value, f.value, e.class],
      style: [i.value, u.value, c.value, e.style]
    }, t)), {};
  }
}), mh = M({
  canvasHeight: {
    type: [String, Number],
    default: 150
  },
  disabled: Boolean,
  dotSize: {
    type: [Number, String],
    default: 10
  },
  hideCanvas: Boolean,
  hideSliders: Boolean,
  hideInputs: Boolean,
  mode: {
    type: String,
    default: "rgba",
    validator: (e) => Object.keys(on).includes(e)
  },
  modes: {
    type: Array,
    default: () => Object.keys(on),
    validator: (e) => Array.isArray(e) && e.every((n) => Object.keys(on).includes(n))
  },
  showSwatches: Boolean,
  swatches: Array,
  swatchesMaxHeight: {
    type: [Number, String],
    default: 150
  },
  modelValue: {
    type: [Object, String]
  },
  ...Ve(al({
    width: 300
  }), ["height", "location", "minHeight", "maxHeight", "minWidth", "maxWidth"])
}, "VColorPicker"), bk = vt({
  name: "VColorPicker",
  props: mh(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:mode": (e) => !0
  },
  setup(e) {
    const n = le(e, "mode"), t = W(null), a = le(e, "modelValue", void 0, (s) => {
      if (s == null || s === "") return null;
      let c;
      try {
        c = Ya(ht(s));
      } catch (d) {
        return St(d), null;
      }
      return c;
    }, (s) => s ? Dg(s, e.modelValue) : null), l = b(() => a.value ? {
      ...a.value,
      h: t.value ?? a.value.h
    } : null), {
      rtlClasses: i
    } = We();
    let o = !0;
    X(a, (s) => {
      if (!o) {
        o = !0;
        return;
      }
      s && (t.value = s.h);
    }, {
      immediate: !0
    });
    const u = (s) => {
      o = !1, t.value = s.h, a.value = s;
    };
    return Xl(() => {
      e.modes.includes(n.value) || (n.value = e.modes[0]);
    }), De({
      VSlider: {
        color: void 0,
        trackColor: void 0,
        trackFillColor: void 0
      }
    }), H(() => {
      const s = cn.filterProps(e);
      return r(cn, N({
        rounded: e.rounded,
        elevation: e.elevation,
        theme: e.theme,
        class: ["v-color-picker", i.value, e.class],
        style: [{
          "--v-color-picker-color-hsv": jr({
            ...l.value ?? In,
            a: 1
          })
        }, e.style]
      }, s, {
        maxWidth: e.width
      }), {
        default: () => [!e.hideCanvas && r(Ag, {
          key: "canvas",
          color: l.value,
          "onUpdate:color": u,
          disabled: e.disabled,
          dotSize: e.dotSize,
          width: e.width,
          height: e.canvasHeight
        }, null), (!e.hideSliders || !e.hideInputs) && r("div", {
          key: "controls",
          class: "v-color-picker__controls"
        }, [!e.hideSliders && r(Wg, {
          key: "preview",
          color: l.value,
          "onUpdate:color": u,
          hideAlpha: !n.value.endsWith("a"),
          disabled: e.disabled
        }, null), !e.hideInputs && r(Lg, {
          key: "edit",
          modes: e.modes,
          mode: n.value,
          "onUpdate:mode": (c) => n.value = c,
          color: l.value,
          "onUpdate:color": u,
          disabled: e.disabled
        }, null)]), e.showSwatches && r(fh, {
          key: "swatches",
          color: l.value,
          "onUpdate:color": u,
          maxHeight: e.swatchesMaxHeight,
          swatches: e.swatches,
          disabled: e.disabled
        }, null)]
      });
    }), {};
  }
});
function gh(e, n, t) {
  if (n == null) return e;
  if (Array.isArray(n)) throw new Error("Multiple matches is not implemented");
  return typeof n == "number" && ~n ? r(ie, null, [r("span", {
    class: "v-combobox__unmask"
  }, [e.substr(0, n)]), r("span", {
    class: "v-combobox__mask"
  }, [e.substr(n, t)]), r("span", {
    class: "v-combobox__unmask"
  }, [e.substr(n + t)])]) : e;
}
const hh = M({
  autoSelectFirst: {
    type: [Boolean, String]
  },
  clearOnSelect: {
    type: Boolean,
    default: !0
  },
  delimiters: Array,
  ...Gn({
    filterKeys: ["title"]
  }),
  ...Ti({
    hideNoData: !0,
    returnObject: !0
  }),
  ...Ve(Yn({
    modelValue: null,
    role: "combobox"
  }), ["validationValue", "dirty", "appendInnerIcon"]),
  ...Vt({
    transition: !1
  })
}, "VCombobox"), kk = O()({
  name: "VCombobox",
  props: hh(),
  emits: {
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0,
    "update:search": (e) => !0,
    "update:menu": (e) => !0
  },
  setup(e, n) {
    var ve;
    let {
      emit: t,
      slots: a
    } = n;
    const {
      t: l
    } = Te(), i = W(), o = K(!1), u = K(!0), s = K(!1), c = W(), d = W(), f = le(e, "menu"), v = b({
      get: () => f.value,
      set: (U) => {
        var J;
        f.value && !U && ((J = c.value) != null && J.ΨopenChildren.size) || (f.value = U);
      }
    }), m = K(-1);
    let y = !1;
    const g = b(() => {
      var U;
      return (U = i.value) == null ? void 0 : U.color;
    }), h = b(() => v.value ? e.closeText : e.openText), {
      items: k,
      transformIn: S,
      transformOut: I
    } = ki(e), {
      textColorClasses: T,
      textColorStyles: V
    } = Ue(g), C = le(e, "modelValue", [], (U) => S(Be(U)), (U) => {
      const J = I(U);
      return e.multiple ? J : J[0] ?? null;
    }), B = ca(), x = b(() => !!(e.chips || a.chip)), w = b(() => x.value || !!a.selection), A = K(!e.multiple && !w.value ? ((ve = C.value[0]) == null ? void 0 : ve.title) ?? "" : ""), _ = b({
      get: () => A.value,
      set: (U) => {
        var J;
        if (A.value = U ?? "", !e.multiple && !w.value && (C.value = [Rt(e, U)]), U && e.multiple && ((J = e.delimiters) != null && J.length)) {
          const ce = U.split(new RegExp(`(?:${e.delimiters.join("|")})+`));
          ce.length > 1 && (ce.forEach((se) => {
            se = se.trim(), se && oe(Rt(e, se));
          }), A.value = "");
        }
        U || (m.value = -1), u.value = !U;
      }
    }), P = b(() => typeof e.counterValue == "function" ? e.counterValue(C.value) : typeof e.counterValue == "number" ? e.counterValue : e.multiple ? C.value.length : _.value.length);
    X(A, (U) => {
      y ? Se(() => y = !1) : o.value && !v.value && (v.value = !0), t("update:search", U);
    }), X(C, (U) => {
      var J;
      !e.multiple && !w.value && (A.value = ((J = U[0]) == null ? void 0 : J.title) ?? "");
    });
    const {
      filteredItems: D,
      getMatches: $
    } = Un(e, k, () => u.value ? "" : _.value), R = b(() => e.hideSelected ? D.value.filter((U) => !C.value.some((J) => J.value === U.value)) : D.value), j = b(() => C.value.map((U) => U.value)), q = b(() => {
      var J;
      return (e.autoSelectFirst === !0 || e.autoSelectFirst === "exact" && _.value === ((J = R.value[0]) == null ? void 0 : J.title)) && R.value.length > 0 && !u.value && !s.value;
    }), z = b(() => e.hideNoData && !R.value.length || e.readonly || (B == null ? void 0 : B.isReadonly.value)), p = W(), E = _i(p, i);
    function L(U) {
      y = !0, e.openOnClear && (v.value = !0);
    }
    function G() {
      z.value || (v.value = !0);
    }
    function ne(U) {
      z.value || (o.value && (U.preventDefault(), U.stopPropagation()), v.value = !v.value);
    }
    function te(U) {
      var J;
      Aa(U) && ((J = i.value) == null || J.focus());
    }
    function ue(U) {
      var se;
      if (id(U) || e.readonly || B != null && B.isReadonly.value) return;
      const J = i.value.selectionStart, ce = C.value.length;
      if ((m.value > -1 || ["Enter", "ArrowDown", "ArrowUp"].includes(U.key)) && U.preventDefault(), ["Enter", "ArrowDown"].includes(U.key) && (v.value = !0), ["Escape"].includes(U.key) && (v.value = !1), ["Enter", "Escape", "Tab"].includes(U.key) && (q.value && ["Enter", "Tab"].includes(U.key) && !C.value.some((fe) => {
        let {
          value: Ie
        } = fe;
        return Ie === R.value[0].value;
      }) && oe(D.value[0]), u.value = !0), U.key === "ArrowDown" && q.value && ((se = p.value) == null || se.focus("next")), U.key === "Enter" && _.value && (oe(Rt(e, _.value)), w.value && (A.value = "")), ["Backspace", "Delete"].includes(U.key)) {
        if (!e.multiple && w.value && C.value.length > 0 && !_.value) return oe(C.value[0], !1);
        if (~m.value) {
          const fe = m.value;
          oe(C.value[m.value], !1), m.value = fe >= ce - 1 ? ce - 2 : fe;
        } else U.key === "Backspace" && !_.value && (m.value = ce - 1);
      }
      if (e.multiple) {
        if (U.key === "ArrowLeft") {
          if (m.value < 0 && J > 0) return;
          const fe = m.value > -1 ? m.value - 1 : ce - 1;
          C.value[fe] ? m.value = fe : (m.value = -1, i.value.setSelectionRange(_.value.length, _.value.length));
        }
        if (U.key === "ArrowRight") {
          if (m.value < 0) return;
          const fe = m.value + 1;
          C.value[fe] ? m.value = fe : (m.value = -1, i.value.setSelectionRange(0, 0));
        }
      }
    }
    function Y() {
      var U;
      e.eager && ((U = d.value) == null || U.calculateVisibleItems());
    }
    function ae() {
      var U;
      o.value && (u.value = !0, (U = i.value) == null || U.focus());
    }
    function oe(U) {
      let J = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      if (!(!U || U.props.disabled))
        if (e.multiple) {
          const ce = C.value.findIndex((fe) => e.valueComparator(fe.value, U.value)), se = J ?? !~ce;
          if (~ce) {
            const fe = se ? [...C.value, U] : [...C.value];
            fe.splice(ce, 1), C.value = fe;
          } else se && (C.value = [...C.value, U]);
          e.clearOnSelect && (_.value = "");
        } else {
          const ce = J !== !1;
          C.value = ce ? [U] : [], A.value = ce && !w.value ? U.title : "", Se(() => {
            v.value = !1, u.value = !0;
          });
        }
    }
    function Pe(U) {
      o.value = !0, setTimeout(() => {
        s.value = !0;
      });
    }
    function de(U) {
      s.value = !1;
    }
    function Q(U) {
      (U == null || U === "" && !e.multiple && !w.value) && (C.value = []);
    }
    return X(o, (U, J) => {
      if (!(U || U === J) && (m.value = -1, v.value = !1, _.value)) {
        if (e.multiple) {
          oe(Rt(e, _.value));
          return;
        }
        if (!w.value) return;
        C.value.some((ce) => {
          let {
            title: se
          } = ce;
          return se === _.value;
        }) ? A.value = "" : oe(Rt(e, _.value));
      }
    }), X(v, () => {
      if (!e.hideSelected && v.value && C.value.length) {
        const U = R.value.findIndex((J) => C.value.some((ce) => e.valueComparator(ce.value, J.value)));
        xe && window.requestAnimationFrame(() => {
          var J;
          U >= 0 && ((J = d.value) == null || J.scrollToIndex(U));
        });
      }
    }), X(() => e.items, (U, J) => {
      v.value || o.value && !J.length && U.length && (v.value = !0);
    }), H(() => {
      const U = !!(!e.hideNoData || R.value.length || a["prepend-item"] || a["append-item"] || a["no-data"]), J = C.value.length > 0, ce = _t.filterProps(e);
      return r(_t, N({
        ref: i
      }, ce, {
        modelValue: _.value,
        "onUpdate:modelValue": [(se) => _.value = se, Q],
        focused: o.value,
        "onUpdate:focused": (se) => o.value = se,
        validationValue: C.externalValue,
        counterValue: P.value,
        dirty: J,
        class: ["v-combobox", {
          "v-combobox--active-menu": v.value,
          "v-combobox--chips": !!e.chips,
          "v-combobox--selection-slot": !!w.value,
          "v-combobox--selecting-index": m.value > -1,
          [`v-combobox--${e.multiple ? "multiple" : "single"}`]: !0
        }, e.class],
        style: e.style,
        readonly: e.readonly,
        placeholder: J ? void 0 : e.placeholder,
        "onClick:clear": L,
        "onMousedown:control": G,
        onKeydown: ue
      }), {
        ...a,
        default: () => r(ie, null, [r(Mn, N({
          ref: c,
          modelValue: v.value,
          "onUpdate:modelValue": (se) => v.value = se,
          activator: "parent",
          contentClass: "v-combobox__content",
          disabled: z.value,
          eager: e.eager,
          maxHeight: 310,
          openOnClick: !1,
          closeOnContentClick: !1,
          transition: e.transition,
          onAfterEnter: Y,
          onAfterLeave: ae
        }, e.menuProps), {
          default: () => [U && r(la, N({
            ref: p,
            selected: j.value,
            selectStrategy: e.multiple ? "independent" : "single-independent",
            onMousedown: (se) => se.preventDefault(),
            onKeydown: te,
            onFocusin: Pe,
            onFocusout: de,
            tabindex: "-1",
            "aria-live": "polite",
            color: e.itemColor ?? e.color
          }, E, e.listProps), {
            default: () => {
              var se, fe, Ie;
              return [(se = a["prepend-item"]) == null ? void 0 : se.call(a), !R.value.length && !e.hideNoData && (((fe = a["no-data"]) == null ? void 0 : fe.call(a)) ?? r(It, {
                title: l(e.noDataText)
              }, null)), r(Ii, {
                ref: d,
                renderless: !0,
                items: R.value
              }, {
                default: (lt) => {
                  var Xt;
                  let {
                    item: _e,
                    index: Ct,
                    itemRef: Ze
                  } = lt;
                  const qt = N(_e.props, {
                    ref: Ze,
                    key: Ct,
                    active: q.value && Ct === 0 ? !0 : void 0,
                    onClick: () => oe(_e, null)
                  });
                  return ((Xt = a.item) == null ? void 0 : Xt.call(a, {
                    item: _e,
                    index: Ct,
                    props: qt
                  })) ?? r(It, N(qt, {
                    role: "option"
                  }), {
                    prepend: (ma) => {
                      let {
                        isSelected: ga
                      } = ma;
                      return r(ie, null, [e.multiple && !e.hideSelected ? r($t, {
                        key: _e.value,
                        modelValue: ga,
                        ripple: !1,
                        tabindex: "-1"
                      }, null) : void 0, _e.props.prependAvatar && r(yt, {
                        image: _e.props.prependAvatar
                      }, null), _e.props.prependIcon && r(ke, {
                        icon: _e.props.prependIcon
                      }, null)]);
                    },
                    title: () => {
                      var ma, ga;
                      return u.value ? _e.title : gh(_e.title, (ma = $(_e)) == null ? void 0 : ma.title, ((ga = _.value) == null ? void 0 : ga.length) ?? 0);
                    }
                  });
                }
              }), (Ie = a["append-item"]) == null ? void 0 : Ie.call(a)];
            }
          })]
        }), C.value.map((se, fe) => {
          function Ie(Ze) {
            Ze.stopPropagation(), Ze.preventDefault(), oe(se, !1);
          }
          const lt = {
            "onClick:close": Ie,
            onKeydown(Ze) {
              Ze.key !== "Enter" && Ze.key !== " " || (Ze.preventDefault(), Ze.stopPropagation(), Ie(Ze));
            },
            onMousedown(Ze) {
              Ze.preventDefault(), Ze.stopPropagation();
            },
            modelValue: !0,
            "onUpdate:modelValue": void 0
          }, _e = x.value ? !!a.chip : !!a.selection, Ct = _e ? ja(x.value ? a.chip({
            item: se,
            index: fe,
            props: lt
          }) : a.selection({
            item: se,
            index: fe
          })) : void 0;
          if (!(_e && !Ct))
            return r("div", {
              key: se.value,
              class: ["v-combobox__selection", fe === m.value && ["v-combobox__selection--selected", T.value]],
              style: fe === m.value ? V.value : {}
            }, [x.value ? a.chip ? r(me, {
              key: "chip-defaults",
              defaults: {
                VChip: {
                  closable: e.closableChips,
                  size: "small",
                  text: se.title
                }
              }
            }, {
              default: () => [Ct]
            }) : r(jn, N({
              key: "chip",
              closable: e.closableChips,
              size: "small",
              text: se.title,
              disabled: se.props.disabled
            }, lt), null) : Ct ?? r("span", {
              class: "v-combobox__selection-text"
            }, [se.title, e.multiple && fe < C.value.length - 1 && r("span", {
              class: "v-combobox__selection-comma"
            }, [Pt(",")])])]);
        })]),
        "append-inner": function() {
          var lt;
          for (var se = arguments.length, fe = new Array(se), Ie = 0; Ie < se; Ie++)
            fe[Ie] = arguments[Ie];
          return r(ie, null, [(lt = a["append-inner"]) == null ? void 0 : lt.call(a, ...fe), (!e.hideNoData || e.items.length) && e.menuIcon ? r(ke, {
            class: "v-combobox__menu-icon",
            icon: e.menuIcon,
            onMousedown: ne,
            onClick: Fr,
            "aria-label": l(h.value),
            title: l(h.value),
            tabindex: "-1"
          }, null) : void 0]);
        }
      });
    }), gt({
      isFocused: o,
      isPristine: u,
      menu: v,
      search: _,
      selectionIndex: m,
      filteredItems: D,
      select: oe
    }, i);
  }
}), As = M({
  modelValue: null,
  color: String,
  cancelText: {
    type: String,
    default: "$vuetify.confirmEdit.cancel"
  },
  okText: {
    type: String,
    default: "$vuetify.confirmEdit.ok"
  }
}, "VConfirmEdit"), Uo = O()({
  name: "VConfirmEdit",
  props: As(),
  emits: {
    cancel: () => !0,
    save: (e) => !0,
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    const l = le(e, "modelValue"), i = W();
    Ne(() => {
      i.value = structuredClone(Ee(l.value));
    });
    const {
      t: o
    } = Te(), u = b(() => Tt(l.value, i.value));
    function s() {
      l.value = i.value, t("save", i.value);
    }
    function c() {
      i.value = structuredClone(Ee(l.value)), t("cancel");
    }
    let d = !1;
    return H(() => {
      var v;
      const f = r(ie, null, [r(he, {
        disabled: u.value,
        variant: "text",
        color: e.color,
        onClick: c,
        text: o(e.cancelText)
      }, null), r(he, {
        disabled: u.value,
        variant: "text",
        color: e.color,
        onClick: s,
        text: o(e.okText)
      }, null)]);
      return r(ie, null, [(v = a.default) == null ? void 0 : v.call(a, {
        model: i,
        save: s,
        cancel: c,
        isPristine: u.value,
        get actions() {
          return d = !0, f;
        }
      }), !d && f]);
    }), {
      save: s,
      cancel: c,
      isPristine: u
    };
  }
}), Bs = M({
  expandOnClick: Boolean,
  showExpand: Boolean,
  expanded: {
    type: Array,
    default: () => []
  }
}, "DataTable-expand"), Ds = Symbol.for("vuetify:datatable:expanded");
function ll(e) {
  const n = F(e, "expandOnClick"), t = le(e, "expanded", e.expanded, (u) => new Set(u), (u) => [...u.values()]);
  function a(u, s) {
    const c = new Set(t.value);
    s ? c.add(u.value) : c.delete(u.value), t.value = c;
  }
  function l(u) {
    return t.value.has(u.value);
  }
  function i(u) {
    a(u, !l(u));
  }
  const o = {
    expand: a,
    expanded: t,
    expandOnClick: n,
    isExpanded: l,
    toggleExpand: i
  };
  return Ae(Ds, o), o;
}
function Ms() {
  const e = ye(Ds);
  if (!e) throw new Error("foo");
  return e;
}
const Bi = M({
  groupBy: {
    type: Array,
    default: () => []
  }
}, "DataTable-group"), Es = Symbol.for("vuetify:data-table-group");
function Di(e) {
  return {
    groupBy: le(e, "groupBy")
  };
}
function il(e) {
  const {
    disableSort: n,
    groupBy: t,
    sortBy: a
  } = e, l = W(/* @__PURE__ */ new Set()), i = b(() => t.value.map((d) => ({
    ...d,
    order: d.order ?? !1
  })).concat(n != null && n.value ? [] : a.value));
  function o(d) {
    return l.value.has(d.id);
  }
  function u(d) {
    const f = new Set(l.value);
    o(d) ? f.delete(d.id) : f.add(d.id), l.value = f;
  }
  function s(d) {
    function f(v) {
      const m = [];
      for (const y of v.items)
        "type" in y && y.type === "group" ? m.push(...f(y)) : m.push(y);
      return m;
    }
    return f({
      type: "group",
      items: d,
      id: "dummy",
      key: "dummy",
      value: "dummy",
      depth: 0
    });
  }
  const c = {
    sortByWithGroups: i,
    toggleGroup: u,
    opened: l,
    groupBy: t,
    extractRows: s,
    isGroupOpen: o
  };
  return Ae(Es, c), c;
}
function ps() {
  const e = ye(Es);
  if (!e) throw new Error("Missing group!");
  return e;
}
function yh(e, n) {
  if (!e.length) return [];
  const t = /* @__PURE__ */ new Map();
  for (const a of e) {
    const l = rn(a.raw, n);
    t.has(l) || t.set(l, []), t.get(l).push(a);
  }
  return t;
}
function $s(e, n) {
  let t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0, a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "root";
  if (!n.length) return [];
  const l = yh(e, n[0]), i = [], o = n.slice(1);
  return l.forEach((u, s) => {
    const c = n[0], d = `${a}_${c}_${s}`;
    i.push({
      depth: t,
      id: d,
      key: c,
      value: s,
      items: o.length ? $s(u, o, t + 1, d) : u,
      type: "group"
    });
  }), i;
}
function Fs(e, n) {
  const t = [];
  for (const a of e)
    "type" in a && a.type === "group" ? (a.value != null && t.push(a), (n.has(a.id) || a.value == null) && t.push(...Fs(a.items, n))) : t.push(a);
  return t;
}
function ol(e, n, t) {
  return {
    flatItems: b(() => {
      if (!n.value.length) return e.value;
      const l = $s(e.value, n.value.map((i) => i.key));
      return Fs(l, t.value);
    })
  };
}
function rl(e) {
  let {
    page: n,
    itemsPerPage: t,
    sortBy: a,
    groupBy: l,
    search: i
  } = e;
  const o = Fe("VDataTable"), u = b(() => ({
    page: n.value,
    itemsPerPage: t.value,
    sortBy: a.value,
    groupBy: l.value,
    search: i.value
  }));
  let s = null;
  X(u, () => {
    Tt(s, u.value) || (s && s.search !== u.value.search && (n.value = 1), o.emit("update:options", u.value), s = u.value);
  }, {
    deep: !0,
    immediate: !0
  });
}
const Mi = M({
  page: {
    type: [Number, String],
    default: 1
  },
  itemsPerPage: {
    type: [Number, String],
    default: 10
  }
}, "DataTable-paginate"), Ls = Symbol.for("vuetify:data-table-pagination");
function Ei(e) {
  const n = le(e, "page", void 0, (a) => +(a ?? 1)), t = le(e, "itemsPerPage", void 0, (a) => +(a ?? 10));
  return {
    page: n,
    itemsPerPage: t
  };
}
function pi(e) {
  const {
    page: n,
    itemsPerPage: t,
    itemsLength: a
  } = e, l = b(() => t.value === -1 ? 0 : t.value * (n.value - 1)), i = b(() => t.value === -1 ? a.value : Math.min(a.value, l.value + t.value)), o = b(() => t.value === -1 || a.value === 0 ? 1 : Math.ceil(a.value / t.value));
  X([n, o], () => {
    n.value > o.value && (n.value = o.value);
  });
  function u(v) {
    t.value = v, n.value = 1;
  }
  function s() {
    n.value = pe(n.value + 1, 1, o.value);
  }
  function c() {
    n.value = pe(n.value - 1, 1, o.value);
  }
  function d(v) {
    n.value = pe(v, 1, o.value);
  }
  const f = {
    page: n,
    itemsPerPage: t,
    startIndex: l,
    stopIndex: i,
    pageCount: o,
    itemsLength: a,
    nextPage: s,
    prevPage: c,
    setPage: d,
    setItemsPerPage: u
  };
  return Ae(Ls, f), f;
}
function bh() {
  const e = ye(Ls);
  if (!e) throw new Error("Missing pagination!");
  return e;
}
function Os(e) {
  const n = Fe("usePaginatedItems"), {
    items: t,
    startIndex: a,
    stopIndex: l,
    itemsPerPage: i
  } = e, o = b(() => i.value <= 0 ? t.value : t.value.slice(a.value, l.value));
  return X(o, (u) => {
    n.emit("update:currentItems", u);
  }), {
    paginatedItems: o
  };
}
const kh = {
  showSelectAll: !1,
  allSelected: () => [],
  select: (e) => {
    var a;
    let {
      items: n,
      value: t
    } = e;
    return new Set(t ? [(a = n[0]) == null ? void 0 : a.value] : []);
  },
  selectAll: (e) => {
    let {
      selected: n
    } = e;
    return n;
  }
}, Rs = {
  showSelectAll: !0,
  allSelected: (e) => {
    let {
      currentPage: n
    } = e;
    return n;
  },
  select: (e) => {
    let {
      items: n,
      value: t,
      selected: a
    } = e;
    for (const l of n)
      t ? a.add(l.value) : a.delete(l.value);
    return a;
  },
  selectAll: (e) => {
    let {
      value: n,
      currentPage: t,
      selected: a
    } = e;
    return Rs.select({
      items: t,
      value: n,
      selected: a
    });
  }
}, Ns = {
  showSelectAll: !0,
  allSelected: (e) => {
    let {
      allItems: n
    } = e;
    return n;
  },
  select: (e) => {
    let {
      items: n,
      value: t,
      selected: a
    } = e;
    for (const l of n)
      t ? a.add(l.value) : a.delete(l.value);
    return a;
  },
  selectAll: (e) => {
    let {
      value: n,
      allItems: t,
      selected: a
    } = e;
    return Ns.select({
      items: t,
      value: n,
      selected: a
    });
  }
}, Hs = M({
  showSelect: Boolean,
  selectStrategy: {
    type: [String, Object],
    default: "page"
  },
  modelValue: {
    type: Array,
    default: () => []
  },
  valueComparator: {
    type: Function,
    default: Tt
  }
}, "DataTable-select"), zs = Symbol.for("vuetify:data-table-selection");
function ul(e, n) {
  let {
    allItems: t,
    currentPage: a
  } = n;
  const l = le(e, "modelValue", e.modelValue, (k) => new Set(Be(k).map((S) => {
    var I;
    return ((I = t.value.find((T) => e.valueComparator(S, T.value))) == null ? void 0 : I.value) ?? S;
  })), (k) => [...k.values()]), i = b(() => t.value.filter((k) => k.selectable)), o = b(() => a.value.filter((k) => k.selectable)), u = b(() => {
    if (typeof e.selectStrategy == "object") return e.selectStrategy;
    switch (e.selectStrategy) {
      case "single":
        return kh;
      case "all":
        return Ns;
      case "page":
      default:
        return Rs;
    }
  });
  function s(k) {
    return Be(k).every((S) => l.value.has(S.value));
  }
  function c(k) {
    return Be(k).some((S) => l.value.has(S.value));
  }
  function d(k, S) {
    const I = u.value.select({
      items: k,
      value: S,
      selected: new Set(l.value)
    });
    l.value = I;
  }
  function f(k) {
    d([k], !s([k]));
  }
  function v(k) {
    const S = u.value.selectAll({
      value: k,
      allItems: i.value,
      currentPage: o.value,
      selected: new Set(l.value)
    });
    l.value = S;
  }
  const m = b(() => l.value.size > 0), y = b(() => {
    const k = u.value.allSelected({
      allItems: i.value,
      currentPage: o.value
    });
    return !!k.length && s(k);
  }), g = b(() => u.value.showSelectAll), h = {
    toggleSelect: f,
    select: d,
    selectAll: v,
    isSelected: s,
    isSomeSelected: c,
    someSelected: m,
    allSelected: y,
    showSelectAll: g
  };
  return Ae(zs, h), h;
}
function sl() {
  const e = ye(zs);
  if (!e) throw new Error("Missing selection!");
  return e;
}
const Ws = M({
  sortBy: {
    type: Array,
    default: () => []
  },
  customKeySort: Object,
  multiSort: Boolean,
  mustSort: Boolean
}, "DataTable-sort"), js = Symbol.for("vuetify:data-table-sort");
function cl(e) {
  const n = le(e, "sortBy"), t = F(e, "mustSort"), a = F(e, "multiSort");
  return {
    sortBy: n,
    mustSort: t,
    multiSort: a
  };
}
function dl(e) {
  const {
    sortBy: n,
    mustSort: t,
    multiSort: a,
    page: l
  } = e, i = (s) => {
    if (s.key == null) return;
    let c = n.value.map((f) => ({
      ...f
    })) ?? [];
    const d = c.find((f) => f.key === s.key);
    d ? d.order === "desc" ? t.value ? d.order = "asc" : c = c.filter((f) => f.key !== s.key) : d.order = "desc" : a.value ? c = [...c, {
      key: s.key,
      order: "asc"
    }] : c = [{
      key: s.key,
      order: "asc"
    }], n.value = c, l && (l.value = 1);
  };
  function o(s) {
    return !!n.value.find((c) => c.key === s.key);
  }
  const u = {
    sortBy: n,
    toggleSort: i,
    isSorted: o
  };
  return Ae(js, u), u;
}
function Ys() {
  const e = ye(js);
  if (!e) throw new Error("Missing sort!");
  return e;
}
function $i(e, n, t, a) {
  const l = Te();
  return {
    sortedItems: b(() => {
      var o, u;
      return t.value.length ? Sh(n.value, t.value, l.current.value, {
        transform: a == null ? void 0 : a.transform,
        sortFunctions: {
          ...e.customKeySort,
          ...(o = a == null ? void 0 : a.sortFunctions) == null ? void 0 : o.value
        },
        sortRawFunctions: (u = a == null ? void 0 : a.sortRawFunctions) == null ? void 0 : u.value
      }) : n.value;
    })
  };
}
function Sh(e, n, t, a) {
  const l = new Intl.Collator(t, {
    sensitivity: "accent",
    usage: "sort"
  });
  return e.map((o) => [o, a != null && a.transform ? a.transform(o) : o]).sort((o, u) => {
    var s, c;
    for (let d = 0; d < n.length; d++) {
      let f = !1;
      const v = n[d].key, m = n[d].order ?? "asc";
      if (m === !1) continue;
      let y = rn(o[1], v), g = rn(u[1], v), h = o[0].raw, k = u[0].raw;
      if (m === "desc" && ([y, g] = [g, y], [h, k] = [k, h]), (s = a == null ? void 0 : a.sortRawFunctions) != null && s[v]) {
        const S = a.sortRawFunctions[v](h, k);
        if (S == null) continue;
        if (f = !0, S) return S;
      }
      if ((c = a == null ? void 0 : a.sortFunctions) != null && c[v]) {
        const S = a.sortFunctions[v](y, g);
        if (S == null) continue;
        if (f = !0, S) return S;
      }
      if (!f) {
        if (y instanceof Date && g instanceof Date)
          return y.getTime() - g.getTime();
        if ([y, g] = [y, g].map((S) => S != null ? S.toString().toLocaleLowerCase() : S), y !== g)
          return ya(y) && ya(g) ? 0 : ya(y) ? -1 : ya(g) ? 1 : !isNaN(y) && !isNaN(g) ? Number(y) - Number(g) : l.compare(y, g);
      }
    }
    return 0;
  }).map((o) => {
    let [u] = o;
    return u;
  });
}
const wh = M({
  items: {
    type: Array,
    default: () => []
  },
  itemValue: {
    type: [String, Array, Function],
    default: "id"
  },
  itemSelectable: {
    type: [String, Array, Function],
    default: null
  },
  returnObject: Boolean
}, "DataIterator-items");
function xh(e, n) {
  const t = e.returnObject ? n : Re(n, e.itemValue), a = Re(n, e.itemSelectable, !0);
  return {
    type: "item",
    value: t,
    selectable: a,
    raw: n
  };
}
function Vh(e, n) {
  const t = [];
  for (const a of n)
    t.push(xh(e, a));
  return t;
}
function Ch(e) {
  return {
    items: b(() => Vh(e, e.items))
  };
}
const Ph = M({
  search: String,
  loading: Boolean,
  ...ee(),
  ...wh(),
  ...Hs(),
  ...Ws(),
  ...Mi({
    itemsPerPage: 5
  }),
  ...Bs(),
  ...Bi(),
  ...Gn(),
  ...ge(),
  ...Vt({
    transition: {
      component: Ma,
      hideOnLeave: !0
    }
  })
}, "VDataIterator"), Sk = O()({
  name: "VDataIterator",
  props: Ph(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:groupBy": (e) => !0,
    "update:page": (e) => !0,
    "update:itemsPerPage": (e) => !0,
    "update:sortBy": (e) => !0,
    "update:options": (e) => !0,
    "update:expanded": (e) => !0,
    "update:currentItems": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = le(e, "groupBy"), l = F(e, "search"), {
      items: i
    } = Ch(e), {
      filteredItems: o
    } = Un(e, i, l, {
      transform: (L) => L.raw
    }), {
      sortBy: u,
      multiSort: s,
      mustSort: c
    } = cl(e), {
      page: d,
      itemsPerPage: f
    } = Ei(e), {
      toggleSort: v
    } = dl({
      sortBy: u,
      multiSort: s,
      mustSort: c,
      page: d
    }), {
      sortByWithGroups: m,
      opened: y,
      extractRows: g,
      isGroupOpen: h,
      toggleGroup: k
    } = il({
      groupBy: a,
      sortBy: u
    }), {
      sortedItems: S
    } = $i(e, o, m, {
      transform: (L) => L.raw
    }), {
      flatItems: I
    } = ol(S, a, y), T = b(() => I.value.length), {
      startIndex: V,
      stopIndex: C,
      pageCount: B,
      prevPage: x,
      nextPage: w,
      setItemsPerPage: A,
      setPage: _
    } = pi({
      page: d,
      itemsPerPage: f,
      itemsLength: T
    }), {
      paginatedItems: P
    } = Os({
      items: I,
      startIndex: V,
      stopIndex: C,
      itemsPerPage: f
    }), D = b(() => g(P.value)), {
      isSelected: $,
      select: R,
      selectAll: j,
      toggleSelect: q
    } = ul(e, {
      allItems: i,
      currentPage: D
    }), {
      isExpanded: z,
      toggleExpand: p
    } = ll(e);
    rl({
      page: d,
      itemsPerPage: f,
      sortBy: u,
      groupBy: a,
      search: l
    });
    const E = b(() => ({
      page: d.value,
      itemsPerPage: f.value,
      sortBy: u.value,
      pageCount: B.value,
      toggleSort: v,
      prevPage: x,
      nextPage: w,
      setPage: _,
      setItemsPerPage: A,
      isSelected: $,
      select: R,
      selectAll: j,
      toggleSelect: q,
      isExpanded: z,
      toggleExpand: p,
      isGroupOpen: h,
      toggleGroup: k,
      items: D.value,
      groupedItems: P.value
    }));
    return H(() => r(e.tag, {
      class: ["v-data-iterator", {
        "v-data-iterator--loading": e.loading
      }, e.class],
      style: e.style
    }, {
      default: () => {
        var L, G;
        return [(L = t.header) == null ? void 0 : L.call(t, E.value), r(Je, {
          transition: e.transition
        }, {
          default: () => {
            var ne, te;
            return [e.loading ? r(ra, {
              key: "loader",
              name: "v-data-iterator",
              active: !0
            }, {
              default: (ue) => {
                var Y;
                return (Y = t.loader) == null ? void 0 : Y.call(t, ue);
              }
            }) : r("div", {
              key: "items"
            }, [P.value.length ? (te = t.default) == null ? void 0 : te.call(t, E.value) : (ne = t["no-data"]) == null ? void 0 : ne.call(t)])];
          }
        }), (G = t.footer) == null ? void 0 : G.call(t, E.value)];
      }
    })), {};
  }
});
function Ih() {
  const e = W([]);
  Xc(() => e.value = []);
  function n(t, a) {
    e.value[a] = t;
  }
  return {
    refs: e,
    updateRef: n
  };
}
const _h = M({
  activeColor: String,
  start: {
    type: [Number, String],
    default: 1
  },
  modelValue: {
    type: Number,
    default: (e) => e.start
  },
  disabled: Boolean,
  length: {
    type: [Number, String],
    default: 1,
    validator: (e) => e % 1 === 0
  },
  totalVisible: [Number, String],
  firstIcon: {
    type: re,
    default: "$first"
  },
  prevIcon: {
    type: re,
    default: "$prev"
  },
  nextIcon: {
    type: re,
    default: "$next"
  },
  lastIcon: {
    type: re,
    default: "$last"
  },
  ariaLabel: {
    type: String,
    default: "$vuetify.pagination.ariaLabel.root"
  },
  pageAriaLabel: {
    type: String,
    default: "$vuetify.pagination.ariaLabel.page"
  },
  currentPageAriaLabel: {
    type: String,
    default: "$vuetify.pagination.ariaLabel.currentPage"
  },
  firstAriaLabel: {
    type: String,
    default: "$vuetify.pagination.ariaLabel.first"
  },
  previousAriaLabel: {
    type: String,
    default: "$vuetify.pagination.ariaLabel.previous"
  },
  nextAriaLabel: {
    type: String,
    default: "$vuetify.pagination.ariaLabel.next"
  },
  lastAriaLabel: {
    type: String,
    default: "$vuetify.pagination.ariaLabel.last"
  },
  ellipsis: {
    type: String,
    default: "..."
  },
  showFirstLastPage: Boolean,
  ...ut(),
  ...ee(),
  ...Ge(),
  ...je(),
  ...Me(),
  ...Mt(),
  ...ge({
    tag: "nav"
  }),
  ...be(),
  ...kt({
    variant: "text"
  })
}, "VPagination"), Ko = O()({
  name: "VPagination",
  props: _h(),
  emits: {
    "update:modelValue": (e) => !0,
    first: (e) => !0,
    prev: (e) => !0,
    next: (e) => !0,
    last: (e) => !0
  },
  setup(e, n) {
    let {
      slots: t,
      emit: a
    } = n;
    const l = le(e, "modelValue"), {
      t: i,
      n: o
    } = Te(), {
      isRtl: u
    } = We(), {
      themeClasses: s
    } = we(e), {
      width: c
    } = bt(), d = K(-1);
    De(void 0, {
      scoped: !0
    });
    const {
      resizeRef: f
    } = wt((x) => {
      if (!x.length) return;
      const {
        target: w,
        contentRect: A
      } = x[0], _ = w.querySelector(".v-pagination__list > *");
      if (!_) return;
      const P = A.width, D = _.offsetWidth + parseFloat(getComputedStyle(_).marginRight) * 2;
      d.value = g(P, D);
    }), v = b(() => parseInt(e.length, 10)), m = b(() => parseInt(e.start, 10)), y = b(() => e.totalVisible != null ? parseInt(e.totalVisible, 10) : d.value >= 0 ? d.value : g(c.value, 58));
    function g(x, w) {
      const A = e.showFirstLastPage ? 5 : 3;
      return Math.max(0, Math.floor(
        // Round to two decimal places to avoid floating point errors
        +((x - w * A) / w).toFixed(2)
      ));
    }
    const h = b(() => {
      if (v.value <= 0 || isNaN(v.value) || v.value > Number.MAX_SAFE_INTEGER) return [];
      if (y.value <= 0) return [];
      if (y.value === 1) return [l.value];
      if (v.value <= y.value)
        return ct(v.value, m.value);
      const x = y.value % 2 === 0, w = x ? y.value / 2 : Math.floor(y.value / 2), A = x ? w : w + 1, _ = v.value - w;
      if (A - l.value >= 0)
        return [...ct(Math.max(1, y.value - 1), m.value), e.ellipsis, v.value];
      if (l.value - _ >= (x ? 1 : 0)) {
        const P = y.value - 1, D = v.value - P + m.value;
        return [m.value, e.ellipsis, ...ct(P, D)];
      } else {
        const P = Math.max(1, y.value - 3), D = P === 1 ? l.value : l.value - Math.ceil(P / 2) + m.value;
        return [m.value, e.ellipsis, ...ct(P, D), e.ellipsis, v.value];
      }
    });
    function k(x, w, A) {
      x.preventDefault(), l.value = w, A && a(A, w);
    }
    const {
      refs: S,
      updateRef: I
    } = Ih();
    De({
      VPaginationBtn: {
        color: F(e, "color"),
        border: F(e, "border"),
        density: F(e, "density"),
        size: F(e, "size"),
        variant: F(e, "variant"),
        rounded: F(e, "rounded"),
        elevation: F(e, "elevation")
      }
    });
    const T = b(() => h.value.map((x, w) => {
      const A = (_) => I(_, w);
      if (typeof x == "string")
        return {
          isActive: !1,
          key: `ellipsis-${w}`,
          page: x,
          props: {
            ref: A,
            ellipsis: !0,
            icon: !0,
            disabled: !0
          }
        };
      {
        const _ = x === l.value;
        return {
          isActive: _,
          key: x,
          page: o(x),
          props: {
            ref: A,
            ellipsis: !1,
            icon: !0,
            disabled: !!e.disabled || +e.length < 2,
            color: _ ? e.activeColor : e.color,
            "aria-current": _,
            "aria-label": i(_ ? e.currentPageAriaLabel : e.pageAriaLabel, x),
            onClick: (P) => k(P, x)
          }
        };
      }
    })), V = b(() => {
      const x = !!e.disabled || l.value <= m.value, w = !!e.disabled || l.value >= m.value + v.value - 1;
      return {
        first: e.showFirstLastPage ? {
          icon: u.value ? e.lastIcon : e.firstIcon,
          onClick: (A) => k(A, m.value, "first"),
          disabled: x,
          "aria-label": i(e.firstAriaLabel),
          "aria-disabled": x
        } : void 0,
        prev: {
          icon: u.value ? e.nextIcon : e.prevIcon,
          onClick: (A) => k(A, l.value - 1, "prev"),
          disabled: x,
          "aria-label": i(e.previousAriaLabel),
          "aria-disabled": x
        },
        next: {
          icon: u.value ? e.prevIcon : e.nextIcon,
          onClick: (A) => k(A, l.value + 1, "next"),
          disabled: w,
          "aria-label": i(e.nextAriaLabel),
          "aria-disabled": w
        },
        last: e.showFirstLastPage ? {
          icon: u.value ? e.firstIcon : e.lastIcon,
          onClick: (A) => k(A, m.value + v.value - 1, "last"),
          disabled: w,
          "aria-label": i(e.lastAriaLabel),
          "aria-disabled": w
        } : void 0
      };
    });
    function C() {
      var w;
      const x = l.value - m.value;
      (w = S.value[x]) == null || w.$el.focus();
    }
    function B(x) {
      x.key === Il.left && !e.disabled && l.value > +e.start ? (l.value = l.value - 1, Se(C)) : x.key === Il.right && !e.disabled && l.value < m.value + v.value - 1 && (l.value = l.value + 1, Se(C));
    }
    return H(() => r(e.tag, {
      ref: f,
      class: ["v-pagination", s.value, e.class],
      style: e.style,
      role: "navigation",
      "aria-label": i(e.ariaLabel),
      onKeydown: B,
      "data-test": "v-pagination-root"
    }, {
      default: () => [r("ul", {
        class: "v-pagination__list"
      }, [e.showFirstLastPage && r("li", {
        key: "first",
        class: "v-pagination__first",
        "data-test": "v-pagination-first"
      }, [t.first ? t.first(V.value.first) : r(he, N({
        _as: "VPaginationBtn"
      }, V.value.first), null)]), r("li", {
        key: "prev",
        class: "v-pagination__prev",
        "data-test": "v-pagination-prev"
      }, [t.prev ? t.prev(V.value.prev) : r(he, N({
        _as: "VPaginationBtn"
      }, V.value.prev), null)]), T.value.map((x, w) => r("li", {
        key: x.key,
        class: ["v-pagination__item", {
          "v-pagination__item--is-active": x.isActive
        }],
        "data-test": "v-pagination-item"
      }, [t.item ? t.item(x) : r(he, N({
        _as: "VPaginationBtn"
      }, x.props), {
        default: () => [x.page]
      })])), r("li", {
        key: "next",
        class: "v-pagination__next",
        "data-test": "v-pagination-next"
      }, [t.next ? t.next(V.value.next) : r(he, N({
        _as: "VPaginationBtn"
      }, V.value.next), null)]), e.showFirstLastPage && r("li", {
        key: "last",
        class: "v-pagination__last",
        "data-test": "v-pagination-last"
      }, [t.last ? t.last(V.value.last) : r(he, N({
        _as: "VPaginationBtn"
      }, V.value.last), null)])])]
    })), {};
  }
}), Fi = M({
  prevIcon: {
    type: re,
    default: "$prev"
  },
  nextIcon: {
    type: re,
    default: "$next"
  },
  firstIcon: {
    type: re,
    default: "$first"
  },
  lastIcon: {
    type: re,
    default: "$last"
  },
  itemsPerPageText: {
    type: String,
    default: "$vuetify.dataFooter.itemsPerPageText"
  },
  pageText: {
    type: String,
    default: "$vuetify.dataFooter.pageText"
  },
  firstPageLabel: {
    type: String,
    default: "$vuetify.dataFooter.firstPage"
  },
  prevPageLabel: {
    type: String,
    default: "$vuetify.dataFooter.prevPage"
  },
  nextPageLabel: {
    type: String,
    default: "$vuetify.dataFooter.nextPage"
  },
  lastPageLabel: {
    type: String,
    default: "$vuetify.dataFooter.lastPage"
  },
  itemsPerPageOptions: {
    type: Array,
    default: () => [{
      value: 10,
      title: "10"
    }, {
      value: 25,
      title: "25"
    }, {
      value: 50,
      title: "50"
    }, {
      value: 100,
      title: "100"
    }, {
      value: -1,
      title: "$vuetify.dataFooter.itemsPerPageAll"
    }]
  },
  showCurrentPage: Boolean
}, "VDataTableFooter"), La = O()({
  name: "VDataTableFooter",
  props: Fi(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      t: a
    } = Te(), {
      page: l,
      pageCount: i,
      startIndex: o,
      stopIndex: u,
      itemsLength: s,
      itemsPerPage: c,
      setItemsPerPage: d
    } = bh(), f = b(() => e.itemsPerPageOptions.map((v) => typeof v == "number" ? {
      value: v,
      title: v === -1 ? a("$vuetify.dataFooter.itemsPerPageAll") : String(v)
    } : {
      ...v,
      title: isNaN(Number(v.title)) ? a(v.title) : v.title
    }));
    return H(() => {
      var m;
      const v = Ko.filterProps(e);
      return r("div", {
        class: "v-data-table-footer"
      }, [(m = t.prepend) == null ? void 0 : m.call(t), r("div", {
        class: "v-data-table-footer__items-per-page"
      }, [r("span", null, [a(e.itemsPerPageText)]), r(ks, {
        items: f.value,
        modelValue: c.value,
        "onUpdate:modelValue": (y) => d(Number(y)),
        density: "compact",
        variant: "outlined",
        "hide-details": !0
      }, null)]), r("div", {
        class: "v-data-table-footer__info"
      }, [r("div", null, [a(e.pageText, s.value ? o.value + 1 : 0, u.value, s.value)])]), r("div", {
        class: "v-data-table-footer__pagination"
      }, [r(Ko, N({
        modelValue: l.value,
        "onUpdate:modelValue": (y) => l.value = y,
        density: "comfortable",
        "first-aria-label": e.firstPageLabel,
        "last-aria-label": e.lastPageLabel,
        length: i.value,
        "next-aria-label": e.nextPageLabel,
        "previous-aria-label": e.prevPageLabel,
        rounded: !0,
        "show-first-last-page": !0,
        "total-visible": e.showCurrentPage ? 1 : 0,
        variant: "plain"
      }, v), null)])]);
    }), {};
  }
}), Oa = Rd({
  align: {
    type: String,
    default: "start"
  },
  fixed: Boolean,
  fixedOffset: [Number, String],
  height: [Number, String],
  lastFixed: Boolean,
  noPadding: Boolean,
  tag: String,
  width: [Number, String],
  maxWidth: [Number, String],
  nowrap: Boolean
}, (e, n) => {
  let {
    slots: t
  } = n;
  const a = e.tag ?? "td";
  return r(a, {
    class: ["v-data-table__td", {
      "v-data-table-column--fixed": e.fixed,
      "v-data-table-column--last-fixed": e.lastFixed,
      "v-data-table-column--no-padding": e.noPadding,
      "v-data-table-column--nowrap": e.nowrap
    }, `v-data-table-column--align-${e.align}`],
    style: {
      height: Z(e.height),
      width: Z(e.width),
      maxWidth: Z(e.maxWidth),
      left: Z(e.fixedOffset || null)
    }
  }, {
    default: () => {
      var l;
      return [(l = t.default) == null ? void 0 : l.call(t)];
    }
  });
}), Th = M({
  headers: Array
}, "DataTable-header"), Gs = Symbol.for("vuetify:data-table-headers"), Us = {
  title: "",
  sortable: !1
}, Ah = {
  ...Us,
  width: 48
};
function Bh() {
  const n = (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : []).map((t) => ({
    element: t,
    priority: 0
  }));
  return {
    enqueue: (t, a) => {
      let l = !1;
      for (let i = 0; i < n.length; i++)
        if (n[i].priority > a) {
          n.splice(i, 0, {
            element: t,
            priority: a
          }), l = !0;
          break;
        }
      l || n.push({
        element: t,
        priority: a
      });
    },
    size: () => n.length,
    count: () => {
      let t = 0;
      if (!n.length) return 0;
      const a = Math.floor(n[0].priority);
      for (let l = 0; l < n.length; l++)
        Math.floor(n[l].priority) === a && (t += 1);
      return t;
    },
    dequeue: () => n.shift()
  };
}
function Yl(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
  if (!e.children)
    n.push(e);
  else
    for (const t of e.children)
      Yl(t, n);
  return n;
}
function Ks(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : /* @__PURE__ */ new Set();
  for (const t of e)
    t.key && n.add(t.key), t.children && Ks(t.children, n);
  return n;
}
function Dh(e) {
  if (e.key) {
    if (e.key === "data-table-group") return Us;
    if (["data-table-expand", "data-table-select"].includes(e.key)) return Ah;
  }
}
function Li(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return e.children ? Math.max(n, ...e.children.map((t) => Li(t, n + 1))) : n;
}
function Mh(e) {
  let n = !1;
  function t(i) {
    let o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    if (i)
      if (o && (i.fixed = !0), i.fixed)
        if (i.children)
          for (let u = i.children.length - 1; u >= 0; u--)
            t(i.children[u], !0);
        else
          n ? isNaN(+i.width) && An(`Multiple fixed columns should have a static width (key: ${i.key})`) : i.lastFixed = !0, n = !0;
      else if (i.children)
        for (let u = i.children.length - 1; u >= 0; u--)
          t(i.children[u]);
      else
        n = !1;
  }
  for (let i = e.length - 1; i >= 0; i--)
    t(e[i]);
  function a(i) {
    let o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
    if (!i) return o;
    if (i.children) {
      i.fixedOffset = o;
      for (const u of i.children)
        o = a(u, o);
    } else i.fixed && (i.fixedOffset = o, o += parseFloat(i.width || "0") || 0);
    return o;
  }
  let l = 0;
  for (const i of e)
    l = a(i, l);
}
function Eh(e, n) {
  const t = [];
  let a = 0;
  const l = Bh(e);
  for (; l.size() > 0; ) {
    let o = l.count();
    const u = [];
    let s = 1;
    for (; o > 0; ) {
      const {
        element: c,
        priority: d
      } = l.dequeue(), f = n - a - Li(c);
      if (u.push({
        ...c,
        rowspan: f ?? 1,
        colspan: c.children ? Yl(c).length : 1
      }), c.children)
        for (const v of c.children) {
          const m = d % 1 + s / Math.pow(10, a + 2);
          l.enqueue(v, a + f + m);
        }
      s += 1, o -= 1;
    }
    a += 1, t.push(u);
  }
  return {
    columns: e.map((o) => Yl(o)).flat(),
    headers: t
  };
}
function qs(e) {
  const n = [];
  for (const t of e) {
    const a = {
      ...Dh(t),
      ...t
    }, l = a.key ?? (typeof a.value == "string" ? a.value : null), i = a.value ?? l ?? null, o = {
      ...a,
      key: l,
      value: i,
      sortable: a.sortable ?? (a.key != null || !!a.sort),
      children: a.children ? qs(a.children) : void 0
    };
    n.push(o);
  }
  return n;
}
function Oi(e, n) {
  const t = W([]), a = W([]), l = W({}), i = W({}), o = W({});
  Ne(() => {
    var g, h, k;
    const c = (e.headers || Object.keys(e.items[0] ?? {}).map((S) => ({
      key: S,
      title: On(S)
    }))).slice(), d = Ks(c);
    (g = n == null ? void 0 : n.groupBy) != null && g.value.length && !d.has("data-table-group") && c.unshift({
      key: "data-table-group",
      title: "Group"
    }), (h = n == null ? void 0 : n.showSelect) != null && h.value && !d.has("data-table-select") && c.unshift({
      key: "data-table-select"
    }), (k = n == null ? void 0 : n.showExpand) != null && k.value && !d.has("data-table-expand") && c.push({
      key: "data-table-expand"
    });
    const f = qs(c);
    Mh(f);
    const v = Math.max(...f.map((S) => Li(S))) + 1, m = Eh(f, v);
    t.value = m.headers, a.value = m.columns;
    const y = m.headers.flat(1);
    for (const S of y)
      S.key && (S.sortable && (S.sort && (l.value[S.key] = S.sort), S.sortRaw && (i.value[S.key] = S.sortRaw)), S.filter && (o.value[S.key] = S.filter));
  });
  const u = {
    headers: t,
    columns: a,
    sortFunctions: l,
    sortRawFunctions: i,
    filterFunctions: o
  };
  return Ae(Gs, u), u;
}
function vl() {
  const e = ye(Gs);
  if (!e) throw new Error("Missing headers!");
  return e;
}
const Xs = M({
  color: String,
  sticky: Boolean,
  disableSort: Boolean,
  multiSort: Boolean,
  sortAscIcon: {
    type: re,
    default: "$sortAsc"
  },
  sortDescIcon: {
    type: re,
    default: "$sortDesc"
  },
  headerProps: {
    type: Object
  },
  ...dn(),
  ...Qa()
}, "VDataTableHeaders"), $n = O()({
  name: "VDataTableHeaders",
  props: Xs(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      t: a
    } = Te(), {
      toggleSort: l,
      sortBy: i,
      isSorted: o
    } = Ys(), {
      someSelected: u,
      allSelected: s,
      selectAll: c,
      showSelectAll: d
    } = sl(), {
      columns: f,
      headers: v
    } = vl(), {
      loaderClasses: m
    } = oa(e);
    function y(x, w) {
      if (!(!e.sticky && !x.fixed))
        return {
          position: "sticky",
          left: x.fixed ? Z(x.fixedOffset) : void 0,
          top: e.sticky ? `calc(var(--v-table-header-height) * ${w})` : void 0
        };
    }
    function g(x) {
      const w = i.value.find((A) => A.key === x.key);
      return w ? w.order === "asc" ? e.sortAscIcon : e.sortDescIcon : e.sortAscIcon;
    }
    const {
      backgroundColorClasses: h,
      backgroundColorStyles: k
    } = Ce(e, "color"), {
      displayClasses: S,
      mobile: I
    } = bt(e), T = b(() => ({
      headers: v.value,
      columns: f.value,
      toggleSort: l,
      isSorted: o,
      sortBy: i.value,
      someSelected: u.value,
      allSelected: s.value,
      selectAll: c,
      getSortIcon: g
    })), V = b(() => ["v-data-table__th", {
      "v-data-table__th--sticky": e.sticky
    }, S.value, m.value]), C = (x) => {
      let {
        column: w,
        x: A,
        y: _
      } = x;
      const P = w.key === "data-table-select" || w.key === "data-table-expand", D = N(e.headerProps ?? {}, w.headerProps ?? {});
      return r(Oa, N({
        tag: "th",
        align: w.align,
        class: [{
          "v-data-table__th--sortable": w.sortable && !e.disableSort,
          "v-data-table__th--sorted": o(w),
          "v-data-table__th--fixed": w.fixed
        }, ...V.value],
        style: {
          width: Z(w.width),
          minWidth: Z(w.minWidth),
          maxWidth: Z(w.maxWidth),
          ...y(w, _)
        },
        colspan: w.colspan,
        rowspan: w.rowspan,
        onClick: w.sortable ? () => l(w) : void 0,
        fixed: w.fixed,
        nowrap: w.nowrap,
        lastFixed: w.lastFixed,
        noPadding: P
      }, D), {
        default: () => {
          var j;
          const $ = `header.${w.key}`, R = {
            column: w,
            selectAll: c,
            isSorted: o,
            toggleSort: l,
            sortBy: i.value,
            someSelected: u.value,
            allSelected: s.value,
            getSortIcon: g
          };
          return t[$] ? t[$](R) : w.key === "data-table-select" ? ((j = t["header.data-table-select"]) == null ? void 0 : j.call(t, R)) ?? (d.value && r($t, {
            modelValue: s.value,
            indeterminate: u.value && !s.value,
            "onUpdate:modelValue": c
          }, null)) : r("div", {
            class: "v-data-table-header__content"
          }, [r("span", null, [w.title]), w.sortable && !e.disableSort && r(ke, {
            key: "icon",
            class: "v-data-table-header__sort-icon",
            icon: g(w)
          }, null), e.multiSort && o(w) && r("div", {
            key: "badge",
            class: ["v-data-table-header__sort-badge", ...h.value],
            style: k.value
          }, [i.value.findIndex((q) => q.key === w.key) + 1])]);
        }
      });
    }, B = () => {
      const x = N(e.headerProps ?? {} ?? {}), w = b(() => f.value.filter((_) => (_ == null ? void 0 : _.sortable) && !e.disableSort)), A = b(() => {
        if (f.value.find((P) => P.key === "data-table-select") != null)
          return s.value ? "$checkboxOn" : u.value ? "$checkboxIndeterminate" : "$checkboxOff";
      });
      return r(Oa, N({
        tag: "th",
        class: [...V.value],
        colspan: v.value.length + 1
      }, x), {
        default: () => [r("div", {
          class: "v-data-table-header__content"
        }, [r(ks, {
          chips: !0,
          class: "v-data-table__td-sort-select",
          clearable: !0,
          density: "default",
          items: w.value,
          label: a("$vuetify.dataTable.sortBy"),
          multiple: e.multiSort,
          variant: "underlined",
          "onClick:clear": () => i.value = [],
          appendIcon: A.value,
          "onClick:append": () => c(!s.value)
        }, {
          ...t,
          chip: (_) => {
            var P;
            return r(jn, {
              onClick: (P = _.item.raw) != null && P.sortable ? () => l(_.item.raw) : void 0,
              onMousedown: (D) => {
                D.preventDefault(), D.stopPropagation();
              }
            }, {
              default: () => [_.item.title, r(ke, {
                class: ["v-data-table__td-sort-icon", o(_.item.raw) && "v-data-table__td-sort-icon-active"],
                icon: g(_.item.raw),
                size: "small"
              }, null)]
            });
          }
        })])]
      });
    };
    H(() => I.value ? r("tr", null, [r(B, null, null)]) : r(ie, null, [t.headers ? t.headers(T.value) : v.value.map((x, w) => r("tr", null, [x.map((A, _) => r(C, {
      column: A,
      x: _,
      y: w
    }, null))])), e.loading && r("tr", {
      class: "v-data-table-progress"
    }, [r("th", {
      colspan: f.value.length
    }, [r(ra, {
      name: "v-data-table-progress",
      absolute: !0,
      active: !0,
      color: typeof e.loading == "boolean" ? void 0 : e.loading,
      indeterminate: !0
    }, {
      default: t.loader
    })])])]));
  }
}), ph = M({
  item: {
    type: Object,
    required: !0
  }
}, "VDataTableGroupHeaderRow"), $h = O()({
  name: "VDataTableGroupHeaderRow",
  props: ph(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      isGroupOpen: a,
      toggleGroup: l,
      extractRows: i
    } = ps(), {
      isSelected: o,
      isSomeSelected: u,
      select: s
    } = sl(), {
      columns: c
    } = vl(), d = b(() => i([e.item]));
    return () => r("tr", {
      class: "v-data-table-group-header-row",
      style: {
        "--v-data-table-group-header-row-depth": e.item.depth
      }
    }, [c.value.map((f) => {
      var v, m;
      if (f.key === "data-table-group") {
        const y = a(e.item) ? "$expand" : "$next", g = () => l(e.item);
        return ((v = t["data-table-group"]) == null ? void 0 : v.call(t, {
          item: e.item,
          count: d.value.length,
          props: {
            icon: y,
            onClick: g
          }
        })) ?? r(Oa, {
          class: "v-data-table-group-header-row__column"
        }, {
          default: () => [r(he, {
            size: "small",
            variant: "text",
            icon: y,
            onClick: g
          }, null), r("span", null, [e.item.value]), r("span", null, [Pt("("), d.value.length, Pt(")")])]
        });
      }
      if (f.key === "data-table-select") {
        const y = o(d.value), g = u(d.value) && !y, h = (k) => s(d.value, k);
        return ((m = t["data-table-select"]) == null ? void 0 : m.call(t, {
          props: {
            modelValue: y,
            indeterminate: g,
            "onUpdate:modelValue": h
          }
        })) ?? r("td", null, [r($t, {
          modelValue: y,
          indeterminate: g,
          "onUpdate:modelValue": h
        }, null)]);
      }
      return r("td", null, null);
    })]);
  }
}), Fh = M({
  index: Number,
  item: Object,
  cellProps: [Object, Function],
  onClick: Ye(),
  onContextmenu: Ye(),
  onDblclick: Ye(),
  ...dn()
}, "VDataTableRow"), Zs = O()({
  name: "VDataTableRow",
  props: Fh(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      displayClasses: a,
      mobile: l
    } = bt(e, "v-data-table__tr"), {
      isSelected: i,
      toggleSelect: o,
      someSelected: u,
      allSelected: s,
      selectAll: c
    } = sl(), {
      isExpanded: d,
      toggleExpand: f
    } = Ms(), {
      toggleSort: v,
      sortBy: m,
      isSorted: y
    } = Ys(), {
      columns: g
    } = vl();
    H(() => r("tr", {
      class: ["v-data-table__tr", {
        "v-data-table__tr--clickable": !!(e.onClick || e.onContextmenu || e.onDblclick)
      }, a.value],
      onClick: e.onClick,
      onContextmenu: e.onContextmenu,
      onDblclick: e.onDblclick
    }, [e.item && g.value.map((h, k) => {
      const S = e.item, I = `item.${h.key}`, T = `header.${h.key}`, V = {
        index: e.index,
        item: S.raw,
        internalItem: S,
        value: rn(S.columns, h.key),
        column: h,
        isSelected: i,
        toggleSelect: o,
        isExpanded: d,
        toggleExpand: f
      }, C = {
        column: h,
        selectAll: c,
        isSorted: y,
        toggleSort: v,
        sortBy: m.value,
        someSelected: u.value,
        allSelected: s.value,
        getSortIcon: () => ""
      }, B = typeof e.cellProps == "function" ? e.cellProps({
        index: V.index,
        item: V.item,
        internalItem: V.internalItem,
        value: V.value,
        column: h
      }) : e.cellProps, x = typeof h.cellProps == "function" ? h.cellProps({
        index: V.index,
        item: V.item,
        internalItem: V.internalItem,
        value: V.value
      }) : h.cellProps;
      return r(Oa, N({
        align: h.align,
        class: {
          "v-data-table__td--expanded-row": h.key === "data-table-expand",
          "v-data-table__td--select-row": h.key === "data-table-select"
        },
        fixed: h.fixed,
        fixedOffset: h.fixedOffset,
        lastFixed: h.lastFixed,
        maxWidth: l.value ? void 0 : h.maxWidth,
        noPadding: h.key === "data-table-select" || h.key === "data-table-expand",
        nowrap: h.nowrap,
        width: l.value ? void 0 : h.width
      }, B, x), {
        default: () => {
          var A, _, P, D, $;
          if (t[I] && !l.value) return (A = t[I]) == null ? void 0 : A.call(t, V);
          if (h.key === "data-table-select")
            return ((_ = t["item.data-table-select"]) == null ? void 0 : _.call(t, V)) ?? r($t, {
              disabled: !S.selectable,
              modelValue: i([S]),
              onClick: Pl(() => o(S), ["stop"])
            }, null);
          if (h.key === "data-table-expand")
            return ((P = t["item.data-table-expand"]) == null ? void 0 : P.call(t, V)) ?? r(he, {
              icon: d(S) ? "$collapse" : "$expand",
              size: "small",
              variant: "text",
              onClick: Pl(() => f(S), ["stop"])
            }, null);
          const w = Zc(V.value);
          return l.value ? r(ie, null, [r("div", {
            class: "v-data-table__td-title"
          }, [((D = t[T]) == null ? void 0 : D.call(t, C)) ?? h.title]), r("div", {
            class: "v-data-table__td-value"
          }, [(($ = t[I]) == null ? void 0 : $.call(t, V)) ?? w])]) : w;
        }
      });
    })]));
  }
}), Qs = M({
  loading: [Boolean, String],
  loadingText: {
    type: String,
    default: "$vuetify.dataIterator.loadingText"
  },
  hideNoData: Boolean,
  items: {
    type: Array,
    default: () => []
  },
  noDataText: {
    type: String,
    default: "$vuetify.noDataText"
  },
  rowProps: [Object, Function],
  cellProps: [Object, Function],
  ...dn()
}, "VDataTableRows"), Fn = O()({
  name: "VDataTableRows",
  inheritAttrs: !1,
  props: Qs(),
  setup(e, n) {
    let {
      attrs: t,
      slots: a
    } = n;
    const {
      columns: l
    } = vl(), {
      expandOnClick: i,
      toggleExpand: o,
      isExpanded: u
    } = Ms(), {
      isSelected: s,
      toggleSelect: c
    } = sl(), {
      toggleGroup: d,
      isGroupOpen: f
    } = ps(), {
      t: v
    } = Te(), {
      mobile: m
    } = bt(e);
    return H(() => {
      var y, g;
      return e.loading && (!e.items.length || a.loading) ? r("tr", {
        class: "v-data-table-rows-loading",
        key: "loading"
      }, [r("td", {
        colspan: l.value.length
      }, [((y = a.loading) == null ? void 0 : y.call(a)) ?? v(e.loadingText)])]) : !e.loading && !e.items.length && !e.hideNoData ? r("tr", {
        class: "v-data-table-rows-no-data",
        key: "no-data"
      }, [r("td", {
        colspan: l.value.length
      }, [((g = a["no-data"]) == null ? void 0 : g.call(a)) ?? v(e.noDataText)])]) : r(ie, null, [e.items.map((h, k) => {
        var T;
        if (h.type === "group") {
          const V = {
            index: k,
            item: h,
            columns: l.value,
            isExpanded: u,
            toggleExpand: o,
            isSelected: s,
            toggleSelect: c,
            toggleGroup: d,
            isGroupOpen: f
          };
          return a["group-header"] ? a["group-header"](V) : r($h, N({
            key: `group-header_${h.id}`,
            item: h
          }, ho(t, ":group-header", () => V)), a);
        }
        const S = {
          index: k,
          item: h.raw,
          internalItem: h,
          columns: l.value,
          isExpanded: u,
          toggleExpand: o,
          isSelected: s,
          toggleSelect: c
        }, I = {
          ...S,
          props: N({
            key: `item_${h.key ?? h.index}`,
            onClick: i.value ? () => {
              o(h);
            } : void 0,
            index: k,
            item: h,
            cellProps: e.cellProps,
            mobile: m.value
          }, ho(t, ":row", () => S), typeof e.rowProps == "function" ? e.rowProps({
            item: S.item,
            index: S.index,
            internalItem: S.internalItem
          }) : e.rowProps)
        };
        return r(ie, {
          key: I.props.key
        }, [a.item ? a.item(I) : r(Zs, I.props, a), u(h) && ((T = a["expanded-row"]) == null ? void 0 : T.call(a, S))]);
      })]);
    }), {};
  }
}), Js = M({
  fixedHeader: Boolean,
  fixedFooter: Boolean,
  height: [Number, String],
  hover: Boolean,
  ...ee(),
  ...Ge(),
  ...ge(),
  ...be()
}, "VTable"), Ln = O()({
  name: "VTable",
  props: Js(),
  setup(e, n) {
    let {
      slots: t,
      emit: a
    } = n;
    const {
      themeClasses: l
    } = we(e), {
      densityClasses: i
    } = at(e);
    return H(() => r(e.tag, {
      class: ["v-table", {
        "v-table--fixed-height": !!e.height,
        "v-table--fixed-header": e.fixedHeader,
        "v-table--fixed-footer": e.fixedFooter,
        "v-table--has-top": !!t.top,
        "v-table--has-bottom": !!t.bottom,
        "v-table--hover": e.hover
      }, l.value, i.value, e.class],
      style: e.style
    }, {
      default: () => {
        var o, u, s;
        return [(o = t.top) == null ? void 0 : o.call(t), t.default ? r("div", {
          class: "v-table__wrapper",
          style: {
            height: Z(e.height)
          }
        }, [r("table", null, [t.default()])]) : (u = t.wrapper) == null ? void 0 : u.call(t), (s = t.bottom) == null ? void 0 : s.call(t)];
      }
    })), {};
  }
}), Lh = M({
  items: {
    type: Array,
    default: () => []
  },
  itemValue: {
    type: [String, Array, Function],
    default: "id"
  },
  itemSelectable: {
    type: [String, Array, Function],
    default: null
  },
  rowProps: [Object, Function],
  cellProps: [Object, Function],
  returnObject: Boolean
}, "DataTable-items");
function Oh(e, n, t, a) {
  const l = e.returnObject ? n : Re(n, e.itemValue), i = Re(n, e.itemSelectable, !0), o = a.reduce((u, s) => (s.key != null && (u[s.key] = Re(n, s.value)), u), {});
  return {
    type: "item",
    key: e.returnObject ? Re(n, e.itemValue) : l,
    index: t,
    value: l,
    selectable: i,
    columns: o,
    raw: n
  };
}
function Rh(e, n, t) {
  return n.map((a, l) => Oh(e, a, l, t));
}
function Ri(e, n) {
  return {
    items: b(() => Rh(e, e.items, n.value))
  };
}
const Ni = M({
  ...Qs(),
  hideDefaultBody: Boolean,
  hideDefaultFooter: Boolean,
  hideDefaultHeader: Boolean,
  width: [String, Number],
  search: String,
  ...Bs(),
  ...Bi(),
  ...Th(),
  ...Lh(),
  ...Hs(),
  ...Ws(),
  ...Xs(),
  ...Js()
}, "DataTable"), Nh = M({
  ...Mi(),
  ...Ni(),
  ...Gn(),
  ...Fi()
}, "VDataTable"), wk = O()({
  name: "VDataTable",
  props: Nh(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:page": (e) => !0,
    "update:itemsPerPage": (e) => !0,
    "update:sortBy": (e) => !0,
    "update:options": (e) => !0,
    "update:groupBy": (e) => !0,
    "update:expanded": (e) => !0,
    "update:currentItems": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      slots: a
    } = n;
    const {
      groupBy: l
    } = Di(e), {
      sortBy: i,
      multiSort: o,
      mustSort: u
    } = cl(e), {
      page: s,
      itemsPerPage: c
    } = Ei(e), {
      disableSort: d
    } = Wt(e), {
      columns: f,
      headers: v,
      sortFunctions: m,
      sortRawFunctions: y,
      filterFunctions: g
    } = Oi(e, {
      groupBy: l,
      showSelect: F(e, "showSelect"),
      showExpand: F(e, "showExpand")
    }), {
      items: h
    } = Ri(e, f), k = F(e, "search"), {
      filteredItems: S
    } = Un(e, h, k, {
      transform: (ae) => ae.columns,
      customKeyFilter: g
    }), {
      toggleSort: I
    } = dl({
      sortBy: i,
      multiSort: o,
      mustSort: u,
      page: s
    }), {
      sortByWithGroups: T,
      opened: V,
      extractRows: C,
      isGroupOpen: B,
      toggleGroup: x
    } = il({
      groupBy: l,
      sortBy: i,
      disableSort: d
    }), {
      sortedItems: w
    } = $i(e, S, T, {
      transform: (ae) => ({
        ...ae.raw,
        ...ae.columns
      }),
      sortFunctions: m,
      sortRawFunctions: y
    }), {
      flatItems: A
    } = ol(w, l, V), _ = b(() => A.value.length), {
      startIndex: P,
      stopIndex: D,
      pageCount: $,
      setItemsPerPage: R
    } = pi({
      page: s,
      itemsPerPage: c,
      itemsLength: _
    }), {
      paginatedItems: j
    } = Os({
      items: A,
      startIndex: P,
      stopIndex: D,
      itemsPerPage: c
    }), q = b(() => C(j.value)), {
      isSelected: z,
      select: p,
      selectAll: E,
      toggleSelect: L,
      someSelected: G,
      allSelected: ne
    } = ul(e, {
      allItems: h,
      currentPage: q
    }), {
      isExpanded: te,
      toggleExpand: ue
    } = ll(e);
    rl({
      page: s,
      itemsPerPage: c,
      sortBy: i,
      groupBy: l,
      search: k
    }), De({
      VDataTableRows: {
        hideNoData: F(e, "hideNoData"),
        noDataText: F(e, "noDataText"),
        loading: F(e, "loading"),
        loadingText: F(e, "loadingText")
      }
    });
    const Y = b(() => ({
      page: s.value,
      itemsPerPage: c.value,
      sortBy: i.value,
      pageCount: $.value,
      toggleSort: I,
      setItemsPerPage: R,
      someSelected: G.value,
      allSelected: ne.value,
      isSelected: z,
      select: p,
      selectAll: E,
      toggleSelect: L,
      isExpanded: te,
      toggleExpand: ue,
      isGroupOpen: B,
      toggleGroup: x,
      items: q.value.map((ae) => ae.raw),
      internalItems: q.value,
      groupedItems: j.value,
      columns: f.value,
      headers: v.value
    }));
    return H(() => {
      const ae = La.filterProps(e), oe = $n.filterProps(e), Pe = Fn.filterProps(e), de = Ln.filterProps(e);
      return r(Ln, N({
        class: ["v-data-table", {
          "v-data-table--show-select": e.showSelect,
          "v-data-table--loading": e.loading
        }, e.class],
        style: e.style
      }, de), {
        top: () => {
          var Q;
          return (Q = a.top) == null ? void 0 : Q.call(a, Y.value);
        },
        default: () => {
          var Q, ve, U, J, ce, se;
          return a.default ? a.default(Y.value) : r(ie, null, [(Q = a.colgroup) == null ? void 0 : Q.call(a, Y.value), !e.hideDefaultHeader && r("thead", {
            key: "thead"
          }, [r($n, oe, a)]), (ve = a.thead) == null ? void 0 : ve.call(a, Y.value), !e.hideDefaultBody && r("tbody", null, [(U = a["body.prepend"]) == null ? void 0 : U.call(a, Y.value), a.body ? a.body(Y.value) : r(Fn, N(t, Pe, {
            items: j.value
          }), a), (J = a["body.append"]) == null ? void 0 : J.call(a, Y.value)]), (ce = a.tbody) == null ? void 0 : ce.call(a, Y.value), (se = a.tfoot) == null ? void 0 : se.call(a, Y.value)]);
        },
        bottom: () => a.bottom ? a.bottom(Y.value) : !e.hideDefaultFooter && r(ie, null, [r(Nt, null, null), r(La, ae, {
          prepend: a["footer.prepend"]
        })])
      });
    }), {};
  }
}), Hh = M({
  ...Ni(),
  ...Bi(),
  ...ys(),
  ...Gn()
}, "VDataTableVirtual"), xk = O()({
  name: "VDataTableVirtual",
  props: Hh(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:sortBy": (e) => !0,
    "update:options": (e) => !0,
    "update:groupBy": (e) => !0,
    "update:expanded": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      slots: a
    } = n;
    const {
      groupBy: l
    } = Di(e), {
      sortBy: i,
      multiSort: o,
      mustSort: u
    } = cl(e), {
      disableSort: s
    } = Wt(e), {
      columns: c,
      headers: d,
      filterFunctions: f,
      sortFunctions: v,
      sortRawFunctions: m
    } = Oi(e, {
      groupBy: l,
      showSelect: F(e, "showSelect"),
      showExpand: F(e, "showExpand")
    }), {
      items: y
    } = Ri(e, c), g = F(e, "search"), {
      filteredItems: h
    } = Un(e, y, g, {
      transform: (oe) => oe.columns,
      customKeyFilter: f
    }), {
      toggleSort: k
    } = dl({
      sortBy: i,
      multiSort: o,
      mustSort: u
    }), {
      sortByWithGroups: S,
      opened: I,
      extractRows: T,
      isGroupOpen: V,
      toggleGroup: C
    } = il({
      groupBy: l,
      sortBy: i,
      disableSort: s
    }), {
      sortedItems: B
    } = $i(e, h, S, {
      transform: (oe) => ({
        ...oe.raw,
        ...oe.columns
      }),
      sortFunctions: v,
      sortRawFunctions: m
    }), {
      flatItems: x
    } = ol(B, l, I), w = b(() => T(x.value)), {
      isSelected: A,
      select: _,
      selectAll: P,
      toggleSelect: D,
      someSelected: $,
      allSelected: R
    } = ul(e, {
      allItems: w,
      currentPage: w
    }), {
      isExpanded: j,
      toggleExpand: q
    } = ll(e), {
      containerRef: z,
      markerRef: p,
      paddingTop: E,
      paddingBottom: L,
      computedItems: G,
      handleItemResize: ne,
      handleScroll: te,
      handleScrollend: ue
    } = bs(e, x), Y = b(() => G.value.map((oe) => oe.raw));
    rl({
      sortBy: i,
      page: K(1),
      itemsPerPage: K(-1),
      groupBy: l,
      search: g
    }), De({
      VDataTableRows: {
        hideNoData: F(e, "hideNoData"),
        noDataText: F(e, "noDataText"),
        loading: F(e, "loading"),
        loadingText: F(e, "loadingText")
      }
    });
    const ae = b(() => ({
      sortBy: i.value,
      toggleSort: k,
      someSelected: $.value,
      allSelected: R.value,
      isSelected: A,
      select: _,
      selectAll: P,
      toggleSelect: D,
      isExpanded: j,
      toggleExpand: q,
      isGroupOpen: V,
      toggleGroup: C,
      items: w.value.map((oe) => oe.raw),
      internalItems: w.value,
      groupedItems: x.value,
      columns: c.value,
      headers: d.value
    }));
    H(() => {
      const oe = $n.filterProps(e), Pe = Fn.filterProps(e), de = Ln.filterProps(e);
      return r(Ln, N({
        class: ["v-data-table", {
          "v-data-table--loading": e.loading
        }, e.class],
        style: e.style
      }, de), {
        top: () => {
          var Q;
          return (Q = a.top) == null ? void 0 : Q.call(a, ae.value);
        },
        wrapper: () => {
          var Q, ve, U;
          return r("div", {
            ref: z,
            onScrollPassive: te,
            onScrollend: ue,
            class: "v-table__wrapper",
            style: {
              height: Z(e.height)
            }
          }, [r("table", null, [(Q = a.colgroup) == null ? void 0 : Q.call(a, ae.value), !e.hideDefaultHeader && r("thead", {
            key: "thead"
          }, [r($n, N(oe, {
            sticky: e.fixedHeader
          }), a)]), !e.hideDefaultBody && r("tbody", null, [r("tr", {
            ref: p,
            style: {
              height: Z(E.value),
              border: 0
            }
          }, [r("td", {
            colspan: c.value.length,
            style: {
              height: 0,
              border: 0
            }
          }, null)]), (ve = a["body.prepend"]) == null ? void 0 : ve.call(a, ae.value), r(Fn, N(t, Pe, {
            items: Y.value
          }), {
            ...a,
            item: (J) => r(hs, {
              key: J.internalItem.index,
              renderless: !0,
              "onUpdate:height": (ce) => ne(J.internalItem.index, ce)
            }, {
              default: (ce) => {
                var fe;
                let {
                  itemRef: se
                } = ce;
                return ((fe = a.item) == null ? void 0 : fe.call(a, {
                  ...J,
                  itemRef: se
                })) ?? r(Zs, N(J.props, {
                  ref: se,
                  key: J.internalItem.index,
                  index: J.internalItem.index
                }), a);
              }
            })
          }), (U = a["body.append"]) == null ? void 0 : U.call(a, ae.value), r("tr", {
            style: {
              height: Z(L.value),
              border: 0
            }
          }, [r("td", {
            colspan: c.value.length,
            style: {
              height: 0,
              border: 0
            }
          }, null)])])])]);
        },
        bottom: () => {
          var Q;
          return (Q = a.bottom) == null ? void 0 : Q.call(a, ae.value);
        }
      });
    });
  }
}), zh = M({
  itemsLength: {
    type: [Number, String],
    required: !0
  },
  ...Mi(),
  ...Ni(),
  ...Fi()
}, "VDataTableServer"), Vk = O()({
  name: "VDataTableServer",
  props: zh(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:page": (e) => !0,
    "update:itemsPerPage": (e) => !0,
    "update:sortBy": (e) => !0,
    "update:options": (e) => !0,
    "update:expanded": (e) => !0,
    "update:groupBy": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      slots: a
    } = n;
    const {
      groupBy: l
    } = Di(e), {
      sortBy: i,
      multiSort: o,
      mustSort: u
    } = cl(e), {
      page: s,
      itemsPerPage: c
    } = Ei(e), {
      disableSort: d
    } = Wt(e), f = b(() => parseInt(e.itemsLength, 10)), {
      columns: v,
      headers: m
    } = Oi(e, {
      groupBy: l,
      showSelect: F(e, "showSelect"),
      showExpand: F(e, "showExpand")
    }), {
      items: y
    } = Ri(e, v), {
      toggleSort: g
    } = dl({
      sortBy: i,
      multiSort: o,
      mustSort: u,
      page: s
    }), {
      opened: h,
      isGroupOpen: k,
      toggleGroup: S,
      extractRows: I
    } = il({
      groupBy: l,
      sortBy: i,
      disableSort: d
    }), {
      pageCount: T,
      setItemsPerPage: V
    } = pi({
      page: s,
      itemsPerPage: c,
      itemsLength: f
    }), {
      flatItems: C
    } = ol(y, l, h), {
      isSelected: B,
      select: x,
      selectAll: w,
      toggleSelect: A,
      someSelected: _,
      allSelected: P
    } = ul(e, {
      allItems: y,
      currentPage: y
    }), {
      isExpanded: D,
      toggleExpand: $
    } = ll(e), R = b(() => I(y.value));
    rl({
      page: s,
      itemsPerPage: c,
      sortBy: i,
      groupBy: l,
      search: F(e, "search")
    }), Ae("v-data-table", {
      toggleSort: g,
      sortBy: i
    }), De({
      VDataTableRows: {
        hideNoData: F(e, "hideNoData"),
        noDataText: F(e, "noDataText"),
        loading: F(e, "loading"),
        loadingText: F(e, "loadingText")
      }
    });
    const j = b(() => ({
      page: s.value,
      itemsPerPage: c.value,
      sortBy: i.value,
      pageCount: T.value,
      toggleSort: g,
      setItemsPerPage: V,
      someSelected: _.value,
      allSelected: P.value,
      isSelected: B,
      select: x,
      selectAll: w,
      toggleSelect: A,
      isExpanded: D,
      toggleExpand: $,
      isGroupOpen: k,
      toggleGroup: S,
      items: R.value.map((q) => q.raw),
      internalItems: R.value,
      groupedItems: C.value,
      columns: v.value,
      headers: m.value
    }));
    H(() => {
      const q = La.filterProps(e), z = $n.filterProps(e), p = Fn.filterProps(e), E = Ln.filterProps(e);
      return r(Ln, N({
        class: ["v-data-table", {
          "v-data-table--loading": e.loading
        }, e.class],
        style: e.style
      }, E), {
        top: () => {
          var L;
          return (L = a.top) == null ? void 0 : L.call(a, j.value);
        },
        default: () => {
          var L, G, ne, te, ue, Y;
          return a.default ? a.default(j.value) : r(ie, null, [(L = a.colgroup) == null ? void 0 : L.call(a, j.value), !e.hideDefaultHeader && r("thead", {
            key: "thead",
            class: "v-data-table__thead",
            role: "rowgroup"
          }, [r($n, N(z, {
            sticky: e.fixedHeader
          }), a)]), (G = a.thead) == null ? void 0 : G.call(a, j.value), !e.hideDefaultBody && r("tbody", {
            class: "v-data-table__tbody",
            role: "rowgroup"
          }, [(ne = a["body.prepend"]) == null ? void 0 : ne.call(a, j.value), a.body ? a.body(j.value) : r(Fn, N(t, p, {
            items: C.value
          }), a), (te = a["body.append"]) == null ? void 0 : te.call(a, j.value)]), (ue = a.tbody) == null ? void 0 : ue.call(a, j.value), (Y = a.tfoot) == null ? void 0 : Y.call(a, j.value)]);
        },
        bottom: () => a.bottom ? a.bottom(j.value) : !e.hideDefaultFooter && r(ie, null, [r(Nt, null, null), r(La, q, {
          prepend: a["footer.prepend"]
        })])
      });
    });
  }
}), Wh = M({
  fluid: {
    type: Boolean,
    default: !1
  },
  ...ee(),
  ...He(),
  ...ge()
}, "VContainer"), Ck = O()({
  name: "VContainer",
  props: Wh(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      rtlClasses: a
    } = We(), {
      dimensionStyles: l
    } = ze(e);
    return H(() => r(e.tag, {
      class: ["v-container", {
        "v-container--fluid": e.fluid
      }, a.value, e.class],
      style: [l.value, e.style]
    }, t)), {};
  }
}), ec = Ua.reduce((e, n) => (e[n] = {
  type: [Boolean, String, Number],
  default: !1
}, e), {}), tc = Ua.reduce((e, n) => {
  const t = "offset" + On(n);
  return e[t] = {
    type: [String, Number],
    default: null
  }, e;
}, {}), nc = Ua.reduce((e, n) => {
  const t = "order" + On(n);
  return e[t] = {
    type: [String, Number],
    default: null
  }, e;
}, {}), qo = {
  col: Object.keys(ec),
  offset: Object.keys(tc),
  order: Object.keys(nc)
};
function jh(e, n, t) {
  let a = e;
  if (!(t == null || t === !1)) {
    if (n) {
      const l = n.replace(e, "");
      a += `-${l}`;
    }
    return e === "col" && (a = "v-" + a), e === "col" && (t === "" || t === !0) || (a += `-${t}`), a.toLowerCase();
  }
}
const Yh = ["auto", "start", "end", "center", "baseline", "stretch"], Gh = M({
  cols: {
    type: [Boolean, String, Number],
    default: !1
  },
  ...ec,
  offset: {
    type: [String, Number],
    default: null
  },
  ...tc,
  order: {
    type: [String, Number],
    default: null
  },
  ...nc,
  alignSelf: {
    type: String,
    default: null,
    validator: (e) => Yh.includes(e)
  },
  ...ee(),
  ...ge()
}, "VCol"), Pk = O()({
  name: "VCol",
  props: Gh(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = b(() => {
      const l = [];
      let i;
      for (i in qo)
        qo[i].forEach((u) => {
          const s = e[u], c = jh(i, u, s);
          c && l.push(c);
        });
      const o = l.some((u) => u.startsWith("v-col-"));
      return l.push({
        // Default to .v-col if no other col-{bp}-* classes generated nor `cols` specified.
        "v-col": !o || !e.cols,
        [`v-col-${e.cols}`]: e.cols,
        [`offset-${e.offset}`]: e.offset,
        [`order-${e.order}`]: e.order,
        [`align-self-${e.alignSelf}`]: e.alignSelf
      }), l;
    });
    return () => {
      var l;
      return jt(e.tag, {
        class: [a.value, e.class],
        style: e.style
      }, (l = t.default) == null ? void 0 : l.call(t));
    };
  }
}), Hi = ["start", "end", "center"], ac = ["space-between", "space-around", "space-evenly"];
function zi(e, n) {
  return Ua.reduce((t, a) => {
    const l = e + On(a);
    return t[l] = n(), t;
  }, {});
}
const Uh = [...Hi, "baseline", "stretch"], lc = (e) => Uh.includes(e), ic = zi("align", () => ({
  type: String,
  default: null,
  validator: lc
})), Kh = [...Hi, ...ac], oc = (e) => Kh.includes(e), rc = zi("justify", () => ({
  type: String,
  default: null,
  validator: oc
})), qh = [...Hi, ...ac, "stretch"], uc = (e) => qh.includes(e), sc = zi("alignContent", () => ({
  type: String,
  default: null,
  validator: uc
})), Xo = {
  align: Object.keys(ic),
  justify: Object.keys(rc),
  alignContent: Object.keys(sc)
}, Xh = {
  align: "align",
  justify: "justify",
  alignContent: "align-content"
};
function Zh(e, n, t) {
  let a = Xh[e];
  if (t != null) {
    if (n) {
      const l = n.replace(e, "");
      a += `-${l}`;
    }
    return a += `-${t}`, a.toLowerCase();
  }
}
const Qh = M({
  dense: Boolean,
  noGutters: Boolean,
  align: {
    type: String,
    default: null,
    validator: lc
  },
  ...ic,
  justify: {
    type: String,
    default: null,
    validator: oc
  },
  ...rc,
  alignContent: {
    type: String,
    default: null,
    validator: uc
  },
  ...sc,
  ...ee(),
  ...ge()
}, "VRow"), Ik = O()({
  name: "VRow",
  props: Qh(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = b(() => {
      const l = [];
      let i;
      for (i in Xo)
        Xo[i].forEach((o) => {
          const u = e[o], s = Zh(i, o, u);
          s && l.push(s);
        });
      return l.push({
        "v-row--no-gutters": e.noGutters,
        "v-row--dense": e.dense,
        [`align-${e.align}`]: e.align,
        [`justify-${e.justify}`]: e.justify,
        [`align-content-${e.alignContent}`]: e.alignContent
      }), l;
    });
    return () => {
      var l;
      return jt(e.tag, {
        class: ["v-row", a.value, e.class],
        style: e.style
      }, (l = t.default) == null ? void 0 : l.call(t));
    };
  }
}), Jh = Bt("v-spacer", "div", "VSpacer"), cc = M({
  active: {
    type: [String, Array],
    default: void 0
  },
  disabled: {
    type: [Boolean, String, Array],
    default: !1
  },
  nextIcon: {
    type: re,
    default: "$next"
  },
  prevIcon: {
    type: re,
    default: "$prev"
  },
  modeIcon: {
    type: re,
    default: "$subgroup"
  },
  text: String,
  viewMode: {
    type: String,
    default: "month"
  }
}, "VDatePickerControls"), Zo = O()({
  name: "VDatePickerControls",
  props: cc(),
  emits: {
    "click:year": () => !0,
    "click:month": () => !0,
    "click:prev": () => !0,
    "click:next": () => !0,
    "click:text": () => !0
  },
  setup(e, n) {
    let {
      emit: t
    } = n;
    const a = b(() => Array.isArray(e.disabled) ? e.disabled.includes("text") : !!e.disabled), l = b(() => Array.isArray(e.disabled) ? e.disabled.includes("mode") : !!e.disabled), i = b(() => Array.isArray(e.disabled) ? e.disabled.includes("prev") : !!e.disabled), o = b(() => Array.isArray(e.disabled) ? e.disabled.includes("next") : !!e.disabled);
    function u() {
      t("click:prev");
    }
    function s() {
      t("click:next");
    }
    function c() {
      t("click:year");
    }
    function d() {
      t("click:month");
    }
    return H(() => r("div", {
      class: ["v-date-picker-controls"]
    }, [r(he, {
      class: "v-date-picker-controls__month-btn",
      disabled: a.value,
      text: e.text,
      variant: "text",
      rounded: !0,
      onClick: d
    }, null), r(he, {
      key: "mode-btn",
      class: "v-date-picker-controls__mode-btn",
      disabled: l.value,
      density: "comfortable",
      icon: e.modeIcon,
      variant: "text",
      onClick: c
    }, null), r(Jh, {
      key: "mode-spacer"
    }, null), r("div", {
      key: "month-buttons",
      class: "v-date-picker-controls__month"
    }, [r(he, {
      disabled: i.value,
      icon: e.prevIcon,
      variant: "text",
      onClick: u
    }, null), r(he, {
      disabled: o.value,
      icon: e.nextIcon,
      variant: "text",
      onClick: s
    }, null)])])), {};
  }
}), ey = M({
  appendIcon: String,
  color: String,
  header: String,
  transition: String,
  onClick: Ye()
}, "VDatePickerHeader"), Qo = O()({
  name: "VDatePickerHeader",
  props: ey(),
  emits: {
    click: () => !0,
    "click:append": () => !0
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    const {
      backgroundColorClasses: l,
      backgroundColorStyles: i
    } = Ce(e, "color");
    function o() {
      t("click");
    }
    function u() {
      t("click:append");
    }
    return H(() => {
      const s = !!(a.default || e.header), c = !!(a.append || e.appendIcon);
      return r("div", {
        class: ["v-date-picker-header", {
          "v-date-picker-header--clickable": !!e.onClick
        }, l.value],
        style: i.value,
        onClick: o
      }, [a.prepend && r("div", {
        key: "prepend",
        class: "v-date-picker-header__prepend"
      }, [a.prepend()]), s && r(Je, {
        key: "content",
        name: e.transition
      }, {
        default: () => {
          var d;
          return [r("div", {
            key: e.header,
            class: "v-date-picker-header__content"
          }, [((d = a.default) == null ? void 0 : d.call(a)) ?? e.header])];
        }
      }), c && r("div", {
        class: "v-date-picker-header__append"
      }, [a.append ? r(me, {
        key: "append-defaults",
        disabled: !e.appendIcon,
        defaults: {
          VBtn: {
            icon: e.appendIcon,
            variant: "text"
          }
        }
      }, {
        default: () => {
          var d;
          return [(d = a.append) == null ? void 0 : d.call(a)];
        }
      }) : r(he, {
        key: "append-btn",
        icon: e.appendIcon,
        variant: "text",
        onClick: u
      }, null)])]);
    }), {};
  }
}), dc = M({
  allowedDates: [Array, Function],
  disabled: Boolean,
  displayValue: null,
  modelValue: Array,
  month: [Number, String],
  max: null,
  min: null,
  showAdjacentMonths: Boolean,
  year: [Number, String],
  weekdays: {
    type: Array,
    default: () => [0, 1, 2, 3, 4, 5, 6]
  },
  weeksInMonth: {
    type: String,
    default: "dynamic"
  },
  firstDayOfWeek: [Number, String]
}, "calendar");
function vc(e) {
  const n = Dt(), t = le(e, "modelValue", [], (m) => Be(m)), a = b(() => e.displayValue ? n.date(e.displayValue) : t.value.length > 0 ? n.date(t.value[0]) : e.min ? n.date(e.min) : Array.isArray(e.allowedDates) ? n.date(e.allowedDates[0]) : n.date()), l = le(e, "year", void 0, (m) => {
    const y = m != null ? Number(m) : n.getYear(a.value);
    return n.startOfYear(n.setYear(n.date(), y));
  }, (m) => n.getYear(m)), i = le(e, "month", void 0, (m) => {
    const y = m != null ? Number(m) : n.getMonth(a.value), g = n.setYear(n.startOfMonth(n.date()), n.getYear(l.value));
    return n.setMonth(g, y);
  }, (m) => n.getMonth(m)), o = b(() => {
    const m = Number(e.firstDayOfWeek ?? 0);
    return e.weekdays.map((y) => (y + m) % 7);
  }), u = b(() => {
    const m = n.getWeekArray(i.value, e.firstDayOfWeek), y = m.flat(), g = 6 * 7;
    if (e.weeksInMonth === "static" && y.length < g) {
      const h = y[y.length - 1];
      let k = [];
      for (let S = 1; S <= g - y.length; S++)
        k.push(n.addDays(h, S)), S % 7 === 0 && (m.push(k), k = []);
    }
    return m;
  });
  function s(m, y) {
    return m.filter((g) => o.value.includes(n.toJsDate(g).getDay())).map((g, h) => {
      const k = n.toISO(g), S = !n.isSameMonth(g, i.value), I = n.isSameDay(g, n.startOfMonth(i.value)), T = n.isSameDay(g, n.endOfMonth(i.value)), V = n.isSameDay(g, i.value);
      return {
        date: g,
        isoDate: k,
        formatted: n.format(g, "keyboardDate"),
        year: n.getYear(g),
        month: n.getMonth(g),
        isDisabled: v(g),
        isWeekStart: h % 7 === 0,
        isWeekEnd: h % 7 === 6,
        isToday: n.isSameDay(g, y),
        isAdjacent: S,
        isHidden: S && !e.showAdjacentMonths,
        isStart: I,
        isSelected: t.value.some((C) => n.isSameDay(g, C)),
        isEnd: T,
        isSame: V,
        localized: n.format(g, "dayOfMonth")
      };
    });
  }
  const c = b(() => {
    const m = n.startOfWeek(a.value, e.firstDayOfWeek), y = [];
    for (let h = 0; h <= 6; h++)
      y.push(n.addDays(m, h));
    const g = n.date();
    return s(y, g);
  }), d = b(() => {
    const m = u.value.flat(), y = n.date();
    return s(m, y);
  }), f = b(() => u.value.map((m) => m.length ? Lv(n, m[0]) : null));
  function v(m) {
    if (e.disabled) return !0;
    const y = n.date(m);
    return e.min && n.isAfter(n.date(e.min), y) || e.max && n.isAfter(y, n.date(e.max)) ? !0 : Array.isArray(e.allowedDates) && e.allowedDates.length > 0 ? !e.allowedDates.some((g) => n.isSameDay(n.date(g), y)) : typeof e.allowedDates == "function" ? !e.allowedDates(y) : !1;
  }
  return {
    displayValue: a,
    daysInMonth: d,
    daysInWeek: c,
    genDays: s,
    model: t,
    weeksInMonth: u,
    weekDays: o,
    weekNumbers: f
  };
}
const fc = M({
  color: String,
  hideWeekdays: Boolean,
  multiple: [Boolean, Number, String],
  showWeek: Boolean,
  transition: {
    type: String,
    default: "picker-transition"
  },
  reverseTransition: {
    type: String,
    default: "picker-reverse-transition"
  },
  ...dc()
}, "VDatePickerMonth"), Jo = O()({
  name: "VDatePickerMonth",
  props: fc(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:month": (e) => !0,
    "update:year": (e) => !0
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    const l = W(), {
      daysInMonth: i,
      model: o,
      weekNumbers: u
    } = vc(e), s = Dt(), c = K(), d = K(), f = K(!1), v = b(() => f.value ? e.reverseTransition : e.transition);
    e.multiple === "range" && o.value.length > 0 && (c.value = o.value[0], o.value.length > 1 && (d.value = o.value[o.value.length - 1]));
    const m = b(() => {
      const k = ["number", "string"].includes(typeof e.multiple) ? Number(e.multiple) : 1 / 0;
      return o.value.length >= k;
    });
    X(i, (k, S) => {
      S && (f.value = s.isBefore(k[0].date, S[0].date));
    });
    function y(k) {
      const S = s.startOfDay(k);
      if (o.value.length === 0 ? c.value = void 0 : o.value.length === 1 && (c.value = o.value[0], d.value = void 0), !c.value)
        c.value = S, o.value = [c.value];
      else if (d.value)
        c.value = k, d.value = void 0, o.value = [c.value];
      else {
        if (s.isSameDay(S, c.value)) {
          c.value = void 0, o.value = [];
          return;
        } else s.isBefore(S, c.value) ? (d.value = s.endOfDay(c.value), c.value = S) : d.value = s.endOfDay(S);
        const I = s.getDiff(d.value, c.value, "days"), T = [c.value];
        for (let V = 1; V < I; V++) {
          const C = s.addDays(c.value, V);
          T.push(C);
        }
        T.push(d.value), o.value = T;
      }
    }
    function g(k) {
      const S = o.value.findIndex((I) => s.isSameDay(I, k));
      if (S === -1)
        o.value = [...o.value, k];
      else {
        const I = [...o.value];
        I.splice(S, 1), o.value = I;
      }
    }
    function h(k) {
      e.multiple === "range" ? y(k) : e.multiple ? g(k) : o.value = [k];
    }
    return () => r("div", {
      class: "v-date-picker-month"
    }, [e.showWeek && r("div", {
      key: "weeks",
      class: "v-date-picker-month__weeks"
    }, [!e.hideWeekdays && r("div", {
      key: "hide-week-days",
      class: "v-date-picker-month__day"
    }, [Pt(" ")]), u.value.map((k) => r("div", {
      class: ["v-date-picker-month__day", "v-date-picker-month__day--adjacent"]
    }, [k]))]), r(Je, {
      name: v.value
    }, {
      default: () => {
        var k;
        return [r("div", {
          ref: l,
          key: (k = i.value[0].date) == null ? void 0 : k.toString(),
          class: "v-date-picker-month__days"
        }, [!e.hideWeekdays && s.getWeekdays(e.firstDayOfWeek).map((S) => r("div", {
          class: ["v-date-picker-month__day", "v-date-picker-month__weekday"]
        }, [S])), i.value.map((S, I) => {
          const T = {
            props: {
              onClick: () => h(S.date)
            },
            item: S,
            i: I
          };
          return m.value && !S.isSelected && (S.isDisabled = !0), r("div", {
            class: ["v-date-picker-month__day", {
              "v-date-picker-month__day--adjacent": S.isAdjacent,
              "v-date-picker-month__day--hide-adjacent": S.isHidden,
              "v-date-picker-month__day--selected": S.isSelected,
              "v-date-picker-month__day--week-end": S.isWeekEnd,
              "v-date-picker-month__day--week-start": S.isWeekStart
            }],
            "data-v-date": S.isDisabled ? void 0 : S.isoDate
          }, [(e.showAdjacentMonths || !S.isAdjacent) && r(me, {
            defaults: {
              VBtn: {
                class: "v-date-picker-month__day-btn",
                color: (S.isSelected || S.isToday) && !S.isDisabled ? e.color : void 0,
                disabled: S.isDisabled,
                icon: !0,
                ripple: !1,
                text: S.localized,
                variant: S.isDisabled ? S.isToday ? "outlined" : "text" : S.isToday && !S.isSelected ? "outlined" : "flat",
                onClick: () => h(S.date)
              }
            }
          }, {
            default: () => {
              var V;
              return [((V = a.day) == null ? void 0 : V.call(a, T)) ?? r(he, T.props, null)];
            }
          })]);
        })])];
      }
    })]);
  }
}), mc = M({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  year: Number
}, "VDatePickerMonths"), er = O()({
  name: "VDatePickerMonths",
  props: mc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    const l = Dt(), i = le(e, "modelValue"), o = b(() => {
      let u = l.startOfYear(l.date());
      return e.year && (u = l.setYear(u, e.year)), ct(12).map((s) => {
        const c = l.format(u, "monthShort"), d = !!(e.min && l.isAfter(l.startOfMonth(l.date(e.min)), u) || e.max && l.isAfter(u, l.startOfMonth(l.date(e.max))));
        return u = l.getNextMonth(u), {
          isDisabled: d,
          text: c,
          value: s
        };
      });
    });
    return Ne(() => {
      i.value = i.value ?? l.getMonth(l.date());
    }), H(() => r("div", {
      class: "v-date-picker-months",
      style: {
        height: Z(e.height)
      }
    }, [r("div", {
      class: "v-date-picker-months__content"
    }, [o.value.map((u, s) => {
      var f;
      const c = {
        active: i.value === s,
        color: i.value === s ? e.color : void 0,
        disabled: u.isDisabled,
        rounded: !0,
        text: u.text,
        variant: i.value === u.value ? "flat" : "text",
        onClick: () => d(s)
      };
      function d(v) {
        if (i.value === v) {
          t("update:modelValue", i.value);
          return;
        }
        i.value = v;
      }
      return ((f = a.month) == null ? void 0 : f.call(a, {
        month: u,
        i: s,
        props: c
      })) ?? r(he, N({
        key: "month"
      }, c), null);
    })])])), {};
  }
}), gc = M({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number
}, "VDatePickerYears"), tr = O()({
  name: "VDatePickerYears",
  props: gc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    const l = Dt(), i = le(e, "modelValue"), o = b(() => {
      const s = l.getYear(l.date());
      let c = s - 100, d = s + 52;
      e.min && (c = l.getYear(l.date(e.min))), e.max && (d = l.getYear(l.date(e.max)));
      let f = l.startOfYear(l.date());
      return f = l.setYear(f, c), ct(d - c + 1, c).map((v) => {
        const m = l.format(f, "year");
        return f = l.setYear(f, l.getYear(f) + 1), {
          text: m,
          value: v
        };
      });
    });
    Ne(() => {
      i.value = i.value ?? l.getYear(l.date());
    });
    const u = Ta();
    return Ke(async () => {
      var s;
      await Se(), (s = u.el) == null || s.scrollIntoView({
        block: "center"
      });
    }), H(() => r("div", {
      class: "v-date-picker-years",
      style: {
        height: Z(e.height)
      }
    }, [r("div", {
      class: "v-date-picker-years__content"
    }, [o.value.map((s, c) => {
      var f;
      const d = {
        ref: i.value === s.value ? u : void 0,
        active: i.value === s.value,
        color: i.value === s.value ? e.color : void 0,
        rounded: !0,
        text: s.text,
        variant: i.value === s.value ? "flat" : "text",
        onClick: () => {
          if (i.value === s.value) {
            t("update:modelValue", i.value);
            return;
          }
          i.value = s.value;
        }
      };
      return ((f = a.year) == null ? void 0 : f.call(a, {
        year: s,
        i: c,
        props: d
      })) ?? r(he, N({
        key: "month"
      }, d), null);
    })])])), {};
  }
}), ty = Bt("v-picker-title"), Wi = M({
  bgColor: String,
  landscape: Boolean,
  title: String,
  hideHeader: Boolean,
  ...al()
}, "VPicker"), Ra = O()({
  name: "VPicker",
  props: Wi(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: l
    } = Ce(F(e, "color"));
    return H(() => {
      const i = cn.filterProps(e), o = !!(e.title || t.title);
      return r(cn, N(i, {
        color: e.bgColor,
        class: ["v-picker", {
          "v-picker--landscape": e.landscape,
          "v-picker--with-actions": !!t.actions
        }, e.class],
        style: e.style
      }), {
        default: () => {
          var u;
          return [!e.hideHeader && r("div", {
            key: "header",
            class: [a.value],
            style: [l.value]
          }, [o && r(ty, {
            key: "picker-title"
          }, {
            default: () => {
              var s;
              return [((s = t.title) == null ? void 0 : s.call(t)) ?? e.title];
            }
          }), t.header && r("div", {
            class: "v-picker__header"
          }, [t.header()])]), r("div", {
            class: "v-picker__body"
          }, [(u = t.default) == null ? void 0 : u.call(t)]), t.actions && r(me, {
            defaults: {
              VBtn: {
                slim: !0,
                variant: "text"
              }
            }
          }, {
            default: () => [r("div", {
              class: "v-picker__actions"
            }, [t.actions()])]
          })];
        }
      });
    }), {};
  }
}), hc = M({
  // TODO: implement in v3.5
  // calendarIcon: {
  //   type: String,
  //   default: '$calendar',
  // },
  // keyboardIcon: {
  //   type: String,
  //   default: '$edit',
  // },
  // inputMode: {
  //   type: String as PropType<'calendar' | 'keyboard'>,
  //   default: 'calendar',
  // },
  // inputText: {
  //   type: String,
  //   default: '$vuetify.datePicker.input.placeholder',
  // },
  // inputPlaceholder: {
  //   type: String,
  //   default: 'dd/mm/yyyy',
  // },
  header: {
    type: String,
    default: "$vuetify.datePicker.header"
  },
  ...cc(),
  ...fc({
    weeksInMonth: "static"
  }),
  ...Ve(mc(), ["modelValue"]),
  ...Ve(gc(), ["modelValue"]),
  ...Wi({
    title: "$vuetify.datePicker.title"
  }),
  modelValue: null
}, "VDatePicker"), nr = O()({
  name: "VDatePicker",
  props: hc(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:month": (e) => !0,
    "update:year": (e) => !0,
    // 'update:inputMode': (date: any) => true,
    "update:viewMode": (e) => !0
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    const l = Dt(), {
      t: i
    } = Te(), o = le(e, "modelValue", void 0, (w) => Be(w), (w) => e.multiple ? w : w[0]), u = le(e, "viewMode"), s = b(() => {
      var A;
      const w = l.date((A = o.value) == null ? void 0 : A[0]);
      return w && l.isValid(w) ? w : l.date();
    }), c = W(Number(e.month ?? l.getMonth(l.startOfMonth(s.value)))), d = W(Number(e.year ?? l.getYear(l.startOfYear(l.setMonth(s.value, c.value))))), f = K(!1), v = b(() => e.multiple && o.value.length > 1 ? i("$vuetify.datePicker.itemsSelected", o.value.length) : o.value[0] && l.isValid(o.value[0]) ? l.format(l.date(o.value[0]), "normalDateWithWeekday") : i(e.header)), m = b(() => {
      let w = l.date();
      return w = l.setDate(w, 1), w = l.setMonth(w, c.value), w = l.setYear(w, d.value), l.format(w, "monthAndYear");
    }), y = b(() => `date-picker-header${f.value ? "-reverse" : ""}-transition`), g = b(() => {
      const w = l.date(e.min);
      return e.min && l.isValid(w) ? w : null;
    }), h = b(() => {
      const w = l.date(e.max);
      return e.max && l.isValid(w) ? w : null;
    }), k = b(() => {
      if (e.disabled) return !0;
      const w = [];
      if (u.value !== "month")
        w.push("prev", "next");
      else {
        let A = l.date();
        if (A = l.setYear(A, d.value), A = l.setMonth(A, c.value), g.value) {
          const _ = l.addDays(l.startOfMonth(A), -1);
          l.isAfter(g.value, _) && w.push("prev");
        }
        if (h.value) {
          const _ = l.addDays(l.endOfMonth(A), 1);
          l.isAfter(_, h.value) && w.push("next");
        }
      }
      return w;
    });
    function S() {
      c.value < 11 ? c.value++ : (d.value++, c.value = 0, x(d.value)), B(c.value);
    }
    function I() {
      c.value > 0 ? c.value-- : (d.value--, c.value = 11, x(d.value)), B(c.value);
    }
    function T() {
      u.value = "month";
    }
    function V() {
      u.value = u.value === "months" ? "month" : "months";
    }
    function C() {
      u.value = u.value === "year" ? "month" : "year";
    }
    function B(w) {
      u.value === "months" && V(), t("update:month", w);
    }
    function x(w) {
      u.value === "year" && C(), t("update:year", w);
    }
    return X(o, (w, A) => {
      const _ = Be(A), P = Be(w);
      if (!P.length) return;
      const D = l.date(_[_.length - 1]), $ = l.date(P[P.length - 1]), R = l.getMonth($), j = l.getYear($);
      R !== c.value && (c.value = R, B(c.value)), j !== d.value && (d.value = j, x(d.value)), f.value = l.isBefore(D, $);
    }), H(() => {
      const w = Ra.filterProps(e), A = Zo.filterProps(e), _ = Qo.filterProps(e), P = Jo.filterProps(e), D = Ve(er.filterProps(e), ["modelValue"]), $ = Ve(tr.filterProps(e), ["modelValue"]), R = {
        header: v.value,
        transition: y.value
      };
      return r(Ra, N(w, {
        class: ["v-date-picker", `v-date-picker--${u.value}`, {
          "v-date-picker--show-week": e.showWeek
        }, e.class],
        style: e.style
      }), {
        title: () => {
          var j;
          return ((j = a.title) == null ? void 0 : j.call(a)) ?? r("div", {
            class: "v-date-picker__title"
          }, [i(e.title)]);
        },
        header: () => a.header ? r(me, {
          defaults: {
            VDatePickerHeader: {
              ...R
            }
          }
        }, {
          default: () => {
            var j;
            return [(j = a.header) == null ? void 0 : j.call(a, R)];
          }
        }) : r(Qo, N({
          key: "header"
        }, _, R, {
          onClick: u.value !== "month" ? T : void 0
        }), {
          ...a,
          default: void 0
        }),
        default: () => r(ie, null, [r(Zo, N(A, {
          disabled: k.value,
          text: m.value,
          "onClick:next": S,
          "onClick:prev": I,
          "onClick:month": V,
          "onClick:year": C
        }), null), r(Ma, {
          hideOnLeave: !0
        }, {
          default: () => [u.value === "months" ? r(er, N({
            key: "date-picker-months"
          }, D, {
            modelValue: c.value,
            "onUpdate:modelValue": [(j) => c.value = j, B],
            min: g.value,
            max: h.value,
            year: d.value
          }), null) : u.value === "year" ? r(tr, N({
            key: "date-picker-years"
          }, $, {
            modelValue: d.value,
            "onUpdate:modelValue": [(j) => d.value = j, x],
            min: g.value,
            max: h.value
          }), null) : r(Jo, N({
            key: "date-picker-month"
          }, P, {
            modelValue: o.value,
            "onUpdate:modelValue": (j) => o.value = j,
            month: c.value,
            "onUpdate:month": [(j) => c.value = j, B],
            year: d.value,
            "onUpdate:year": [(j) => d.value = j, x],
            min: g.value,
            max: h.value
          }), null)]
        })]),
        actions: a.actions
      });
    }), {};
  }
}), ny = M({
  actionText: String,
  bgColor: String,
  color: String,
  icon: re,
  image: String,
  justify: {
    type: String,
    default: "center"
  },
  headline: String,
  title: String,
  text: String,
  textWidth: {
    type: [Number, String],
    default: 500
  },
  href: String,
  to: String,
  ...ee(),
  ...He(),
  ...Mt({
    size: void 0
  }),
  ...be()
}, "VEmptyState"), _k = O()({
  name: "VEmptyState",
  props: ny(),
  emits: {
    "click:action": (e) => !0
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    const {
      themeClasses: l
    } = we(e), {
      backgroundColorClasses: i,
      backgroundColorStyles: o
    } = Ce(F(e, "bgColor")), {
      dimensionStyles: u
    } = ze(e), {
      displayClasses: s
    } = bt();
    function c(d) {
      t("click:action", d);
    }
    return H(() => {
      var h, k, S;
      const d = !!(a.actions || e.actionText), f = !!(a.headline || e.headline), v = !!(a.title || e.title), m = !!(a.text || e.text), y = !!(a.media || e.image || e.icon), g = e.size || (e.image ? 200 : 96);
      return r("div", {
        class: ["v-empty-state", {
          [`v-empty-state--${e.justify}`]: !0
        }, l.value, i.value, s.value, e.class],
        style: [o.value, u.value, e.style]
      }, [y && r("div", {
        key: "media",
        class: "v-empty-state__media"
      }, [a.media ? r(me, {
        key: "media-defaults",
        defaults: {
          VImg: {
            src: e.image,
            height: g
          },
          VIcon: {
            size: g,
            icon: e.icon
          }
        }
      }, {
        default: () => [a.media()]
      }) : r(ie, null, [e.image ? r(zt, {
        key: "image",
        src: e.image,
        height: g
      }, null) : e.icon ? r(ke, {
        key: "icon",
        color: e.color,
        size: g,
        icon: e.icon
      }, null) : void 0])]), f && r("div", {
        key: "headline",
        class: "v-empty-state__headline"
      }, [((h = a.headline) == null ? void 0 : h.call(a)) ?? e.headline]), v && r("div", {
        key: "title",
        class: "v-empty-state__title"
      }, [((k = a.title) == null ? void 0 : k.call(a)) ?? e.title]), m && r("div", {
        key: "text",
        class: "v-empty-state__text",
        style: {
          maxWidth: Z(e.textWidth)
        }
      }, [((S = a.text) == null ? void 0 : S.call(a)) ?? e.text]), a.default && r("div", {
        key: "content",
        class: "v-empty-state__content"
      }, [a.default()]), d && r("div", {
        key: "actions",
        class: "v-empty-state__actions"
      }, [r(me, {
        defaults: {
          VBtn: {
            class: "v-empty-state__action-btn",
            color: e.color ?? "surface-variant",
            text: e.actionText
          }
        }
      }, {
        default: () => {
          var I;
          return [((I = a.actions) == null ? void 0 : I.call(a, {
            props: {
              onClick: c
            }
          })) ?? r(he, {
            onClick: c
          }, null)];
        }
      })])]);
    }), {};
  }
}), ia = Symbol.for("vuetify:v-expansion-panel"), yc = M({
  ...ee(),
  ...xi()
}, "VExpansionPanelText"), ar = O()({
  name: "VExpansionPanelText",
  props: yc(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = ye(ia);
    if (!a) throw new Error("[Vuetify] v-expansion-panel-text needs to be placed inside v-expansion-panel");
    const {
      hasContent: l,
      onAfterLeave: i
    } = Vi(e, a.isSelected);
    return H(() => r(di, {
      onAfterLeave: i
    }, {
      default: () => {
        var o;
        return [$e(r("div", {
          class: ["v-expansion-panel-text", e.class],
          style: e.style
        }, [t.default && l.value && r("div", {
          class: "v-expansion-panel-text__wrapper"
        }, [(o = t.default) == null ? void 0 : o.call(t)])]), [[xt, a.isSelected.value]])];
      }
    })), {};
  }
}), bc = M({
  color: String,
  expandIcon: {
    type: re,
    default: "$expand"
  },
  collapseIcon: {
    type: re,
    default: "$collapse"
  },
  hideActions: Boolean,
  focusable: Boolean,
  static: Boolean,
  ripple: {
    type: [Boolean, Object],
    default: !1
  },
  readonly: Boolean,
  ...ee(),
  ...He()
}, "VExpansionPanelTitle"), lr = O()({
  name: "VExpansionPanelTitle",
  directives: {
    Ripple: Kt
  },
  props: bc(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = ye(ia);
    if (!a) throw new Error("[Vuetify] v-expansion-panel-title needs to be placed inside v-expansion-panel");
    const {
      backgroundColorClasses: l,
      backgroundColorStyles: i
    } = Ce(e, "color"), {
      dimensionStyles: o
    } = ze(e), u = b(() => ({
      collapseIcon: e.collapseIcon,
      disabled: a.disabled.value,
      expanded: a.isSelected.value,
      expandIcon: e.expandIcon,
      readonly: e.readonly
    })), s = b(() => a.isSelected.value ? e.collapseIcon : e.expandIcon);
    return H(() => {
      var c;
      return $e(r("button", {
        class: ["v-expansion-panel-title", {
          "v-expansion-panel-title--active": a.isSelected.value,
          "v-expansion-panel-title--focusable": e.focusable,
          "v-expansion-panel-title--static": e.static
        }, l.value, e.class],
        style: [i.value, o.value, e.style],
        type: "button",
        tabindex: a.disabled.value ? -1 : void 0,
        disabled: a.disabled.value,
        "aria-expanded": a.isSelected.value,
        onClick: e.readonly ? void 0 : a.toggle
      }, [r("span", {
        class: "v-expansion-panel-title__overlay"
      }, null), (c = t.default) == null ? void 0 : c.call(t, u.value), !e.hideActions && r(me, {
        defaults: {
          VIcon: {
            icon: s.value
          }
        }
      }, {
        default: () => {
          var d;
          return [r("span", {
            class: "v-expansion-panel-title__icon"
          }, [((d = t.actions) == null ? void 0 : d.call(t, u.value)) ?? r(ke, null, null)])];
        }
      })]), [[dt("ripple"), e.ripple]]);
    }), {};
  }
}), ji = M({
  title: String,
  text: String,
  bgColor: String,
  ...je(),
  ...yn(),
  ...Me(),
  ...ge(),
  ...bc(),
  ...yc()
}, "VExpansionPanel"), ir = O()({
  name: "VExpansionPanel",
  props: ji(),
  emits: {
    "group:selected": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = bn(e, ia), {
      backgroundColorClasses: l,
      backgroundColorStyles: i
    } = Ce(e, "bgColor"), {
      elevationClasses: o
    } = Xe(e), {
      roundedClasses: u
    } = Le(e), s = b(() => (a == null ? void 0 : a.disabled.value) || e.disabled), c = b(() => a.group.items.value.reduce((v, m, y) => (a.group.selected.value.includes(m.id) && v.push(y), v), [])), d = b(() => {
      const v = a.group.items.value.findIndex((m) => m.id === a.id);
      return !a.isSelected.value && c.value.some((m) => m - v === 1);
    }), f = b(() => {
      const v = a.group.items.value.findIndex((m) => m.id === a.id);
      return !a.isSelected.value && c.value.some((m) => m - v === -1);
    });
    return Ae(ia, a), H(() => {
      const v = !!(t.text || e.text), m = !!(t.title || e.title), y = lr.filterProps(e), g = ar.filterProps(e);
      return r(e.tag, {
        class: ["v-expansion-panel", {
          "v-expansion-panel--active": a.isSelected.value,
          "v-expansion-panel--before-active": d.value,
          "v-expansion-panel--after-active": f.value,
          "v-expansion-panel--disabled": s.value
        }, u.value, l.value, e.class],
        style: [i.value, e.style]
      }, {
        default: () => [r("div", {
          class: ["v-expansion-panel__shadow", ...o.value]
        }, null), r(me, {
          defaults: {
            VExpansionPanelTitle: {
              ...y
            },
            VExpansionPanelText: {
              ...g
            }
          }
        }, {
          default: () => {
            var h;
            return [m && r(lr, {
              key: "title"
            }, {
              default: () => [t.title ? t.title() : e.title]
            }), v && r(ar, {
              key: "text"
            }, {
              default: () => [t.text ? t.text() : e.text]
            }), (h = t.default) == null ? void 0 : h.call(t)];
          }
        })]
      });
    }), {
      groupItem: a
    };
  }
}), ay = ["default", "accordion", "inset", "popout"], kc = M({
  flat: Boolean,
  ...hn(),
  ...ei(ji(), ["bgColor", "collapseIcon", "color", "eager", "elevation", "expandIcon", "focusable", "hideActions", "readonly", "ripple", "rounded", "tile", "static"]),
  ...be(),
  ...ee(),
  ...ge(),
  variant: {
    type: String,
    default: "default",
    validator: (e) => ay.includes(e)
  }
}, "VExpansionPanels"), or = O()({
  name: "VExpansionPanels",
  props: kc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      next: a,
      prev: l
    } = Ut(e, ia), {
      themeClasses: i
    } = we(e), o = b(() => e.variant && `v-expansion-panels--variant-${e.variant}`);
    return De({
      VExpansionPanel: {
        bgColor: F(e, "bgColor"),
        collapseIcon: F(e, "collapseIcon"),
        color: F(e, "color"),
        eager: F(e, "eager"),
        elevation: F(e, "elevation"),
        expandIcon: F(e, "expandIcon"),
        focusable: F(e, "focusable"),
        hideActions: F(e, "hideActions"),
        readonly: F(e, "readonly"),
        ripple: F(e, "ripple"),
        rounded: F(e, "rounded"),
        static: F(e, "static")
      }
    }), H(() => r(e.tag, {
      class: ["v-expansion-panels", {
        "v-expansion-panels--flat": e.flat,
        "v-expansion-panels--tile": e.tile
      }, i.value, o.value, e.class],
      style: e.style
    }, {
      default: () => {
        var u;
        return [(u = t.default) == null ? void 0 : u.call(t, {
          prev: l,
          next: a
        })];
      }
    })), {
      next: a,
      prev: l
    };
  }
}), ly = M({
  app: Boolean,
  appear: Boolean,
  extended: Boolean,
  layout: Boolean,
  offset: Boolean,
  modelValue: {
    type: Boolean,
    default: !0
  },
  ...Ve(Ja({
    active: !0
  }), ["location"]),
  ...vn(),
  ...Lt(),
  ...Vt({
    transition: "fab-transition"
  })
}, "VFab"), Tk = O()({
  name: "VFab",
  props: ly(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = le(e, "modelValue"), l = K(56), i = W(), {
      resizeRef: o
    } = wt((f) => {
      f.length && (l.value = f[0].target.clientHeight);
    }), u = b(() => e.app || e.absolute), s = b(() => {
      var f;
      return u.value ? ((f = e.location) == null ? void 0 : f.split(" ").shift()) ?? "bottom" : !1;
    }), c = b(() => {
      var f;
      return u.value ? ((f = e.location) == null ? void 0 : f.split(" ")[1]) ?? "end" : !1;
    });
    rt(() => e.app, () => {
      const f = fn({
        id: e.name,
        order: b(() => parseInt(e.order, 10)),
        position: s,
        layoutSize: b(() => e.layout ? l.value + 24 : 0),
        elementSize: b(() => l.value + 24),
        active: b(() => e.app && a.value),
        absolute: F(e, "absolute")
      });
      Ne(() => {
        i.value = f.layoutItemStyles.value;
      });
    });
    const d = W();
    return H(() => {
      const f = he.filterProps(e);
      return r("div", {
        ref: d,
        class: ["v-fab", {
          "v-fab--absolute": e.absolute,
          "v-fab--app": !!e.app,
          "v-fab--extended": e.extended,
          "v-fab--offset": e.offset,
          [`v-fab--${s.value}`]: u.value,
          [`v-fab--${c.value}`]: u.value
        }, e.class],
        style: [e.app ? {
          ...i.value
        } : {
          height: "inherit",
          width: void 0
        }, e.style]
      }, [r("div", {
        class: "v-fab__container"
      }, [r(Je, {
        appear: e.appear,
        transition: e.transition
      }, {
        default: () => [$e(r(he, N({
          ref: o
        }, f, {
          active: void 0,
          location: void 0
        }), t), [[xt, e.active]])]
      })])]);
    }), {};
  }
}), iy = M({
  chips: Boolean,
  counter: Boolean,
  counterSizeString: {
    type: String,
    default: "$vuetify.fileInput.counterSize"
  },
  counterString: {
    type: String,
    default: "$vuetify.fileInput.counter"
  },
  hideInput: Boolean,
  multiple: Boolean,
  showSize: {
    type: [Boolean, Number, String],
    default: !1,
    validator: (e) => typeof e == "boolean" || [1e3, 1024].includes(Number(e))
  },
  ...Ot({
    prependIcon: "$file"
  }),
  modelValue: {
    type: [Array, Object],
    default: (e) => e.multiple ? [] : null,
    validator: (e) => Be(e).every((n) => n != null && typeof n == "object")
  },
  ...va({
    clearable: !0
  })
}, "VFileInput"), Ak = O()({
  name: "VFileInput",
  inheritAttrs: !1,
  props: iy(),
  emits: {
    "click:control": (e) => !0,
    "mousedown:control": (e) => !0,
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      emit: a,
      slots: l
    } = n;
    const {
      t: i
    } = Te(), o = le(e, "modelValue", e.modelValue, (w) => Be(w), (w) => !e.multiple && Array.isArray(w) ? w[0] : w), {
      isFocused: u,
      focus: s,
      blur: c
    } = Et(e), d = b(() => typeof e.showSize != "boolean" ? e.showSize : void 0), f = b(() => (o.value ?? []).reduce((w, A) => {
      let {
        size: _ = 0
      } = A;
      return w + _;
    }, 0)), v = b(() => eo(f.value, d.value)), m = b(() => (o.value ?? []).map((w) => {
      const {
        name: A = "",
        size: _ = 0
      } = w;
      return e.showSize ? `${A} (${eo(_, d.value)})` : A;
    })), y = b(() => {
      var A;
      const w = ((A = o.value) == null ? void 0 : A.length) ?? 0;
      return e.showSize ? i(e.counterSizeString, w, v.value) : i(e.counterString, w);
    }), g = W(), h = W(), k = W(), S = b(() => u.value || e.active), I = b(() => ["plain", "underlined"].includes(e.variant));
    function T() {
      var w;
      k.value !== document.activeElement && ((w = k.value) == null || w.focus()), u.value || s();
    }
    function V(w) {
      var A;
      (A = k.value) == null || A.click();
    }
    function C(w) {
      a("mousedown:control", w);
    }
    function B(w) {
      var A;
      (A = k.value) == null || A.click(), a("click:control", w);
    }
    function x(w) {
      w.stopPropagation(), T(), Se(() => {
        o.value = [], ni(e["onClick:clear"], w);
      });
    }
    return X(o, (w) => {
      (!Array.isArray(w) || !w.length) && k.value && (k.value.value = "");
    }), H(() => {
      const w = !!(l.counter || e.counter), A = !!(w || l.details), [_, P] = Yt(t), {
        modelValue: D,
        ...$
      } = et.filterProps(e), R = Pi(e);
      return r(et, N({
        ref: g,
        modelValue: o.value,
        "onUpdate:modelValue": (j) => o.value = j,
        class: ["v-file-input", {
          "v-file-input--chips": !!e.chips,
          "v-file-input--hide": e.hideInput,
          "v-input--plain-underlined": I.value
        }, e.class],
        style: e.style,
        "onClick:prepend": V
      }, _, $, {
        centerAffix: !I.value,
        focused: u.value
      }), {
        ...l,
        default: (j) => {
          let {
            id: q,
            isDisabled: z,
            isDirty: p,
            isReadonly: E,
            isValid: L
          } = j;
          return r(fa, N({
            ref: h,
            "prepend-icon": e.prependIcon,
            onMousedown: C,
            onClick: B,
            "onClick:clear": x,
            "onClick:prependInner": e["onClick:prependInner"],
            "onClick:appendInner": e["onClick:appendInner"]
          }, R, {
            id: q.value,
            active: S.value || p.value,
            dirty: p.value || e.dirty,
            disabled: z.value,
            focused: u.value,
            error: L.value === !1
          }), {
            ...l,
            default: (G) => {
              var ue;
              let {
                props: {
                  class: ne,
                  ...te
                }
              } = G;
              return r(ie, null, [r("input", N({
                ref: k,
                type: "file",
                readonly: E.value,
                disabled: z.value,
                multiple: e.multiple,
                name: e.name,
                onClick: (Y) => {
                  Y.stopPropagation(), E.value && Y.preventDefault(), T();
                },
                onChange: (Y) => {
                  if (!Y.target) return;
                  const ae = Y.target;
                  o.value = [...ae.files ?? []];
                },
                onFocus: T,
                onBlur: c
              }, te, P), null), r("div", {
                class: ne
              }, [!!((ue = o.value) != null && ue.length) && !e.hideInput && (l.selection ? l.selection({
                fileNames: m.value,
                totalBytes: f.value,
                totalBytesReadable: v.value
              }) : e.chips ? m.value.map((Y) => r(jn, {
                key: Y,
                size: "small",
                text: Y
              }, null)) : m.value.join(", "))])]);
            }
          });
        },
        details: A ? (j) => {
          var q, z;
          return r(ie, null, [(q = l.details) == null ? void 0 : q.call(l, j), w && r(ie, null, [r("span", null, null), r(Ci, {
            active: !!((z = o.value) != null && z.length),
            value: y.value,
            disabled: e.disabled
          }, l.counter)])]);
        } : void 0
      });
    }), gt({}, g, h, k);
  }
}), oy = M({
  app: Boolean,
  color: String,
  height: {
    type: [Number, String],
    default: "auto"
  },
  ...ut(),
  ...ee(),
  ...je(),
  ...vn(),
  ...Me(),
  ...ge({
    tag: "footer"
  }),
  ...be()
}, "VFooter"), Bk = O()({
  name: "VFooter",
  props: oy(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = W(), {
      themeClasses: l
    } = we(e), {
      backgroundColorClasses: i,
      backgroundColorStyles: o
    } = Ce(F(e, "color")), {
      borderClasses: u
    } = mt(e), {
      elevationClasses: s
    } = Xe(e), {
      roundedClasses: c
    } = Le(e), d = K(32), {
      resizeRef: f
    } = wt((m) => {
      m.length && (d.value = m[0].target.clientHeight);
    }), v = b(() => e.height === "auto" ? d.value : parseInt(e.height, 10));
    return rt(() => e.app, () => {
      const m = fn({
        id: e.name,
        order: b(() => parseInt(e.order, 10)),
        position: b(() => "bottom"),
        layoutSize: v,
        elementSize: b(() => e.height === "auto" ? void 0 : v.value),
        active: b(() => e.app),
        absolute: F(e, "absolute")
      });
      Ne(() => {
        a.value = m.layoutItemStyles.value;
      });
    }), H(() => r(e.tag, {
      ref: f,
      class: ["v-footer", l.value, i.value, u.value, s.value, c.value, e.class],
      style: [o.value, e.app ? a.value : {
        height: Z(e.height)
      }, e.style]
    }, t)), {};
  }
}), ry = M({
  ...ee(),
  ...Rf()
}, "VForm"), Dk = O()({
  name: "VForm",
  props: ry(),
  emits: {
    "update:modelValue": (e) => !0,
    submit: (e) => !0
  },
  setup(e, n) {
    let {
      slots: t,
      emit: a
    } = n;
    const l = Nf(e), i = W();
    function o(s) {
      s.preventDefault(), l.reset();
    }
    function u(s) {
      const c = s, d = l.validate();
      c.then = d.then.bind(d), c.catch = d.catch.bind(d), c.finally = d.finally.bind(d), a("submit", c), c.defaultPrevented || d.then((f) => {
        var m;
        let {
          valid: v
        } = f;
        v && ((m = i.value) == null || m.submit());
      }), c.preventDefault();
    }
    return H(() => {
      var s;
      return r("form", {
        ref: i,
        class: ["v-form", e.class],
        style: e.style,
        novalidate: !0,
        onReset: o,
        onSubmit: u
      }, [(s = t.default) == null ? void 0 : s.call(t, l)]);
    }), gt(l, i);
  }
}), uy = M({
  disabled: Boolean,
  modelValue: {
    type: Boolean,
    default: null
  },
  ...Si()
}, "VHover"), Mk = O()({
  name: "VHover",
  props: uy(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = le(e, "modelValue"), {
      runOpenDelay: l,
      runCloseDelay: i
    } = wi(e, (o) => !e.disabled && (a.value = o));
    return () => {
      var o;
      return (o = t.default) == null ? void 0 : o.call(t, {
        isHovering: a.value,
        props: {
          onMouseenter: l,
          onMouseleave: i
        }
      });
    };
  }
}), sy = M({
  color: String,
  direction: {
    type: String,
    default: "vertical",
    validator: (e) => ["vertical", "horizontal"].includes(e)
  },
  side: {
    type: String,
    default: "end",
    validator: (e) => ["start", "end", "both"].includes(e)
  },
  mode: {
    type: String,
    default: "intersect",
    validator: (e) => ["intersect", "manual"].includes(e)
  },
  margin: [Number, String],
  loadMoreText: {
    type: String,
    default: "$vuetify.infiniteScroll.loadMore"
  },
  emptyText: {
    type: String,
    default: "$vuetify.infiniteScroll.empty"
  },
  ...He(),
  ...ge()
}, "VInfiniteScroll"), rr = vt({
  name: "VInfiniteScrollIntersect",
  props: {
    side: {
      type: String,
      required: !0
    },
    rootMargin: String
  },
  emits: {
    intersect: (e, n) => !0
  },
  setup(e, n) {
    let {
      emit: t
    } = n;
    const {
      intersectionRef: a,
      isIntersecting: l
    } = Za();
    return X(l, async (i) => {
      t("intersect", e.side, i);
    }), H(() => r("div", {
      class: "v-infinite-scroll-intersect",
      style: {
        "--v-infinite-margin-size": e.rootMargin
      },
      ref: a
    }, [Pt(" ")])), {};
  }
}), Ek = O()({
  name: "VInfiniteScroll",
  props: sy(),
  emits: {
    load: (e) => !0
  },
  setup(e, n) {
    let {
      slots: t,
      emit: a
    } = n;
    const l = W(), i = K("ok"), o = K("ok"), u = b(() => Z(e.margin)), s = K(!1);
    function c(V) {
      if (!l.value) return;
      const C = e.direction === "vertical" ? "scrollTop" : "scrollLeft";
      l.value[C] = V;
    }
    function d() {
      if (!l.value) return 0;
      const V = e.direction === "vertical" ? "scrollTop" : "scrollLeft";
      return l.value[V];
    }
    function f() {
      if (!l.value) return 0;
      const V = e.direction === "vertical" ? "scrollHeight" : "scrollWidth";
      return l.value[V];
    }
    function v() {
      if (!l.value) return 0;
      const V = e.direction === "vertical" ? "clientHeight" : "clientWidth";
      return l.value[V];
    }
    Ke(() => {
      l.value && (e.side === "start" ? c(f()) : e.side === "both" && c(f() / 2 - v() / 2));
    });
    function m(V, C) {
      V === "start" ? i.value = C : V === "end" && (o.value = C);
    }
    function y(V) {
      return V === "start" ? i.value : o.value;
    }
    let g = 0;
    function h(V, C) {
      s.value = C, s.value && k(V);
    }
    function k(V) {
      if (e.mode !== "manual" && !s.value) return;
      const C = y(V);
      if (!l.value || ["empty", "loading"].includes(C)) return;
      g = f(), m(V, "loading");
      function B(x) {
        m(V, x), Se(() => {
          x === "empty" || x === "error" || (x === "ok" && V === "start" && c(f() - g + d()), e.mode !== "manual" && Se(() => {
            window.requestAnimationFrame(() => {
              window.requestAnimationFrame(() => {
                window.requestAnimationFrame(() => {
                  k(V);
                });
              });
            });
          }));
        });
      }
      a("load", {
        side: V,
        done: B
      });
    }
    const {
      t: S
    } = Te();
    function I(V, C) {
      var w, A, _, P, D;
      if (e.side !== V && e.side !== "both") return;
      const B = () => k(V), x = {
        side: V,
        props: {
          onClick: B,
          color: e.color
        }
      };
      return C === "error" ? (w = t.error) == null ? void 0 : w.call(t, x) : C === "empty" ? ((A = t.empty) == null ? void 0 : A.call(t, x)) ?? r("div", null, [S(e.emptyText)]) : e.mode === "manual" ? C === "loading" ? ((_ = t.loading) == null ? void 0 : _.call(t, x)) ?? r(un, {
        indeterminate: !0,
        color: e.color
      }, null) : ((P = t["load-more"]) == null ? void 0 : P.call(t, x)) ?? r(he, {
        variant: "outlined",
        color: e.color,
        onClick: B
      }, {
        default: () => [S(e.loadMoreText)]
      }) : ((D = t.loading) == null ? void 0 : D.call(t, x)) ?? r(un, {
        indeterminate: !0,
        color: e.color
      }, null);
    }
    const {
      dimensionStyles: T
    } = ze(e);
    H(() => {
      const V = e.tag, C = e.side === "start" || e.side === "both", B = e.side === "end" || e.side === "both", x = e.mode === "intersect";
      return r(V, {
        ref: l,
        class: ["v-infinite-scroll", `v-infinite-scroll--${e.direction}`, {
          "v-infinite-scroll--start": C,
          "v-infinite-scroll--end": B
        }],
        style: T.value
      }, {
        default: () => {
          var w;
          return [r("div", {
            class: "v-infinite-scroll__side"
          }, [I("start", i.value)]), C && x && r(rr, {
            key: "start",
            side: "start",
            onIntersect: h,
            rootMargin: u.value
          }, null), (w = t.default) == null ? void 0 : w.call(t), B && x && r(rr, {
            key: "end",
            side: "end",
            onIntersect: h,
            rootMargin: u.value
          }, null), r("div", {
            class: "v-infinite-scroll__side"
          }, [I("end", o.value)])];
        }
      });
    });
  }
}), Sc = Symbol.for("vuetify:v-item-group"), cy = M({
  ...ee(),
  ...hn({
    selectedClass: "v-item--selected"
  }),
  ...ge(),
  ...be()
}, "VItemGroup"), pk = O()({
  name: "VItemGroup",
  props: cy(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      themeClasses: a
    } = we(e), {
      isSelected: l,
      select: i,
      next: o,
      prev: u,
      selected: s
    } = Ut(e, Sc);
    return () => r(e.tag, {
      class: ["v-item-group", a.value, e.class],
      style: e.style
    }, {
      default: () => {
        var c;
        return [(c = t.default) == null ? void 0 : c.call(t, {
          isSelected: l,
          select: i,
          next: o,
          prev: u,
          selected: s.value
        })];
      }
    });
  }
}), $k = O()({
  name: "VItem",
  props: yn(),
  emits: {
    "group:selected": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      isSelected: a,
      select: l,
      toggle: i,
      selectedClass: o,
      value: u,
      disabled: s
    } = bn(e, Sc);
    return () => {
      var c;
      return (c = t.default) == null ? void 0 : c.call(t, {
        isSelected: a.value,
        selectedClass: o.value,
        select: l,
        toggle: i,
        value: u.value,
        disabled: s.value
      });
    };
  }
}), Fk = Bt("v-kbd"), dy = M({
  ...ee(),
  ...He(),
  ...fu()
}, "VLayout"), Lk = O()({
  name: "VLayout",
  props: dy(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      layoutClasses: a,
      layoutStyles: l,
      getLayoutItem: i,
      items: o,
      layoutRef: u
    } = gu(e), {
      dimensionStyles: s
    } = ze(e);
    return H(() => {
      var c;
      return r("div", {
        ref: u,
        class: [a.value, e.class],
        style: [s.value, l.value, e.style]
      }, [(c = t.default) == null ? void 0 : c.call(t)]);
    }), {
      getLayoutItem: i,
      items: o
    };
  }
}), vy = M({
  position: {
    type: String,
    required: !0
  },
  size: {
    type: [Number, String],
    default: 300
  },
  modelValue: Boolean,
  ...ee(),
  ...vn()
}, "VLayoutItem"), Ok = O()({
  name: "VLayoutItem",
  props: vy(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      layoutItemStyles: a
    } = fn({
      id: e.name,
      order: b(() => parseInt(e.order, 10)),
      position: F(e, "position"),
      elementSize: F(e, "size"),
      layoutSize: F(e, "size"),
      active: F(e, "modelValue"),
      absolute: F(e, "absolute")
    });
    return () => {
      var l;
      return r("div", {
        class: ["v-layout-item", e.class],
        style: [a.value, e.style]
      }, [(l = t.default) == null ? void 0 : l.call(t)]);
    };
  }
}), fy = M({
  modelValue: Boolean,
  options: {
    type: Object,
    // For more information on types, navigate to:
    // https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
    default: () => ({
      root: void 0,
      rootMargin: void 0,
      threshold: void 0
    })
  },
  ...ee(),
  ...He(),
  ...ge(),
  ...Vt({
    transition: "fade-transition"
  })
}, "VLazy"), Rk = O()({
  name: "VLazy",
  directives: {
    intersect: Xa
  },
  props: fy(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      dimensionStyles: a
    } = ze(e), l = le(e, "modelValue");
    function i(o) {
      l.value || (l.value = o);
    }
    return H(() => $e(r(e.tag, {
      class: ["v-lazy", e.class],
      style: [a.value, e.style]
    }, {
      default: () => [l.value && r(Je, {
        transition: e.transition,
        appear: !0
      }, {
        default: () => {
          var o;
          return [(o = t.default) == null ? void 0 : o.call(t)];
        }
      })]
    }), [[dt("intersect"), {
      handler: i,
      options: e.options
    }, null]])), {};
  }
}), my = M({
  locale: String,
  fallbackLocale: String,
  messages: Object,
  rtl: {
    type: Boolean,
    default: void 0
  },
  ...ee()
}, "VLocaleProvider"), Nk = O()({
  name: "VLocaleProvider",
  props: my(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      rtlClasses: a
    } = Kd(e);
    return H(() => {
      var l;
      return r("div", {
        class: ["v-locale-provider", a.value, e.class],
        style: e.style
      }, [(l = t.default) == null ? void 0 : l.call(t)]);
    }), {};
  }
}), gy = M({
  scrollable: Boolean,
  ...ee(),
  ...He(),
  ...ge({
    tag: "main"
  })
}, "VMain"), Hk = O()({
  name: "VMain",
  props: gy(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      dimensionStyles: a
    } = ze(e), {
      mainStyles: l
    } = mu(), {
      ssrBootStyles: i
    } = mn();
    return H(() => r(e.tag, {
      class: ["v-main", {
        "v-main--scrollable": e.scrollable
      }, e.class],
      style: [l.value, i.value, a.value, e.style]
    }, {
      default: () => {
        var o, u;
        return [e.scrollable ? r("div", {
          class: "v-main__scroller"
        }, [(o = t.default) == null ? void 0 : o.call(t)]) : (u = t.default) == null ? void 0 : u.call(t)];
      }
    })), {};
  }
});
function hy(e) {
  let {
    rootEl: n,
    isSticky: t,
    layoutItemStyles: a
  } = e;
  const l = K(!1), i = K(0), o = b(() => {
    const c = typeof l.value == "boolean" ? "top" : l.value;
    return [t.value ? {
      top: "auto",
      bottom: "auto",
      height: void 0
    } : void 0, l.value ? {
      [c]: Z(i.value)
    } : {
      top: a.value.top
    }];
  });
  Ke(() => {
    X(t, (c) => {
      c ? window.addEventListener("scroll", s, {
        passive: !0
      }) : window.removeEventListener("scroll", s);
    }, {
      immediate: !0
    });
  }), nt(() => {
    window.removeEventListener("scroll", s);
  });
  let u = 0;
  function s() {
    const c = u > window.scrollY ? "up" : "down", d = n.value.getBoundingClientRect(), f = parseFloat(a.value.top ?? 0), v = window.scrollY - Math.max(0, i.value - f), m = d.height + Math.max(i.value, f) - window.scrollY - window.innerHeight, y = parseFloat(getComputedStyle(n.value).getPropertyValue("--v-body-scroll-y")) || 0;
    d.height < window.innerHeight - f ? (l.value = "top", i.value = f) : c === "up" && l.value === "bottom" || c === "down" && l.value === "top" ? (i.value = window.scrollY + d.top - y, l.value = !0) : c === "down" && m <= 0 ? (i.value = 0, l.value = "bottom") : c === "up" && v <= 0 && (y ? l.value !== "top" && (i.value = -v + y + f, l.value = "top") : (i.value = d.top + v, l.value = "top")), u = window.scrollY;
  }
  return {
    isStuck: l,
    stickyStyles: o
  };
}
const yy = 100, by = 20;
function ur(e) {
  return (e < 0 ? -1 : 1) * Math.sqrt(Math.abs(e)) * 1.41421356237;
}
function sr(e) {
  if (e.length < 2)
    return 0;
  if (e.length === 2)
    return e[1].t === e[0].t ? 0 : (e[1].d - e[0].d) / (e[1].t - e[0].t);
  let n = 0;
  for (let t = e.length - 1; t > 0; t--) {
    if (e[t].t === e[t - 1].t)
      continue;
    const a = ur(n), l = (e[t].d - e[t - 1].d) / (e[t].t - e[t - 1].t);
    n += (l - a) * Math.abs(l), t === e.length - 1 && (n *= 0.5);
  }
  return ur(n) * 1e3;
}
function ky() {
  const e = {};
  function n(l) {
    Array.from(l.changedTouches).forEach((i) => {
      (e[i.identifier] ?? (e[i.identifier] = new sd(by))).push([l.timeStamp, i]);
    });
  }
  function t(l) {
    Array.from(l.changedTouches).forEach((i) => {
      delete e[i.identifier];
    });
  }
  function a(l) {
    var c;
    const i = (c = e[l]) == null ? void 0 : c.values().reverse();
    if (!i)
      throw new Error(`No samples for touch id ${l}`);
    const o = i[0], u = [], s = [];
    for (const d of i) {
      if (o[0] - d[0] > yy) break;
      u.push({
        t: d[0],
        d: d[1].clientX
      }), s.push({
        t: d[0],
        d: d[1].clientY
      });
    }
    return {
      x: sr(u),
      y: sr(s),
      get direction() {
        const {
          x: d,
          y: f
        } = this, [v, m] = [Math.abs(d), Math.abs(f)];
        return v > m && d >= 0 ? "right" : v > m && d <= 0 ? "left" : m > v && f >= 0 ? "down" : m > v && f <= 0 ? "up" : Sy();
      }
    };
  }
  return {
    addMovement: n,
    endTouch: t,
    getVelocity: a
  };
}
function Sy() {
  throw new Error();
}
function wy(e) {
  let {
    el: n,
    isActive: t,
    isTemporary: a,
    width: l,
    touchless: i,
    position: o
  } = e;
  Ke(() => {
    window.addEventListener("touchstart", S, {
      passive: !0
    }), window.addEventListener("touchmove", I, {
      passive: !1
    }), window.addEventListener("touchend", T, {
      passive: !0
    });
  }), nt(() => {
    window.removeEventListener("touchstart", S), window.removeEventListener("touchmove", I), window.removeEventListener("touchend", T);
  });
  const u = b(() => ["left", "right"].includes(o.value)), {
    addMovement: s,
    endTouch: c,
    getVelocity: d
  } = ky();
  let f = !1;
  const v = K(!1), m = K(0), y = K(0);
  let g;
  function h(C, B) {
    return (o.value === "left" ? C : o.value === "right" ? document.documentElement.clientWidth - C : o.value === "top" ? C : o.value === "bottom" ? document.documentElement.clientHeight - C : Cn()) - (B ? l.value : 0);
  }
  function k(C) {
    let B = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
    const x = o.value === "left" ? (C - y.value) / l.value : o.value === "right" ? (document.documentElement.clientWidth - C - y.value) / l.value : o.value === "top" ? (C - y.value) / l.value : o.value === "bottom" ? (document.documentElement.clientHeight - C - y.value) / l.value : Cn();
    return B ? Math.max(0, Math.min(1, x)) : x;
  }
  function S(C) {
    if (i.value) return;
    const B = C.changedTouches[0].clientX, x = C.changedTouches[0].clientY, w = 25, A = o.value === "left" ? B < w : o.value === "right" ? B > document.documentElement.clientWidth - w : o.value === "top" ? x < w : o.value === "bottom" ? x > document.documentElement.clientHeight - w : Cn(), _ = t.value && (o.value === "left" ? B < l.value : o.value === "right" ? B > document.documentElement.clientWidth - l.value : o.value === "top" ? x < l.value : o.value === "bottom" ? x > document.documentElement.clientHeight - l.value : Cn());
    (A || _ || t.value && a.value) && (g = [B, x], y.value = h(u.value ? B : x, t.value), m.value = k(u.value ? B : x), f = y.value > -20 && y.value < 80, c(C), s(C));
  }
  function I(C) {
    const B = C.changedTouches[0].clientX, x = C.changedTouches[0].clientY;
    if (f) {
      if (!C.cancelable) {
        f = !1;
        return;
      }
      const A = Math.abs(B - g[0]), _ = Math.abs(x - g[1]);
      (u.value ? A > _ && A > 3 : _ > A && _ > 3) ? (v.value = !0, f = !1) : (u.value ? _ : A) > 3 && (f = !1);
    }
    if (!v.value) return;
    C.preventDefault(), s(C);
    const w = k(u.value ? B : x, !1);
    m.value = Math.max(0, Math.min(1, w)), w > 1 ? y.value = h(u.value ? B : x, !0) : w < 0 && (y.value = h(u.value ? B : x, !1));
  }
  function T(C) {
    if (f = !1, !v.value) return;
    s(C), v.value = !1;
    const B = d(C.changedTouches[0].identifier), x = Math.abs(B.x), w = Math.abs(B.y);
    (u.value ? x > w && x > 400 : w > x && w > 3) ? t.value = B.direction === ({
      left: "right",
      right: "left",
      top: "down",
      bottom: "up"
    }[o.value] || Cn()) : t.value = m.value > 0.5;
  }
  const V = b(() => v.value ? {
    transform: o.value === "left" ? `translateX(calc(-100% + ${m.value * l.value}px))` : o.value === "right" ? `translateX(calc(100% - ${m.value * l.value}px))` : o.value === "top" ? `translateY(calc(-100% + ${m.value * l.value}px))` : o.value === "bottom" ? `translateY(calc(100% - ${m.value * l.value}px))` : Cn(),
    transition: "none"
  } : void 0);
  return rt(v, () => {
    var x, w;
    const C = ((x = n.value) == null ? void 0 : x.style.transform) ?? null, B = ((w = n.value) == null ? void 0 : w.style.transition) ?? null;
    Ne(() => {
      var A, _, P, D;
      (_ = n.value) == null || _.style.setProperty("transform", ((A = V.value) == null ? void 0 : A.transform) || "none"), (D = n.value) == null || D.style.setProperty("transition", ((P = V.value) == null ? void 0 : P.transition) || null);
    }), tt(() => {
      var A, _;
      (A = n.value) == null || A.style.setProperty("transform", C), (_ = n.value) == null || _.style.setProperty("transition", B);
    });
  }), {
    isDragging: v,
    dragProgress: m,
    dragStyles: V
  };
}
function Cn() {
  throw new Error();
}
const xy = ["start", "end", "left", "right", "top", "bottom"], Vy = M({
  color: String,
  disableResizeWatcher: Boolean,
  disableRouteWatcher: Boolean,
  expandOnHover: Boolean,
  floating: Boolean,
  modelValue: {
    type: Boolean,
    default: null
  },
  permanent: Boolean,
  rail: {
    type: Boolean,
    default: null
  },
  railWidth: {
    type: [Number, String],
    default: 56
  },
  scrim: {
    type: [Boolean, String],
    default: !0
  },
  image: String,
  temporary: Boolean,
  persistent: Boolean,
  touchless: Boolean,
  width: {
    type: [Number, String],
    default: 256
  },
  location: {
    type: String,
    default: "start",
    validator: (e) => xy.includes(e)
  },
  sticky: Boolean,
  ...ut(),
  ...ee(),
  ...Si(),
  ...dn({
    mobile: null
  }),
  ...je(),
  ...vn(),
  ...Me(),
  ...ge({
    tag: "nav"
  }),
  ...be()
}, "VNavigationDrawer"), zk = O()({
  name: "VNavigationDrawer",
  props: Vy(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:rail": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      emit: a,
      slots: l
    } = n;
    const {
      isRtl: i
    } = We(), {
      themeClasses: o
    } = we(e), {
      borderClasses: u
    } = mt(e), {
      backgroundColorClasses: s,
      backgroundColorStyles: c
    } = Ce(F(e, "color")), {
      elevationClasses: d
    } = Xe(e), {
      displayClasses: f,
      mobile: v
    } = bt(e), {
      roundedClasses: m
    } = Le(e), y = Au(), g = le(e, "modelValue", null, (L) => !!L), {
      ssrBootStyles: h
    } = mn(), {
      scopeId: k
    } = Sn(), S = W(), I = K(!1), {
      runOpenDelay: T,
      runCloseDelay: V
    } = wi(e, (L) => {
      I.value = L;
    }), C = b(() => e.rail && e.expandOnHover && I.value ? Number(e.width) : Number(e.rail ? e.railWidth : e.width)), B = b(() => Al(e.location, i.value)), x = b(() => e.persistent), w = b(() => !e.permanent && (v.value || e.temporary)), A = b(() => e.sticky && !w.value && B.value !== "bottom");
    rt(() => e.expandOnHover && e.rail != null, () => {
      X(I, (L) => a("update:rail", !L));
    }), rt(() => !e.disableResizeWatcher, () => {
      X(w, (L) => !e.permanent && Se(() => g.value = !L));
    }), rt(() => !e.disableRouteWatcher && !!y, () => {
      X(y.currentRoute, () => w.value && (g.value = !1));
    }), X(() => e.permanent, (L) => {
      L && (g.value = !0);
    }), e.modelValue == null && !w.value && (g.value = e.permanent || !v.value);
    const {
      isDragging: _,
      dragProgress: P
    } = wy({
      el: S,
      isActive: g,
      isTemporary: w,
      width: C,
      touchless: F(e, "touchless"),
      position: B
    }), D = b(() => {
      const L = w.value ? 0 : e.rail && e.expandOnHover ? Number(e.railWidth) : C.value;
      return _.value ? L * P.value : L;
    }), $ = b(() => ["top", "bottom"].includes(e.location) ? 0 : C.value), {
      layoutItemStyles: R,
      layoutItemScrimStyles: j
    } = fn({
      id: e.name,
      order: b(() => parseInt(e.order, 10)),
      position: B,
      layoutSize: D,
      elementSize: $,
      active: b(() => g.value || _.value),
      disableTransitions: b(() => _.value),
      absolute: b(() => (
        // eslint-disable-next-line @typescript-eslint/no-use-before-define
        e.absolute || A.value && typeof q.value != "string"
      ))
    }), {
      isStuck: q,
      stickyStyles: z
    } = hy({
      rootEl: S,
      isSticky: A,
      layoutItemStyles: R
    }), p = Ce(b(() => typeof e.scrim == "string" ? e.scrim : null)), E = b(() => ({
      ..._.value ? {
        opacity: P.value * 0.2,
        transition: "none"
      } : void 0,
      ...j.value
    }));
    return De({
      VList: {
        bgColor: "transparent"
      }
    }), H(() => {
      const L = l.image || e.image;
      return r(ie, null, [r(e.tag, N({
        ref: S,
        onMouseenter: T,
        onMouseleave: V,
        class: ["v-navigation-drawer", `v-navigation-drawer--${B.value}`, {
          "v-navigation-drawer--expand-on-hover": e.expandOnHover,
          "v-navigation-drawer--floating": e.floating,
          "v-navigation-drawer--is-hovering": I.value,
          "v-navigation-drawer--rail": e.rail,
          "v-navigation-drawer--temporary": w.value,
          "v-navigation-drawer--persistent": x.value,
          "v-navigation-drawer--active": g.value,
          "v-navigation-drawer--sticky": A.value
        }, o.value, s.value, u.value, f.value, d.value, m.value, e.class],
        style: [c.value, R.value, h.value, z.value, e.style, ["top", "bottom"].includes(B.value) ? {
          height: "auto"
        } : {}]
      }, k, t), {
        default: () => {
          var G, ne, te;
          return [L && r("div", {
            key: "image",
            class: "v-navigation-drawer__img"
          }, [l.image ? r(me, {
            key: "image-defaults",
            disabled: !e.image,
            defaults: {
              VImg: {
                alt: "",
                cover: !0,
                height: "inherit",
                src: e.image
              }
            }
          }, l.image) : r(zt, {
            key: "image-img",
            alt: "",
            cover: !0,
            height: "inherit",
            src: e.image
          }, null)]), l.prepend && r("div", {
            class: "v-navigation-drawer__prepend"
          }, [(G = l.prepend) == null ? void 0 : G.call(l)]), r("div", {
            class: "v-navigation-drawer__content"
          }, [(ne = l.default) == null ? void 0 : ne.call(l)]), l.append && r("div", {
            class: "v-navigation-drawer__append"
          }, [(te = l.append) == null ? void 0 : te.call(l)])];
        }
      }), r(Ht, {
        name: "fade-transition"
      }, {
        default: () => [w.value && (_.value || g.value) && !!e.scrim && r("div", N({
          class: ["v-navigation-drawer__scrim", p.backgroundColorClasses.value],
          style: [E.value, p.backgroundColorStyles.value],
          onClick: () => {
            x.value || (g.value = !1);
          }
        }, k), null)]
      })]);
    }), {
      isStuck: q
    };
  }
}), Wk = vt({
  name: "VNoSsr",
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = vs();
    return () => {
      var l;
      return a.value && ((l = t.default) == null ? void 0 : l.call(t));
    };
  }
}), Cy = M({
  autofocus: Boolean,
  divider: String,
  focusAll: Boolean,
  label: {
    type: String,
    default: "$vuetify.input.otp"
  },
  length: {
    type: [Number, String],
    default: 6
  },
  modelValue: {
    type: [Number, String],
    default: void 0
  },
  placeholder: String,
  type: {
    type: String,
    default: "number"
  },
  ...He(),
  ...Wn(),
  ...za(va({
    variant: "outlined"
  }), ["baseColor", "bgColor", "class", "color", "disabled", "error", "loading", "rounded", "style", "theme", "variant"])
}, "VOtpInput"), jk = O()({
  name: "VOtpInput",
  props: Cy(),
  emits: {
    finish: (e) => !0,
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      emit: a,
      slots: l
    } = n;
    const {
      dimensionStyles: i
    } = ze(e), {
      isFocused: o,
      focus: u,
      blur: s
    } = Et(e), c = le(e, "modelValue", "", (x) => x == null ? [] : String(x).split(""), (x) => x.join("")), {
      t: d
    } = Te(), f = b(() => Number(e.length)), v = b(() => Array(f.value).fill(0)), m = W(-1), y = W(), g = W([]), h = b(() => g.value[m.value]);
    function k() {
      if (B(h.value.value)) {
        h.value.value = "";
        return;
      }
      const x = c.value.slice(), w = h.value.value;
      x[m.value] = w;
      let A = null;
      m.value > c.value.length ? A = c.value.length + 1 : m.value + 1 !== f.value && (A = "next"), c.value = x, A && an(y.value, A);
    }
    function S(x) {
      const w = c.value.slice(), A = m.value;
      let _ = null;
      ["ArrowLeft", "ArrowRight", "Backspace", "Delete"].includes(x.key) && (x.preventDefault(), x.key === "ArrowLeft" ? _ = "prev" : x.key === "ArrowRight" ? _ = "next" : ["Backspace", "Delete"].includes(x.key) && (w[m.value] = "", c.value = w, m.value > 0 && x.key === "Backspace" ? _ = "prev" : requestAnimationFrame(() => {
        var P;
        (P = g.value[A]) == null || P.select();
      })), requestAnimationFrame(() => {
        _ != null && an(y.value, _);
      }));
    }
    function I(x, w) {
      var _, P;
      w.preventDefault(), w.stopPropagation();
      const A = ((_ = w == null ? void 0 : w.clipboardData) == null ? void 0 : _.getData("Text").slice(0, f.value)) ?? "";
      B(A) || (c.value = A.split(""), (P = g.value) == null || P[x].blur());
    }
    function T() {
      c.value = [];
    }
    function V(x, w) {
      u(), m.value = w;
    }
    function C() {
      s(), m.value = -1;
    }
    function B(x) {
      return e.type === "number" && /[^0-9]/g.test(x);
    }
    return De({
      VField: {
        color: b(() => e.color),
        bgColor: b(() => e.color),
        baseColor: b(() => e.baseColor),
        disabled: b(() => e.disabled),
        error: b(() => e.error),
        variant: b(() => e.variant)
      }
    }, {
      scoped: !0
    }), X(c, (x) => {
      x.length === f.value && a("finish", x.join(""));
    }, {
      deep: !0
    }), X(m, (x) => {
      x < 0 || Se(() => {
        var w;
        (w = g.value[x]) == null || w.select();
      });
    }), H(() => {
      var A;
      const [x, w] = Yt(t);
      return r("div", N({
        class: ["v-otp-input", {
          "v-otp-input--divided": !!e.divider
        }, e.class],
        style: [e.style]
      }, x), [r("div", {
        ref: y,
        class: "v-otp-input__content",
        style: [i.value]
      }, [v.value.map((_, P) => r(ie, null, [e.divider && P !== 0 && r("span", {
        class: "v-otp-input__divider"
      }, [e.divider]), r(fa, {
        focused: o.value && e.focusAll || m.value === P,
        key: P
      }, {
        ...l,
        loader: void 0,
        default: () => r("input", {
          ref: (D) => g.value[P] = D,
          "aria-label": d(e.label, P + 1),
          autofocus: P === 0 && e.autofocus,
          autocomplete: "one-time-code",
          class: ["v-otp-input__field"],
          disabled: e.disabled,
          inputmode: e.type === "number" ? "numeric" : "text",
          min: e.type === "number" ? 0 : void 0,
          maxlength: "1",
          placeholder: e.placeholder,
          type: e.type === "number" ? "text" : e.type,
          value: c.value[P],
          onInput: k,
          onFocus: (D) => V(D, P),
          onBlur: C,
          onKeydown: S,
          onPaste: (D) => I(P, D)
        }, null)
      })])), r("input", N({
        class: "v-otp-input-input",
        type: "hidden"
      }, w, {
        value: c.value.join("")
      }), null), r(Ft, {
        contained: !0,
        "content-class": "v-otp-input__loader",
        "model-value": !!e.loading,
        persistent: !0
      }, {
        default: () => {
          var _;
          return [((_ = l.loader) == null ? void 0 : _.call(l)) ?? r(un, {
            color: typeof e.loading == "boolean" ? void 0 : e.loading,
            indeterminate: !0,
            size: "24",
            width: "2"
          }, null)];
        }
      }), (A = l.default) == null ? void 0 : A.call(l)])]);
    }), {
      blur: () => {
        var x;
        (x = g.value) == null || x.some((w) => w.blur());
      },
      focus: () => {
        var x;
        (x = g.value) == null || x[0].focus();
      },
      reset: T,
      isFocused: o
    };
  }
});
function Py(e) {
  return Math.floor(Math.abs(e)) * Math.sign(e);
}
const Iy = M({
  scale: {
    type: [Number, String],
    default: 0.5
  },
  ...ee()
}, "VParallax"), Yk = O()({
  name: "VParallax",
  props: Iy(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      intersectionRef: a,
      isIntersecting: l
    } = Za(), {
      resizeRef: i,
      contentRect: o
    } = wt(), {
      height: u
    } = bt(), s = W();
    Ne(() => {
      var m;
      a.value = i.value = (m = s.value) == null ? void 0 : m.$el;
    });
    let c;
    X(l, (m) => {
      m ? (c = ri(a.value), c = c === document.scrollingElement ? document : c, c.addEventListener("scroll", v, {
        passive: !0
      }), v()) : c.removeEventListener("scroll", v);
    }), nt(() => {
      c == null || c.removeEventListener("scroll", v);
    }), X(u, v), X(() => {
      var m;
      return (m = o.value) == null ? void 0 : m.height;
    }, v);
    const d = b(() => 1 - pe(+e.scale));
    let f = -1;
    function v() {
      l.value && (cancelAnimationFrame(f), f = requestAnimationFrame(() => {
        var V;
        const m = ((V = s.value) == null ? void 0 : V.$el).querySelector(".v-img__img");
        if (!m) return;
        const y = c instanceof Document ? document.documentElement.clientHeight : c.clientHeight, g = c instanceof Document ? window.scrollY : c.scrollTop, h = a.value.getBoundingClientRect().top + g, k = o.value.height, S = h + (k - y) / 2, I = Py((g - S) * d.value), T = Math.max(1, (d.value * (y - k) + k) / k);
        m.style.setProperty("transform", `translateY(${I}px) scale(${T})`);
      }));
    }
    return H(() => r(zt, {
      class: ["v-parallax", {
        "v-parallax--active": l.value
      }, e.class],
      style: e.style,
      ref: s,
      cover: !0,
      onLoadstart: v,
      onLoad: v
    }, t)), {};
  }
}), _y = M({
  ...el({
    falseIcon: "$radioOff",
    trueIcon: "$radioOn"
  })
}, "VRadio"), Gk = O()({
  name: "VRadio",
  props: _y(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return H(() => {
      const a = sn.filterProps(e);
      return r(sn, N(a, {
        class: ["v-radio", e.class],
        style: e.style,
        type: "radio"
      }), t);
    }), {};
  }
}), Ty = M({
  height: {
    type: [Number, String],
    default: "auto"
  },
  ...Ot(),
  ...Ve(gi(), ["multiple"]),
  trueIcon: {
    type: re,
    default: "$radioOn"
  },
  falseIcon: {
    type: re,
    default: "$radioOff"
  },
  type: {
    type: String,
    default: "radio"
  }
}, "VRadioGroup"), Uk = O()({
  name: "VRadioGroup",
  inheritAttrs: !1,
  props: Ty(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      slots: a
    } = n;
    const l = qe(), i = b(() => e.id || `radio-group-${l}`), o = le(e, "modelValue");
    return H(() => {
      const [u, s] = Yt(t), c = et.filterProps(e), d = sn.filterProps(e), f = a.label ? a.label({
        label: e.label,
        props: {
          for: i.value
        }
      }) : e.label;
      return r(et, N({
        class: ["v-radio-group", e.class],
        style: e.style
      }, u, c, {
        modelValue: o.value,
        "onUpdate:modelValue": (v) => o.value = v,
        id: i.value
      }), {
        ...a,
        default: (v) => {
          let {
            id: m,
            messagesId: y,
            isDisabled: g,
            isReadonly: h
          } = v;
          return r(ie, null, [f && r(sa, {
            id: m.value
          }, {
            default: () => [f]
          }), r($f, N(d, {
            id: m.value,
            "aria-describedby": y.value,
            defaultsTarget: "VRadio",
            trueIcon: e.trueIcon,
            falseIcon: e.falseIcon,
            type: e.type,
            disabled: g.value,
            readonly: h.value,
            "aria-labelledby": f ? m.value : void 0,
            multiple: !1
          }, s, {
            modelValue: o.value,
            "onUpdate:modelValue": (k) => o.value = k
          }), a)]);
        }
      });
    }), {};
  }
}), Ay = M({
  ...Wn(),
  ...Ot(),
  ...Ps(),
  strict: Boolean,
  modelValue: {
    type: Array,
    default: () => [0, 0]
  }
}, "VRangeSlider"), Kk = O()({
  name: "VRangeSlider",
  props: Ay(),
  emits: {
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0,
    end: (e) => !0,
    start: (e) => !0
  },
  setup(e, n) {
    let {
      slots: t,
      emit: a
    } = n;
    const l = W(), i = W(), o = W(), {
      rtlClasses: u
    } = We();
    function s(A) {
      if (!l.value || !i.value) return;
      const _ = Wl(A, l.value.$el, e.direction), P = Wl(A, i.value.$el, e.direction), D = Math.abs(_), $ = Math.abs(P);
      return D < $ || D === $ && _ < 0 ? l.value.$el : i.value.$el;
    }
    const c = Is(e), d = le(e, "modelValue", void 0, (A) => A != null && A.length ? A.map((_) => c.roundValue(_)) : [0, 0]), {
      activeThumbRef: f,
      hasLabels: v,
      max: m,
      min: y,
      mousePressed: g,
      onSliderMousedown: h,
      onSliderTouchstart: k,
      position: S,
      trackContainerRef: I,
      readonly: T
    } = _s({
      props: e,
      steps: c,
      onSliderStart: () => {
        a("start", d.value);
      },
      onSliderEnd: (A) => {
        var D;
        let {
          value: _
        } = A;
        const P = f.value === ((D = l.value) == null ? void 0 : D.$el) ? [_, d.value[1]] : [d.value[0], _];
        !e.strict && P[0] < P[1] && (d.value = P), a("end", d.value);
      },
      onSliderMove: (A) => {
        var $, R, j, q;
        let {
          value: _
        } = A;
        const [P, D] = d.value;
        !e.strict && P === D && P !== y.value && (f.value = _ > P ? ($ = i.value) == null ? void 0 : $.$el : (R = l.value) == null ? void 0 : R.$el, (j = f.value) == null || j.focus()), f.value === ((q = l.value) == null ? void 0 : q.$el) ? d.value = [Math.min(_, D), D] : d.value = [P, Math.max(P, _)];
      },
      getActiveThumb: s
    }), {
      isFocused: V,
      focus: C,
      blur: B
    } = Et(e), x = b(() => S(d.value[0])), w = b(() => S(d.value[1]));
    return H(() => {
      const A = et.filterProps(e), _ = !!(e.label || t.label || t.prepend);
      return r(et, N({
        class: ["v-slider", "v-range-slider", {
          "v-slider--has-labels": !!t["tick-label"] || v.value,
          "v-slider--focused": V.value,
          "v-slider--pressed": g.value,
          "v-slider--disabled": e.disabled
        }, u.value, e.class],
        style: e.style,
        ref: o
      }, A, {
        focused: V.value
      }), {
        ...t,
        prepend: _ ? (P) => {
          var D, $;
          return r(ie, null, [((D = t.label) == null ? void 0 : D.call(t, P)) ?? (e.label ? r(sa, {
            class: "v-slider__label",
            text: e.label
          }, null) : void 0), ($ = t.prepend) == null ? void 0 : $.call(t, P)]);
        } : void 0,
        default: (P) => {
          var R, j;
          let {
            id: D,
            messagesId: $
          } = P;
          return r("div", {
            class: "v-slider__container",
            onMousedown: T.value ? void 0 : h,
            onTouchstartPassive: T.value ? void 0 : k
          }, [r("input", {
            id: `${D.value}_start`,
            name: e.name || D.value,
            disabled: !!e.disabled,
            readonly: !!e.readonly,
            tabindex: "-1",
            value: d.value[0]
          }, null), r("input", {
            id: `${D.value}_stop`,
            name: e.name || D.value,
            disabled: !!e.disabled,
            readonly: !!e.readonly,
            tabindex: "-1",
            value: d.value[1]
          }, null), r(Ts, {
            ref: I,
            start: x.value,
            stop: w.value
          }, {
            "tick-label": t["tick-label"]
          }), r(jl, {
            ref: l,
            "aria-describedby": $.value,
            focused: V && f.value === ((R = l.value) == null ? void 0 : R.$el),
            modelValue: d.value[0],
            "onUpdate:modelValue": (q) => d.value = [q, d.value[1]],
            onFocus: (q) => {
              var z, p, E, L;
              C(), f.value = (z = l.value) == null ? void 0 : z.$el, d.value[0] === d.value[1] && d.value[1] === y.value && q.relatedTarget !== ((p = i.value) == null ? void 0 : p.$el) && ((E = l.value) == null || E.$el.blur(), (L = i.value) == null || L.$el.focus());
            },
            onBlur: () => {
              B(), f.value = void 0;
            },
            min: y.value,
            max: d.value[1],
            position: x.value,
            ripple: e.ripple
          }, {
            "thumb-label": t["thumb-label"]
          }), r(jl, {
            ref: i,
            "aria-describedby": $.value,
            focused: V && f.value === ((j = i.value) == null ? void 0 : j.$el),
            modelValue: d.value[1],
            "onUpdate:modelValue": (q) => d.value = [d.value[0], q],
            onFocus: (q) => {
              var z, p, E, L;
              C(), f.value = (z = i.value) == null ? void 0 : z.$el, d.value[0] === d.value[1] && d.value[0] === m.value && q.relatedTarget !== ((p = l.value) == null ? void 0 : p.$el) && ((E = i.value) == null || E.$el.blur(), (L = l.value) == null || L.$el.focus());
            },
            onBlur: () => {
              B(), f.value = void 0;
            },
            min: d.value[0],
            max: m.value,
            position: w.value,
            ripple: e.ripple
          }, {
            "thumb-label": t["thumb-label"]
          })]);
        }
      });
    }), {};
  }
}), By = M({
  name: String,
  itemAriaLabel: {
    type: String,
    default: "$vuetify.rating.ariaLabel.item"
  },
  activeColor: String,
  color: String,
  clearable: Boolean,
  disabled: Boolean,
  emptyIcon: {
    type: re,
    default: "$ratingEmpty"
  },
  fullIcon: {
    type: re,
    default: "$ratingFull"
  },
  halfIncrements: Boolean,
  hover: Boolean,
  length: {
    type: [Number, String],
    default: 5
  },
  readonly: Boolean,
  modelValue: {
    type: [Number, String],
    default: 0
  },
  itemLabels: Array,
  itemLabelPosition: {
    type: String,
    default: "top",
    validator: (e) => ["top", "bottom"].includes(e)
  },
  ripple: Boolean,
  ...ee(),
  ...Ge(),
  ...Mt(),
  ...ge(),
  ...be()
}, "VRating"), qk = O()({
  name: "VRating",
  props: By(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      t: a
    } = Te(), {
      themeClasses: l
    } = we(e), i = le(e, "modelValue"), o = b(() => pe(parseFloat(i.value), 0, +e.length)), u = b(() => ct(Number(e.length), 1)), s = b(() => u.value.flatMap((g) => e.halfIncrements ? [g - 0.5, g] : [g])), c = K(-1), d = b(() => s.value.map((g) => {
      const h = e.hover && c.value > -1, k = o.value >= g, S = c.value >= g, T = (h ? S : k) ? e.fullIcon : e.emptyIcon, V = e.activeColor ?? e.color, C = k || S ? V : e.color;
      return {
        isFilled: k,
        isHovered: S,
        icon: T,
        color: C
      };
    })), f = b(() => [0, ...s.value].map((g) => {
      function h() {
        c.value = g;
      }
      function k() {
        c.value = -1;
      }
      function S() {
        e.disabled || e.readonly || (i.value = o.value === g && e.clearable ? 0 : g);
      }
      return {
        onMouseenter: e.hover ? h : void 0,
        onMouseleave: e.hover ? k : void 0,
        onClick: S
      };
    })), v = b(() => e.name ?? `v-rating-${qe()}`);
    function m(g) {
      var x, w;
      let {
        value: h,
        index: k,
        showStar: S = !0
      } = g;
      const {
        onMouseenter: I,
        onMouseleave: T,
        onClick: V
      } = f.value[k + 1], C = `${v.value}-${String(h).replace(".", "-")}`, B = {
        color: (x = d.value[k]) == null ? void 0 : x.color,
        density: e.density,
        disabled: e.disabled,
        icon: (w = d.value[k]) == null ? void 0 : w.icon,
        ripple: e.ripple,
        size: e.size,
        variant: "plain"
      };
      return r(ie, null, [r("label", {
        for: C,
        class: {
          "v-rating__item--half": e.halfIncrements && h % 1 > 0,
          "v-rating__item--full": e.halfIncrements && h % 1 === 0
        },
        onMouseenter: I,
        onMouseleave: T,
        onClick: V
      }, [r("span", {
        class: "v-rating__hidden"
      }, [a(e.itemAriaLabel, h, e.length)]), S ? t.item ? t.item({
        ...d.value[k],
        props: B,
        value: h,
        index: k,
        rating: o.value
      }) : r(he, N({
        "aria-label": a(e.itemAriaLabel, h, e.length)
      }, B), null) : void 0]), r("input", {
        class: "v-rating__hidden",
        name: v.value,
        id: C,
        type: "radio",
        value: h,
        checked: o.value === h,
        tabindex: -1,
        readonly: e.readonly,
        disabled: e.disabled
      }, null)]);
    }
    function y(g) {
      return t["item-label"] ? t["item-label"](g) : g.label ? r("span", null, [g.label]) : r("span", null, [Pt(" ")]);
    }
    return H(() => {
      var h;
      const g = !!((h = e.itemLabels) != null && h.length) || t["item-label"];
      return r(e.tag, {
        class: ["v-rating", {
          "v-rating--hover": e.hover,
          "v-rating--readonly": e.readonly
        }, l.value, e.class],
        style: e.style
      }, {
        default: () => [r(m, {
          value: 0,
          index: -1,
          showStar: !1
        }, null), u.value.map((k, S) => {
          var I, T;
          return r("div", {
            class: "v-rating__wrapper"
          }, [g && e.itemLabelPosition === "top" ? y({
            value: k,
            index: S,
            label: (I = e.itemLabels) == null ? void 0 : I[S]
          }) : void 0, r("div", {
            class: "v-rating__item"
          }, [e.halfIncrements ? r(ie, null, [r(m, {
            value: k - 0.5,
            index: S * 2
          }, null), r(m, {
            value: k,
            index: S * 2 + 1
          }, null)]) : r(m, {
            value: k,
            index: S
          }, null)]), g && e.itemLabelPosition === "bottom" ? y({
            value: k,
            index: S,
            label: (T = e.itemLabels) == null ? void 0 : T[S]
          }) : void 0]);
        })]
      });
    }), {};
  }
}), Dy = {
  actions: "button@2",
  article: "heading, paragraph",
  avatar: "avatar",
  button: "button",
  card: "image, heading",
  "card-avatar": "image, list-item-avatar",
  chip: "chip",
  "date-picker": "list-item, heading, divider, date-picker-options, date-picker-days, actions",
  "date-picker-options": "text, avatar@2",
  "date-picker-days": "avatar@28",
  divider: "divider",
  heading: "heading",
  image: "image",
  "list-item": "text",
  "list-item-avatar": "avatar, text",
  "list-item-two-line": "sentences",
  "list-item-avatar-two-line": "avatar, sentences",
  "list-item-three-line": "paragraph",
  "list-item-avatar-three-line": "avatar, paragraph",
  ossein: "ossein",
  paragraph: "text@3",
  sentences: "text@2",
  subtitle: "text",
  table: "table-heading, table-thead, table-tbody, table-tfoot",
  "table-heading": "chip, text",
  "table-thead": "heading@6",
  "table-tbody": "table-row-divider@6",
  "table-row-divider": "table-row, divider",
  "table-row": "text@6",
  "table-tfoot": "text@2, avatar@2",
  text: "text"
};
function My(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
  return r("div", {
    class: ["v-skeleton-loader__bone", `v-skeleton-loader__${e}`]
  }, [n]);
}
function cr(e) {
  const [n, t] = e.split("@");
  return Array.from({
    length: t
  }).map(() => fl(n));
}
function fl(e) {
  let n = [];
  if (!e) return n;
  const t = Dy[e];
  if (e !== t) {
    if (e.includes(",")) return dr(e);
    if (e.includes("@")) return cr(e);
    t.includes(",") ? n = dr(t) : t.includes("@") ? n = cr(t) : t && n.push(fl(t));
  }
  return [My(e, n)];
}
function dr(e) {
  return e.replace(/\s/g, "").split(",").map(fl);
}
const Ey = M({
  boilerplate: Boolean,
  color: String,
  loading: Boolean,
  loadingText: {
    type: String,
    default: "$vuetify.loading"
  },
  type: {
    type: [String, Array],
    default: "ossein"
  },
  ...He(),
  ...je(),
  ...be()
}, "VSkeletonLoader"), Xk = O()({
  name: "VSkeletonLoader",
  props: Ey(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: l
    } = Ce(F(e, "color")), {
      dimensionStyles: i
    } = ze(e), {
      elevationClasses: o
    } = Xe(e), {
      themeClasses: u
    } = we(e), {
      t: s
    } = Te(), c = b(() => fl(Be(e.type).join(",")));
    return H(() => {
      var v;
      const d = !t.default || e.loading, f = e.boilerplate || !d ? {} : {
        ariaLive: "polite",
        ariaLabel: s(e.loadingText),
        role: "alert"
      };
      return r("div", N({
        class: ["v-skeleton-loader", {
          "v-skeleton-loader--boilerplate": e.boilerplate
        }, u.value, a.value, o.value],
        style: [l.value, d ? i.value : {}]
      }, f), [d ? c.value : (v = t.default) == null ? void 0 : v.call(t)]);
    }), {};
  }
}), Zk = O()({
  name: "VSlideGroupItem",
  props: yn(),
  emits: {
    "group:selected": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = bn(e, Gu);
    return () => {
      var l;
      return (l = t.default) == null ? void 0 : l.call(t, {
        isSelected: a.isSelected.value,
        select: a.select,
        toggle: a.toggle,
        selectedClass: a.selectedClass.value
      });
    };
  }
});
function py(e) {
  const n = K(e());
  let t = -1;
  function a() {
    clearInterval(t);
  }
  function l() {
    a(), Se(() => n.value = e());
  }
  function i(o) {
    const u = o ? getComputedStyle(o) : {
      transitionDuration: 0.2
    }, s = parseFloat(u.transitionDuration) * 1e3 || 200;
    if (a(), n.value <= 0) return;
    const c = performance.now();
    t = window.setInterval(() => {
      const d = performance.now() - c + s;
      n.value = Math.max(e() - d, 0), n.value <= 0 && a();
    }, s);
  }
  return tt(a), {
    clear: a,
    time: n,
    start: i,
    reset: l
  };
}
const wc = M({
  multiLine: Boolean,
  text: String,
  timer: [Boolean, String],
  timeout: {
    type: [Number, String],
    default: 5e3
  },
  vertical: Boolean,
  ...Lt({
    location: "bottom"
  }),
  ...Nn(),
  ...Me(),
  ...kt(),
  ...be(),
  ...Ve(da({
    transition: "v-snackbar-transition"
  }), ["persistent", "noClickAnimation", "scrim", "scrollStrategy"])
}, "VSnackbar"), vr = O()({
  name: "VSnackbar",
  props: wc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = le(e, "modelValue"), {
      positionClasses: l
    } = Hn(e), {
      scopeId: i
    } = Sn(), {
      themeClasses: o
    } = we(e), {
      colorClasses: u,
      colorStyles: s,
      variantClasses: c
    } = gn(e), {
      roundedClasses: d
    } = Le(e), f = py(() => Number(e.timeout)), v = W(), m = W(), y = K(!1), g = K(0), h = W(), k = ye(Jn, void 0);
    rt(() => !!k, () => {
      const _ = mu();
      Ne(() => {
        h.value = _.mainStyles.value;
      });
    }), X(a, I), X(() => e.timeout, I), Ke(() => {
      a.value && I();
    });
    let S = -1;
    function I() {
      f.reset(), window.clearTimeout(S);
      const _ = Number(e.timeout);
      if (!a.value || _ === -1) return;
      const P = Jl(m.value);
      f.start(P), S = window.setTimeout(() => {
        a.value = !1;
      }, _);
    }
    function T() {
      f.reset(), window.clearTimeout(S);
    }
    function V() {
      y.value = !0, T();
    }
    function C() {
      y.value = !1, I();
    }
    function B(_) {
      g.value = _.touches[0].clientY;
    }
    function x(_) {
      Math.abs(g.value - _.changedTouches[0].clientY) > 50 && (a.value = !1);
    }
    function w() {
      y.value && C();
    }
    const A = b(() => e.location.split(" ").reduce((_, P) => (_[`v-snackbar--${P}`] = !0, _), {}));
    return H(() => {
      const _ = Ft.filterProps(e), P = !!(t.default || t.text || e.text);
      return r(Ft, N({
        ref: v,
        class: ["v-snackbar", {
          "v-snackbar--active": a.value,
          "v-snackbar--multi-line": e.multiLine && !e.vertical,
          "v-snackbar--timer": !!e.timer,
          "v-snackbar--vertical": e.vertical
        }, A.value, l.value, e.class],
        style: [h.value, e.style]
      }, _, {
        modelValue: a.value,
        "onUpdate:modelValue": (D) => a.value = D,
        contentProps: N({
          class: ["v-snackbar__wrapper", o.value, u.value, d.value, c.value],
          style: [s.value],
          onPointerenter: V,
          onPointerleave: C
        }, _.contentProps),
        persistent: !0,
        noClickAnimation: !0,
        scrim: !1,
        scrollStrategy: "none",
        _disableGlobalStack: !0,
        onTouchstartPassive: B,
        onTouchend: x,
        onAfterLeave: w
      }, i), {
        default: () => {
          var D, $;
          return [Gt(!1, "v-snackbar"), e.timer && !y.value && r("div", {
            key: "timer",
            class: "v-snackbar__timer"
          }, [r(mi, {
            ref: m,
            color: typeof e.timer == "string" ? e.timer : "info",
            max: e.timeout,
            "model-value": f.time.value
          }, null)]), P && r("div", {
            key: "content",
            class: "v-snackbar__content",
            role: "status",
            "aria-live": "polite"
          }, [((D = t.text) == null ? void 0 : D.call(t)) ?? e.text, ($ = t.default) == null ? void 0 : $.call(t)]), t.actions && r(me, {
            defaults: {
              VBtn: {
                variant: "text",
                ripple: !1,
                slim: !0
              }
            }
          }, {
            default: () => [r("div", {
              class: "v-snackbar__actions"
            }, [t.actions({
              isActive: a
            })])]
          })];
        },
        activator: t.activator
      });
    }), gt({}, v);
  }
}), xc = M({
  autoDraw: Boolean,
  autoDrawDuration: [Number, String],
  autoDrawEasing: {
    type: String,
    default: "ease"
  },
  color: String,
  gradient: {
    type: Array,
    default: () => []
  },
  gradientDirection: {
    type: String,
    validator: (e) => ["top", "bottom", "left", "right"].includes(e),
    default: "top"
  },
  height: {
    type: [String, Number],
    default: 75
  },
  labels: {
    type: Array,
    default: () => []
  },
  labelSize: {
    type: [Number, String],
    default: 7
  },
  lineWidth: {
    type: [String, Number],
    default: 4
  },
  id: String,
  itemValue: {
    type: String,
    default: "value"
  },
  modelValue: {
    type: Array,
    default: () => []
  },
  min: [String, Number],
  max: [String, Number],
  padding: {
    type: [String, Number],
    default: 8
  },
  showLabels: Boolean,
  smooth: Boolean,
  width: {
    type: [Number, String],
    default: 300
  }
}, "Line"), Vc = M({
  autoLineWidth: Boolean,
  ...xc()
}, "VBarline"), fr = O()({
  name: "VBarline",
  props: Vc(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = qe(), l = b(() => e.id || `barline-${a}`), i = b(() => Number(e.autoDrawDuration) || 500), o = b(() => !!(e.showLabels || e.labels.length > 0 || t != null && t.label)), u = b(() => parseFloat(e.lineWidth) || 4), s = b(() => Math.max(e.modelValue.length * u.value, Number(e.width))), c = b(() => ({
      minX: 0,
      maxX: s.value,
      minY: 0,
      maxY: parseInt(e.height, 10)
    })), d = b(() => e.modelValue.map((g) => Re(g, e.itemValue, g)));
    function f(g, h) {
      const {
        minX: k,
        maxX: S,
        minY: I,
        maxY: T
      } = h, V = g.length;
      let C = e.max != null ? Number(e.max) : Math.max(...g), B = e.min != null ? Number(e.min) : Math.min(...g);
      B > 0 && e.min == null && (B = 0), C < 0 && e.max == null && (C = 0);
      const x = S / V, w = (T - I) / (C - B || 1), A = T - Math.abs(B * w);
      return g.map((_, P) => {
        const D = Math.abs(w * _);
        return {
          x: k + P * x,
          y: A - D + +(_ < 0) * D,
          height: D,
          value: _
        };
      });
    }
    const v = b(() => {
      const g = [], h = f(d.value, c.value), k = h.length;
      for (let S = 0; g.length < k; S++) {
        const I = h[S];
        let T = e.labels[S];
        T || (T = typeof I == "object" ? I.value : I), g.push({
          x: I.x,
          value: String(T)
        });
      }
      return g;
    }), m = b(() => f(d.value, c.value)), y = b(() => (Math.abs(m.value[0].x - m.value[1].x) - u.value) / 2);
    H(() => {
      const g = e.gradient.slice().length ? e.gradient.slice().reverse() : [""];
      return r("svg", {
        display: "block"
      }, [r("defs", null, [r("linearGradient", {
        id: l.value,
        gradientUnits: "userSpaceOnUse",
        x1: e.gradientDirection === "left" ? "100%" : "0",
        y1: e.gradientDirection === "top" ? "100%" : "0",
        x2: e.gradientDirection === "right" ? "100%" : "0",
        y2: e.gradientDirection === "bottom" ? "100%" : "0"
      }, [g.map((h, k) => r("stop", {
        offset: k / Math.max(g.length - 1, 1),
        "stop-color": h || "currentColor"
      }, null))])]), r("clipPath", {
        id: `${l.value}-clip`
      }, [m.value.map((h) => r("rect", {
        x: h.x + y.value,
        y: h.y,
        width: u.value,
        height: h.height,
        rx: typeof e.smooth == "number" ? e.smooth : e.smooth ? 2 : 0,
        ry: typeof e.smooth == "number" ? e.smooth : e.smooth ? 2 : 0
      }, [e.autoDraw && r(ie, null, [r("animate", {
        attributeName: "y",
        from: h.y + h.height,
        to: h.y,
        dur: `${i.value}ms`,
        fill: "freeze"
      }, null), r("animate", {
        attributeName: "height",
        from: "0",
        to: h.height,
        dur: `${i.value}ms`,
        fill: "freeze"
      }, null)])]))]), o.value && r("g", {
        key: "labels",
        style: {
          textAnchor: "middle",
          dominantBaseline: "mathematical",
          fill: "currentColor"
        }
      }, [v.value.map((h, k) => {
        var S;
        return r("text", {
          x: h.x + y.value + u.value / 2,
          y: parseInt(e.height, 10) - 2 + (parseInt(e.labelSize, 10) || 7 * 0.75),
          "font-size": Number(e.labelSize) || 7
        }, [((S = t.label) == null ? void 0 : S.call(t, {
          index: k,
          value: h.value
        })) ?? h.value]);
      })]), r("g", {
        "clip-path": `url(#${l.value}-clip)`,
        fill: `url(#${l.value})`
      }, [r("rect", {
        x: 0,
        y: 0,
        width: Math.max(e.modelValue.length * u.value, Number(e.width)),
        height: e.height
      }, null)])]);
    });
  }
});
function $y(e, n) {
  let t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1, a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 75;
  if (e.length === 0) return "";
  const l = e.shift(), i = e[e.length - 1];
  return (t ? `M${l.x} ${a - l.x + 2} L${l.x} ${l.y}` : `M${l.x} ${l.y}`) + e.map((o, u) => {
    const s = e[u + 1], c = e[u - 1] || l, d = s && Fy(s, o, c);
    if (!s || d)
      return `L${o.x} ${o.y}`;
    const f = Math.min(mr(c, o), mr(s, o)), m = f / 2 < n ? f / 2 : n, y = gr(c, o, m), g = gr(s, o, m);
    return `L${y.x} ${y.y}S${o.x} ${o.y} ${g.x} ${g.y}`;
  }).join("") + (t ? `L${i.x} ${a - l.x + 2} Z` : "");
}
function xa(e) {
  return parseInt(e, 10);
}
function Fy(e, n, t) {
  return xa(e.x + t.x) === xa(2 * n.x) && xa(e.y + t.y) === xa(2 * n.y);
}
function mr(e, n) {
  return Math.sqrt(Math.pow(n.x - e.x, 2) + Math.pow(n.y - e.y, 2));
}
function gr(e, n, t) {
  const a = {
    x: e.x - n.x,
    y: e.y - n.y
  }, l = Math.sqrt(a.x * a.x + a.y * a.y), i = {
    x: a.x / l,
    y: a.y / l
  };
  return {
    x: n.x + i.x * t,
    y: n.y + i.y * t
  };
}
const Cc = M({
  fill: Boolean,
  ...xc()
}, "VTrendline"), hr = O()({
  name: "VTrendline",
  props: Cc(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = qe(), l = b(() => e.id || `trendline-${a}`), i = b(() => Number(e.autoDrawDuration) || (e.fill ? 500 : 2e3)), o = W(0), u = W(null);
    function s(h, k) {
      const {
        minX: S,
        maxX: I,
        minY: T,
        maxY: V
      } = k, C = h.length, B = e.max != null ? Number(e.max) : Math.max(...h), x = e.min != null ? Number(e.min) : Math.min(...h), w = (I - S) / (C - 1), A = (V - T) / (B - x || 1);
      return h.map((_, P) => ({
        x: S + P * w,
        y: V - (_ - x) * A,
        value: _
      }));
    }
    const c = b(() => !!(e.showLabels || e.labels.length > 0 || t != null && t.label)), d = b(() => parseFloat(e.lineWidth) || 4), f = b(() => Number(e.width)), v = b(() => {
      const h = Number(e.padding);
      return {
        minX: h,
        maxX: f.value - h,
        minY: h,
        maxY: parseInt(e.height, 10) - h
      };
    }), m = b(() => e.modelValue.map((h) => Re(h, e.itemValue, h))), y = b(() => {
      const h = [], k = s(m.value, v.value), S = k.length;
      for (let I = 0; h.length < S; I++) {
        const T = k[I];
        let V = e.labels[I];
        V || (V = typeof T == "object" ? T.value : T), h.push({
          x: T.x,
          value: String(V)
        });
      }
      return h;
    });
    X(() => e.modelValue, async () => {
      if (await Se(), !e.autoDraw || !u.value) return;
      const h = u.value, k = h.getTotalLength();
      e.fill ? (h.style.transformOrigin = "bottom center", h.style.transition = "none", h.style.transform = "scaleY(0)", h.getBoundingClientRect(), h.style.transition = `transform ${i.value}ms ${e.autoDrawEasing}`, h.style.transform = "scaleY(1)") : (h.style.strokeDasharray = `${k}`, h.style.strokeDashoffset = `${k}`, h.getBoundingClientRect(), h.style.transition = `stroke-dashoffset ${i.value}ms ${e.autoDrawEasing}`, h.style.strokeDashoffset = "0"), o.value = k;
    }, {
      immediate: !0
    });
    function g(h) {
      return $y(s(m.value, v.value), e.smooth ? 8 : Number(e.smooth), h, parseInt(e.height, 10));
    }
    H(() => {
      var k;
      const h = e.gradient.slice().length ? e.gradient.slice().reverse() : [""];
      return r("svg", {
        display: "block",
        "stroke-width": parseFloat(e.lineWidth) ?? 4
      }, [r("defs", null, [r("linearGradient", {
        id: l.value,
        gradientUnits: "userSpaceOnUse",
        x1: e.gradientDirection === "left" ? "100%" : "0",
        y1: e.gradientDirection === "top" ? "100%" : "0",
        x2: e.gradientDirection === "right" ? "100%" : "0",
        y2: e.gradientDirection === "bottom" ? "100%" : "0"
      }, [h.map((S, I) => r("stop", {
        offset: I / Math.max(h.length - 1, 1),
        "stop-color": S || "currentColor"
      }, null))])]), c.value && r("g", {
        key: "labels",
        style: {
          textAnchor: "middle",
          dominantBaseline: "mathematical",
          fill: "currentColor"
        }
      }, [y.value.map((S, I) => {
        var T;
        return r("text", {
          x: S.x + d.value / 2 + d.value / 2,
          y: parseInt(e.height, 10) - 4 + (parseInt(e.labelSize, 10) || 7 * 0.75),
          "font-size": Number(e.labelSize) || 7
        }, [((T = t.label) == null ? void 0 : T.call(t, {
          index: I,
          value: S.value
        })) ?? S.value]);
      })]), r("path", {
        ref: u,
        d: g(e.fill),
        fill: e.fill ? `url(#${l.value})` : "none",
        stroke: e.fill ? "none" : `url(#${l.value})`
      }, null), e.fill && r("path", {
        d: g(!1),
        fill: "none",
        stroke: e.color ?? ((k = e.gradient) == null ? void 0 : k[0])
      }, null)]);
    });
  }
}), Ly = M({
  type: {
    type: String,
    default: "trend"
  },
  ...Vc(),
  ...Cc()
}, "VSparkline"), Qk = O()({
  name: "VSparkline",
  props: Ly(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      textColorClasses: a,
      textColorStyles: l
    } = Ue(F(e, "color")), i = b(() => !!(e.showLabels || e.labels.length > 0 || t != null && t.label)), o = b(() => {
      let u = parseInt(e.height, 10);
      return i.value && (u += parseInt(e.labelSize, 10) * 1.5), u;
    });
    H(() => {
      const u = e.type === "trend" ? hr : fr, s = e.type === "trend" ? hr.filterProps(e) : fr.filterProps(e);
      return r(u, N({
        key: e.type,
        class: a.value,
        style: l.value,
        viewBox: `0 0 ${e.width} ${parseInt(o.value, 10)}`
      }, s), t);
    });
  }
}), Oy = M({
  ...ee(),
  ...gs({
    offset: 8,
    minWidth: 0,
    openDelay: 0,
    closeDelay: 100,
    location: "top center",
    transition: "scale-transition"
  })
}, "VSpeedDial"), Jk = O()({
  name: "VSpeedDial",
  props: Oy(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = le(e, "modelValue"), l = W(), i = b(() => {
      var c;
      const [u, s = "center"] = ((c = e.location) == null ? void 0 : c.split(" ")) ?? [];
      return `${u} ${s}`;
    }), o = b(() => ({
      [`v-speed-dial__content--${i.value.replace(" ", "-")}`]: !0
    }));
    return H(() => {
      const u = Mn.filterProps(e);
      return r(Mn, N(u, {
        modelValue: a.value,
        "onUpdate:modelValue": (s) => a.value = s,
        class: e.class,
        style: e.style,
        contentClass: ["v-speed-dial__content", o.value, e.contentClass],
        location: i.value,
        ref: l,
        transition: "fade-transition"
      }), {
        ...t,
        default: (s) => r(me, {
          defaults: {
            VBtn: {
              size: "small"
            }
          }
        }, {
          default: () => [r(Je, {
            appear: !0,
            group: !0,
            transition: e.transition
          }, {
            default: () => {
              var c;
              return [(c = t.default) == null ? void 0 : c.call(t, s)];
            }
          })]
        })
      });
    }), {};
  }
}), Yi = Symbol.for("vuetify:v-stepper"), Gi = M({
  color: String,
  disabled: {
    type: [Boolean, String],
    default: !1
  },
  prevText: {
    type: String,
    default: "$vuetify.stepper.prev"
  },
  nextText: {
    type: String,
    default: "$vuetify.stepper.next"
  }
}, "VStepperActions"), Gl = O()({
  name: "VStepperActions",
  props: Gi(),
  emits: {
    "click:prev": () => !0,
    "click:next": () => !0
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    const {
      t: l
    } = Te();
    function i() {
      t("click:prev");
    }
    function o() {
      t("click:next");
    }
    return H(() => {
      const u = {
        onClick: i
      }, s = {
        onClick: o
      };
      return r("div", {
        class: "v-stepper-actions"
      }, [r(me, {
        defaults: {
          VBtn: {
            disabled: ["prev", !0].includes(e.disabled),
            text: l(e.prevText),
            variant: "text"
          }
        }
      }, {
        default: () => {
          var c;
          return [((c = a.prev) == null ? void 0 : c.call(a, {
            props: u
          })) ?? r(he, u, null)];
        }
      }), r(me, {
        defaults: {
          VBtn: {
            color: e.color,
            disabled: ["next", !0].includes(e.disabled),
            text: l(e.nextText),
            variant: "tonal"
          }
        }
      }, {
        default: () => {
          var c;
          return [((c = a.next) == null ? void 0 : c.call(a, {
            props: s
          })) ?? r(he, s, null)];
        }
      })]);
    }), {};
  }
}), Ry = Bt("v-stepper-header"), Pc = M({
  color: String,
  title: String,
  subtitle: String,
  complete: Boolean,
  completeIcon: {
    type: String,
    default: "$complete"
  },
  editable: Boolean,
  editIcon: {
    type: String,
    default: "$edit"
  },
  error: Boolean,
  errorIcon: {
    type: String,
    default: "$error"
  },
  icon: String,
  ripple: {
    type: [Boolean, Object],
    default: !0
  },
  rules: {
    type: Array,
    default: () => []
  }
}, "StepperItem"), Ny = M({
  ...Pc(),
  ...yn()
}, "VStepperItem"), Hy = O()({
  name: "VStepperItem",
  directives: {
    Ripple: Kt
  },
  props: Ny(),
  emits: {
    "group:selected": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = bn(e, Yi, !0), l = b(() => (a == null ? void 0 : a.value.value) ?? e.value), i = b(() => e.rules.every((v) => v() === !0)), o = b(() => !e.disabled && e.editable), u = b(() => !e.disabled && e.editable), s = b(() => e.error || !i.value), c = b(() => e.complete || e.rules.length > 0 && i.value), d = b(() => s.value ? e.errorIcon : c.value ? e.completeIcon : a.isSelected.value && e.editable ? e.editIcon : e.icon), f = b(() => ({
      canEdit: u.value,
      hasError: s.value,
      hasCompleted: c.value,
      title: e.title,
      subtitle: e.subtitle,
      step: l.value,
      value: e.value
    }));
    return H(() => {
      var h, k, S;
      const v = (!a || a.isSelected.value || c.value || u.value) && !s.value && !e.disabled, m = !!(e.title != null || t.title), y = !!(e.subtitle != null || t.subtitle);
      function g() {
        a == null || a.toggle();
      }
      return $e(r("button", {
        class: ["v-stepper-item", {
          "v-stepper-item--complete": c.value,
          "v-stepper-item--disabled": e.disabled,
          "v-stepper-item--error": s.value
        }, a == null ? void 0 : a.selectedClass.value],
        disabled: !e.editable,
        onClick: g
      }, [o.value && Gt(!0, "v-stepper-item"), r(yt, {
        key: "stepper-avatar",
        class: "v-stepper-item__avatar",
        color: v ? e.color : void 0,
        size: 24
      }, {
        default: () => {
          var I;
          return [((I = t.icon) == null ? void 0 : I.call(t, f.value)) ?? (d.value ? r(ke, {
            icon: d.value
          }, null) : l.value)];
        }
      }), r("div", {
        class: "v-stepper-item__content"
      }, [m && r("div", {
        key: "title",
        class: "v-stepper-item__title"
      }, [((h = t.title) == null ? void 0 : h.call(t, f.value)) ?? e.title]), y && r("div", {
        key: "subtitle",
        class: "v-stepper-item__subtitle"
      }, [((k = t.subtitle) == null ? void 0 : k.call(t, f.value)) ?? e.subtitle]), (S = t.default) == null ? void 0 : S.call(t, f.value)])]), [[dt("ripple"), e.ripple && e.editable, null]]);
    }), {};
  }
}), zy = M({
  ...Ve(tl(), ["continuous", "nextIcon", "prevIcon", "showArrows", "touch", "mandatory"])
}, "VStepperWindow"), Wy = O()({
  name: "VStepperWindow",
  props: zy(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = ye(Yi, null), l = le(e, "modelValue"), i = b({
      get() {
        var o;
        return l.value != null || !a ? l.value : (o = a.items.value.find((u) => a.selected.value.includes(u.id))) == null ? void 0 : o.value;
      },
      set(o) {
        l.value = o;
      }
    });
    return H(() => {
      const o = En.filterProps(e);
      return r(En, N({
        _as: "VStepperWindow"
      }, o, {
        modelValue: i.value,
        "onUpdate:modelValue": (u) => i.value = u,
        class: ["v-stepper-window", e.class],
        style: e.style,
        mandatory: !1,
        touch: !1
      }), t);
    }), {};
  }
}), jy = M({
  ...nl()
}, "VStepperWindowItem"), Yy = O()({
  name: "VStepperWindowItem",
  props: jy(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return H(() => {
      const a = pn.filterProps(e);
      return r(pn, N({
        _as: "VStepperWindowItem"
      }, a, {
        class: ["v-stepper-window-item", e.class],
        style: e.style
      }), t);
    }), {};
  }
}), Ic = M({
  altLabels: Boolean,
  bgColor: String,
  completeIcon: String,
  editIcon: String,
  editable: Boolean,
  errorIcon: String,
  hideActions: Boolean,
  items: {
    type: Array,
    default: () => []
  },
  itemTitle: {
    type: String,
    default: "title"
  },
  itemValue: {
    type: String,
    default: "value"
  },
  nonLinear: Boolean,
  flat: Boolean,
  ...dn()
}, "Stepper"), Gy = M({
  ...Ic(),
  ...hn({
    mandatory: "force",
    selectedClass: "v-stepper-item--selected"
  }),
  ...al(),
  ...za(Gi(), ["prevText", "nextText"])
}, "VStepper"), eS = O()({
  name: "VStepper",
  props: Gy(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      items: a,
      next: l,
      prev: i,
      selected: o
    } = Ut(e, Yi), {
      displayClasses: u,
      mobile: s
    } = bt(e), {
      completeIcon: c,
      editIcon: d,
      errorIcon: f,
      color: v,
      editable: m,
      prevText: y,
      nextText: g
    } = Wt(e), h = b(() => e.items.map((I, T) => {
      const V = Re(I, e.itemTitle, I), C = Re(I, e.itemValue, T + 1);
      return {
        title: V,
        value: C,
        raw: I
      };
    })), k = b(() => a.value.findIndex((I) => o.value.includes(I.id))), S = b(() => e.disabled ? e.disabled : k.value === 0 ? "prev" : k.value === a.value.length - 1 ? "next" : !1);
    return De({
      VStepperItem: {
        editable: m,
        errorIcon: f,
        completeIcon: c,
        editIcon: d,
        prevText: y,
        nextText: g
      },
      VStepperActions: {
        color: v,
        disabled: S,
        prevText: y,
        nextText: g
      }
    }), H(() => {
      const I = cn.filterProps(e), T = !!(t.header || e.items.length), V = e.items.length > 0, C = !e.hideActions && !!(V || t.actions);
      return r(cn, N(I, {
        color: e.bgColor,
        class: ["v-stepper", {
          "v-stepper--alt-labels": e.altLabels,
          "v-stepper--flat": e.flat,
          "v-stepper--non-linear": e.nonLinear,
          "v-stepper--mobile": s.value
        }, u.value, e.class],
        style: e.style
      }), {
        default: () => {
          var B, x;
          return [T && r(Ry, {
            key: "stepper-header"
          }, {
            default: () => [h.value.map((w, A) => {
              let {
                raw: _,
                ...P
              } = w;
              return r(ie, null, [!!A && r(Nt, null, null), r(Hy, P, {
                default: t[`header-item.${P.value}`] ?? t.header,
                icon: t.icon,
                title: t.title,
                subtitle: t.subtitle
              })]);
            })]
          }), V && r(Wy, {
            key: "stepper-window"
          }, {
            default: () => [h.value.map((w) => r(Yy, {
              value: w.value
            }, {
              default: () => {
                var A, _;
                return ((A = t[`item.${w.value}`]) == null ? void 0 : A.call(t, w)) ?? ((_ = t.item) == null ? void 0 : _.call(t, w));
              }
            }))]
          }), (B = t.default) == null ? void 0 : B.call(t, {
            prev: i,
            next: l
          }), C && (((x = t.actions) == null ? void 0 : x.call(t, {
            next: l,
            prev: i
          })) ?? r(Gl, {
            key: "stepper-actions",
            "onClick:prev": i,
            "onClick:next": l
          }, t))];
        }
      });
    }), {
      prev: i,
      next: l
    };
  }
}), Uy = M({
  indeterminate: Boolean,
  inset: Boolean,
  flat: Boolean,
  loading: {
    type: [Boolean, String],
    default: !1
  },
  ...Ot(),
  ...el()
}, "VSwitch"), tS = O()({
  name: "VSwitch",
  inheritAttrs: !1,
  props: Uy(),
  emits: {
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0,
    "update:indeterminate": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      slots: a
    } = n;
    const l = le(e, "indeterminate"), i = le(e, "modelValue"), {
      loaderClasses: o
    } = oa(e), {
      isFocused: u,
      focus: s,
      blur: c
    } = Et(e), d = W(), f = xe && window.matchMedia("(forced-colors: active)").matches, v = b(() => typeof e.loading == "string" && e.loading !== "" ? e.loading : e.color), m = qe(), y = b(() => e.id || `switch-${m}`);
    function g() {
      l.value && (l.value = !1);
    }
    function h(k) {
      var S, I;
      k.stopPropagation(), k.preventDefault(), (I = (S = d.value) == null ? void 0 : S.input) == null || I.click();
    }
    return H(() => {
      const [k, S] = Yt(t), I = et.filterProps(e), T = sn.filterProps(e);
      return r(et, N({
        class: ["v-switch", {
          "v-switch--flat": e.flat
        }, {
          "v-switch--inset": e.inset
        }, {
          "v-switch--indeterminate": l.value
        }, o.value, e.class]
      }, k, I, {
        modelValue: i.value,
        "onUpdate:modelValue": (V) => i.value = V,
        id: y.value,
        focused: u.value,
        style: e.style
      }), {
        ...a,
        default: (V) => {
          let {
            id: C,
            messagesId: B,
            isDisabled: x,
            isReadonly: w,
            isValid: A
          } = V;
          const _ = {
            model: i,
            isValid: A
          };
          return r(sn, N({
            ref: d
          }, T, {
            modelValue: i.value,
            "onUpdate:modelValue": [(P) => i.value = P, g],
            id: C.value,
            "aria-describedby": B.value,
            type: "checkbox",
            "aria-checked": l.value ? "mixed" : void 0,
            disabled: x.value,
            readonly: w.value,
            onFocus: s,
            onBlur: c
          }, S), {
            ...a,
            default: (P) => {
              let {
                backgroundColorClasses: D,
                backgroundColorStyles: $
              } = P;
              return r("div", {
                class: ["v-switch__track", f ? void 0 : D.value],
                style: $.value,
                onClick: h
              }, [a["track-true"] && r("div", {
                key: "prepend",
                class: "v-switch__track-true"
              }, [a["track-true"](_)]), a["track-false"] && r("div", {
                key: "append",
                class: "v-switch__track-false"
              }, [a["track-false"](_)])]);
            },
            input: (P) => {
              let {
                inputNode: D,
                icon: $,
                backgroundColorClasses: R,
                backgroundColorStyles: j
              } = P;
              return r(ie, null, [D, r("div", {
                class: ["v-switch__thumb", {
                  "v-switch__thumb--filled": $ || e.loading
                }, e.inset || f ? void 0 : R.value],
                style: e.inset ? void 0 : j.value
              }, [a.thumb ? r(me, {
                defaults: {
                  VIcon: {
                    icon: $,
                    size: "x-small"
                  }
                }
              }, {
                default: () => [a.thumb({
                  ..._,
                  icon: $
                })]
              }) : r(Su, null, {
                default: () => [e.loading ? r(ra, {
                  name: "v-switch",
                  active: !0,
                  color: A.value === !1 ? void 0 : v.value
                }, {
                  default: (q) => a.loader ? a.loader(q) : r(un, {
                    active: q.isActive,
                    color: q.color,
                    indeterminate: !0,
                    size: "16",
                    width: "2"
                  }, null)
                }) : $ && r(ke, {
                  key: String($),
                  icon: $,
                  size: "x-small"
                }, null)]
              })])]);
            }
          });
        }
      });
    }), {};
  }
}), Ky = M({
  color: String,
  height: [Number, String],
  window: Boolean,
  ...ee(),
  ...je(),
  ...vn(),
  ...Me(),
  ...ge(),
  ...be()
}, "VSystemBar"), nS = O()({
  name: "VSystemBar",
  props: Ky(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      themeClasses: a
    } = we(e), {
      backgroundColorClasses: l,
      backgroundColorStyles: i
    } = Ce(F(e, "color")), {
      elevationClasses: o
    } = Xe(e), {
      roundedClasses: u
    } = Le(e), {
      ssrBootStyles: s
    } = mn(), c = b(() => e.height ?? (e.window ? 32 : 24)), {
      layoutItemStyles: d
    } = fn({
      id: e.name,
      order: b(() => parseInt(e.order, 10)),
      position: K("top"),
      layoutSize: c,
      elementSize: c,
      active: b(() => !0),
      absolute: F(e, "absolute")
    });
    return H(() => r(e.tag, {
      class: ["v-system-bar", {
        "v-system-bar--window": e.window
      }, a.value, l.value, o.value, u.value, e.class],
      style: [i.value, d.value, s.value, e.style]
    }, t)), {};
  }
}), Ui = Symbol.for("vuetify:v-tabs"), qy = M({
  fixed: Boolean,
  sliderColor: String,
  hideSlider: Boolean,
  direction: {
    type: String,
    default: "horizontal"
  },
  ...Ve(Ja({
    selectedClass: "v-tab--selected",
    variant: "text"
  }), ["active", "block", "flat", "location", "position", "symbol"])
}, "VTab"), Xy = O()({
  name: "VTab",
  props: qy(),
  setup(e, n) {
    let {
      slots: t,
      attrs: a
    } = n;
    const {
      textColorClasses: l,
      textColorStyles: i
    } = Ue(e, "sliderColor"), o = W(), u = W(), s = b(() => e.direction === "horizontal"), c = b(() => {
      var f, v;
      return ((v = (f = o.value) == null ? void 0 : f.group) == null ? void 0 : v.isSelected.value) ?? !1;
    });
    function d(f) {
      var m, y;
      let {
        value: v
      } = f;
      if (v) {
        const g = (y = (m = o.value) == null ? void 0 : m.$el.parentElement) == null ? void 0 : y.querySelector(".v-tab--selected .v-tab__slider"), h = u.value;
        if (!g || !h) return;
        const k = getComputedStyle(g).color, S = g.getBoundingClientRect(), I = h.getBoundingClientRect(), T = s.value ? "x" : "y", V = s.value ? "X" : "Y", C = s.value ? "right" : "bottom", B = s.value ? "width" : "height", x = S[T], w = I[T], A = x > w ? S[C] - I[C] : S[T] - I[T], _ = Math.sign(A) > 0 ? s.value ? "right" : "bottom" : Math.sign(A) < 0 ? s.value ? "left" : "top" : "center", D = (Math.abs(A) + (Math.sign(A) < 0 ? S[B] : I[B])) / Math.max(S[B], I[B]) || 0, $ = S[B] / I[B] || 0, R = 1.5;
        en(h, {
          backgroundColor: [k, "currentcolor"],
          transform: [`translate${V}(${A}px) scale${V}(${$})`, `translate${V}(${A / R}px) scale${V}(${(D - 1) / R + 1})`, "none"],
          transformOrigin: Array(3).fill(_)
        }, {
          duration: 225,
          easing: Xn
        });
      }
    }
    return H(() => {
      const f = he.filterProps(e);
      return r(he, N({
        symbol: Ui,
        ref: o,
        class: ["v-tab", e.class],
        style: e.style,
        tabindex: c.value ? 0 : -1,
        role: "tab",
        "aria-selected": String(c.value),
        active: !1
      }, f, a, {
        block: e.fixed,
        maxWidth: e.fixed ? 300 : void 0,
        "onGroup:selected": d
      }), {
        ...t,
        default: () => {
          var v;
          return r(ie, null, [((v = t.default) == null ? void 0 : v.call(t)) ?? e.text, !e.hideSlider && r("div", {
            ref: u,
            class: ["v-tab__slider", l.value],
            style: i.value
          }, null)]);
        }
      });
    }), gt({}, o);
  }
}), Zy = M({
  ...Ve(tl(), ["continuous", "nextIcon", "prevIcon", "showArrows", "touch", "mandatory"])
}, "VTabsWindow"), Qy = O()({
  name: "VTabsWindow",
  props: Zy(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = ye(Ui, null), l = le(e, "modelValue"), i = b({
      get() {
        var o;
        return l.value != null || !a ? l.value : (o = a.items.value.find((u) => a.selected.value.includes(u.id))) == null ? void 0 : o.value;
      },
      set(o) {
        l.value = o;
      }
    });
    return H(() => {
      const o = En.filterProps(e);
      return r(En, N({
        _as: "VTabsWindow"
      }, o, {
        modelValue: i.value,
        "onUpdate:modelValue": (u) => i.value = u,
        class: ["v-tabs-window", e.class],
        style: e.style,
        mandatory: !1,
        touch: !1
      }), t);
    }), {};
  }
}), Jy = M({
  ...nl()
}, "VTabsWindowItem"), eb = O()({
  name: "VTabsWindowItem",
  props: Jy(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return H(() => {
      const a = pn.filterProps(e);
      return r(pn, N({
        _as: "VTabsWindowItem"
      }, a, {
        class: ["v-tabs-window-item", e.class],
        style: e.style
      }), t);
    }), {};
  }
});
function tb(e) {
  return e ? e.map((n) => Ql(n) ? n : {
    text: n,
    value: n
  }) : [];
}
const nb = M({
  alignTabs: {
    type: String,
    default: "start"
  },
  color: String,
  fixedTabs: Boolean,
  items: {
    type: Array,
    default: () => []
  },
  stacked: Boolean,
  bgColor: String,
  grow: Boolean,
  height: {
    type: [Number, String],
    default: void 0
  },
  hideSlider: Boolean,
  sliderColor: String,
  ...hi({
    mandatory: "force",
    selectedClass: "v-tab-item--selected"
  }),
  ...Ge(),
  ...ge()
}, "VTabs"), aS = O()({
  name: "VTabs",
  props: nb(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      slots: a
    } = n;
    const l = le(e, "modelValue"), i = b(() => tb(e.items)), {
      densityClasses: o
    } = at(e), {
      backgroundColorClasses: u,
      backgroundColorStyles: s
    } = Ce(F(e, "bgColor")), {
      scopeId: c
    } = Sn();
    return De({
      VTab: {
        color: F(e, "color"),
        direction: F(e, "direction"),
        stacked: F(e, "stacked"),
        fixed: F(e, "fixedTabs"),
        sliderColor: F(e, "sliderColor"),
        hideSlider: F(e, "hideSlider")
      }
    }), H(() => {
      const d = pa.filterProps(e), f = !!(a.window || e.items.length > 0);
      return r(ie, null, [r(pa, N(d, {
        modelValue: l.value,
        "onUpdate:modelValue": (v) => l.value = v,
        class: ["v-tabs", `v-tabs--${e.direction}`, `v-tabs--align-tabs-${e.alignTabs}`, {
          "v-tabs--fixed-tabs": e.fixedTabs,
          "v-tabs--grow": e.grow,
          "v-tabs--stacked": e.stacked
        }, o.value, u.value, e.class],
        style: [{
          "--v-tabs-height": Z(e.height)
        }, s.value, e.style],
        role: "tablist",
        symbol: Ui
      }, c, t), {
        default: () => {
          var v;
          return [((v = a.default) == null ? void 0 : v.call(a)) ?? i.value.map((m) => {
            var y;
            return ((y = a.tab) == null ? void 0 : y.call(a, {
              item: m
            })) ?? r(Xy, N(m, {
              key: m.text,
              value: m.value
            }), {
              default: a[`tab.${m.value}`] ? () => {
                var g;
                return (g = a[`tab.${m.value}`]) == null ? void 0 : g.call(a, {
                  item: m
                });
              } : void 0
            });
          })];
        }
      }), f && r(Qy, N({
        modelValue: l.value,
        "onUpdate:modelValue": (v) => l.value = v,
        key: "tabs-window"
      }, c), {
        default: () => {
          var v;
          return [i.value.map((m) => {
            var y;
            return ((y = a.item) == null ? void 0 : y.call(a, {
              item: m
            })) ?? r(eb, {
              value: m.value
            }, {
              default: () => {
                var g;
                return (g = a[`item.${m.value}`]) == null ? void 0 : g.call(a, {
                  item: m
                });
              }
            });
          }), (v = a.window) == null ? void 0 : v.call(a)];
        }
      })]);
    }), {};
  }
}), ab = M({
  autoGrow: Boolean,
  autofocus: Boolean,
  counter: [Boolean, Number, String],
  counterValue: Function,
  prefix: String,
  placeholder: String,
  persistentPlaceholder: Boolean,
  persistentCounter: Boolean,
  noResize: Boolean,
  rows: {
    type: [Number, String],
    default: 5,
    validator: (e) => !isNaN(parseFloat(e))
  },
  maxRows: {
    type: [Number, String],
    validator: (e) => !isNaN(parseFloat(e))
  },
  suffix: String,
  modelModifiers: Object,
  ...Ot(),
  ...va()
}, "VTextarea"), lS = O()({
  name: "VTextarea",
  directives: {
    Intersect: Xa
  },
  inheritAttrs: !1,
  props: ab(),
  emits: {
    "click:control": (e) => !0,
    "mousedown:control": (e) => !0,
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      attrs: t,
      emit: a,
      slots: l
    } = n;
    const i = le(e, "modelValue"), {
      isFocused: o,
      focus: u,
      blur: s
    } = Et(e), c = b(() => typeof e.counterValue == "function" ? e.counterValue(i.value) : (i.value || "").toString().length), d = b(() => {
      if (t.maxlength) return t.maxlength;
      if (!(!e.counter || typeof e.counter != "number" && typeof e.counter != "string"))
        return e.counter;
    });
    function f(_, P) {
      var D, $;
      !e.autofocus || !_ || ($ = (D = P[0].target) == null ? void 0 : D.focus) == null || $.call(D);
    }
    const v = W(), m = W(), y = K(""), g = W(), h = b(() => e.persistentPlaceholder || o.value || e.active);
    function k() {
      var _;
      g.value !== document.activeElement && ((_ = g.value) == null || _.focus()), o.value || u();
    }
    function S(_) {
      k(), a("click:control", _);
    }
    function I(_) {
      a("mousedown:control", _);
    }
    function T(_) {
      _.stopPropagation(), k(), Se(() => {
        i.value = "", ni(e["onClick:clear"], _);
      });
    }
    function V(_) {
      var D;
      const P = _.target;
      if (i.value = P.value, (D = e.modelModifiers) != null && D.trim) {
        const $ = [P.selectionStart, P.selectionEnd];
        Se(() => {
          P.selectionStart = $[0], P.selectionEnd = $[1];
        });
      }
    }
    const C = W(), B = W(+e.rows), x = b(() => ["plain", "underlined"].includes(e.variant));
    Ne(() => {
      e.autoGrow || (B.value = +e.rows);
    });
    function w() {
      e.autoGrow && Se(() => {
        if (!C.value || !m.value) return;
        const _ = getComputedStyle(C.value), P = getComputedStyle(m.value.$el), D = parseFloat(_.getPropertyValue("--v-field-padding-top")) + parseFloat(_.getPropertyValue("--v-input-padding-top")) + parseFloat(_.getPropertyValue("--v-field-padding-bottom")), $ = C.value.scrollHeight, R = parseFloat(_.lineHeight), j = Math.max(parseFloat(e.rows) * R + D, parseFloat(P.getPropertyValue("--v-input-control-height"))), q = parseFloat(e.maxRows) * R + D || 1 / 0, z = pe($ ?? 0, j, q);
        B.value = Math.floor((z - D) / R), y.value = Z(z);
      });
    }
    Ke(w), X(i, w), X(() => e.rows, w), X(() => e.maxRows, w), X(() => e.density, w);
    let A;
    return X(C, (_) => {
      _ ? (A = new ResizeObserver(w), A.observe(C.value)) : A == null || A.disconnect();
    }), nt(() => {
      A == null || A.disconnect();
    }), H(() => {
      const _ = !!(l.counter || e.counter || e.counterValue), P = !!(_ || l.details), [D, $] = Yt(t), {
        modelValue: R,
        ...j
      } = et.filterProps(e), q = Pi(e);
      return r(et, N({
        ref: v,
        modelValue: i.value,
        "onUpdate:modelValue": (z) => i.value = z,
        class: ["v-textarea v-text-field", {
          "v-textarea--prefixed": e.prefix,
          "v-textarea--suffixed": e.suffix,
          "v-text-field--prefixed": e.prefix,
          "v-text-field--suffixed": e.suffix,
          "v-textarea--auto-grow": e.autoGrow,
          "v-textarea--no-resize": e.noResize || e.autoGrow,
          "v-input--plain-underlined": x.value
        }, e.class],
        style: e.style
      }, D, j, {
        centerAffix: B.value === 1 && !x.value,
        focused: o.value
      }), {
        ...l,
        default: (z) => {
          let {
            id: p,
            isDisabled: E,
            isDirty: L,
            isReadonly: G,
            isValid: ne
          } = z;
          return r(fa, N({
            ref: m,
            style: {
              "--v-textarea-control-height": y.value
            },
            onClick: S,
            onMousedown: I,
            "onClick:clear": T,
            "onClick:prependInner": e["onClick:prependInner"],
            "onClick:appendInner": e["onClick:appendInner"]
          }, q, {
            id: p.value,
            active: h.value || L.value,
            centerAffix: B.value === 1 && !x.value,
            dirty: L.value || e.dirty,
            disabled: E.value,
            focused: o.value,
            error: ne.value === !1
          }), {
            ...l,
            default: (te) => {
              let {
                props: {
                  class: ue,
                  ...Y
                }
              } = te;
              return r(ie, null, [e.prefix && r("span", {
                class: "v-text-field__prefix"
              }, [e.prefix]), $e(r("textarea", N({
                ref: g,
                class: ue,
                value: i.value,
                onInput: V,
                autofocus: e.autofocus,
                readonly: G.value,
                disabled: E.value,
                placeholder: e.placeholder,
                rows: e.rows,
                name: e.name,
                onFocus: k,
                onBlur: s
              }, Y, $), null), [[dt("intersect"), {
                handler: f
              }, null, {
                once: !0
              }]]), e.autoGrow && $e(r("textarea", {
                class: [ue, "v-textarea__sizer"],
                id: `${Y.id}-sizer`,
                "onUpdate:modelValue": (ae) => i.value = ae,
                ref: C,
                readonly: !0,
                "aria-hidden": "true"
              }, null), [[Qc, i.value]]), e.suffix && r("span", {
                class: "v-text-field__suffix"
              }, [e.suffix])]);
            }
          });
        },
        details: P ? (z) => {
          var p;
          return r(ie, null, [(p = l.details) == null ? void 0 : p.call(l, z), _ && r(ie, null, [r("span", null, null), r(Ci, {
            active: e.persistentCounter || o.value,
            value: c.value,
            max: d.value,
            disabled: e.disabled
          }, l.counter)])]);
        } : void 0
      });
    }), gt({}, v, m, g);
  }
}), lb = M({
  withBackground: Boolean,
  ...ee(),
  ...be(),
  ...ge()
}, "VThemeProvider"), iS = O()({
  name: "VThemeProvider",
  props: lb(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      themeClasses: a
    } = we(e);
    return () => {
      var l;
      return e.withBackground ? r(e.tag, {
        class: ["v-theme-provider", a.value, e.class],
        style: e.style
      }, {
        default: () => {
          var i;
          return [(i = t.default) == null ? void 0 : i.call(t)];
        }
      }) : (l = t.default) == null ? void 0 : l.call(t);
    };
  }
}), ib = M({
  dotColor: String,
  fillDot: Boolean,
  hideDot: Boolean,
  icon: re,
  iconColor: String,
  lineColor: String,
  ...ee(),
  ...Me(),
  ...Mt(),
  ...je()
}, "VTimelineDivider"), ob = O()({
  name: "VTimelineDivider",
  props: ib(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      sizeClasses: a,
      sizeStyles: l
    } = Rn(e, "v-timeline-divider__dot"), {
      backgroundColorStyles: i,
      backgroundColorClasses: o
    } = Ce(F(e, "dotColor")), {
      roundedClasses: u
    } = Le(e, "v-timeline-divider__dot"), {
      elevationClasses: s
    } = Xe(e), {
      backgroundColorClasses: c,
      backgroundColorStyles: d
    } = Ce(F(e, "lineColor"));
    return H(() => r("div", {
      class: ["v-timeline-divider", {
        "v-timeline-divider--fill-dot": e.fillDot
      }, e.class],
      style: e.style
    }, [r("div", {
      class: ["v-timeline-divider__before", c.value],
      style: d.value
    }, null), !e.hideDot && r("div", {
      key: "dot",
      class: ["v-timeline-divider__dot", s.value, u.value, a.value],
      style: l.value
    }, [r("div", {
      class: ["v-timeline-divider__inner-dot", o.value, u.value],
      style: i.value
    }, [t.default ? r(me, {
      key: "icon-defaults",
      disabled: !e.icon,
      defaults: {
        VIcon: {
          color: e.iconColor,
          icon: e.icon,
          size: e.size
        }
      }
    }, t.default) : r(ke, {
      key: "icon",
      color: e.iconColor,
      icon: e.icon,
      size: e.size
    }, null)])]), r("div", {
      class: ["v-timeline-divider__after", c.value],
      style: d.value
    }, null)])), {};
  }
}), _c = M({
  density: String,
  dotColor: String,
  fillDot: Boolean,
  hideDot: Boolean,
  hideOpposite: {
    type: Boolean,
    default: void 0
  },
  icon: re,
  iconColor: String,
  lineInset: [Number, String],
  ...ee(),
  ...He(),
  ...je(),
  ...Me(),
  ...Mt(),
  ...ge()
}, "VTimelineItem"), oS = O()({
  name: "VTimelineItem",
  props: _c(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      dimensionStyles: a
    } = ze(e), l = K(0), i = W();
    return X(i, (o) => {
      var u;
      o && (l.value = ((u = o.$el.querySelector(".v-timeline-divider__dot")) == null ? void 0 : u.getBoundingClientRect().width) ?? 0);
    }, {
      flush: "post"
    }), H(() => {
      var o, u;
      return r("div", {
        class: ["v-timeline-item", {
          "v-timeline-item--fill-dot": e.fillDot
        }, e.class],
        style: [{
          "--v-timeline-dot-size": Z(l.value),
          "--v-timeline-line-inset": e.lineInset ? `calc(var(--v-timeline-dot-size) / 2 + ${Z(e.lineInset)})` : Z(0)
        }, e.style]
      }, [r("div", {
        class: "v-timeline-item__body",
        style: a.value
      }, [(o = t.default) == null ? void 0 : o.call(t)]), r(ob, {
        ref: i,
        hideDot: e.hideDot,
        icon: e.icon,
        iconColor: e.iconColor,
        size: e.size,
        elevation: e.elevation,
        dotColor: e.dotColor,
        fillDot: e.fillDot,
        rounded: e.rounded
      }, {
        default: t.icon
      }), e.density !== "compact" && r("div", {
        class: "v-timeline-item__opposite"
      }, [!e.hideOpposite && ((u = t.opposite) == null ? void 0 : u.call(t))])]);
    }), {};
  }
}), rb = M({
  align: {
    type: String,
    default: "center",
    validator: (e) => ["center", "start"].includes(e)
  },
  direction: {
    type: String,
    default: "vertical",
    validator: (e) => ["vertical", "horizontal"].includes(e)
  },
  justify: {
    type: String,
    default: "auto",
    validator: (e) => ["auto", "center"].includes(e)
  },
  side: {
    type: String,
    validator: (e) => e == null || ["start", "end"].includes(e)
  },
  lineThickness: {
    type: [String, Number],
    default: 2
  },
  lineColor: String,
  truncateLine: {
    type: String,
    validator: (e) => ["start", "end", "both"].includes(e)
  },
  ...za(_c({
    lineInset: 0
  }), ["dotColor", "fillDot", "hideOpposite", "iconColor", "lineInset", "size"]),
  ...ee(),
  ...Ge(),
  ...ge(),
  ...be()
}, "VTimeline"), rS = O()({
  name: "VTimeline",
  props: rb(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      themeClasses: a
    } = we(e), {
      densityClasses: l
    } = at(e), {
      rtlClasses: i
    } = We();
    De({
      VTimelineDivider: {
        lineColor: F(e, "lineColor")
      },
      VTimelineItem: {
        density: F(e, "density"),
        dotColor: F(e, "dotColor"),
        fillDot: F(e, "fillDot"),
        hideOpposite: F(e, "hideOpposite"),
        iconColor: F(e, "iconColor"),
        lineColor: F(e, "lineColor"),
        lineInset: F(e, "lineInset"),
        size: F(e, "size")
      }
    });
    const o = b(() => {
      const s = e.side ? e.side : e.density !== "default" ? "end" : null;
      return s && `v-timeline--side-${s}`;
    }), u = b(() => {
      const s = ["v-timeline--truncate-line-start", "v-timeline--truncate-line-end"];
      switch (e.truncateLine) {
        case "both":
          return s;
        case "start":
          return s[0];
        case "end":
          return s[1];
        default:
          return null;
      }
    });
    return H(() => r(e.tag, {
      class: ["v-timeline", `v-timeline--${e.direction}`, `v-timeline--align-${e.align}`, `v-timeline--justify-${e.justify}`, u.value, {
        "v-timeline--inset-line": !!e.lineInset
      }, a.value, l.value, o.value, i.value, e.class],
      style: [{
        "--v-timeline-line-thickness": Z(e.lineThickness)
      }, e.style]
    }, t)), {};
  }
}), ub = M({
  ...ee(),
  ...kt({
    variant: "text"
  })
}, "VToolbarItems"), uS = O()({
  name: "VToolbarItems",
  props: ub(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    return De({
      VBtn: {
        color: F(e, "color"),
        height: "inherit",
        variant: F(e, "variant")
      }
    }), H(() => {
      var a;
      return r("div", {
        class: ["v-toolbar-items", e.class],
        style: e.style
      }, [(a = t.default) == null ? void 0 : a.call(t)]);
    }), {};
  }
}), sb = M({
  id: String,
  text: String,
  ...Ve(da({
    closeOnBack: !1,
    location: "end",
    locationStrategy: "connected",
    eager: !0,
    minWidth: 0,
    offset: 10,
    openOnClick: !1,
    openOnHover: !0,
    origin: "auto",
    scrim: !1,
    scrollStrategy: "reposition",
    transition: !1
  }), ["absolute", "persistent"])
}, "VTooltip"), cb = O()({
  name: "VTooltip",
  props: sb(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = le(e, "modelValue"), {
      scopeId: l
    } = Sn(), i = qe(), o = b(() => e.id || `v-tooltip-${i}`), u = W(), s = b(() => e.location.split(" ").length > 1 ? e.location : e.location + " center"), c = b(() => e.origin === "auto" || e.origin === "overlap" || e.origin.split(" ").length > 1 || e.location.split(" ").length > 1 ? e.origin : e.origin + " center"), d = b(() => e.transition ? e.transition : a.value ? "scale-transition" : "fade-transition"), f = b(() => N({
      "aria-describedby": o.value
    }, e.activatorProps));
    return H(() => {
      const v = Ft.filterProps(e);
      return r(Ft, N({
        ref: u,
        class: ["v-tooltip", e.class],
        style: e.style,
        id: o.value
      }, v, {
        modelValue: a.value,
        "onUpdate:modelValue": (m) => a.value = m,
        transition: d.value,
        absolute: !0,
        location: s.value,
        origin: c.value,
        persistent: !0,
        role: "tooltip",
        activatorProps: f.value,
        _disableGlobalStack: !0
      }, l), {
        activator: t.activator,
        default: function() {
          var h;
          for (var m = arguments.length, y = new Array(m), g = 0; g < m; g++)
            y[g] = arguments[g];
          return ((h = t.default) == null ? void 0 : h.call(t, ...y)) ?? e.text;
        }
      });
    }), gt({}, u);
  }
}), sS = O()({
  name: "VValidation",
  props: zu(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = Wu(e, "validation");
    return () => {
      var l;
      return (l = t.default) == null ? void 0 : l.call(t, a);
    };
  }
});
function db(e, n) {
  const t = n.modifiers || {}, a = n.value, {
    once: l,
    immediate: i,
    ...o
  } = t, u = !Object.keys(o).length, {
    handler: s,
    options: c
  } = typeof a == "object" ? a : {
    handler: a,
    options: {
      attributes: (o == null ? void 0 : o.attr) ?? u,
      characterData: (o == null ? void 0 : o.char) ?? u,
      childList: (o == null ? void 0 : o.child) ?? u,
      subtree: (o == null ? void 0 : o.sub) ?? u
    }
  }, d = new MutationObserver(function() {
    let f = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], v = arguments.length > 1 ? arguments[1] : void 0;
    s == null || s(f, v), l && Tc(e, n);
  });
  i && (s == null || s([], d)), e._mutate = Object(e._mutate), e._mutate[n.instance.$.uid] = {
    observer: d
  }, d.observe(e, c);
}
function Tc(e, n) {
  var t;
  (t = e._mutate) != null && t[n.instance.$.uid] && (e._mutate[n.instance.$.uid].observer.disconnect(), delete e._mutate[n.instance.$.uid]);
}
const cS = {
  mounted: db,
  unmounted: Tc
};
function vb(e, n) {
  var l, i;
  const t = n.value, a = {
    passive: !((l = n.modifiers) != null && l.active)
  };
  window.addEventListener("resize", t, a), e._onResize = Object(e._onResize), e._onResize[n.instance.$.uid] = {
    handler: t,
    options: a
  }, (i = n.modifiers) != null && i.quiet || t();
}
function fb(e, n) {
  var l;
  if (!((l = e._onResize) != null && l[n.instance.$.uid])) return;
  const {
    handler: t,
    options: a
  } = e._onResize[n.instance.$.uid];
  window.removeEventListener("resize", t, a), delete e._onResize[n.instance.$.uid];
}
const dS = {
  mounted: vb,
  unmounted: fb
};
function Ac(e, n) {
  const {
    self: t = !1
  } = n.modifiers ?? {}, a = n.value, l = typeof a == "object" && a.options || {
    passive: !0
  }, i = typeof a == "function" || "handleEvent" in a ? a : a.handler, o = t ? e : n.arg ? document.querySelector(n.arg) : window;
  o && (o.addEventListener("scroll", i, l), e._onScroll = Object(e._onScroll), e._onScroll[n.instance.$.uid] = {
    handler: i,
    options: l,
    // Don't reference self
    target: t ? void 0 : o
  });
}
function Bc(e, n) {
  var i;
  if (!((i = e._onScroll) != null && i[n.instance.$.uid])) return;
  const {
    handler: t,
    options: a,
    target: l = e
  } = e._onScroll[n.instance.$.uid];
  l.removeEventListener("scroll", t, a), delete e._onScroll[n.instance.$.uid];
}
function mb(e, n) {
  n.value !== n.oldValue && (Bc(e, n), Ac(e, n));
}
const vS = {
  mounted: Ac,
  unmounted: Bc,
  updated: mb
};
function gb(e, n) {
  const t = typeof e == "string" ? Jc(e) : e, a = hb(t, n);
  return {
    mounted: a,
    updated: a,
    unmounted(l) {
      Tr(null, l);
    }
  };
}
function hb(e, n) {
  return function(t, a, l) {
    var f, v, m;
    const i = typeof n == "function" ? n(a) : n, o = ((f = a.value) == null ? void 0 : f.text) ?? a.value ?? (i == null ? void 0 : i.text), u = Ql(a.value) ? a.value : {}, s = () => o ?? t.textContent, c = (l.ctx === a.instance.$ ? (v = yb(l, a.instance.$)) == null ? void 0 : v.provides : (m = l.ctx) == null ? void 0 : m.provides) ?? a.instance.$.provides, d = jt(e, N(i, u), s);
    d.appContext = Object.assign(/* @__PURE__ */ Object.create(null), a.instance.$.appContext, {
      provides: c
    }), Tr(d, t);
  };
}
function yb(e, n) {
  const t = /* @__PURE__ */ new Set(), a = (i) => {
    var o, u;
    for (const s of i) {
      if (!s) continue;
      if (s === e || s.el && e.el && s.el === e.el)
        return !0;
      t.add(s);
      let c;
      if (s.suspense ? c = a([s.ssContent]) : Array.isArray(s.children) ? c = a(s.children) : (o = s.component) != null && o.vnode && (c = a([(u = s.component) == null ? void 0 : u.subTree])), c)
        return c;
      t.delete(s);
    }
    return !1;
  };
  if (!a([n.subTree]))
    return An("Could not find original vnode, component will not inherit provides"), n;
  const l = Array.from(t).reverse();
  for (const i of l)
    if (i.component)
      return i.component;
  return n;
}
const fS = gb(cb, (e) => {
  var n;
  return {
    activator: "parent",
    location: (n = e.arg) == null ? void 0 : n.replace("-", " "),
    text: typeof e.value == "boolean" ? void 0 : e.value
  };
}), mS = {
  defaults: {
    global: {
      rounded: "sm"
    },
    VAvatar: {
      rounded: "circle"
    },
    VAutocomplete: {
      variant: "underlined"
    },
    VBanner: {
      color: "primary"
    },
    VBtn: {
      color: "primary",
      rounded: 0
    },
    VCheckbox: {
      color: "secondary"
    },
    VCombobox: {
      variant: "underlined"
    },
    VSelect: {
      variant: "underlined"
    },
    VSlider: {
      color: "primary"
    },
    VTabs: {
      color: "primary"
    },
    VTextarea: {
      variant: "underlined"
    },
    VTextField: {
      variant: "underlined"
    },
    VToolbar: {
      VBtn: {
        color: null
      }
    }
  },
  icons: {
    defaultSet: "mdi",
    sets: {
      mdi: Ka
    }
  },
  theme: {
    themes: {
      light: {
        colors: {
          primary: "#3F51B5",
          "primary-darken-1": "#303F9F",
          "primary-lighten-1": "#C5CAE9",
          secondary: "#FF4081",
          "secondary-darken-1": "#F50057",
          "secondary-lighten-1": "#FF80AB",
          accent: "#009688"
        }
      }
    }
  }
}, gS = {
  defaults: {
    global: {
      rounded: "md"
    },
    VAvatar: {
      rounded: "circle"
    },
    VAutocomplete: {
      variant: "filled"
    },
    VBanner: {
      color: "primary"
    },
    VBtn: {
      color: "primary"
    },
    VCheckbox: {
      color: "secondary"
    },
    VCombobox: {
      variant: "filled"
    },
    VSelect: {
      variant: "filled"
    },
    VSlider: {
      color: "primary"
    },
    VTabs: {
      color: "primary"
    },
    VTextarea: {
      variant: "filled"
    },
    VTextField: {
      variant: "filled"
    },
    VToolbar: {
      VBtn: {
        color: null
      }
    }
  },
  icons: {
    defaultSet: "mdi",
    sets: {
      mdi: Ka
    }
  },
  theme: {
    themes: {
      light: {
        colors: {
          primary: "#6200EE",
          "primary-darken-1": "#3700B3",
          secondary: "#03DAC6",
          "secondary-darken-1": "#018786",
          error: "#B00020"
        }
      }
    }
  }
}, hS = {
  defaults: {
    VAppBar: {
      flat: !0
    },
    VAutocomplete: {
      variant: "filled"
    },
    VBanner: {
      color: "primary"
    },
    VBottomSheet: {
      contentClass: "rounded-t-xl overflow-hidden"
    },
    VBtn: {
      color: "primary",
      rounded: "xl"
    },
    VBtnGroup: {
      rounded: "xl",
      VBtn: {
        rounded: null
      }
    },
    VCard: {
      rounded: "lg"
    },
    VCheckbox: {
      color: "secondary",
      inset: !0
    },
    VChip: {
      rounded: "sm"
    },
    VCombobox: {
      variant: "filled"
    },
    VNavigationDrawer: {
      // VList: {
      //   nav: true,
      //   VListItem: {
      //     rounded: 'xl',
      //   },
      // },
    },
    VSelect: {
      variant: "filled"
    },
    VSlider: {
      color: "primary"
    },
    VTabs: {
      color: "primary"
    },
    VTextarea: {
      variant: "filled"
    },
    VTextField: {
      variant: "filled"
    },
    VToolbar: {
      VBtn: {
        color: null
      }
    }
  },
  icons: {
    defaultSet: "mdi",
    sets: {
      mdi: Ka
    }
  },
  theme: {
    themes: {
      light: {
        colors: {
          primary: "#6750a4",
          secondary: "#b4b0bb",
          tertiary: "#7d5260",
          error: "#b3261e",
          surface: "#fffbfe"
        }
      }
    }
  }
}, bb = M({
  allDay: Boolean,
  interval: Object,
  intervalDivisions: {
    type: Number,
    required: !0
  },
  intervalDuration: {
    type: Number,
    required: !0
  },
  intervalHeight: {
    type: Number,
    required: !0
  },
  event: Object
}, "VCalendarIntervalEvent"), yr = O()({
  name: "VCalendarIntervalEvent",
  props: bb(),
  setup(e) {
    const n = Dt(), t = () => {
      var a, l, i, o;
      if (!((a = e.event) != null && a.first) && !((l = e.event) != null && l.last) || n.isEqual((i = e.event) == null ? void 0 : i.start, (o = e.interval) == null ? void 0 : o.start))
        return {
          height: "100%",
          margin: Z(0)
        };
      {
        const {
          height: u,
          margin: s
        } = Array.from({
          length: e.intervalDivisions
        }, (c) => c * (e.intervalDuration / e.intervalDivisions)).reduce((c, d, f) => {
          var v, m;
          return n.isBefore(n.addMinutes((v = e.interval) == null ? void 0 : v.start, d), (m = e.event) == null ? void 0 : m.start) ? {
            height: Z(e.intervalHeight / e.intervalDivisions * f),
            margin: Z(e.intervalHeight / e.intervalDivisions * f)
          } : {
            height: c.height,
            margin: c.margin
          };
        }, {
          height: "",
          margin: ""
        });
        return {
          height: u,
          margin: s
        };
      }
    };
    return H(() => {
      var a, l, i, o, u;
      return r(cn, {
        height: t().height,
        density: "comfortable",
        style: `margin-top: ${t().margin}`,
        class: "v-calendar-internal-event",
        color: ((a = e.event) == null ? void 0 : a.color) ?? void 0,
        rounded: (l = e.event) != null && l.first && ((i = e.event) != null && i.last) ? !0 : (o = e.event) != null && o.first ? "t" : (u = e.event) != null && u.last ? "b" : !1
      }, {
        default: () => {
          var s, c;
          return [(s = e.event) != null && s.first ? (c = e.event) == null ? void 0 : c.title : ""];
        }
      });
    }), {};
  }
}), Dc = M({
  day: {
    type: Object,
    default: () => ({})
  },
  dayIndex: Number,
  events: Array,
  intervalDivisions: {
    type: Number,
    default: 2
  },
  intervalDuration: {
    type: Number,
    default: 60
  },
  intervalHeight: {
    type: Number,
    default: 48
  },
  intervalFormat: {
    type: [String, Function],
    default: "fullTime12h"
  },
  intervalStart: {
    type: Number,
    default: 0
  }
}, "VCalendarInterval"), br = O()({
  name: "VCalendarInterval",
  props: {
    index: {
      type: Number,
      required: !0
    },
    ...Dc()
  },
  setup(e, n) {
    const t = Dt(), a = b(() => {
      const l = t.addMinutes(t.startOfDay(e.day.date), e.intervalDuration * (e.index + e.intervalStart)), i = t.addMinutes(t.startOfDay(e.day.date), e.intervalDuration * (e.index + e.intervalStart + 1) - 1);
      return {
        ...e.day,
        label: t.format(l, "fullTime24h"),
        start: l,
        end: i,
        events: e.events ? e.events.filter((o) => !o.allDay && (t.isEqual(l, o.start) || t.isWithinRange(o.start, [l, i]) || t.isWithinRange(l, [o.start, o.end]) || t.isEqual(i, o.end))).map((o) => ({
          ...o,
          first: t.isEqual(l, o.start) || t.isWithinRange(o.start, [l, i]),
          last: t.isEqual(i, o.end) || t.isWithinRange(o.end, [l, i])
        })) : []
      };
    });
    return H(() => {
      var l, i;
      return e.dayIndex === 0 ? r("div", {
        class: "v-calendar-day__row-with-label",
        style: `height: ${Z(e.intervalHeight)}`
      }, [r("div", {
        class: "v-calendar-day__row-label"
      }, [r("slot", {
        name: "intervalFormat",
        interval: a.value
      }, [e.index ? e.intervalFormat ? typeof e.intervalFormat == "string" ? t.format(a.value.start, "hours12h") : e.intervalFormat(a.value) : a.value.label : ""])]), r("div", {
        class: "v-calendar-day__row-hairline"
      }, null), r("div", {
        class: ["v-calendar-day__row-content", a.value.events.some((o) => !o.last) ? "v-calendar-day__row-content-through" : ""]
      }, [r("slot", {
        name: "intervalBody",
        interval: a.value
      }, [(l = a.value.events) == null ? void 0 : l.map((o) => r(yr, {
        event: o,
        interval: a.value,
        intervalDivisions: e.intervalDivisions,
        intervalDuration: e.intervalDuration,
        intervalHeight: e.intervalHeight
      }, null))])])]) : r("div", {
        class: "v-calendar-day__row-without-label",
        style: `height: ${Z(e.intervalHeight)}`
      }, [r("div", {
        class: ["v-calendar-day__row-content", a.value.events.some((o) => !o.last) ? "v-calendar-day__row-content-through" : ""]
      }, [r("slot", {
        name: "intervalBody",
        interval: a.value
      }, [(i = a.value.events) == null ? void 0 : i.filter((o) => !o.allDay).map((o) => r(yr, {
        event: o,
        interval: a.value,
        intervalDivisions: e.intervalDivisions,
        intervalDuration: e.intervalDuration,
        intervalHeight: e.intervalHeight
      }, null))])])]);
    }), {
      interval: a
    };
  }
}), Mc = M({
  hideDayHeader: Boolean,
  intervals: {
    type: Number,
    default: 24
  },
  ...Dc()
}, "VCalendarDay"), Cl = O()({
  name: "VCalendarDay",
  props: Mc(),
  setup(e) {
    const n = Dt(), t = b(() => [...Array.from({
      length: e.intervals
    }, (a, l) => l).filter((a, l) => e.intervalDuration * (l + e.intervalStart) < 1440)]);
    return H(() => {
      const a = br.filterProps(e);
      return r("div", {
        class: "v-calendar-day__container"
      }, [!e.hideDayHeader && r("div", {
        key: "calender-week-name",
        class: "v-calendar-weekly__head-weekday"
      }, [n.format(e.day.date, "weekdayShort"), r("div", null, [r(he, {
        icon: !0,
        text: n.format(e.day.date, "dayOfMonth"),
        variant: "text"
      }, null)])]), t.value.map((l, i) => r(br, N({
        index: i
      }, a), null))]);
    }), {
      intervals: t
    };
  }
}), Ec = M({
  nextIcon: {
    type: String,
    default: "$next"
  },
  prevIcon: {
    type: String,
    default: "$prev"
  },
  title: String,
  text: {
    type: String,
    default: "$vuetify.calendar.today"
  },
  viewMode: {
    type: String,
    default: "month"
  }
}, "VCalendarHeader"), kr = O()({
  name: "VCalendarHeader",
  props: Ec(),
  emits: {
    "click:next": () => !0,
    "click:prev": () => !0,
    "click:toToday": () => !0
  },
  setup(e, n) {
    let {
      emit: t
    } = n;
    const {
      t: a
    } = Te();
    function l() {
      t("click:prev");
    }
    function i() {
      t("click:next");
    }
    function o() {
      t("click:toToday");
    }
    return H(() => r("div", {
      class: "v-calendar-header"
    }, [e.text && r(he, {
      key: "today",
      class: "v-calendar-header__today",
      text: a(e.text),
      variant: "outlined",
      onClick: o
    }, null), r(he, {
      density: "comfortable",
      icon: e.prevIcon,
      variant: "text",
      onClick: l
    }, null), r(he, {
      density: "comfortable",
      icon: e.nextIcon,
      variant: "text",
      onClick: i
    }, null), r("div", {
      class: "v-calendar-header__title"
    }, [e.title])])), {};
  }
}), kb = M({
  allDay: Boolean,
  day: Object,
  event: Object
}, "VCalendarEvent"), Sr = O()({
  name: "VCalendarEvent",
  props: kb(),
  setup(e) {
    return H(() => r(jn, {
      color: e.allDay ? "primary" : void 0,
      density: "comfortable",
      label: e.allDay,
      width: "100%"
    }, {
      default: () => {
        var n, t;
        return [r(Qm, {
          inline: !0,
          dot: !0,
          color: (n = e.event) == null ? void 0 : n.color
        }, null), (t = e.event) == null ? void 0 : t.title];
      }
    })), {};
  }
}), Sb = M({
  active: Boolean,
  color: String,
  day: Object,
  disabled: Boolean,
  events: Array,
  title: [Number, String]
}, "VCalendarMonthDay"), wb = O()({
  name: "VCalendarMonthDay",
  props: Sb(),
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    return H(() => {
      var i, o, u, s, c, d, f, v, m, y, g;
      const l = !!(e.title || (i = a.title) != null && i.call(a, {
        title: e.title
      }));
      return r("div", {
        class: ["v-calendar-month__day"]
      }, [!((o = e.day) != null && o.isHidden) && l && r("div", {
        key: "title",
        class: "v-calendar-weekly__day-label"
      }, [((u = a.title) == null ? void 0 : u.call(a, {
        title: e.title
      })) ?? r(he, {
        class: (s = e.day) != null && s.isToday ? "v-calendar-weekly__day-label__today" : void 0,
        color: e.color,
        disabled: e.disabled,
        icon: !0,
        size: "x-small",
        variant: (c = e.day) != null && c.isToday ? void 0 : "flat"
      }, {
        default: () => [e.title]
      })]), !((d = e.day) != null && d.isHidden) && r("div", {
        key: "content",
        class: "v-calendar-weekly__day-content"
      }, [((f = a.content) == null ? void 0 : f.call(a)) ?? r("div", null, [r("div", {
        class: "v-calendar-weekly__day-alldayevents-container"
      }, [(v = e.events) == null ? void 0 : v.filter((h) => h.allDay).map((h) => a.event ? a.event({
        day: e.day,
        allDay: !0,
        event: h
      }) : r(Sr, {
        day: e.day,
        event: h,
        allDay: !0
      }, null))]), r("div", {
        class: "v-calendar-weekly__day-events-container"
      }, [(m = e.events) == null ? void 0 : m.filter((h) => !h.allDay).map((h) => a.event ? a.event({
        day: e.day,
        event: h,
        allDay: !1
      }) : r(Sr, {
        day: e.day,
        event: h
      }, null))])])]), !((y = e.day) != null && y.isHidden) && ((g = a.default) == null ? void 0 : g.call(a))]);
    }), {};
  }
}), xb = M({
  hideHeader: Boolean,
  hideWeekNumber: Boolean,
  ...dc(),
  ...Mc(),
  ...Ec()
}, "VCalender"), yS = O()({
  name: "VCalendar",
  props: xb(),
  emits: {
    next: null,
    prev: null,
    "update:modelValue": null
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    const l = Dt(), {
      daysInMonth: i,
      daysInWeek: o,
      genDays: u,
      model: s,
      displayValue: c,
      weekNumbers: d,
      weekDays: f
    } = vc(e), v = l.getWeekdays();
    function m() {
      e.viewMode === "month" && (s.value = [l.addMonths(c.value, 1)]), e.viewMode === "week" && (s.value = [l.addDays(c.value, 7)]), e.viewMode === "day" && (s.value = [l.addDays(c.value, 1)]);
    }
    function y() {
      e.viewMode === "month" && (s.value = [l.addMonths(c.value, -1)]), e.viewMode === "week" && (s.value = [l.addDays(c.value, -7)]), e.viewMode === "day" && (s.value = [l.addDays(c.value, -1)]);
    }
    function g() {
      s.value = [l.date()];
    }
    const h = b(() => l.format(c.value, "monthAndYear"));
    return H(() => {
      var I;
      const k = Cl.filterProps(e), S = kr.filterProps(e);
      return r("div", {
        class: ["v-calendar", {
          "v-calendar-monthly": e.viewMode === "month",
          "v-calendar-weekly": e.viewMode === "week",
          "v-calendar-day": e.viewMode === "day"
        }]
      }, [r("div", null, [!e.hideHeader && (a.header ? a.header({
        title: h.value
      }) : r(kr, N({
        key: "calendar-header"
      }, S, {
        title: h.value,
        "onClick:next": m,
        "onClick:prev": y,
        "onClick:toToday": g
      }), null))]), r("div", {
        class: ["v-calendar__container", `days__${f.value.length}`]
      }, [e.viewMode === "month" && !e.hideDayHeader && r("div", {
        class: ["v-calendar-weekly__head", `days__${f.value.length}`, ...e.hideWeekNumber ? [] : ["v-calendar-weekly__head-weeknumbers"]],
        key: "calenderWeeklyHead"
      }, [e.hideWeekNumber ? "" : r("div", {
        key: "weekNumber0",
        class: "v-calendar-weekly__head-weeknumber"
      }, null), f.value.map((T) => r("div", {
        class: `v-calendar-weekly__head-weekday${e.hideWeekNumber ? "" : "-with-weeknumber"}`
      }, [v[T]]))]), e.viewMode === "month" && r("div", {
        key: "VCalendarMonth",
        class: ["v-calendar-month__days", `days${e.hideWeekNumber ? "" : "-with-weeknumbers"}__${f.value.length}`, ...e.hideWeekNumber ? [] : ["v-calendar-month__weeknumbers"]]
      }, [ud(i.value, f.value.length).map((T, V) => [e.hideWeekNumber ? "" : r("div", {
        class: "v-calendar-month__weeknumber"
      }, [d.value[V]]), T.map((C) => {
        var B;
        return r(wb, {
          color: l.isSameDay(l.date(), C.date) ? "primary" : void 0,
          day: C,
          title: C ? l.format(C.date, "dayOfMonth") : "NaN",
          events: (B = e.events) == null ? void 0 : B.filter((x) => l.isSameDay(C.date, x.start) || l.isSameDay(C.date, x.end))
        }, {
          event: a.event
        });
      })])]), e.viewMode === "week" && o.value.map((T, V) => {
        var C;
        return r(Cl, N(k, {
          day: T,
          dayIndex: V,
          events: (C = e.events) == null ? void 0 : C.filter((B) => l.isSameDay(B.start, T.date) || l.isSameDay(B.end, T.date))
        }), null);
      }), e.viewMode === "day" && r(Cl, N(k, {
        day: u([c.value], l.date())[0],
        dayIndex: 0,
        events: (I = e.events) == null ? void 0 : I.filter((T) => l.isSameDay(T.start, u([c.value], l.date())[0].date) || l.isSameDay(T.end, u([c.value], l.date())[0].date))
      }), null)])]);
    }), {
      daysInMonth: i,
      daysInWeek: o,
      genDays: u
    };
  }
}), Vb = M({
  hideActions: Boolean,
  ...Wn(),
  ...As(),
  ...Yn({
    placeholder: "mm/dd/yyyy",
    prependIcon: "$calendar"
  }),
  ...Ve(hc({
    weeksInMonth: "dynamic",
    hideHeader: !0
  }), ["active"])
}, "VDateInput"), bS = O()({
  name: "VDateInput",
  props: Vb(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      t: a
    } = Te(), l = Dt(), {
      isFocused: i,
      focus: o,
      blur: u
    } = Et(e), s = le(e, "modelValue", e.multiple ? [] : null), c = K(!1), d = b(() => {
      const g = Be(s.value);
      if (!g.length) return null;
      if (e.multiple === !0)
        return a("$vuetify.datePicker.itemsSelected", g.length);
      if (e.multiple === "range") {
        const h = g[0], k = g[g.length - 1];
        return l.isValid(h) && l.isValid(k) ? `${l.format(h, "keyboardDate")} - ${l.format(k, "keyboardDate")}` : "";
      }
      return l.isValid(s.value) ? l.format(s.value, "keyboardDate") : "";
    }), f = b(() => !e.disabled && !e.readonly);
    function v(g) {
      if (g.key !== "Enter") return;
      if (!c.value || !i.value) {
        c.value = !0;
        return;
      }
      const h = g.target;
      s.value = l.date(h.value);
    }
    function m(g) {
      g.preventDefault(), g.stopPropagation(), c.value = !0;
    }
    function y() {
      c.value = !1;
    }
    H(() => {
      const g = Uo.filterProps(e), h = nr.filterProps(Ve(e, ["active"])), k = _t.filterProps(e);
      return r(_t, N(k, {
        class: e.class,
        style: e.style,
        modelValue: d.value,
        onKeydown: f.value ? v : void 0,
        focused: c.value || i.value,
        onFocus: o,
        onBlur: u,
        "onClick:control": f.value ? m : void 0,
        "onClick:prepend": f.value ? m : void 0
      }), {
        default: () => {
          var S;
          return [r(Mn, {
            modelValue: c.value,
            "onUpdate:modelValue": (I) => c.value = I,
            activator: "parent",
            "min-width": "0",
            closeOnContentClick: !1,
            openOnClick: !1
          }, {
            default: () => [r(Uo, N(g, {
              modelValue: s.value,
              "onUpdate:modelValue": (I) => s.value = I,
              onSave: y
            }), {
              default: (I) => {
                let {
                  actions: T,
                  model: V
                } = I;
                return r(nr, N(h, {
                  modelValue: e.hideActions ? s.value : V.value,
                  "onUpdate:modelValue": (C) => {
                    e.hideActions ? (s.value = C, e.multiple || (c.value = !1)) : V.value = C;
                  },
                  onMousedown: (C) => C.preventDefault()
                }), {
                  actions: e.hideActions ? void 0 : () => T
                });
              }
            })]
          }), (S = t.default) == null ? void 0 : S.call(t)];
        }
      });
    });
  }
}), Cb = M({
  controlVariant: {
    type: String,
    default: "default"
  },
  inset: Boolean,
  hideInput: Boolean,
  modelValue: {
    type: Number,
    default: null
  },
  min: {
    type: Number,
    default: Number.MIN_SAFE_INTEGER
  },
  max: {
    type: Number,
    default: Number.MAX_SAFE_INTEGER
  },
  step: {
    type: Number,
    default: 1
  },
  ...Ve(Yn({}), ["appendInnerIcon", "modelValue", "prependInnerIcon"])
}, "VNumberInput"), kS = O()({
  name: "VNumberInput",
  props: {
    ...Cb()
  },
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = le(e, "modelValue"), l = b({
      get: () => a.value,
      set(A) {
        if (A === null) {
          a.value = null;
          return;
        }
        !isNaN(+A) && +A <= e.max && +A >= e.min && (a.value = +A);
      }
    }), i = W(), o = b(() => Ia(e.step)), u = b(() => typeof l.value == "number" ? Ia(l.value) : 0), s = ca(), c = b(() => e.disabled || e.readonly || (s == null ? void 0 : s.isReadonly.value)), d = b(() => c.value ? !1 : (l.value ?? 0) + e.step <= e.max), f = b(() => c.value ? !1 : (l.value ?? 0) - e.step >= e.min), v = b(() => e.hideInput ? "stacked" : e.controlVariant), m = b(() => v.value === "split" ? "$plus" : "$collapse"), y = b(() => v.value === "split" ? "$minus" : "$expand"), g = b(() => v.value === "split" ? "default" : "small"), h = b(() => v.value === "stacked" ? "auto" : "100%"), k = b(() => ({
      click: T
    })), S = b(() => ({
      click: V
    }));
    Ke(() => {
      !e.readonly && !e.disabled && w();
    });
    function I() {
      let A = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
      if (c.value) return;
      if (l.value == null) {
        l.value = pe(0, e.min, e.max);
        return;
      }
      const _ = Math.max(u.value, o.value);
      A ? d.value && (l.value = +(l.value + e.step).toFixed(_)) : f.value && (l.value = +(l.value - e.step).toFixed(_));
    }
    function T(A) {
      A.stopPropagation(), I();
    }
    function V(A) {
      A.stopPropagation(), I(!1);
    }
    function C(A) {
      var R, j, q;
      if (!A.data) return;
      const _ = (R = A.target) == null ? void 0 : R.value, P = (j = A.target) == null ? void 0 : j.selectionStart, D = (q = A.target) == null ? void 0 : q.selectionEnd, $ = _ ? _.slice(0, P) + A.data + _.slice(D) : A.data;
      /^-?(\d+(\.\d*)?|(\.\d+)|\d*|\.)$/.test($) || A.preventDefault();
    }
    async function B(A) {
      ["Enter", "ArrowLeft", "ArrowRight", "Backspace", "Delete", "Tab"].includes(A.key) || A.ctrlKey || ["ArrowDown", "ArrowUp"].includes(A.key) && (A.preventDefault(), w(), await Se(), A.key === "ArrowDown" ? I(!1) : I());
    }
    function x(A) {
      A.stopPropagation();
    }
    function w() {
      if (!i.value) return;
      const A = i.value.value;
      A && !isNaN(+A) ? l.value = pe(+A, e.min, e.max) : l.value = null;
    }
    return H(() => {
      const {
        modelValue: A,
        ..._
      } = _t.filterProps(e);
      function P() {
        return t.increment ? r(me, {
          key: "increment-defaults",
          defaults: {
            VBtn: {
              disabled: !d.value,
              flat: !0,
              height: h.value,
              size: g.value,
              icon: m.value
            }
          }
        }, {
          default: () => [t.increment(k.value)]
        }) : r(he, {
          disabled: !d.value,
          flat: !0,
          key: "increment-btn",
          height: h.value,
          name: "increment-btn",
          icon: m.value,
          onClick: T,
          onMousedown: x,
          size: g.value,
          tabindex: "-1"
        }, null);
      }
      function D() {
        return t.decrement ? r(me, {
          key: "decrement-defaults",
          defaults: {
            VBtn: {
              disabled: !f.value,
              flat: !0,
              height: h.value,
              size: g.value,
              icon: y.value
            }
          }
        }, {
          default: () => [t.decrement(S.value)]
        }) : r(he, {
          disabled: !f.value,
          flat: !0,
          key: "decrement-btn",
          height: h.value,
          name: "decrement-btn",
          icon: y.value,
          size: g.value,
          tabindex: "-1",
          onClick: V,
          onMousedown: x
        }, null);
      }
      function $() {
        return r("div", {
          class: "v-number-input__control"
        }, [D(), r(Nt, {
          vertical: v.value !== "stacked"
        }, null), P()]);
      }
      function R() {
        return !e.hideInput && !e.inset ? r(Nt, {
          vertical: !0
        }, null) : void 0;
      }
      const j = v.value === "split" ? r("div", {
        class: "v-number-input__control"
      }, [r(Nt, {
        vertical: !0
      }, null), P()]) : e.reverse ? void 0 : r(ie, null, [R(), $()]), q = t["append-inner"] || j, z = v.value === "split" ? r("div", {
        class: "v-number-input__control"
      }, [D(), r(Nt, {
        vertical: !0
      }, null)]) : e.reverse ? r(ie, null, [$(), R()]) : void 0, p = t["prepend-inner"] || z;
      return r(_t, N({
        ref: i,
        modelValue: l.value,
        "onUpdate:modelValue": (E) => l.value = E,
        onBeforeinput: C,
        onChange: w,
        onKeydown: B,
        class: ["v-number-input", {
          "v-number-input--default": v.value === "default",
          "v-number-input--hide-input": e.hideInput,
          "v-number-input--inset": e.inset,
          "v-number-input--reverse": e.reverse,
          "v-number-input--split": v.value === "split",
          "v-number-input--stacked": v.value === "stacked"
        }, e.class]
      }, _, {
        style: e.style,
        inputmode: "decimal"
      }), {
        ...t,
        "append-inner": q ? function() {
          var ne;
          for (var E = arguments.length, L = new Array(E), G = 0; G < E; G++)
            L[G] = arguments[G];
          return r(ie, null, [(ne = t["append-inner"]) == null ? void 0 : ne.call(t, ...L), j]);
        } : void 0,
        "prepend-inner": p ? function() {
          var ne;
          for (var E = arguments.length, L = new Array(E), G = 0; G < E; G++)
            L[G] = arguments[G];
          return r(ie, null, [z, (ne = t["prepend-inner"]) == null ? void 0 : ne.call(t, ...L)]);
        } : void 0
      });
    }), gt({}, i);
  }
}), Pb = M({
  ...Gi()
}, "VStepperActions"), Ib = O()({
  name: "VStepperVerticalActions",
  props: Pb(),
  emits: {
    "click:prev": () => !0,
    "click:next": () => !0
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    function l() {
      t("click:prev");
    }
    function i() {
      t("click:next");
    }
    return H(() => {
      const o = Gl.filterProps(e);
      return r(Gl, N({
        class: "v-stepper-vertical-actions"
      }, o, {
        "onClick:prev": l,
        "onClick:next": i
      }), a);
    }), {};
  }
}), _b = M({
  hideActions: Boolean,
  ...Pc(),
  ...Ve(ji({
    expandIcon: "",
    collapseIcon: ""
  }), ["hideActions"])
}, "VStepperVerticalItem"), Tb = O()({
  name: "VStepperVerticalItem",
  props: _b(),
  emits: {
    "click:next": () => !0,
    "click:prev": () => !0,
    "click:finish": () => !0
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    const l = W(), i = b(() => isNaN(parseInt(e.value)) ? e.value : Number(e.value)), o = b(() => {
      var S;
      return (S = l.value) == null ? void 0 : S.groupItem;
    }), u = b(() => {
      var S;
      return ((S = o.value) == null ? void 0 : S.isSelected.value) ?? !1;
    }), s = b(() => u.value ? e.rules.every((S) => S() === !0) : null), c = b(() => !e.disabled && e.editable), d = b(() => e.error || u.value && !s.value), f = b(() => e.complete || e.rules.length > 0 && s.value === !0), v = b(() => {
      var S;
      return e.disabled ? e.disabled : (S = o.value) != null && S.isFirst.value ? "prev" : !1;
    }), m = b(() => {
      var S;
      return d.value ? e.errorIcon : f.value ? e.completeIcon : (S = o.value) != null && S.isSelected.value && e.editable ? e.editIcon : e.icon;
    }), y = b(() => ({
      canEdit: c.value,
      hasError: d.value,
      hasCompleted: f.value,
      title: e.title,
      subtitle: e.subtitle,
      step: i.value,
      value: e.value
    })), g = b(() => ({
      ...y.value,
      prev: k,
      next: h
    }));
    function h() {
      var S;
      t("click:next"), !((S = o.value) != null && S.isLast.value) && o.value.group.next();
    }
    function k() {
      t("click:prev"), o.value.group.prev();
    }
    return H(() => {
      var V;
      const S = (f.value || ((V = o.value) == null ? void 0 : V.isSelected.value)) && !d.value && !e.disabled, I = !e.hideActions || !!a.actions, T = ir.filterProps(e);
      return r(ir, N({
        _as: "VStepperVerticalItem",
        ref: l
      }, T, {
        class: ["v-stepper-vertical-item", {
          "v-stepper-vertical-item--complete": f.value,
          "v-stepper-vertical-item--disabled": e.disabled,
          "v-stepper-vertical-item--editable": c.value,
          "v-stepper-vertical-item--error": d.value
        }, e.class],
        readonly: !e.editable,
        style: e.style,
        color: "",
        "hide-actions": !1,
        value: i.value
      }), {
        title: () => {
          var C, B;
          return r(ie, null, [r(yt, {
            key: "stepper-avatar",
            class: "v-stepper-vertical-item__avatar",
            color: S ? e.color : void 0,
            size: 24,
            start: !0
          }, {
            default: () => {
              var x;
              return [((x = a.icon) == null ? void 0 : x.call(a, y.value)) ?? (m.value ? r(ke, {
                icon: m.value
              }, null) : i.value)];
            }
          }), r("div", null, [r("div", {
            class: "v-stepper-vertical-item__title"
          }, [((C = a.title) == null ? void 0 : C.call(a, y.value)) ?? e.title]), r("div", {
            class: "v-stepper-vertical-item__subtitle"
          }, [((B = a.subtitle) == null ? void 0 : B.call(a, y.value)) ?? e.subtitle])])]);
        },
        text: () => {
          var C, B;
          return r(ie, null, [((C = a.default) == null ? void 0 : C.call(a, y.value)) ?? e.text, I && r(me, {
            defaults: {
              VStepperVerticalActions: {
                disabled: v.value,
                finish: (B = o.value) == null ? void 0 : B.isLast.value
              }
            }
          }, {
            default: () => {
              var x;
              return [((x = a.actions) == null ? void 0 : x.call(a, g.value)) ?? r(Ib, {
                "onClick:next": h,
                "onClick:prev": k
              }, {
                prev: a.prev ? () => {
                  var w;
                  return (w = a.prev) == null ? void 0 : w.call(a, g.value);
                } : void 0,
                next: a.next ? () => {
                  var w;
                  return (w = a.next) == null ? void 0 : w.call(a, g.value);
                } : void 0
              })];
            }
          })]);
        }
      });
    }), {};
  }
}), Ab = M({
  prevText: {
    type: String,
    default: "$vuetify.stepper.prev"
  },
  nextText: {
    type: String,
    default: "$vuetify.stepper.next"
  },
  ...Ic(),
  ...Ve(kc({
    mandatory: "force",
    variant: "accordion"
  }), ["static"])
}, "VStepperVertical"), SS = O()({
  name: "VStepperVertical",
  props: Ab(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = W(), {
      color: l,
      eager: i,
      editable: o,
      prevText: u,
      nextText: s,
      hideActions: c
    } = Wt(e), d = le(e, "modelValue"), f = b(() => e.items.map((v, m) => {
      const y = Re(v, e.itemTitle, v), g = Re(v, e.itemValue, m + 1);
      return {
        title: y,
        value: g,
        raw: v
      };
    }));
    return De({
      VStepperVerticalItem: {
        color: l,
        eager: i,
        editable: o,
        prevText: u,
        nextText: s,
        hideActions: c,
        static: !0
      },
      VStepperActions: {
        color: l
      }
    }), H(() => {
      const v = or.filterProps(e);
      return r(or, N(v, {
        modelValue: d.value,
        "onUpdate:modelValue": (m) => d.value = m,
        ref: a,
        class: ["v-stepper", {
          "v-stepper--alt-labels": e.altLabels,
          "v-stepper--flat": e.flat,
          "v-stepper--non-linear": e.nonLinear,
          "v-stepper--mobile": e.mobile
        }, e.class],
        style: e.style
      }), {
        ...t,
        default: (m) => {
          var h;
          let {
            prev: y,
            next: g
          } = m;
          return r(ie, null, [f.value.map((k) => {
            let {
              raw: S,
              ...I
            } = k;
            return r(Tb, I, {
              ...t,
              default: t[`item.${I.value}`]
            });
          }), (h = t.default) == null ? void 0 : h.call(t, {
            prev: y,
            next: g,
            step: d.value
          })]);
        }
      });
    }), {};
  }
}), wS = O()({
  name: "VPullToRefresh",
  props: {
    disabled: Boolean,
    pullDownThreshold: {
      type: Number,
      default: 64
    }
  },
  emits: {
    load: (e) => !0
  },
  setup(e, n) {
    let {
      slots: t,
      emit: a
    } = n, l = 0, i = [];
    const o = K(0), u = W(), s = K(!1), c = K(!1), d = K(!1), f = b(() => o.value >= e.pullDownThreshold && !s.value), v = b(() => pe(o.value, 0, e.pullDownThreshold));
    function m(h) {
      s.value || e.disabled || (d.value = !0, l = "clientY" in h ? h.clientY : h.touches[0].clientY);
    }
    function y(h) {
      if (s.value || !d.value || e.disabled) return;
      const k = "clientY" in h ? h.clientY : h.touches[0].clientY;
      i.length && !i[0].scrollTop && (o.value = k - l);
    }
    function g(h) {
      s.value || e.disabled || (d.value = !1, f.value ? (a("load", {
        done: function() {
          s.value && (o.value = 0, s.value = !1);
        }
      }), s.value = !0) : o.value = 0);
    }
    Ke(() => {
      i = Zn(u.value);
    }), X([v, s], () => {
      if (i.length) {
        const h = v.value && !s.value;
        i.forEach((k) => k.style.overflow = h ? "hidden" : "auto");
      }
    }), X(v, (h, k) => {
      c.value = h < k;
    }), H(() => {
      var h;
      return r("div", {
        class: ["v-pull-to-refresh"],
        onTouchstart: m,
        onTouchmove: y,
        onTouchend: g,
        onMousedown: m,
        onMouseup: g,
        onMouseleave: g,
        onMousemove: y,
        ref: u
      }, [r("div", {
        class: ["v-pull-to-refresh__pull-down", {
          "v-pull-to-refresh__pull-down--touching": d.value
        }],
        style: {
          top: Z(-1 * e.pullDownThreshold + v.value),
          height: Z(e.pullDownThreshold)
        }
      }, [t.pullDownPanel ? t.pullDownPanel({
        canRefresh: f.value,
        goingUp: c.value,
        refreshing: s.value
      }) : r("div", {
        class: ["v-pull-to-refresh__pull-down-default"]
      }, [s.value ? r(un, {
        indeterminate: !0,
        active: !1
      }, null) : r(ke, {
        icon: f.value || c.value ? "$sortAsc" : "$sortDesc"
      }, null)])]), r("div", {
        class: ["v-pull-to-refresh__scroll-container", {
          "v-pull-to-refresh__scroll-container--touching": d.value
        }],
        style: {
          top: Z(v.value)
        }
      }, [(h = t.default) == null ? void 0 : h.call(t)])]);
    });
  }
}), Bb = M({
  // TODO: Port this to Snackbar on dev
  closable: [Boolean, String],
  closeText: {
    type: String,
    default: "$vuetify.dismiss"
  },
  modelValue: {
    type: Array,
    default: () => []
  },
  ...Ve(wc(), ["modelValue"])
}, "VSnackbarQueue"), xS = O()({
  name: "VSnackbarQueue",
  props: Bb(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    const {
      t: l
    } = Te(), i = K(!1), o = K(!1), u = K();
    X(() => e.modelValue.length, (v, m) => {
      !o.value && v > m && c();
    }), X(i, (v) => {
      v && (o.value = !0);
    });
    function s() {
      e.modelValue.length ? c() : (u.value = void 0, o.value = !1);
    }
    function c() {
      const [v, ...m] = e.modelValue;
      t("update:modelValue", m), u.value = typeof v == "string" ? {
        text: v
      } : v, Se(() => {
        i.value = !0;
      });
    }
    function d() {
      i.value = !1;
    }
    const f = b(() => ({
      color: typeof e.closable == "string" ? e.closable : void 0,
      text: l(e.closeText)
    }));
    H(() => {
      const v = !!(e.closable || a.actions), {
        modelValue: m,
        ...y
      } = vr.filterProps(e);
      return r(ie, null, [o.value && !!u.value && (a.default ? r(me, {
        defaults: {
          VSnackbar: u.value
        }
      }, {
        default: () => [a.default({
          item: u.value
        })]
      }) : r(vr, N(y, u.value, {
        modelValue: i.value,
        "onUpdate:modelValue": (g) => i.value = g,
        onAfterLeave: s
      }), {
        text: a.text ? () => {
          var g;
          return (g = a.text) == null ? void 0 : g.call(a, {
            item: u.value
          });
        } : void 0,
        actions: v ? () => r(ie, null, [a.actions ? r(me, {
          defaults: {
            VBtn: f.value
          }
        }, {
          default: () => [a.actions({
            item: u.value,
            props: {
              onClick: d
            }
          })]
        }) : r(he, N(f.value, {
          onClick: d
        }), null)]) : void 0
      }))]);
    });
  }
});
function tn(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 2;
  return String(e).padStart(n, "0");
}
const Db = M({
  allowedValues: Function,
  ampm: Boolean,
  color: String,
  disabled: Boolean,
  displayedValue: null,
  double: Boolean,
  format: {
    type: Function,
    default: (e) => e
  },
  max: {
    type: Number,
    required: !0
  },
  min: {
    type: Number,
    required: !0
  },
  scrollable: Boolean,
  readonly: Boolean,
  rotate: {
    type: Number,
    default: 0
  },
  step: {
    type: Number,
    default: 1
  },
  modelValue: {
    type: Number
  }
}, "VTimePickerClock"), wr = O()({
  name: "VTimePickerClock",
  props: Db(),
  emits: {
    change: (e) => !0,
    input: (e) => !0
  },
  setup(e, n) {
    let {
      emit: t
    } = n;
    const a = W(null), l = W(null), i = W(void 0), o = W(!1), u = W(null), s = W(null), {
      textColorClasses: c,
      textColorStyles: d
    } = Ue(F(e, "color")), {
      backgroundColorClasses: f,
      backgroundColorStyles: v
    } = Ce(F(e, "color")), m = b(() => e.max - e.min + 1), y = b(() => e.double ? m.value / 2 : m.value), g = b(() => 360 / y.value), h = b(() => g.value * Math.PI / 180), k = b(() => e.modelValue == null ? e.min : e.modelValue), S = b(() => 0.62), I = b(() => {
      const z = [];
      for (let p = e.min; p <= e.max; p = p + e.step)
        z.push(p);
      return z;
    });
    X(() => e.modelValue, (z) => {
      i.value = z;
    });
    function T(z) {
      i.value !== z && (i.value = z), t("input", z);
    }
    function V(z) {
      return !e.allowedValues || e.allowedValues(z);
    }
    function C(z) {
      if (!e.scrollable || e.disabled) return;
      z.preventDefault();
      const p = Math.sign(-z.deltaY || 1);
      let E = k.value;
      do
        E = E + p, E = (E - e.min + m.value) % m.value + e.min;
      while (!V(E) && E !== k.value);
      E !== e.displayedValue && T(E);
    }
    function B(z) {
      return e.double && z - e.min >= y.value;
    }
    function x(z) {
      return B(z) ? S.value : 1;
    }
    function w(z) {
      const p = e.rotate * Math.PI / 180;
      return {
        x: Math.sin((z - e.min) * h.value + p) * x(z),
        y: -Math.cos((z - e.min) * h.value + p) * x(z)
      };
    }
    function A(z, p) {
      const E = (Math.round(z / g.value) + (p ? y.value : 0)) % m.value + e.min;
      return z < 360 - g.value / 2 ? E : p ? e.max - y.value + 1 : e.min;
    }
    function _(z) {
      const {
        x: p,
        y: E
      } = w(z);
      return {
        left: `${50 + p * 50}%`,
        top: `${50 + E * 50}%`
      };
    }
    function P(z, p) {
      const E = p.x - z.x, L = p.y - z.y;
      return Math.sqrt(E * E + L * L);
    }
    function D(z, p) {
      const E = 2 * Math.atan2(p.y - z.y - P(z, p), p.x - z.x);
      return Math.abs(E * 180 / Math.PI);
    }
    function $(z) {
      u.value === null && (u.value = z), s.value = z, T(z);
    }
    function R(z) {
      var Q, ve;
      if (z.preventDefault(), !o.value && z.type !== "click" || !a.value) return;
      const {
        width: p,
        top: E,
        left: L
      } = (Q = a.value) == null ? void 0 : Q.getBoundingClientRect(), {
        width: G
      } = ((ve = l.value) == null ? void 0 : ve.getBoundingClientRect()) ?? {
        width: 0
      }, {
        clientX: ne,
        clientY: te
      } = "touches" in z ? z.touches[0] : z, ue = {
        x: p / 2,
        y: -p / 2
      }, Y = {
        x: ne - L,
        y: E - te
      }, ae = Math.round(D(ue, Y) - e.rotate + 360) % 360, oe = e.double && P(ue, Y) < (G + G * S.value) / 4, Pe = Math.ceil(15 / g.value);
      let de;
      for (let U = 0; U < Pe; U++)
        if (de = A(ae + U * g.value, oe), V(de) || (de = A(ae - U * g.value, oe), V(de))) return $(de);
    }
    function j(z) {
      e.disabled || (z.preventDefault(), window.addEventListener("mousemove", R), window.addEventListener("touchmove", R), window.addEventListener("mouseup", q), window.addEventListener("touchend", q), u.value = null, s.value = null, o.value = !0, R(z));
    }
    function q(z) {
      z.stopPropagation(), window.removeEventListener("mousemove", R), window.removeEventListener("touchmove", R), window.removeEventListener("mouseup", q), window.removeEventListener("touchend", q), o.value = !1, s.value !== null && V(s.value) && t("change", s.value);
    }
    H(() => r("div", {
      class: [{
        "v-time-picker-clock": !0,
        "v-time-picker-clock--indeterminate": e.modelValue == null,
        "v-time-picker-clock--readonly": e.readonly
      }],
      onMousedown: j,
      onTouchstart: j,
      onWheel: C,
      ref: a
    }, [r("div", {
      class: "v-time-picker-clock__inner",
      ref: l
    }, [r("div", {
      class: [{
        "v-time-picker-clock__hand": !0,
        "v-time-picker-clock__hand--inner": B(e.modelValue)
      }, c.value],
      style: [{
        transform: `rotate(${e.rotate + g.value * (k.value - e.min)}deg) scaleY(${x(k.value)})`
      }, d.value]
    }, null), I.value.map((z) => {
      const p = z === k.value;
      return r("div", {
        class: [{
          "v-time-picker-clock__item": !0,
          "v-time-picker-clock__item--active": p,
          "v-time-picker-clock__item--disabled": e.disabled || !V(z)
        }, p && f.value],
        style: [_(z), p && v.value]
      }, [r("span", null, [e.format(z)])]);
    })])]));
  }
});
var Oe = /* @__PURE__ */ function(e) {
  return e[e.Hour = 1] = "Hour", e[e.Minute = 2] = "Minute", e[e.Second = 3] = "Second", e;
}(Oe || {});
const Mb = M({
  ampm: Boolean,
  ampmInTitle: Boolean,
  ampmReadonly: Boolean,
  color: String,
  disabled: Boolean,
  hour: Number,
  minute: Number,
  second: Number,
  period: String,
  readonly: Boolean,
  useSeconds: Boolean,
  selecting: Number,
  value: Number
}, "VTimePickerControls"), xr = O()({
  name: "VTimePickerControls",
  props: Mb(),
  emits: {
    "update:period": (e) => !0,
    "update:selecting": (e) => !0
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    const {
      t: l
    } = Te();
    return H(() => {
      let i = e.hour;
      return e.ampm && (i = i ? (i - 1) % 12 + 1 : 12), r("div", {
        class: "v-time-picker-controls"
      }, [r("div", {
        class: {
          "v-time-picker-controls__time": !0,
          "v-time-picker-controls__time--with-seconds": e.useSeconds
        }
      }, [r(he, {
        active: e.selecting === 1,
        color: e.selecting === 1 ? e.color : void 0,
        disabled: e.disabled,
        variant: "tonal",
        class: {
          "v-time-picker-controls__time__btn": !0,
          "v-time-picker-controls__time--with-ampm__btn": e.ampm,
          "v-time-picker-controls__time--with-seconds__btn": e.useSeconds
        },
        text: e.hour == null ? "--" : tn(`${i}`),
        onClick: () => t("update:selecting", Oe.Hour)
      }, null), r("span", {
        class: ["v-time-picker-controls__time__separator", {
          "v-time-picker-controls--with-seconds__time__separator": e.useSeconds
        }]
      }, [Pt(":")]), r(he, {
        active: e.selecting === 2,
        color: e.selecting === 2 ? e.color : void 0,
        class: {
          "v-time-picker-controls__time__btn": !0,
          "v-time-picker-controls__time__btn__active": e.selecting === 2,
          "v-time-picker-controls__time--with-ampm__btn": e.ampm,
          "v-time-picker-controls__time--with-seconds__btn": e.useSeconds
        },
        disabled: e.disabled,
        variant: "tonal",
        text: e.minute == null ? "--" : tn(e.minute),
        onClick: () => t("update:selecting", Oe.Minute)
      }, null), e.useSeconds && r("span", {
        class: ["v-time-picker-controls__time__separator", {
          "v-time-picker-controls--with-seconds__time__separator": e.useSeconds
        }],
        key: "secondsDivider"
      }, [Pt(":")]), e.useSeconds && r(he, {
        key: "secondsVal",
        variant: "tonal",
        onClick: () => t("update:selecting", Oe.Second),
        class: {
          "v-time-picker-controls__time__btn": !0,
          "v-time-picker-controls__time__btn__active": e.selecting === 3,
          "v-time-picker-controls__time--with-seconds__btn": e.useSeconds
        },
        disabled: e.disabled,
        text: e.second == null ? "--" : tn(e.second)
      }, null), e.ampm && e.ampmInTitle && r("div", {
        class: ["v-time-picker-controls__ampm", {
          "v-time-picker-controls__ampm--readonly": e.ampmReadonly
        }]
      }, [r(he, {
        active: e.period === "am",
        color: e.period === "am" ? e.color : void 0,
        class: {
          "v-time-picker-controls__ampm__am": !0,
          "v-time-picker-controls__ampm__btn": !0,
          "v-time-picker-controls__ampm__btn__active": e.period === "am"
        },
        disabled: e.disabled,
        text: l("$vuetify.timePicker.am"),
        variant: e.disabled && e.period === "am" ? "elevated" : "tonal",
        onClick: () => e.period !== "am" ? t("update:period", "am") : null
      }, null), r(he, {
        active: e.period === "pm",
        color: e.period === "pm" ? e.color : void 0,
        class: {
          "v-time-picker-controls__ampm__pm": !0,
          "v-time-picker-controls__ampm__btn": !0,
          "v-time-picker-controls__ampm__btn__active": e.period === "pm"
        },
        disabled: e.disabled,
        text: l("$vuetify.timePicker.pm"),
        variant: e.disabled && e.period === "pm" ? "elevated" : "tonal",
        onClick: () => e.period !== "pm" ? t("update:period", "pm") : null
      }, null)])])]);
    }), {};
  }
}), Eb = ct(24), pc = ct(12), pb = pc.map((e) => e + 12);
ct(60);
const $b = {
  1: "hour",
  2: "minute",
  3: "second"
}, Fb = M({
  allowedHours: [Function, Array],
  allowedMinutes: [Function, Array],
  allowedSeconds: [Function, Array],
  ampmInTitle: Boolean,
  disabled: Boolean,
  format: {
    type: String,
    default: "ampm"
  },
  max: String,
  min: String,
  modelValue: null,
  readonly: Boolean,
  scrollable: Boolean,
  useSeconds: Boolean,
  ...Ve(Wi({
    title: "$vuetify.timePicker.title"
  }), ["landscape"])
}, "VTimePicker"), VS = O()({
  name: "VTimePicker",
  props: Fb(),
  emits: {
    "update:hour": (e) => !0,
    "update:minute": (e) => !0,
    "update:period": (e) => !0,
    "update:second": (e) => !0,
    "update:modelValue": (e) => !0
  },
  setup(e, n) {
    let {
      emit: t,
      slots: a
    } = n;
    const {
      t: l
    } = Te(), i = W(null), o = W(null), u = W(null), s = W(null), c = W(null), d = W(null), f = W("am"), v = W(Oe.Hour), m = W(null), y = W(null), g = b(() => {
      let P;
      if (e.allowedHours instanceof Array ? P = (R) => e.allowedHours.includes(R) : P = e.allowedHours, !e.min && !e.max) return P;
      const D = e.min ? Number(e.min.split(":")[0]) : 0, $ = e.max ? Number(e.max.split(":")[0]) : 23;
      return (R) => R >= D * 1 && R <= $ * 1 && (!P || P(R));
    }), h = b(() => {
      let P;
      const D = !g.value || i.value === null || g.value(i.value);
      if (e.allowedMinutes instanceof Array ? P = (E) => e.allowedMinutes.includes(E) : P = e.allowedMinutes, !e.min && !e.max)
        return D ? P : () => !1;
      const [$, R] = e.min ? e.min.split(":").map(Number) : [0, 0], [j, q] = e.max ? e.max.split(":").map(Number) : [23, 59], z = $ * 60 + R * 1, p = j * 60 + q * 1;
      return (E) => {
        const L = 60 * i.value + E;
        return L >= z && L <= p && D && (!P || P(E));
      };
    }), k = b(() => {
      let P;
      const $ = (!g.value || i.value === null || g.value(i.value)) && (!h.value || o.value === null || h.value(o.value));
      if (e.allowedSeconds instanceof Array ? P = (ne) => e.allowedSeconds.includes(ne) : P = e.allowedSeconds, !e.min && !e.max)
        return $ ? P : () => !1;
      const [R, j, q] = e.min ? e.min.split(":").map(Number) : [0, 0, 0], [z, p, E] = e.max ? e.max.split(":").map(Number) : [23, 59, 59], L = R * 3600 + j * 60 + (q || 0) * 1, G = z * 3600 + p * 60 + (E || 0) * 1;
      return (ne) => {
        const te = 3600 * i.value + 60 * o.value + ne;
        return te >= L && te <= G && $ && (!P || P(ne));
      };
    }), S = b(() => e.format === "ampm");
    X(() => e.modelValue, (P) => B(P)), Ke(() => {
      B(e.modelValue);
    });
    function I() {
      return i.value != null && o.value != null && (!e.useSeconds || u.value != null) ? `${tn(i.value)}:${tn(o.value)}` + (e.useSeconds ? `:${tn(u.value)}` : "") : null;
    }
    function T() {
      const P = I();
      P !== null && t("update:modelValue", P);
    }
    function V(P) {
      return P ? (P - 1) % 12 + 1 : 12;
    }
    function C(P, D) {
      return P % 12 + (D === "pm" ? 12 : 0);
    }
    function B(P) {
      if (P == null || P === "")
        i.value = null, o.value = null, u.value = null;
      else if (P instanceof Date)
        i.value = P.getHours(), o.value = P.getMinutes(), u.value = P.getSeconds();
      else {
        const [D, , $, , R, j] = P.trim().toLowerCase().match(/^(\d+):(\d+)(:(\d+))?([ap]m)?$/) || new Array(6);
        i.value = j ? C(parseInt(D, 10), j) : parseInt(D, 10), o.value = parseInt($, 10), u.value = parseInt(R || 0, 10);
      }
      f.value = i.value == null || i.value < 12 ? "am" : "pm";
    }
    function x(P, D) {
      const $ = g.value;
      if (!$) return D;
      const R = S.value ? D < 12 ? pc : pb : Eb;
      return ((R.find((q) => $((q + D) % R.length + R[0])) || 0) + D) % R.length + R[0];
    }
    function w(P) {
      if (f.value = P, i.value != null) {
        const D = i.value + (f.value === "am" ? -12 : 12);
        i.value = x("hour", D);
      }
      return t("update:period", P), T(), !0;
    }
    function A(P) {
      v.value === Oe.Hour ? i.value = S.value ? C(P, f.value) : P : v.value === Oe.Minute ? o.value = P : u.value = P;
    }
    function _(P) {
      switch ($b[v.value]) {
        case "hour":
          t("update:hour", P);
          break;
        case "minute":
          t("update:minute", P);
          break;
        case "second":
          t("update:second", P);
          break;
      }
      const D = v.value === (e.useSeconds ? Oe.Second : Oe.Minute);
      v.value === Oe.Hour ? v.value = Oe.Minute : e.useSeconds && v.value === Oe.Minute && (v.value = Oe.Second), !(i.value === s.value && o.value === c.value && (!e.useSeconds || u.value === d.value) || I() === null) && (s.value = i.value, c.value = o.value, e.useSeconds && (d.value = u.value), D && T());
    }
    H(() => {
      const P = Ra.filterProps(e), D = xr.filterProps(e), $ = wr.filterProps(Ve(e, ["format", "modelValue", "min", "max"]));
      return r(Ra, N(P, {
        color: void 0,
        class: ["v-time-picker", e.class],
        style: e.style
      }), {
        title: () => {
          var R;
          return ((R = a.title) == null ? void 0 : R.call(a)) ?? r("div", {
            class: "v-time-picker__title"
          }, [l(e.title)]);
        },
        header: () => r(xr, N(D, {
          ampm: S.value || e.ampmInTitle,
          ampmReadonly: S.value && !e.ampmInTitle,
          hour: i.value,
          minute: o.value,
          period: f.value,
          second: u.value,
          selecting: v.value,
          "onUpdate:period": (R) => w(R),
          "onUpdate:selecting": (R) => v.value = R,
          ref: m
        }), null),
        default: () => r(wr, N($, {
          allowedValues: v.value === Oe.Hour ? g.value : v.value === Oe.Minute ? h.value : k.value,
          double: v.value === Oe.Hour && !S.value,
          format: v.value === Oe.Hour ? S.value ? V : (R) => R : (R) => tn(R, 2),
          max: v.value === Oe.Hour ? S.value && f.value === "am" ? 11 : 23 : 59,
          min: v.value === Oe.Hour && S.value && f.value === "pm" ? 12 : 0,
          size: 20,
          step: v.value === Oe.Hour ? 1 : 5,
          modelValue: v.value === Oe.Hour ? i.value : v.value === Oe.Minute ? o.value : u.value,
          onChange: _,
          onInput: A,
          ref: y
        }), null),
        actions: a.actions
      });
    });
  }
}), Lb = M({
  ...Ve(ts({
    collapseIcon: "$treeviewCollapse",
    expandIcon: "$treeviewExpand"
  }), ["subgroup"])
}, "VTreeviewGroup"), Vr = O()({
  name: "VTreeviewGroup",
  props: Lb(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = W(), l = b(() => {
      var o;
      return (o = a.value) != null && o.isOpen ? e.collapseIcon : e.expandIcon;
    }), i = b(() => {
      var o;
      return {
        VTreeviewItem: {
          prependIcon: void 0,
          appendIcon: void 0,
          active: (o = a.value) == null ? void 0 : o.isOpen,
          toggleIcon: l.value
        }
      };
    });
    return H(() => {
      const o = $a.filterProps(e);
      return r($a, N(o, {
        ref: a,
        class: ["v-treeview-group", e.class],
        subgroup: !0
      }), {
        ...t,
        activator: t.activator ? (u) => r(ie, null, [r(me, {
          defaults: i.value
        }, {
          default: () => {
            var s;
            return [(s = t.activator) == null ? void 0 : s.call(t, u)];
          }
        })]) : void 0
      });
    }), {};
  }
}), $c = Symbol.for("vuetify:v-treeview"), Ob = M({
  loading: Boolean,
  onToggleExpand: Ye(),
  toggleIcon: re,
  ...ns({
    slim: !0
  })
}, "VTreeviewItem"), Cr = O()({
  name: "VTreeviewItem",
  props: Ob(),
  setup(e, n) {
    let {
      attrs: t,
      slots: a,
      emit: l
    } = n;
    const i = zn(e, t), o = W(), u = b(() => {
      var f, v;
      return ((f = o.value) == null ? void 0 : f.root.activatable.value) && ((v = o.value) == null ? void 0 : v.isGroupActivator);
    }), s = b(() => {
      var f;
      return !e.disabled && e.link !== !1 && (e.link || i.isClickable.value || e.value != null && !!((f = o.value) != null && f.list) || u.value);
    });
    function c(f) {
      var v, m, y, g;
      !s.value || !u.value && ((v = o.value) != null && v.isGroupActivator) || (m = o.value) != null && m.root.activatable.value && ((g = o.value) == null || g.activate(!((y = o.value) != null && y.isActivated), f));
    }
    const d = ye($c, {
      visibleIds: W()
    }).visibleIds;
    return H(() => {
      var m, y;
      const f = Ve(It.filterProps(e), ["onClick"]), v = a.prepend || e.toggleIcon;
      return r(It, N({
        ref: o
      }, f, {
        active: (m = o.value) == null ? void 0 : m.isActivated,
        class: ["v-treeview-item", {
          "v-treeview-item--activatable-group-activator": u.value,
          "v-treeview-item--filtered": d.value && !d.value.has((y = o.value) == null ? void 0 : y.id)
        }, e.class],
        ripple: !1,
        onClick: e.onClick ?? c
      }), {
        ...a,
        prepend: v ? (g) => {
          var h;
          return r(ie, null, [e.toggleIcon && r(mm, {
            start: !1
          }, {
            default: () => [r(he, {
              density: "compact",
              icon: e.toggleIcon,
              loading: e.loading,
              variant: "text",
              onClick: e.onToggleExpand
            }, {
              loader() {
                return r(un, {
                  indeterminate: "disable-shrink",
                  size: "20",
                  width: "2"
                }, null);
              }
            })]
          }), (h = a.prepend) == null ? void 0 : h.call(a, g)]);
        } : void 0
      });
    }), {};
  }
}), Fc = M({
  loadChildren: Function,
  loadingIcon: {
    type: String,
    default: "$loading"
  },
  items: Array,
  openOnClick: {
    type: Boolean,
    default: void 0
  },
  indeterminateIcon: {
    type: re,
    default: "$checkboxIndeterminate"
  },
  falseIcon: re,
  trueIcon: re,
  returnObject: Boolean,
  selectable: Boolean,
  selectedColor: String,
  selectStrategy: [String, Function, Object]
}, "VTreeviewChildren"), Na = O()({
  name: "VTreeviewChildren",
  props: Fc(),
  setup(e, n) {
    let {
      slots: t
    } = n;
    const a = it(/* @__PURE__ */ new Set()), l = b(() => e.openOnClick != null ? e.openOnClick : e.selectable);
    async function i(u) {
      var s, c;
      try {
        if (!((s = e.items) != null && s.length) || !e.loadChildren) return;
        ((c = u == null ? void 0 : u.children) == null ? void 0 : c.length) === 0 && (a.add(u.value), await e.loadChildren(u.raw));
      } finally {
        a.delete(u.value);
      }
    }
    function o(u, s) {
      e.selectable && u(!s);
    }
    return () => {
      var u, s;
      return ((u = t.default) == null ? void 0 : u.call(t)) ?? ((s = e.items) == null ? void 0 : s.map((c) => {
        var h;
        const {
          children: d,
          props: f
        } = c, v = a.has(c.value), m = {
          prepend: (k) => {
            var S;
            return r(ie, null, [e.selectable && (!d || d && !["leaf", "single-leaf"].includes(e.selectStrategy)) && r("div", null, [r($t, {
              key: c.value,
              modelValue: k.isSelected,
              loading: v,
              color: e.selectedColor,
              indeterminate: k.isIndeterminate,
              indeterminateIcon: e.indeterminateIcon,
              falseIcon: e.falseIcon,
              trueIcon: e.trueIcon,
              onClick: Pl(() => o(k.select, k.isSelected), ["stop"]),
              onKeydown: (I) => {
                ["Enter", "Space"].includes(I.key) && (I.stopPropagation(), o(k.select, k.isSelected));
              }
            }, null)]), (S = t.prepend) == null ? void 0 : S.call(t, {
              ...k,
              item: c.raw,
              internalItem: c
            })]);
          },
          append: t.append ? (k) => {
            var S;
            return (S = t.append) == null ? void 0 : S.call(t, {
              ...k,
              item: c.raw,
              internalItem: c
            });
          } : void 0,
          title: t.title ? (k) => {
            var S;
            return (S = t.title) == null ? void 0 : S.call(t, {
              ...k,
              item: c.raw,
              internalItem: c
            });
          } : void 0
        }, y = Vr.filterProps(f), g = Na.filterProps(e);
        return d ? r(Vr, N(y, {
          value: e.returnObject ? c.raw : y == null ? void 0 : y.value
        }), {
          activator: (k) => {
            let {
              props: S
            } = k;
            const I = {
              ...f,
              ...S,
              value: f == null ? void 0 : f.value,
              onToggleExpand: [() => i(c), S.onClick],
              onClick: l.value ? [() => i(c), S.onClick] : void 0
            };
            return r(Cr, N(I, {
              value: e.returnObject ? Ee(c.raw) : f.value,
              loading: v
            }), m);
          },
          default: () => r(Na, N(g, {
            items: d,
            returnObject: e.returnObject
          }), t)
        }) : ((h = t.item) == null ? void 0 : h.call(t, {
          props: f,
          item: c.raw,
          internalItem: c
        })) ?? r(Cr, N(f, {
          value: e.returnObject ? Ee(c.raw) : f.value
        }), m);
      }));
    };
  }
});
function Lc(e) {
  let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
  for (const t of e)
    n.push(t), t.children && Lc(t.children, n);
  return n;
}
const Rb = M({
  openAll: Boolean,
  search: String,
  ...Gn({
    filterKeys: ["title"]
  }),
  ...Fc(),
  ...Ve(us({
    collapseIcon: "$treeviewCollapse",
    expandIcon: "$treeviewExpand",
    slim: !0
  }), ["itemType", "nav", "openStrategy"]),
  modelValue: {
    type: Array,
    default: () => []
  }
}, "VTreeview"), CS = O()({
  name: "VTreeview",
  props: Rb(),
  emits: {
    "update:opened": (e) => !0,
    "update:activated": (e) => !0,
    "update:selected": (e) => !0,
    "update:modelValue": (e) => !0,
    "click:open": (e) => !0,
    "click:select": (e) => !0
  },
  setup(e, n) {
    let {
      slots: t
    } = n;
    const {
      items: a
    } = rs(e), l = F(e, "activeColor"), i = F(e, "baseColor"), o = F(e, "color"), u = le(e, "activated"), s = le(e, "modelValue"), c = le(e, "selected", e.modelValue), d = b({
      get: () => c.value,
      set(I) {
        c.value = I, s.value = I;
      }
    }), f = W(), v = b(() => e.openAll ? S(a.value) : e.opened), m = b(() => Lc(a.value)), y = F(e, "search"), {
      filteredItems: g
    } = Un(e, m, y), h = b(() => {
      var T;
      if (!y.value) return null;
      const I = (T = f.value) == null ? void 0 : T.getPath;
      return I ? new Set(g.value.flatMap((V) => {
        const C = e.returnObject ? V.raw : V.props.value;
        return [...I(C), ...k(C)].map(Ee);
      })) : null;
    });
    function k(I) {
      var C, B;
      const T = [], V = (((C = f.value) == null ? void 0 : C.children.get(I)) ?? []).slice();
      for (; V.length; ) {
        const x = V.shift();
        x && (T.push(x), V.push(...(((B = f.value) == null ? void 0 : B.children.get(x)) ?? []).slice()));
      }
      return T;
    }
    function S(I) {
      let T = [];
      for (const V of I)
        V.children && (T.push(e.returnObject ? Ee(V.raw) : V.value), V.children && (T = T.concat(S(V.children))));
      return T;
    }
    return Ae($c, {
      visibleIds: h
    }), De({
      VTreeviewGroup: {
        activeColor: l,
        baseColor: i,
        color: o,
        collapseIcon: F(e, "collapseIcon"),
        expandIcon: F(e, "expandIcon")
      },
      VTreeviewItem: {
        activeClass: F(e, "activeClass"),
        activeColor: l,
        baseColor: i,
        color: o,
        density: F(e, "density"),
        disabled: F(e, "disabled"),
        lines: F(e, "lines"),
        variant: F(e, "variant")
      }
    }), H(() => {
      const I = la.filterProps(e), T = Na.filterProps(e);
      return r(la, N({
        ref: f
      }, I, {
        class: ["v-treeview", e.class],
        "open-strategy": "multiple",
        style: e.style,
        opened: v.value,
        activated: u.value,
        "onUpdate:activated": (V) => u.value = V,
        selected: d.value,
        "onUpdate:selected": (V) => d.value = V
      }), {
        default: () => [r(Na, N(T, {
          returnObject: e.returnObject,
          items: a.value
        }), t)]
      });
    }), {};
  }
});
export {
  $m as ClickOutside,
  Xa as Intersect,
  cS as Mutate,
  dS as Resize,
  Kt as Ripple,
  vS as Scroll,
  fS as Tooltip,
  ws as Touch,
  lk as VAlert,
  Af as VAlertTitle,
  Wb as VApp,
  ek as VAppBar,
  nk as VAppBarNavIcon,
  ak as VAppBarTitle,
  sk as VAutocomplete,
  yt as VAvatar,
  Qm as VBadge,
  ck as VBanner,
  eg as VBannerActions,
  tg as VBannerText,
  dk as VBottomNavigation,
  vk as VBottomSheet,
  fk as VBreadcrumbs,
  og as VBreadcrumbsDivider,
  ug as VBreadcrumbsItem,
  he as VBtn,
  $o as VBtnGroup,
  tk as VBtnToggle,
  yS as VCalendar,
  Cl as VCalendarDay,
  kr as VCalendarHeader,
  br as VCalendarInterval,
  yr as VCalendarIntervalEvent,
  wb as VCalendarMonthDay,
  mk as VCard,
  cg as VCardActions,
  gg as VCardItem,
  vg as VCardSubtitle,
  yg as VCardText,
  fg as VCardTitle,
  gk as VCarousel,
  hk as VCarouselItem,
  ik as VCheckbox,
  $t as VCheckboxBtn,
  jn as VChip,
  ok as VChipGroup,
  cu as VClassIcon,
  yk as VCode,
  Pk as VCol,
  bk as VColorPicker,
  kk as VCombobox,
  _o as VComponentIcon,
  Uo as VConfirmEdit,
  Ck as VContainer,
  Ci as VCounter,
  Sk as VDataIterator,
  wk as VDataTable,
  La as VDataTableFooter,
  $n as VDataTableHeaders,
  Zs as VDataTableRow,
  Fn as VDataTableRows,
  Vk as VDataTableServer,
  xk as VDataTableVirtual,
  bS as VDateInput,
  nr as VDatePicker,
  Zo as VDatePickerControls,
  Qo as VDatePickerHeader,
  Jo as VDatePickerMonth,
  er as VDatePickerMonths,
  tr as VDatePickerYears,
  me as VDefaultsProvider,
  Yo as VDialog,
  Yb as VDialogBottomTransition,
  Gb as VDialogTopTransition,
  ci as VDialogTransition,
  Nt as VDivider,
  _k as VEmptyState,
  di as VExpandTransition,
  xu as VExpandXTransition,
  ir as VExpansionPanel,
  ar as VExpansionPanelText,
  lr as VExpansionPanelTitle,
  or as VExpansionPanels,
  Tk as VFab,
  jb as VFabTransition,
  Ma as VFadeTransition,
  fa as VField,
  wa as VFieldLabel,
  Ak as VFileInput,
  Bk as VFooter,
  Dk as VForm,
  Mk as VHover,
  ke as VIcon,
  zt as VImg,
  Ek as VInfiniteScroll,
  et as VInput,
  $k as VItem,
  pk as VItemGroup,
  Fk as VKbd,
  sa as VLabel,
  Lk as VLayout,
  Ok as VLayoutItem,
  Rk as VLazy,
  zb as VLigatureIcon,
  la as VList,
  $a as VListGroup,
  rk as VListImg,
  It as VListItem,
  mm as VListItemAction,
  uk as VListItemMedia,
  im as VListItemSubtitle,
  om as VListItemTitle,
  um as VListSubheader,
  Nk as VLocaleProvider,
  Hk as VMain,
  Mn as VMenu,
  Of as VMessages,
  zk as VNavigationDrawer,
  Wk as VNoSsr,
  kS as VNumberInput,
  jk as VOtpInput,
  Ft as VOverlay,
  Ko as VPagination,
  Yk as VParallax,
  Ra as VPicker,
  ty as VPickerTitle,
  un as VProgressCircular,
  mi as VProgressLinear,
  wS as VPullToRefresh,
  Gk as VRadio,
  Uk as VRadioGroup,
  Kk as VRangeSlider,
  qk as VRating,
  Eo as VResponsive,
  Ik as VRow,
  Su as VScaleTransition,
  Kb as VScrollXReverseTransition,
  Ub as VScrollXTransition,
  Xb as VScrollYReverseTransition,
  qb as VScrollYTransition,
  ks as VSelect,
  sn as VSelectionControl,
  $f as VSelectionControlGroup,
  cn as VSheet,
  Xk as VSkeletonLoader,
  pa as VSlideGroup,
  Zk as VSlideGroupItem,
  Qb as VSlideXReverseTransition,
  Zb as VSlideXTransition,
  Jb as VSlideYReverseTransition,
  wu as VSlideYTransition,
  Go as VSlider,
  vr as VSnackbar,
  xS as VSnackbarQueue,
  Jh as VSpacer,
  Qk as VSparkline,
  Jk as VSpeedDial,
  eS as VStepper,
  Gl as VStepperActions,
  Ry as VStepperHeader,
  Hy as VStepperItem,
  SS as VStepperVertical,
  Ib as VStepperVerticalActions,
  Tb as VStepperVerticalItem,
  Wy as VStepperWindow,
  Yy as VStepperWindowItem,
  su as VSvgIcon,
  tS as VSwitch,
  nS as VSystemBar,
  Xy as VTab,
  Ln as VTable,
  aS as VTabs,
  Qy as VTabsWindow,
  eb as VTabsWindowItem,
  _t as VTextField,
  lS as VTextarea,
  iS as VThemeProvider,
  VS as VTimePicker,
  wr as VTimePickerClock,
  xr as VTimePickerControls,
  rS as VTimeline,
  oS as VTimelineItem,
  po as VToolbar,
  uS as VToolbarItems,
  yu as VToolbarTitle,
  cb as VTooltip,
  CS as VTreeview,
  Vr as VTreeviewGroup,
  Cr as VTreeviewItem,
  sS as VValidation,
  Ii as VVirtualScroll,
  En as VWindow,
  pn as VWindowItem,
  Zv as createVuetify,
  mS as md1,
  gS as md2,
  hS as md3,
  Dt as useDate,
  Hb as useDefaults,
  bt as useDisplay,
  zv as useGoTo,
  mu as useLayout,
  Te as useLocale,
  We as useRtl,
  du as useTheme,
  Qv as version
};
