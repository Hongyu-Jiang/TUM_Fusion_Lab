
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
} await loadCss('data:text/css;base64,LnNtYWxsW2RhdGEtdi1kOGRiOTFhYV17aGVpZ2h0OjI1cHg7d2lkdGg6MjVweH0ubGFyZ2VbZGF0YS12LWQ4ZGI5MWFhXXtoZWlnaHQ6NDBweDt3aWR0aDo0MHB4fS5zbWFsbFtkYXRhLXYtZDhkYjkxYWFdIGNhbnZhc3toZWlnaHQ6MTlweDt3aWR0aDoxOXB4fS5sYXJnZVtkYXRhLXYtZDhkYjkxYWFdIGNhbnZhc3toZWlnaHQ6MzRweDt3aWR0aDozNHB4fS5zbWFsbFtkYXRhLXYtZDhkYjkxYWFdIGltZ3toZWlnaHQ6MThweDt3aWR0aDoxOHB4fS5sYXJnZVtkYXRhLXYtZDhkYjkxYWFdIGltZ3toZWlnaHQ6MzRweDt3aWR0aDozNHB4fS52Y3MtcGxhbm5pbmctbGlzdFtkYXRhLXYtYzYwYzBiOGVde3Njcm9sbGJhci13aWR0aDpub25lOy1tcy1vdmVyZmxvdy1zdHlsZTpub25lO2hlaWdodDozMjRweDtvdmVyZmxvdy15OmF1dG99LnZjcy1wbGFubmluZy1yb3dbZGF0YS12LWM2MGMwYjhlXXt3aWR0aDoyMDBweH0udmNzLXBsYW5uaW5nLWl0ZW1bZGF0YS12LWM2MGMwYjhlXXtib3JkZXI6MXB4IHNvbGlkIHRyYW5zcGFyZW50fS52Y3MtcGxhbm5pbmctaXRlbS0tYWN0aXZlW2RhdGEtdi1jNjBjMGI4ZV17Ym9yZGVyOjFweCBzb2xpZCByZ2IodmFyKC0tdi10aGVtZS1wcmltYXJ5KSl9LnZjcy1wbGFubmluZy1pdGVtLXRpdGxlW2RhdGEtdi1jNjBjMGI4ZV17d2lkdGg6MTMycHh9YS51bmRlcmxpbmVbZGF0YS12LTE1ZmY3N2QyXXt0ZXh0LWRlY29yYXRpb246dW5kZXJsaW5lfQo=');var wi = Object.defineProperty;
var bi = (e, t, n) => t in e ? wi(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var ae = (e, t, n) => bi(e, typeof t != "symbol" ? t + "" : t, n);
import { ref as M, reactive as ie, defineComponent as H, inject as q, provide as an, onUnmounted as Ie, resolveComponent as y, openBlock as F, createElementBlock as Z, createVNode as d, createElementVNode as D, withCtx as u, createTextVNode as k, toDisplayString as T, Fragment as _e, nextTick as Me, watch as U, computed as j, createBlock as x, createCommentVNode as G, withDirectives as Vi, vModelText as Ii, shallowRef as qe, mergeProps as Ue, toRaw as Do, onMounted as Ho, normalizeClass as Kt, renderList as vt, renderSlot as Si, withModifiers as je, getCurrentInstance as Ci } from "../../../assets/vue.js";
import { FeatureStoreLayer as Wo, writeGeoJSONFeature as _t, GeoJSONLayer as Wn, featureFromOptions as Ei, parseGeoJSON as sn, CesiumTilesetCesiumImpl as Pi, CesiumTilesetLayer as De, CesiumMap as Pe, DeclarativeStyleItem as Li, parseFlightOptionsFromGeoJson as Fi, VcsModule as Ti, SingleImageLayer as Go, VectorLayer as He, mercatorProjection as Ko, VcsEvent as Ct, markVolatile as wt, moduleIdSymbol as Q, LayerState as Ze, startCreateFeatureSession as qo, GeometryType as we, Projection as ye, Collection as Je, Viewpoint as rn, AbstractInteraction as Jo, EventType as Zo, vcsLayerName as Et, volatileModuleId as Mi, VectorStyleItem as Pt, TransformationMode as xn, startEditFeaturesSession as Yo, getDefaultHighlightStyle as Gn, writeGeoJSON as Kn, Extent as ki, startSelectFeaturesSession as go, startEditGeometrySession as Xo, SessionType as ve, SelectionMode as Vn, OpenlayersMap as xi, vectorStyleSymbol as Qo, getStyleOptions as $i, VectorProperties as Nt, synchronizeFeatureVisibility as Ai, parseFont as Oi, combineFont as Ui, getStringColor as ea, getDefaultProjection as ta, FlightInstance as zi, exportFlightAsGeoJson as ji, mercatorToCartesian as In, Extent3D as Bi, getDefaultVectorStyleItemOptions as fo, makeOverrideCollection as Ri } from "../../../assets/core.js";
import { NotificationType as B, getPluginAssetUrl as Ee, CollectionManagerComponent as na, VcsFormButton as Ve, CollectionManager as oa, ToolboxType as We, makeEditorCollectionComponentClass as st, createGoToViewpointAction as Ni, VcsViewpointEditor as Di, WindowSlot as se, getColorByKey as Hi, VcsTextArea as rt, VcsTextField as me, VcsFormSection as ge, VcsCheckbox as lt, VcsDatePicker as Wi, VcsDataTable as qn, downloadBlob as Gi, AbstractConfigEditor as Xe, VcsSlider as Jn, VcsLabel as Fe, VcsCoordinate as Zn, createZoomToFeatureAction as ct, createListItemBulkAction as dt, downloadText as ln, downloadURI as Ki, VcsExtent as qi, setupExtentComponentActions as Ji, createZoomToExtentAction as Zi, VcsVectorStyleComponent as aa, VcsVectorPropertiesComponent as ia, VcsFeatureEditingWindow as sa, vectorProperties as ra, VcsSelect as ut, useProxiedAtomicModel as la, createToggleAction as Qe, VcsImportComponent as ca, getAllowedEditorTransformationModes as Yi, EditorTransformationIcons as Xi, createSupportedMapMappingFunction as Qi, createZoomToFlightAction as es, createExportFlightAction as ho, setupFlightListItemPlayer as ts, createListImportAction as da, importFlights as ns, VcsFlightEditor as os, VcsRadio as ua, VcsActionButtonList as pa, VcsTreeviewSearchbar as ma, VcsListItemComponent as as, VcsButton as is, VcsList as ga, VcsActionList as ss, ButtonLocation as cn, createModalAction as rs, ContentTreeItem as ls, StateActionState as Sn, NodeContentTreeItem as cs, BalloonComponent as ds, BalloonFeatureInfoView as us } from "../../../assets/ui.js";
import { Cartesian3 as K, Matrix4 as ue, Cartographic as qt, Color as ps, HeadingPitchRoll as $n, Transforms as fa, Math as $e, Matrix3 as Dt, UniformType as Ce, TextureUniform as Be, PixelFormat as Re, PixelDatatype as Ne, TextureMagnificationFilter as xt, TextureMinificationFilter as $t, CustomShader as ms, CustomShaderMode as gs, LightingModel as fs, VaryingType as hs, Ellipsoid as ys, OrientedBoundingBox as vs } from "../../../assets/cesium.js";
import { ol$Observable$unByKey as Le, Feature as dn, ol$geom$Point as Yn, ol$geom$Polygon as _s, ol$geom$LineString as ws, ol$style$Icon as bs } from "../../../assets/ol.js";
import { VCol as pe, VRow as le, VContainer as X, VListItem as ha, VListItemTitle as Xn, VListItemSubtitle as ya, VCard as be, VDialog as et, VSheet as Qn, VTooltip as va, VCardTitle as Lt, VCardText as Ft, VCardSubtitle as Vs, VForm as un, VList as Is, VDivider as Ss, VIcon as Cs } from "../../../assets/vuetify.js";
let eo = "";
function Es(e) {
  eo = e;
}
let An;
function to(e) {
  An = e;
}
let yo = {};
function _a() {
  return An ? {
    authorization: `Bearer ${An}`,
    ...yo
  } : { ...yo };
}
class Ps extends Error {
  constructor(n, o, a, i, s) {
    super(`Failed to ${o} ${a}. Got status ${n} with reason: ${i}`);
    ae(this, "url");
    ae(this, "method");
    ae(this, "status");
    ae(this, "reason");
    ae(this, "error");
    this.error = s, this.method = o, this.status = n, this.url = a, this.reason = i;
  }
}
function R(e, t, n) {
  let o = e;
  Object.keys(n).filter((i) => n[i] === "path").map((i) => ({ key: i, param: t[i] })).forEach(({ key: i, param: s }) => {
    o = o.replace(`{${i}}`, s.toString());
  });
  const a = new URL(o, eo);
  return Object.keys(n).filter((i) => n[i] === "query" && t[i]).map((i) => ({ key: i, param: t[i] })).forEach(({ key: i, param: s }) => {
    Array.isArray(s) ? s.forEach((r) => {
      a.searchParams.append(i, r.toString());
    }) : a.searchParams.append(i, s.toString());
  }), a.toString();
}
async function ce(e, t, n, o = void 0, a = {}) {
  const i = await fetch(e, {
    method: t,
    body: o,
    headers: { ...a, ..._a() },
    redirect: "follow"
  });
  if (i.status === n)
    return i;
  let s = await i.text(), r;
  try {
    const l = JSON.parse(s);
    l.reason && ({ reason: s } = l), l.error && ({ error: r } = l);
  } catch {
  }
  throw new Ps(i.status, t, e, s, r);
}
function Ls(e, t, n, o = void 0, a = {}) {
  const i = `${eo.replace(/\/$/, "")}/${e.replace(/^\//, "")}`;
  return ce(i, t, n, o, a);
}
async function de(e, t, n, o = void 0, a = {}) {
  return (await ce(e, t, n, o, a)).json();
}
async function wa(e, t, n, o = void 0, a = {}) {
  return (await ce(e, t, n, o, a)).text();
}
async function Fs(e, t, n, o = void 0, a = {}) {
  return (await ce(e, t, n, o, a)).blob();
}
async function Ts() {
  const e = "planner/version", t = "post", n = R(e, {}, {});
  return wa(n, t, 200, void 0, void 0);
}
async function Ms(e) {
  const t = "project/get", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  return de(o, n, 200, a, { "content-type": "application/json" });
}
async function ks(e) {
  const t = "user/login", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  return de(o, n, 200, a, { "content-type": "application/json" });
}
async function xs() {
  const e = "user/logout", t = "post", n = R(e, {}, {});
  await ce(n, t, 200, void 0, void 0);
}
async function ba(e) {
  const t = "user/get", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  return de(o, n, 200, a, { "content-type": "application/json" });
}
async function $s(e) {
  const t = "project-users/{projectId}", n = "get", a = R(t, e, {
    projectId: "path"
  });
  return de(a, n, 200, void 0, void 0);
}
async function As(e) {
  const t = "user/search", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  return de(o, n, 200, a, { "content-type": "application/json" });
}
async function Os(e) {
  const t = "user/request-reset", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  await ce(o, n, 200, a, { "content-type": "application/json" });
}
async function Us(e) {
  const t = "user/reset-password", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  await ce(o, n, 200, a, { "content-type": "application/json" });
}
async function Va(e) {
  const t = "user/register", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  await ce(o, n, 200, a, { "content-type": "application/json" });
}
async function zs(e) {
  const t = "user/verify-email", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  await ce(o, n, 200, a, { "content-type": "application/json" });
}
async function js(e) {
  const t = "group/get-shareable", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  return de(o, n, 200, a, { "content-type": "application/json" });
}
async function Bs(e, t) {
  const n = "planning/upload", o = "post", i = R(n, e, {
    planning_id: "query"
  });
  return de(i, o, 200, t, void 0);
}
async function Rs(e) {
  const t = "planning/input-file", n = "get", a = R(t, e, {
    planningId: "query",
    planningObjectId: "query"
  });
  return Fs(a, n, 200, void 0, void 0);
}
async function Ns(e) {
  const t = "planning/list", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  return de(o, n, 200, a, { "content-type": "application/json" });
}
async function Ds(e) {
  const t = "planning/add", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  return de(o, n, 200, a, { "content-type": "application/json" });
}
async function vo(e) {
  const t = "planning/lock", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  await ce(o, n, 200, a, { "content-type": "application/json" });
}
async function Hs(e) {
  const t = "planning/unlock", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  await ce(o, n, 200, a, { "content-type": "application/json" });
}
async function Ia(e) {
  const t = "planning/update", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  await ce(o, n, 200, a, { "content-type": "application/json" });
}
async function Ws(e) {
  const t = "planning/remove", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  await ce(o, n, 200, a, { "content-type": "application/json" });
}
async function Gs(e) {
  const t = "planning/publish", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  await ce(o, n, 200, a, { "content-type": "application/json" });
}
async function Ks(e) {
  const t = "planning/permission", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  return de(o, n, 200, a, { "content-type": "application/json" });
}
async function qs(e) {
  const t = "planning/share", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  await ce(o, n, 200, a, { "content-type": "application/json" });
}
async function Js(e) {
  const t = "planning/shared-users", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  return de(o, n, 200, a, { "content-type": "application/json" });
}
async function Jt(e) {
  const t = "planning/edit-object", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  await ce(o, n, 200, a, { "content-type": "application/json" });
}
async function Zs(e) {
  const t = "planning/delete-object", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  await ce(o, n, 200, a, { "content-type": "application/json" });
}
async function Ys(e) {
  const t = "planning/object-status", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  return wa(o, n, 200, a, { "content-type": "application/json" });
}
async function pn(e) {
  const t = "planning/get-id", n = "post", o = R(t, {}, {}), a = JSON.stringify(e);
  return de(o, n, 200, a, { "content-type": "application/json" });
}
async function Xs(e, t) {
  const n = "planning/comment/add", o = "post", i = R(n, e, {
    planningId: "query"
  }), s = JSON.stringify(t);
  return de(i, o, 200, s, { "content-type": "application/json" });
}
async function Qs(e, t) {
  const n = "planning/comment/edit", o = "post", i = R(n, e, {
    planningId: "query"
  }), s = JSON.stringify(t);
  return de(i, o, 200, s, { "content-type": "application/json" });
}
async function er(e, t) {
  const n = "planning/comment/delete", o = "post", i = R(n, e, {
    planningId: "query"
  }), s = JSON.stringify(t);
  await ce(i, o, 200, s, { "content-type": "application/json" });
}
async function tr(e) {
  const t = "planning/feature-store/get-layer", n = "get", a = R(t, e, {
    planningId: "query",
    planningObjectId: "query",
    baseUrl: "query"
  });
  return de(a, n, 200, void 0, void 0);
}
async function Sa(e) {
  const t = "planning/feature-store/get-layer-file", n = "get", a = R(t, e, {
    planningId: "query",
    planningObjectId: "query",
    baseUrl: "query",
    asJson: "query",
    onlyStatic: "query",
    bbox: "query"
  });
  return de(a, n, 200, void 0, void 0);
}
async function nr(e, t) {
  const n = "planning/feature-store/append", o = "post", i = R(n, e, {
    planningId: "query",
    planningObjectId: "query"
  });
  await ce(i, o, 200, t, void 0);
}
async function or(e) {
  const t = "planning/feature-store/create", n = "post", a = R(t, e, {
    planningId: "query"
  });
  return de(a, n, 200, void 0, void 0);
}
async function ar(e) {
  const t = "planning/feature-store/get-feature/{planningId}/{planningObjectId}/{featureId}", n = "post", a = R(t, e, {
    planningId: "path",
    planningObjectId: "path",
    featureId: "path"
  });
  return de(a, n, 200, void 0, void 0);
}
async function ir(e, t) {
  const n = "planning/feature-store/calculate-static", o = "post", i = R(n, e, {
    planningId: "query",
    planningObjectId: "query"
  }), s = JSON.stringify(t);
  await ce(i, o, 200, s, { "content-type": "application/json" });
}
async function sr(e, t) {
  const n = "planning/feature-store/bulk", o = "post", i = R(n, e, {
    planningId: "query",
    planningObjectId: "query"
  }), s = JSON.stringify(t);
  return de(i, o, 200, s, { "content-type": "application/json" });
}
async function Ca(e, t) {
  const n = "planning/feature-store/edit-meta", o = "post", i = R(n, e, {
    planningId: "query",
    planningObjectId: "query"
  }), s = JSON.stringify(t);
  return de(i, o, 200, s, { "content-type": "application/json" });
}
const ne = {
  OFF: 1,
  ERROR: 2,
  WARN: 4,
  INFO: 8,
  DEBUG: 16
}, Ae = {
  ERROR: 0,
  WARN: 0,
  INFO: 0,
  DEBUG: 0
};
Ae.ERROR = ne.ERROR | ne.WARN | ne.INFO | ne.DEBUG;
Ae.WARN = ne.WARN | ne.INFO | ne.DEBUG;
Ae.INFO = ne.INFO | ne.DEBUG;
Ae.DEBUG = ne.DEBUG;
const pt = {
  useTimestamp: !1,
  logLevel: ne.INFO
}, Tt = /* @__PURE__ */ new Map();
Tt.set(ne.ERROR, "error");
Tt.set(ne.WARN, "warn");
Tt.set(ne.INFO, "info");
Tt.set(ne.DEBUG, "log");
class Ea {
  /**
   * @param {string=} className
   */
  constructor(t) {
    this.className = t, this.deprecations = /* @__PURE__ */ new Map();
  }
  /**
   * Logs an error message
   * @param {string} msg The message to log.
   * @param {...any} optArgs
   */
  error(t, ...n) {
    pt.logLevel & Ae.ERROR && this._log(String(t), ne.ERROR, n);
  }
  /**
   * Logs a warning message
   * @param {string} msg The message to log.
   * @param {...any} optArgs
   */
  warning(t, ...n) {
    pt.logLevel & Ae.WARN && this._log(String(t), ne.WARN, n);
  }
  /**
   * Deprecate a function. deprecations are stored on the logger
   * @param {string} functionName
   * @param {string=} alternativeFunctionName
   */
  deprecate(t, n) {
    const o = String(t), a = n ? String(n) : null;
    if (!this.deprecations.has(o)) {
      this.deprecations.set(o, a || null);
      let i = `${o} has been deprecated and will be removed`;
      a && (i = `${i}. ${a}`), this.warning(i);
    }
  }
  /**
   * Logs an info message
   * @param {string} msg The message to log.
   * @param {...any} optArgs
   */
  info(t, ...n) {
    pt.logLevel & Ae.INFO && this._log(String(t), ne.INFO, n);
  }
  /**
   * Logs a debug message
   * @param {string} msg The message to log.
   * @param {...any} optArgs
   */
  debug(t, ...n) {
    pt.logLevel & Ae.DEBUG && this._log(String(t), ne.DEBUG, n);
  }
  /**
   * Alias for debug
   * @param {string} msg The message to log.
   * @param {...any} optArgs
   */
  log(t, ...n) {
    pt.logLevel & Ae.DEBUG && this._log(String(t), ne.DEBUG, n);
  }
  /**
   * Logs a message
   * @param {string} msg The message to log.
   * @param {LOG_LEVEL} level
   * @param {Array} optArgs
   * @private
   */
  _log(t, n, o) {
    let a = t;
    this.className && (a = `[${this.className}] ${a}`), console[Tt.get(n)](a, ...o), n & ne.ERROR && (console.group(), console.trace(), console.groupEnd());
  }
}
const On = /* @__PURE__ */ new Map();
let Cn;
function rr() {
  return Cn || (Cn = new Ea()), Cn;
}
function lr(e) {
  const t = new Ea(e);
  return On.set(e, t), t;
}
function ee(e) {
  return e ? On.has(e) ? On.get(e) : lr(e) : rr();
}
function cr(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var dr = function e(t, n) {
  if (t === n) return !0;
  if (t && n && typeof t == "object" && typeof n == "object") {
    if (t.constructor !== n.constructor) return !1;
    var o, a, i;
    if (Array.isArray(t)) {
      if (o = t.length, o != n.length) return !1;
      for (a = o; a-- !== 0; )
        if (!e(t[a], n[a])) return !1;
      return !0;
    }
    if (t.constructor === RegExp) return t.source === n.source && t.flags === n.flags;
    if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === n.valueOf();
    if (t.toString !== Object.prototype.toString) return t.toString() === n.toString();
    if (i = Object.keys(t), o = i.length, o !== Object.keys(n).length) return !1;
    for (a = o; a-- !== 0; )
      if (!Object.prototype.hasOwnProperty.call(n, i[a])) return !1;
    for (a = o; a-- !== 0; ) {
      var s = i[a];
      if (!e(t[s], n[s])) return !1;
    }
    return !0;
  }
  return t !== t && n !== n;
};
const tt = /* @__PURE__ */ cr(dr), ur = {
  title: "VC Planner",
  login: {
    title: "VC Planner Anmeldung",
    login: "Anmelden",
    tooltip: "Am VC Planner anmelden.",
    email: "E-Mail Adresse",
    emailPlaceholder: "jdoe@example.de",
    password: "Passwort",
    passwordPlaceholder: "*********",
    confirmPassword: "Passwort wiederholen",
    required: "Eingabe erforderlich!",
    invalidEmail: "Ungültige E-Mail Adresse!",
    rememberMe: "Angemeldet bleiben",
    passwordRules: {
      minLength: "Passwort muss mindestens {length} Zeichen umfassen.",
      includeSpecial: "Passwort muss ein Sonderzeichen enthalten: !@#$%^&*()\\[]{}-_+=~`|:;\"'<>,./?",
      includeUppercase: "Passwort muss ein Grossbuchstabe enthalten.",
      includeLowercase: "Passwort muss ein Kleinbuchstabe enthalten.",
      includeNumber: "Passwort muss eine Zahl enthalten.",
      mustNotIncludeUsername: "Passwort darf weder Benutzername noch Emailkomponenten enthalten.",
      mustBeValid: "Alle Checks müssen erreicht werden.",
      title: "Sicherheitschecks"
    }
  },
  registration: {
    title: "Registrieren",
    button: "Registrieren",
    username: "Name",
    submit: "Registrieren"
  },
  reset: {
    title: "VC Planner Passwort zurücksetzen",
    button: "Passwort zurücksetzen",
    tooltip: "Sie können Ihr Passwort zurücksetzen.",
    welcome: "Willkommen",
    submit: "Zurücksetzen",
    noMatch: "Passwort stimmt nicht überein!"
  },
  enroll: {
    title: "VC Planner Registrierung",
    welcome: "Willkommen",
    tooltip: "Bitte setzen Sie ein Passwort.",
    submit: "Passwort setzen"
  },
  administration: {
    title: "Planungsverwaltung",
    help: "Bitte fügen Sie eine neue Planung hinzu oder wählen Sie eine vorhandene Planung aus der Liste zum Bearbeiten aus.",
    planningInstances: "Planungsprojekte",
    search: "Suche Projekt",
    add: "Neues Planungsprojekt hinzufügen",
    refresh: "Liste aktualisieren",
    edit: "Planung bearbeiten",
    remove: "Planung löschen",
    save: "Speichern",
    cancel: "Abbrechen",
    apply: "Anwenden",
    close: "Schliessen",
    error: {
      add: "Planung Hinzufügen fehlgeschlagen.",
      remove: "Planung Löschen fehlgeschlagen.",
      login: "Anmeldung fehlgeschlagen.",
      publish: "Veröffentlichen fehlgeschlagen.",
      reset: "Passwort zurücksetzen fehlgeschlagen.",
      share: "Die Freigabe von Berechtigungen ist fehlgeschlagen.",
      registration: "Registrierung fehlgeschlagen.",
      task: "Task fehlgeschalgen"
    },
    success: {
      saved: "Planung gespeichert",
      canceled: "Änderungen zurückgesetzt",
      login: "Sie sind jetzt angemeldet als ",
      logout: "Sie haben sich erfolgreich abgemeldet.",
      verified: "Ihre E-Mail wurde erfolgreich verifiziert. Sie können sich jetzt am VC Planner anmelden.",
      reset: "Passwort erfolgreich zurückgesetzt.",
      requestReset: "Anfrage gesendet. Sie erhalten in Kürze eine E-Mail zum Passwort neu vergeben.",
      share: "Berechtigungen erfolgreich freigegeben.",
      registration: "Registrierung abgeschlossen. Sie müssen Ihr Konto validieren und erhalten in kürze eine Email.",
      task: "Task abgeschlossen"
    },
    sort: {
      alphaAsc: "Alphabetisch (A-Z)",
      alphaDesc: "Alphabetisch (Z-A)",
      updatedDesc: "Neuste Aktualisierung",
      updatedAsc: "Älteste Aktualisierung",
      createdDesc: "Neustes Projekt",
      createdAsc: "Ältestes Projekt"
    }
  },
  view: {
    createdAt: "Erstellungsdatum",
    updatedAt: "Letztes Update",
    createdBy: "Erstellt von",
    updatedBy: "Aktualisiert von",
    more: "Mehr"
  },
  publish: {
    title: "Veröffentlichen Sie Ihr Planungsprojekt",
    tooltip: "Hiermit wird Ihr Planungsprojekt für alle öffentlich zugänglich. Das Planungsprojekt erscheint in der Liste der verfügbaren Elemente Ihrer Karte und ist ohne Anmeldung am VC Planner zugänglich.",
    button: "Veröffentlichen",
    state: "Planung öffentlich. Zum Ändern klicken"
  },
  unpublish: {
    title: "Planungsprojekt privat schalten",
    tooltip: "Hiermit wird die Veröffentlichung Ihres öffentlichen Planungsprojekts aufgehoben. Das Planungsprojekt ist danach nur noch nach Anmeldung am VC Planner verfügbar.",
    button: "Privat schalten",
    state: "Planung privat. Zum Ändern klicken"
  },
  share: {
    title: "Planung teilen",
    users: "Nutzer",
    groups: "Gruppen",
    empty: "Keine Einträge vorhanden",
    invite: {
      title: "Einladungen",
      tooltip: "Neuen Nutzer einladen",
      email: "E-Mail Adresse",
      button: "Einladen",
      failure: "Einladung fehlgeschlagen.",
      success: "Einladungen versandt."
    }
  },
  permission: {
    title: "Rechte",
    read: "Lesen",
    write: "Schreiben",
    comment: "Kommentieren"
  },
  editor: {
    title: "Planungseditor",
    remove: "Element entfernen",
    editName: "Namen & Beschreibung editieren",
    editMetadata: "Metadaten editieren",
    resetMetadata: "Metadaten zurücksetzen",
    inUse: "Diese Planung wird gerade von jemand anderem bearbeitet.",
    selectAll: "Alle selektieren",
    clearSelection: "Auswahl aufheben",
    dropFile: "Dateien hierher ziehen",
    upload: "Dateien hochladen",
    fileTypeError: "Dateitype wird nicht unterstützt.",
    name: "Name",
    description: "Beschreibung",
    metadata: "Metadaten",
    toggleVisibility: "Sichtbarkeit umstellen",
    zoomTo: "Zum Objekt springen",
    zoomToExtent: "Zur Ebene springen",
    zoomToExtentTooltip: "Zur Ausdehung der Ebene springen.",
    layerOptions: "Ebenen Einstellungen",
    mustNotBeEmpty: "Muss befüllt sein",
    placeOnTerrain: "Aufs Gelände legen",
    translate: "Verschieben",
    rotate: "Rotieren",
    requiresCleanState: "Diese Aktion erfordert, dass alle Änderungen gespeichert sind.",
    viewpoints: {
      title: "Ansichten",
      goToViewpoint: "Zur Ansicht springen",
      default: "Als Standardansicht setzen",
      add: "Ansicht hinzufügen",
      edit: "Ansicht bearbeiten",
      name: "Name (ID)",
      viewpointTitle: "Titel",
      viewpointTitlePlaceholder: "Titel der Ansicht",
      groundPosition: "Bodenposition",
      cameraPosition: "Kameraposition",
      distance: "Distanz",
      heading: "Azimut",
      pitch: "Neigung",
      roll: "Querneigung",
      animate: "Animation",
      duration: "Animationsdauer",
      general: "Allgemeine Einstellungen",
      position: "Position",
      orientation: "Orientierung"
    },
    hiddenObject: {
      title: "Versteckte Objekte",
      hide: "Objekt verstecken",
      show: "Objekt anzeigen",
      showSelection: "Selektion anzeigen",
      activate: "Objekt verstecken aktivieren",
      deactivate: "Objekt verstecken deaktivieren"
    },
    flights: {
      title: "Kameraflüge",
      add: "Flug hinzufügen",
      edit: "Flug bearbeiten"
    },
    models: {
      title: "3D Modelle",
      edit: "Model editieren",
      remove: "Model entfernen",
      positionTitle: "Position & Orientierung",
      clickPosition: "Position aus der Karte wählen",
      placeModel: "Model hier platzieren",
      zoomToTooltip: "Zum Model springen",
      scale: "Skalierung"
    },
    vectorLayers: {
      title: "Vektorebenen",
      edit: "Vektorebene editieren",
      select: "Feature selektieren",
      addEmptyLayer: "Vektorebene hinzufügen",
      addEmptyLayerTooltip: "Erstellt eine leere Vektorebene.",
      optimizeLayer: "Ebene optimieren",
      optimizeLayerTooltip: "Statische Repräsentation dieser Ebene berechnen.",
      append: "An Ebene anfügen",
      appendTooltip: "Feature aus einer Datei an die Ebene anfügen.",
      cannotOnDefault: "Aktion kann auf Standardebene nicht ausgeführt werden.",
      defaultLayer: "Standardebene",
      defaultLayerTooltip: "Die Standardebene wird editiert, sollte keine andere Ebene selektiert sein.",
      setDefaultLayerTooltip: "Diese Ebene als Standardebene setzten.",
      create: {
        Point: "Punkte zeichnen",
        Polygon: "Polygone zeichnen",
        LineString: "Linien zeichnen",
        BBox: "Bounding Box zeichnen",
        Circle: "Kreise zeichnen"
      },
      editFeature: "Feature editieren",
      removeFeature: "Feature entfernen",
      editProperties: "Eigenschaften editieren",
      exportSelection: "Selektion exportieren",
      removeSelection: "Selektion entfernen",
      styleOptions: "Stil"
    },
    rasterLayers: {
      title: "Rasterebenen",
      opacity: "Deckkraft",
      opacityError: "Deckkraft muss zwischen 0 und 1 sein",
      translate: "Bild verschieben",
      editVertices: "Bildausdehnung bearbeiten",
      zoomToTooltip: "Zur Bildausdehnung springen",
      position: "Position",
      edit: "Rasterebene editieren"
    },
    mapHandling: {
      title: "Kartenhandhabung",
      zIndex: "Z Index",
      allowPicking: "Auswählen erlauben"
    },
    export: {
      geojson: "Als GeoJSON exportieren",
      gltf: "GLTF Modell herunterladen",
      input: "Originaldatei herunterladen",
      error: "Fehler beim exportieren von "
    },
    tasks: {
      title: "Tasks",
      showErrorMessages: "Fehlermeldungen Anzeigen",
      showErrorMessagesTooltip: "Meldungen diese Objektes anzeigen.",
      errorMessages: "Fehlermeldungen"
    },
    comments: {
      mustBePlaced: "Kommentar muss platziert sein",
      title: "Kommentare",
      titlePlaceholder: "Titel",
      descriptionPlaceholder: "Beschreibung",
      edit: "Kommentar bearbeiten",
      addComment: "Kommentar hinzufügen",
      defaultTitle: "Kommentare",
      infoTitle: "Infos",
      warningTitle: "Warnungen",
      successTitle: "Erfolge",
      zoomTo: "Zu einem Kommentar springen",
      titleAndDescription: "Titel & Beschreibung",
      type: "Kommentar Typ",
      position: "Position",
      placeComment: "Kommentar hier platzieren",
      createHere: "Kommentar hier hinzufügen",
      edited: "Bearbeitet",
      remove: "Kommentar entfernen",
      clickPosition: "Position aus der Karte wählen",
      notAllDeleted: "Sie hatten nicht die Berechtigung alle selektierten Kommentare zu löschen.",
      error: {
        add: "Kommentar hinzufügen fehlgeschlagen",
        save: "Kommentar speichern fehlgeschlagen",
        remove: "Kommentar löschen fehlgeschlagen"
      },
      success: {
        add: "Kommentar hinzugefügt",
        save: "Kommentar gespeichert",
        remove: "Kommentar gelöscht",
        reset: "Veränderungen zurückgesetzt"
      }
    },
    flattenMesh: {
      title: "Meshmodifikation",
      sectionTitle: "Modifikationsoptionen",
      name: "Name",
      layerNames: "Ebenen-Auswahl",
      discard: "Schnitt",
      absoluteHeight: "Absolute Höhe",
      edit: "Meshmodifikation bearbeiten",
      editGeometry: "Geometrie editieren",
      create: "Meshmodifikation erzeugen",
      showFeature: "Feature anzeigen",
      hideFeature: "Feature verstecken",
      upload: "Aus GeoJSON importieren",
      zoomTo: "Zur Modifikation springen",
      remove: "Modifikation entfernen",
      cut: "Schnitt",
      flat: "Ebene",
      flatten: "Ebnen",
      toCut: "Schneiden",
      flattenTooltip: "Aktives Meshes abflachen.",
      toCutTooltip: "Einen Schnitt durch das aktive Mesh erzeugen."
    }
  },
  contentTree: {
    title: "Planungen"
  },
  objectLibrary: {
    title: "Objektbibliothek",
    "Vis-All": "Stadtmobiliar",
    Baustellenabsperrung: "Baustellenabsperrung",
    Bushaltestelle: "Bushaltestellen",
    Einfamilienhaus: "Einfamilienhäuser",
    Freileitungsmast: "Freileitungsmasten",
    Ladestation: "Ladestationen",
    Scheune: "Scheunen",
    Sitzmoobel: "Sitzmöbel",
    Solarmodul: "Solarmodule",
    Strassenlaternen: "Strassenlaternen",
    Windkraftanlage: "Windkraftanlage",
    LOW_SSJX_VZ600_39_500x2400: "Schrankenzaun",
    LOW_SSJX_VZ605_41_1000x250: "Leitbake",
    LOW_SSJX_VZ610_40_H300: "Leitkegel",
    LOW_SSJX_STM1406: "Bushaltestelle",
    LOW_SSJX_STM1482: "Bushaltestelle klein",
    LOW_Einfamilienhaus: "Einfamilienhaus mit Satteldach",
    LOW_Freileitungsmast_gross_32m: "Einebenenmast groß",
    LOW_Freileitungsmast_klein_18m: "Einebenenmast klein",
    LOW_SSJX_STM1333: "Ladesäule",
    LOW_Scheune: "Scheune",
    Bankmodul_Holzsitz_Laerche_mit_Rueckenlehne_auf_Betonblock_850x1800x540: "Stadtbank aus Holz und Beton mit Rückenlehne",
    Bank_Drahtgitter_hellgrau_450x450x1800: "Stadtbank aus Stahl ohne Rückenlehne",
    Bank_Rundholz_Eiche_Metallgestell_hellgrau_460x2000x490: "Stadtbank aus Holz und Stahl ohne Rückenlehne",
    Holzbank_Teak_Metallgestell_grau_830x1250x630: "Stadtbank klein aus Holz und Stahl mit Rückenlehne",
    LOW_Solarmodul_Dachmontage: "Photovoltaik-Modul",
    LOW_Solarmodul_Freianlagen: "Photovoltaik-Freiflächenanlage",
    Lichtstele_Typ_LU_dunkelblau_4500: "Lichtstele dunkelblau",
    Lichtstele_Typ_M_verzinkt_2210: "Lichtstele grau",
    LOW_ANI_Windkraftanlage_mittelgross_80m: "Dreiblättrige-Windkraftanlage mittelgroß",
    LOW_ANI_Windkraftanlage_N_100m: "Dreiblättrige-Windkraftanlage groß",
    Trees: "Bäume",
    Young: "Jung",
    "Young-Lollipop": "Jung",
    "Middle-aged": "mittleren Alters",
    "Middle-aged-Lollipop": "mittleren Alters",
    "Fully-grown": "Ausgewachsen",
    "Fully-grown-Lollipop": "Ausgewachsen",
    Homes: "Gebäude",
    Garages: "Garagen",
    Multihomes: "Mehrfamilienhäuser",
    Singlehomes: "Einfamilienhäuser",
    Doppelgarage_6x6: "Einzelgarage 3mx6m / 18m²",
    Einzelgarage_3x6: "Doppelgarage 3mx6m / 36m²",
    "17x19x11_Mehrfamilienhaus": "Mehrfamilienhaus 17x19x10,5 / 323m²",
    "25x15x13_Mehrfamilienhaus_Walmdach": "Mehrfamilienhaus 25x15x13 / 375m²",
    "25x15x13_Mehrfamilienhaus_Walmdach_fassade": "Mehrfamilienhaus 25x15x13 / 375m²",
    "10x15x10_Einfamilienhaus_gaube": "Einfamilienhaus 10x15x10 / 150m²",
    "10x15x10_Einfamilienhaus_grau": "Einfamilienhaus 10x15x10 / 150m²",
    "12x6x6_Einfamilienhaus_Flachdach": "Einfamilienhaus 12x6x6 / 72m²"
  },
  config: {
    general: "Allgemeine Einstellungen",
    serviceUrl: "Service URL",
    projectId: "Projekt Id",
    mapId: "Karten Id",
    extended: "Erweiterte Einstellungen",
    lockInterval: "Lock Intervall",
    contentTreeWeight: "Inhaltsbaum Gewichtung",
    terrainUrl: "Gelände URL",
    isExtendedPlanner: "FME Erweiterung",
    usePasswordValidation: "Passwortvalidierung verwenden",
    excludeUsername: "Benutzernamen verbieten",
    validationRulesTitle: "Validierungsregeln",
    catalogs: {
      title: "Objektbibliotheken",
      entry: {
        dialog: "Objektbibliothek",
        title: "Titel",
        startClosed: "Zu Beginn geschlossen",
        add: "Neue Objektbibliothek hinzufügen",
        edit: "Objektbibliothek bearbeiten",
        remove: "Objektbibliothek entfernen",
        url: "URL",
        activate: "Standardbibliothek aktivieren",
        deactivate: "Standardbibliothek deaktivieren"
      }
    },
    metadataSchemas: {
      project: "Projekt Metadaten Schema",
      object: "Objekt Metadaten Schema",
      feature: "Feature Metadaten Schema",
      type: "Typ",
      title: "Titel",
      actions: "Aktion",
      addKey: "Schema Eintrag hinzufügen",
      removeKey: "Schema Eintrag entfernen"
    },
    invalidUrl: "Bitte geben Sie eine valide URL an!",
    noFeatureInfo: "Keine Feature Info",
    defaultFeatureInfoName: "Standard Feature Info"
  }
}, pr = {
  planning: ur
}, mr = {
  title: "VC Planner",
  login: {
    title: "VC Planner Login",
    login: "Login",
    tooltip: "Login to the VC Planner.",
    email: "Email Address",
    emailPlaceholder: "jdoe@example.de",
    password: "Password",
    passwordPlaceholder: "*********",
    confirmPassword: "Confirm password",
    required: "Input required!",
    invalidEmail: "Invalid Email address!",
    rememberMe: "Remember me",
    passwordRules: {
      minLength: "Password must have a least {length} characters.",
      includeSpecial: "Password must include one of: !@#$%^&*()\\[]{}-_+=~`|:;\"'<>,./?",
      includeUppercase: "Password must include uppercase letter.",
      includeLowercase: "Password must include lowercase case letter.",
      includeNumber: "Password must include a number.",
      mustNotIncludeUsername: "Password may not include username or email name or email domain.",
      mustBeValid: "All checks must pass.",
      title: "Safety Checks"
    }
  },
  registration: {
    title: "Register",
    button: "Register",
    username: "Name",
    submit: "Register"
  },
  reset: {
    title: "Reset VC Planner password",
    button: "Reset password",
    tooltip: "You can reset your password.",
    welcome: "Welcome",
    submit: "Reset",
    noMatch: "Password does not match!"
  },
  enroll: {
    title: "VC Planner Enrollment",
    welcome: "Welcome",
    tooltip: "Please set a password.",
    submit: "Set password"
  },
  administration: {
    title: "Planning administration",
    help: "Please add a new planning project or select an existing planning project from the list to edit.",
    planningInstances: "Planning projects",
    search: "Search project",
    add: "Add new planning project",
    refresh: "Refresh list",
    edit: "Edit planning",
    remove: "Remove planning",
    save: "Save",
    cancel: "Cancel",
    apply: "Apply",
    close: "Close",
    error: {
      add: "Failed to add planning.",
      remove: "Failed to remove planning.",
      login: "Failed to login.",
      publish: "Failed to publish.",
      reset: "Failed to reset password.",
      share: "Failed to share permissions.",
      registration: "Failed to register.",
      task: "Task failed"
    },
    success: {
      saved: "Saved planning",
      canceled: "Changes reverted",
      login: "You are now logged in as ",
      logout: "You have successfully logged out.",
      verified: "Your email has been successfully verified. You can now log in to the VC Planner.",
      reset: "Password successfully reset.",
      requestReset: "Request sent. You will shortly receive an email to reassign your password.",
      share: "Permissions successfully shared.",
      registration: "Registration complete. You must validate your account and will receive an email shortly.",
      task: "Task finished"
    },
    sort: {
      alphaAsc: "Alphabetically (A-Z)",
      alphaDesc: "Alphabetically (Z-A)",
      updatedDesc: "Latest update",
      updatedAsc: "Oldest update",
      createdDesc: "Latest project",
      createdAsc: "Oldest project"
    }
  },
  view: {
    createdAt: "Creation date",
    updatedAt: "Last update",
    createdBy: "Created by",
    updatedBy: "Updated by",
    more: "More"
  },
  publish: {
    title: "Publish your planning project",
    tooltip: "This will make your planning project publicly available for everyone. The planning project will appear in the list of available items of your map, accessible for everyone without login in to the VC Planner.",
    button: "Publish",
    state: "Planning public. Click to change."
  },
  unpublish: {
    title: "Unpublish your planning project",
    tooltip: "This will unpublish your public planning project. The planning project is then only available after logging in to the VC Planner.",
    button: "Unpublish",
    state: "Planning private. Click to change."
  },
  share: {
    title: "Share planning",
    users: "Users",
    groups: "Groups",
    empty: "No entries available",
    invite: {
      title: "Invites",
      tooltip: "Invite new user",
      email: "Email-Address",
      button: "Invite",
      failure: "Failed to invite users.",
      success: "Users invited."
    }
  },
  permission: {
    title: "Permissions",
    read: "Read",
    write: "Write",
    comment: "Comment"
  },
  editor: {
    title: "Planning editor",
    remove: "Remove element",
    editName: "Edit name & description",
    editMetadata: "Edit metadata",
    resetMetadata: "Reset metadata",
    inUse: "Planning is currently being edited by another user.",
    selectAll: "Select all",
    clearSelection: "Clear selection",
    dropFile: "Dope files here",
    upload: "Upload files",
    fileTypeError: "A file of this type is not allowed.",
    name: "Name",
    description: "Description",
    metadata: "Metadata",
    toggleVisibility: "Toggle visibility",
    zoomTo: "Zoom to object",
    zoomToExtent: "Zoom to extent",
    zoomToExtentTooltip: "Zoom to the layers extent.",
    layerOptions: "Layer Options",
    mustNotBeEmpty: "Must not be empty",
    placeOnTerrain: "Place onto terrain",
    translate: "Translate",
    rotate: "Rotate",
    requiresCleanState: "This action requires all changes to be saved.",
    viewpoints: {
      title: "Viewpoints",
      goToViewpoint: "Go to viewpoint",
      default: "Set default viewpoint",
      add: "Add viewpoint",
      edit: "Edit viewpoint",
      name: "Name (ID)",
      viewpointTitle: "Title",
      viewpointTitlePlaceholder: "Viewpoint title",
      groundPosition: "Ground position",
      cameraPosition: "Camera position",
      distance: "Distance",
      heading: "Azimuth",
      pitch: "Pitch",
      roll: "Roll",
      animate: "Animate",
      duration: "Animation duration",
      general: "General settings",
      position: "Position",
      orientation: "Orientation"
    },
    hiddenObject: {
      title: "Hidden Objects",
      hide: "Hide object",
      show: "Show object",
      showSelection: "Show selected objects",
      activate: "Activate hide objects",
      deactivate: "Deactivate hide objects"
    },
    flights: {
      title: "Camera flights",
      add: "Add flight",
      edit: "Edit flight"
    },
    models: {
      title: "3D Models",
      edit: "Edit Model",
      remove: "Remove Model",
      positionTitle: "Position & Orientation",
      clickPosition: "Pick the models position by clicking the map",
      placeModel: "Place model here",
      zoomToTooltip: "Zoom to model position",
      scale: "Scale"
    },
    vectorLayers: {
      title: "Vector Layers",
      edit: "Edit Vector Layer",
      select: "Select Features",
      addEmptyLayer: "Add layer",
      addEmptyLayerTooltip: "Creates an empty vector layer.",
      optimizeLayer: "Optimize layer",
      optimizeLayerTooltip: "Calculate static representations of this layer.",
      append: "Append to layer",
      appendTooltip: "Append feature to the layer from a file.",
      cannotOnDefault: "Action cannot be performe don default layer.",
      defaultLayer: "Default layer",
      defaultLayerTooltip: "The default layer will be edited if no other layer is selected.",
      setDefaultLayerTooltip: "Set this layer to be the default layer",
      create: {
        Point: "Draw Points",
        Polygon: "Draw Polygons",
        LineString: "Draw Lines",
        BBox: "Draw Boxes",
        Circle: "Draw Circles"
      },
      editFeature: "Edit feature",
      removeFeature: "Remove feature",
      editProperties: "Edit properties",
      exportSelection: "Export selection",
      removeSelection: "Remove selection",
      styleOptions: "Stil"
    },
    rasterLayers: {
      title: "Raster Layers",
      opacity: "Opacity",
      opacityError: "Opacity must be between 0 and 1",
      translate: "Translate image",
      editVertices: "Edit image extent",
      zoomToTooltip: "Zoom to image extent",
      position: "Position",
      edit: "Edit Raster Layer"
    },
    mapHandling: {
      title: "Map Handling",
      zIndex: "Z Index",
      allowPicking: "Allow Picking"
    },
    export: {
      geojson: "Als GeoJSON exportieren",
      gltf: "Download GLTF model",
      input: "Download input file",
      error: "Failed exporting of "
    },
    tasks: {
      title: "Tasks",
      showErrorMessages: "Show Error Messages",
      showErrorMessagesTooltip: "Show the processing messages for this object",
      errorMessages: "Error Messages"
    },
    comments: {
      mustBePlaced: "A comment must be placed",
      title: "Comments",
      titlePlaceholder: "Title",
      descriptionPlaceholder: "Description",
      edit: "Edit comment",
      addComment: "Add comment",
      defaultTitle: "Comments",
      infoTitle: "Infos",
      warningTitle: "Warnings",
      successTitle: "Success",
      zoomTo: "Zoom to comment",
      titleAndDescription: "Title & Description",
      type: "Comment type",
      position: "Position",
      placeComment: "Place comment here",
      createHere: "Create comment here",
      edited: "Edited",
      remove: "Remove comment",
      clickPosition: "Pick the comments position by clicking the map",
      notAllDeleted: "You did not have permission to delete all of the selected comments.",
      error: {
        add: "Failed to add comment",
        save: "Failed to saved comment",
        remove: "Failed to remove comment"
      },
      success: {
        add: "Added comment",
        save: "Saved comment",
        remove: "Removed comment",
        reset: "Changes reverted"
      }
    },
    flattenMesh: {
      title: "Mesh Modification",
      sectionTitle: "Modification Options",
      name: "Name",
      layerNames: "Layer selection",
      discard: "Cut",
      absoluteHeight: "Absolute Height",
      edit: "Edit mesh modification",
      editGeometry: "Edit geometry",
      create: "Create mesh modification",
      showFeature: "Show feature",
      hideFeature: "Hide feature",
      upload: "Import from GeoJSON",
      zoomTo: "Zoom to modification",
      remove: "Remove modification",
      cut: "Cut",
      flat: "Flat",
      flatten: "Flatten",
      toCut: "Cut",
      flattenTooltip: "Flatten currently active mesh.",
      toCutTooltip: "Cut currently active mesh."
    }
  },
  contentTree: {
    title: "Planning"
  },
  objectLibrary: {
    title: "Object Library",
    "Vis-All": "Furniture",
    Baustellenabsperrung: "Traffic barriers",
    Bushaltestelle: "Bus stops",
    Einfamilienhaus: "Detached houses",
    Freileitungsmast: "Power lines",
    Ladestation: "Charging stations",
    Scheune: "Barns",
    Sitzmoobel: "Seats",
    Solarmodul: "Solar modules",
    Strassenlaternen: "Street lighting",
    Windkraftanlage: "Windpower",
    LOW_SSJX_VZ600_39_500x2400: "Traffic barrier",
    LOW_SSJX_VZ605_41_1000x250: "Traffic panel barrier ",
    LOW_SSJX_VZ610_40_H300: "Traffic cone",
    LOW_SSJX_STM1406: "Bus stop",
    LOW_SSJX_STM1482: "Bus stop small",
    LOW_Einfamilienhaus: "Stand-alone house with gable roof",
    LOW_Freileitungsmast_gross_32m: "Transmission tower T-shaped big",
    LOW_Freileitungsmast_klein_18m: "Transmission tower T-shaped small",
    LOW_SSJX_STM1333: "Charging station",
    LOW_Scheune: "Barn",
    Bankmodul_Holzsitz_Laerche_mit_Rueckenlehne_auf_Betonblock_850x1800x540: "Wood and concrete city bench with backrest",
    Bank_Drahtgitter_hellgrau_450x450x1800: "Steel city bench without backrest",
    Bank_Rundholz_Eiche_Metallgestell_hellgrau_460x2000x490: "Wood and steel city bench without backrest",
    Holzbank_Teak_Metallgestell_grau_830x1250x630: "Wood and steel city bench small with backrest",
    LOW_Solarmodul_Dachmontage: "Photovoltaic module",
    LOW_Solarmodul_Freianlagen: "Photovoltaic open-space plant",
    Lichtstele_Typ_LU_dunkelblau_4500: "Light column dark blue",
    Lichtstele_Typ_M_verzinkt_2210: "Light column gray",
    LOW_ANI_Windkraftanlage_mittelgross_80m: "Three-bladed wind turbine medium size",
    LOW_ANI_Windkraftanlage_N_100m: "Three-bladed wind turbine large size",
    Trees: "Trees",
    Young: "Young",
    "Young-Lollipop": "Young",
    "Middle-aged": "Middle-aged",
    "Middle-aged-Lollipop": "Middle-aged",
    "Fully-grown": "Fully-grown",
    "Fully-grown-Lollipop": "Fully-grown",
    Homes: "Homes",
    Garages: "Garages",
    Multihomes: "Apartment buildings",
    Singlehomes: "Detached houses",
    Doppelgarage_6x6: "Single garage 3mx6m / 18sqm",
    Einzelgarage_3x6: "Double garage 3mx6m / 36sqm",
    "17x19x11_Mehrfamilienhaus": "Apartment building 17x19x10,5 / 323sqm",
    "25x15x13_Mehrfamilienhaus_Walmdach": "Apartment building 25x15x13 / 375sqm",
    "25x15x13_Mehrfamilienhaus_Walmdach_fassade": "Apartment building 25x15x13 / 375sqm",
    "10x15x10_Einfamilienhaus_gaube": "Detached house 10x15x10 / 150sqm",
    "10x15x10_Einfamilienhaus_grau": "Detached house 10x15x10 / 150sqm",
    "12x6x6_Einfamilienhaus_Flachdach": "Detached house 12x6x6 / 72sqm"
  },
  config: {
    general: "General settings",
    serviceUrl: "Service URL",
    projectId: "Project Id",
    mapId: "Map Id",
    extended: "Extended settings",
    lockInterval: "Lock interval",
    contentTreeWeight: "Content tree weight",
    terrainUrl: "Terrain URL",
    isExtendedPlanner: "FME extension",
    usePasswordValidation: "Use password validation",
    excludeUsername: "Exclude user name from password",
    validationRulesTitle: "Validation rules",
    catalogs: {
      title: "Object libraries",
      entry: {
        dialog: "Object library",
        title: "Title",
        startClosed: "Start closed",
        add: "Add new object library",
        edit: "Edit object library",
        remove: "Remove object library",
        url: "URL",
        activate: "Activate default library",
        deactivate: "Deactivate default library"
      }
    },
    metadataSchemas: {
      project: "Project metadata schema",
      object: "Object metadata schema",
      feature: "Feature metadata schema",
      type: "Type",
      title: "Title",
      actions: "Action",
      addKey: "Add schema key",
      removeKey: "Remove schema key"
    },
    invalidUrl: "Please provide a valid URL!",
    noFeatureInfo: "No Feature Info",
    defaultFeatureInfoName: "Default Feature Info"
  }
}, gr = {
  planning: mr
}, S = "@vcmap/planning", re = "6.0.2", fr = "^6.0";
class Ge extends Wo {
  static get className() {
    return "PlanningFeatureStoreLayer";
  }
  constructor(t) {
    super({
      ...t,
      injectedFetchDynamicFeatureFunc: (n) => ar({
        planningObjectId: t.planningObjectId,
        planningId: t.planningId,
        featureId: n.toString()
      })
    });
  }
  getVcsMeta(t = {}) {
    const n = super.getVcsMeta(t);
    return delete n.layerProperties, n;
  }
  fetchFeatureCollection(t) {
    var n, o;
    return Sa({
      asJson: (n = t.asJson) == null ? void 0 : n.toString(),
      onlyStatic: (o = t.onlyStatic) == null ? void 0 : o.toString(),
      bbox: JSON.stringify(t.bbox),
      planningId: this.properties.planningId,
      planningObjectId: this.properties.planningObjectId,
      baseUrl: this.properties.serviceUrl
    });
  }
  toJSON() {
    const t = super.toJSON();
    return t.features = this.getFeatures().map(
      (n) => _t(n, {
        writeStyle: !0,
        writeId: !0
      })
    ), t;
  }
}
function ft() {
  return {
    serviceUrl: "",
    projectId: "",
    mapId: "",
    lockInterval: 1e5,
    contentTreeWeight: -1,
    metadataSchemas: {},
    commentIcons: "",
    terrainUrl: "",
    isExtendedPlanner: !1,
    catalogs: [
      { url: "object-library/Trees/catalog.json" },
      { url: "object-library/Vis-All/catalog.json" },
      { url: "object-library/Homes/catalog.json" }
    ],
    catalogsAllMaps: !1,
    defaultFeatureStoreVcsMeta: Ge.getDefaultOptions().vcsMeta,
    passwordValidation: null,
    defaultFeatureInfoName: null
  };
}
async function hr(e, t) {
  const n = await js({ projectId: e });
  Object.assign(t, n);
}
async function _o(e, t) {
  const n = await $s({ projectId: e });
  n != null && n.users && n.users.forEach((o) => {
    o != null && o._id && (t[o._id] = o);
  });
}
function yr(e, t) {
  if (t[e])
    return t[e];
  ba({
    userId: e
  }).then((n) => {
    if (n)
      return t[e] = n, n;
  }).catch((n) => {
    ee(S).error(n);
  });
}
async function Pa(e, t, n) {
  const o = {
    actorId: t,
    doc: { _id: e }
  };
  n && (o.permissions = n), await qs(o);
}
function no(e) {
  const n = function(h, _) {
    const w = (h & 65535) + (_ & 65535);
    return (h >> 16) + (_ >> 16) + (w >> 16) << 16 | w & 65535;
  };
  function o(b, h) {
    return b >>> h | b << 32 - h;
  }
  function a(b, h) {
    return b >>> h;
  }
  function i(b, h, _) {
    return b & h ^ ~b & _;
  }
  function s(b, h, _) {
    return b & h ^ b & _ ^ h & _;
  }
  function r(b) {
    return o(b, 2) ^ o(b, 13) ^ o(b, 22);
  }
  function l(b) {
    return o(b, 6) ^ o(b, 11) ^ o(b, 25);
  }
  function c(b) {
    return o(b, 7) ^ o(b, 18) ^ a(b, 3);
  }
  function p(b) {
    return o(b, 17) ^ o(b, 19) ^ a(b, 10);
  }
  const f = function(h, _) {
    const w = [
      1116352408,
      1899447441,
      3049323471,
      3921009573,
      961987163,
      1508970993,
      2453635748,
      2870763221,
      3624381080,
      310598401,
      607225278,
      1426881987,
      1925078388,
      2162078206,
      2614888103,
      3248222580,
      3835390401,
      4022224774,
      264347078,
      604807628,
      770255983,
      1249150122,
      1555081692,
      1996064986,
      2554220882,
      2821834349,
      2952996808,
      3210313671,
      3336571891,
      3584528711,
      113926993,
      338241895,
      666307205,
      773529912,
      1294757372,
      1396182291,
      1695183700,
      1986661051,
      2177026350,
      2456956037,
      2730485921,
      2820302411,
      3259730800,
      3345764771,
      3516065817,
      3600352804,
      4094571909,
      275423344,
      430227734,
      506948616,
      659060556,
      883997877,
      958139571,
      1322822218,
      1537002063,
      1747873779,
      1955562222,
      2024104815,
      2227730452,
      2361852424,
      2428436474,
      2756734187,
      3204031479,
      3329325298
    ], I = [
      1779033703,
      3144134277,
      1013904242,
      2773480762,
      1359893119,
      2600822924,
      528734635,
      1541459225
    ], C = new Array(64);
    let E, P, L, $, O, A, J, te, Te, Se;
    h[_ >> 5] |= 128 << 24 - _ % 32, h[(_ + 64 >> 9 << 4) + 15] = _;
    for (let N = 0; N < h.length; N += 16) {
      E = I[0], P = I[1], L = I[2], $ = I[3], O = I[4], A = I[5], J = I[6], te = I[7];
      for (let z = 0; z < 64; z++)
        z < 16 ? C[z] = h[z + N] : C[z] = n(
          n(
            n(p(C[z - 2]), C[z - 7]),
            c(C[z - 15])
          ),
          C[z - 16]
        ), Te = n(
          n(n(n(te, l(O)), i(O, A, J)), w[z]),
          C[z]
        ), Se = n(r(E), s(E, P, L)), te = J, J = A, A = O, O = n($, Te), $ = L, L = P, P = E, E = n(Te, Se);
      I[0] = n(E, I[0]), I[1] = n(P, I[1]), I[2] = n(L, I[2]), I[3] = n($, I[3]), I[4] = n(O, I[4]), I[5] = n(A, I[5]), I[6] = n(J, I[6]), I[7] = n(te, I[7]);
    }
    return I;
  };
  function v(b) {
    const h = [];
    for (let w = 0; w < b.length * 8; w += 8)
      h[w >> 5] |= (b.charCodeAt(w / 8) & 255) << 24 - w % 32;
    return h;
  }
  function m(b) {
    let h = "";
    for (let _ = 0; _ < b.length; _++) {
      const w = b.charCodeAt(_);
      w < 128 ? h += String.fromCharCode(w) : w > 127 && w < 2048 ? (h += String.fromCharCode(w >> 6 | 192), h += String.fromCharCode(w & 63 | 128)) : (h += String.fromCharCode(w >> 12 | 224), h += String.fromCharCode(w >> 6 & 63 | 128), h += String.fromCharCode(w & 63 | 128));
    }
    return h;
  }
  function g(b) {
    const h = "0123456789abcdef";
    let _ = "";
    for (let w = 0; w < b.length * 4; w++)
      _ += h.charAt(b[w >> 2] >> (3 - w % 4) * 8 + 4 & 15) + h.charAt(b[w >> 2] >> (3 - w % 4) * 8 & 15);
    return _;
  }
  const V = m(e);
  return g(f(v(V), V.length * 8));
}
async function vr(e) {
  if (e.serviceUrl) {
    const t = new URL(
      e.serviceUrl,
      window.location.href
    ).toString();
    Es(t);
    try {
      const n = await Ts();
      return ee(S).info(`Setup planner sdk for VC Planner ${n}`), !0;
    } catch (n) {
      return ee(S).error("Failed to setup planner sdk", n), !1;
    }
  } else
    return ee(S).error(
      "Cannot setup planner sdk due to missing serviceUrl!"
    ), !1;
}
function La() {
  localStorage.getItem("VCPlanner.userId") === localStorage.getItem("Meteor.userId") && (localStorage.removeItem("Meteor.userId"), localStorage.removeItem("Meteor.loginToken"), localStorage.removeItem("Meteor.loginTokenExpires"), localStorage.removeItem("Meteor.serviceUrl")), localStorage.removeItem("VCPlanner.userId"), localStorage.removeItem("VCPlanner.loginToken"), localStorage.removeItem("VCPlanner.loginTokenExpires"), localStorage.removeItem("VCPlanner.serviceUrl");
}
async function Fa(e) {
  if (!(!e.id || !e.token))
    try {
      return to(e.token), await ba({ userId: e.id });
    } catch (t) {
      console.error(t), La();
    }
}
async function _r(e) {
  if (localStorage.getItem("VCPlanner.serviceUrl") === e) {
    const t = localStorage.getItem("VCPlanner.userId"), n = localStorage.getItem("VCPlanner.loginToken"), o = localStorage.getItem("VCPlanner.loginTokenExpires");
    if (t && n && o)
      return new Date(o) < /* @__PURE__ */ new Date() ? void 0 : Fa({ id: t, token: n, tokenExpires: o });
  }
}
async function wr(e, t, n) {
  var a;
  const o = {
    type: B.SUCCESS,
    timeout: 5e3,
    message: ""
  };
  try {
    const i = await ks({
      email: t.email,
      password: no(t.password),
      mapId: t.mapId
    }), s = await Fa(i);
    return o.message = `${e.vueI18n.t(
      "planning.administration.success.login"
    )}${(a = s == null ? void 0 : s.profile) == null ? void 0 : a.name}`, t.rememberMe && (localStorage.setItem("VCPlanner.userId", i.id), localStorage.setItem("VCPlanner.loginToken", i.token), localStorage.setItem(
      "VCPlanner.loginTokenExpires",
      i.tokenExpires
    ), localStorage.setItem("VCPlanner.serviceUrl", n)), s;
  } catch (i) {
    o.type = B.ERROR, o.title = "planning.administration.error.login", o.message = i.reason;
  } finally {
    e.notifier.add(o);
  }
}
async function br(e) {
  const t = {
    type: B.SUCCESS,
    message: "planning.administration.success.logout",
    timeout: 5e3
  };
  await xs(), e.notifier.add(t), to(""), La();
}
async function Vr(e, t) {
  const n = {
    type: B.SUCCESS,
    message: "planning.administration.success.requestReset",
    timeout: 5e3
  };
  try {
    await Os(t);
  } catch (o) {
    n.type = B.ERROR, n.message = o.reason;
  } finally {
    e.notifier.add(n);
  }
}
function Zt(e) {
  return /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || "planning.login.invalidEmail";
}
async function wo(e, t, n, o) {
  if (e) {
    const a = {
      ...e,
      rememberMe: !!t,
      mayCreate: !1
    };
    a.mayCreate = await Ks({
      mapId: o.mapId
    }), n.value = a;
  } else
    n.value = null;
}
var he = [];
for (var En = 0; En < 256; ++En)
  he.push((En + 256).toString(16).slice(1));
function Ir(e, t = 0) {
  return (he[e[t + 0]] + he[e[t + 1]] + he[e[t + 2]] + he[e[t + 3]] + "-" + he[e[t + 4]] + he[e[t + 5]] + "-" + he[e[t + 6]] + he[e[t + 7]] + "-" + he[e[t + 8]] + he[e[t + 9]] + "-" + he[e[t + 10]] + he[e[t + 11]] + he[e[t + 12]] + he[e[t + 13]] + he[e[t + 14]] + he[e[t + 15]]).toLowerCase();
}
var At, Sr = new Uint8Array(16);
function Cr() {
  if (!At && (At = typeof crypto < "u" && crypto.getRandomValues && crypto.getRandomValues.bind(crypto), !At))
    throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
  return At(Sr);
}
var Er = typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto);
const bo = {
  randomUUID: Er
};
function mn(e, t, n) {
  if (bo.randomUUID && !t && !e)
    return bo.randomUUID();
  e = e || {};
  var o = e.random || (e.rng || Cr)();
  return o[6] = o[6] & 15 | 64, o[8] = o[8] & 63 | 128, Ir(o);
}
class Yt extends Wn {
  constructor() {
    super(...arguments);
    ae(this, "_fetchPromise", null);
  }
  static get className() {
    return "PlanningGeoJSONLayer";
  }
  async reload() {
    if (this._fetchPromise) {
      const n = this.getFeatures().filter(
        (o) => o[Ei]
      );
      this.removeAllFeatures(), this.source.addFeatures(n), this._fetchPromise = null, await this.fetchData();
    }
    return super.reload();
  }
  async fetchData() {
    return this._fetchPromise ? this._fetchPromise : (this._fetchPromise = Ls(this.url, "GET", 200).then((n) => n.text()).then((n) => {
      const { features: o, style: a } = sn(n, {
        dynamicStyle: !0,
        readLegacyStyleOptions: !0
      });
      this.addFeatures(o), a && this.setStyle(a);
    }).catch((n) => (this.getLogger().warning(
      `Could not send request for loading layer content (${String(n)})`
    ), Promise.reject(n))), this._fetchPromise);
  }
}
class Pr extends Pi {
  constructor(n, o) {
    const { modelMatrix: a } = o;
    delete o.modelMatrix;
    super(n, o);
    ae(this, "_originalCenter", K.ZERO);
    ae(this, "_usesCesiumRTC", !1);
    ae(this, "_initialModelMatrix");
    this._initialModelMatrix = a ?? ue.IDENTITY;
  }
  get usesCesiumRTC() {
    return this._usesCesiumRTC;
  }
  get originalCenter() {
    return this._originalCenter;
  }
  async initialize() {
    const { initialized: n } = this;
    if (await super.initialize(), !n && this.cesium3DTileset) {
      this._originalCenter = this.cesium3DTileset.boundingSphere.center, K.pack(
        this._originalCenter,
        new Array(3)
      ).some((i) => i !== 0) && ue.equals(this.cesium3DTileset.root.transform, ue.IDENTITY) && (this._usesCesiumRTC = !0);
      const a = qt.fromCartesian(
        this._originalCenter
      );
      a && a.height > -100 && a.height < 8e3 && (this._usesCesiumRTC = !0), this.updateModelMatrix(this._initialModelMatrix);
    }
  }
}
class Xt extends De {
  static get className() {
    return "PlanningCesiumTilesetLayer";
  }
  constructor(t) {
    super(t), t.modelMatrix && (this.modelMatrix = ue.unpack(t.modelMatrix));
  }
  createImplementationsForMap(t) {
    return t instanceof Pe ? [
      new Pr(
        t,
        this.getImplementationOptions()
      )
    ] : [];
  }
  toJSON() {
    const t = super.toJSON();
    return this.modelMatrix && (t.modelMatrix = ue.pack(this.modelMatrix, new Array(16))), t;
  }
}
const Vo = ["default", "info", "success", "warning"];
function Pn(e, t) {
  return new URL(e.replace(/^\/+/, ""), t);
}
async function Ta(e, t, n) {
  const o = await tr({
    planningObjectId: e,
    planningId: t,
    baseUrl: n
  });
  if (o.type = Ge.className, o.staticRepresentation && o.staticRepresentation.threeDim) {
    o.staticRepresentation.threeDim = new URL(
      o.staticRepresentation.threeDim,
      n
    ).toString();
    const a = new URL("planning/feature-store/get-layer-file", n);
    a.searchParams.set("asJson", "true"), a.searchParams.set("onlyStatic", "true"), a.searchParams.set("planningId", t), a.searchParams.set("planningObjectId", e), o.staticRepresentation.twoDim = a.toString(), o.headers = _a();
  }
  return o.planningObjectId = e, o.planningId = t, o;
}
async function oo(e, t, n) {
  var s;
  const { serviceUrl: o, defaultFeatureInfoName: a } = t;
  let i;
  if (e.type === "gltf") {
    const r = [
      e.modelMeta.longitude,
      e.modelMeta.latitude,
      e.modelMeta.height
    ];
    i = {
      type: Wn.className,
      projection: {
        epsg: 4326
      },
      features: [
        {
          type: "Feature",
          id: e._id,
          geometry: {
            type: "Point",
            coordinates: r
          },
          properties: {
            ...e.properties,
            olcs_modelUrl: Pn(e.url, o).toString(),
            olcs_modelHeading: e.modelMeta.heading,
            olcs_modelPitch: e.modelMeta.pitch,
            olcs_modelRoll: e.modelMeta.roll,
            olcs_modelScaleX: e.modelMeta.scale,
            olcs_modelScaleY: e.modelMeta.scale,
            olcs_modelScaleZ: e.modelMeta.scale,
            name: e.name,
            description: e.description
          }
        }
      ],
      vectorProperties: {
        altitudeMode: "absolute"
      },
      properties: {
        isPlaced: r.some((c) => c !== 0),
        featureInfo: a ?? void 0
      }
    };
  } else if (e.type === "drawing" || e.type === "geojson")
    i = {
      type: Yt.className,
      projection: {
        epsg: 4326
      },
      url: e.url,
      properties: {
        featureInfo: a ?? void 0
      }
    };
  else if (e.type === "image")
    i = {
      type: Go.className,
      url: Pn(e.url, o).toString(),
      extent: {
        projection: {
          epsg: 4326
        },
        coordinates: e.imageMeta.extent
      },
      credit: e.imageMeta.credit,
      opacity: e.imageMeta.opacity,
      properties: {
        isPlaced: !(e.imageMeta.extent[0] === -0.5 && e.imageMeta.extent[1] === -0.5 && e.imageMeta.extent[2] === 0.5 && e.imageMeta.extent[3] === 0.5),
        size: e.imageMeta.size
      }
    };
  else if (e.type === "featureStore") {
    const r = await Ta(
      e._id,
      n._id,
      o
    );
    r.name = e.layerId, i = r, i.properties = {
      defaultVectorLayer: ((s = e.properties) == null ? void 0 : s.defaultVectorLayer) ?? !1,
      featureInfo: a ?? void 0
    };
  } else e.type === "tiled" && (i = {
    type: Xt.className,
    url: Pn(e.url, o).toString(),
    modelMatrix: e.modelMatrix,
    properties: {
      featureInfo: a ?? void 0
    }
  });
  if (i) {
    i.name = e._id, i.zIndex = e.zIndex, i.activeOnStartup = e.visibility;
    const r = {
      ...i.properties,
      planningObjectProperties: e.properties ?? {},
      title: e.name,
      description: e.description,
      planningObjectId: e._id,
      planningObjectType: e.type,
      planningInstance: {
        title: n.name,
        description: n.description,
        properties: n.properties
      },
      planningId: n._id,
      inputFile: e.inputFile,
      serviceUrl: o
    };
    i.properties = r;
  }
  return i;
}
function Mt(e) {
  return `comments-${e}`;
}
function Ma(e, t) {
  return {
    name: Mt(e),
    type: Yt.className,
    projection: {
      epsg: 4326
    },
    vectorProperties: {
      altitudeMode: "absolute",
      allowPicking: !0
    },
    style: t,
    activeOnStartup: !0,
    url: `planning/comment/get-comments?planningId=${e}`,
    properties: {
      title: "planning.comments.title",
      featureInfo: "planningCommentBalloon"
    }
  };
}
function Ht(e, t) {
  return `${e}-viewpoint#${t}`;
}
function ka(e, t, n = !1) {
  return {
    type: "ViewpointContentTreeItem",
    name: `planning.${e}.${t}`,
    viewpointName: t,
    icon: n ? "mdi-star" : void 0
  };
}
function Un(e, t) {
  return `${e}-flight#${t}`;
}
function xa(e, t) {
  return {
    type: "FlightContentTreeItem",
    name: `planning.${e}.${t}`,
    flightName: t
  };
}
function Lr(e, t) {
  return typeof t.commentIcons == "object" ? t.commentIcons : {
    default: Ee(e, S, "plugin-assets/icon-bubble.png"),
    info: Ee(
      e,
      S,
      "plugin-assets/icon-bubble-blue.png"
    ),
    success: Ee(
      e,
      S,
      "plugin-assets/icon-bubble-green.png"
    ),
    warning: Ee(
      e,
      S,
      "plugin-assets/icon-bubble-red.png"
    )
  };
}
function $a(e, t) {
  const n = t.commentIcons || {
    default: Ee(e, S, "plugin-assets/icon-bubble.png"),
    warning: Ee(e, S, "plugin-assets/icon-bubble-red.png"),
    info: Ee(e, S, "plugin-assets/icon-bubble-blue.png"),
    success: Ee(
      e,
      S,
      "plugin-assets/icon-bubble-green.png"
    )
  }, o = {
    strokeColor: 'color("#AAAAAA")'
  };
  if (typeof n == "string")
    o.image = `"${n}"`;
  else {
    const a = [];
    Object.entries(n).forEach(([i, s]) => {
      Vo.includes(i) && i !== "default" && a.push([`\${commentType} === "${i}"`, `"${s}"`]);
    }), n.default = n.default || Ee(e, S, "plugin-assets/icon-bubble.png"), a.push(["true", `"${n.default}"`]), o.image = { conditions: a }, Vo.forEach((i) => {
      n[i] || (n[i] = n.default);
    });
  }
  return { type: Li.className, declarativeStyle: o };
}
async function Ot(e, t) {
  var s, r, l, c;
  const n = e.plugins.getByKey(S).config, o = (await Promise.all(
    t.planningObjects.map(
      (p) => oo(p, n, t)
    )
  )).filter((p) => !!p);
  o.push(
    Ma(
      t._id,
      $a(e, n)
    )
  ), !t.viewpoints && t.viewpoint && (t.viewpoints = [
    t.viewpoint
  ]);
  const a = {
    _id: t._id,
    layers: o,
    viewpoints: (s = t.viewpoints) == null ? void 0 : s.map((p, f) => ({
      ...p,
      name: Ht(t._id, f),
      properties: {
        title: p.name ?? `Viewpoint ${f + 1}`
      }
    })),
    contentTree: [
      ...((r = t.viewpoints) == null ? void 0 : r.map(
        (p, f) => ka(
          t._id,
          Ht(t._id, f),
          !!p.default
        )
      )) ?? [],
      ...((l = t.flights) == null ? void 0 : l.map(
        (p, f) => xa(
          t._id,
          Un(t._id, f)
        )
      )) ?? []
    ],
    flights: ((c = t.flights) == null ? void 0 : c.map((p, f) => {
      var m, g;
      const v = Fi(
        p
      );
      return (m = v.anchors) == null || m.forEach((V) => {
        V.properties.duration || (V.properties.duration = 0), V.properties.name && (V.properties.title = V.properties.name), V.id || (V.id = mn());
      }), {
        ...v,
        name: Un(t._id, f),
        properties: {
          title: ((g = v.properties) == null ? void 0 : g.title) ?? v.name ?? `Flight ${f}`
        }
      };
    })) ?? [],
    hiddenObjects: t.hiddenObjects.map((p) => ({ id: p })),
    featureInfo: [
      {
        type: "PlanningCommentsBalloon",
        name: "planningCommentBalloon"
      }
    ],
    flattenMesh: t.flattenMesh
  };
  let i = t.viewpoints.findIndex((p) => p.default);
  return t.viewpoints.length > 0 && (i < 0 && (t.viewpoints[0].default = !0, i = 0), a.startingViewpointName = Ht(
    t._id,
    i
  )), new Ti(a);
}
function Fr(e, t, n) {
  let o;
  const a = new He({
    projection: Ko.toJSON(),
    vectorProperties: {
      classificationType: "both",
      altitudeMode: "absolute"
    }
  }), i = M(!0), s = new Ct();
  wt(a), n.layers.add(a);
  const r = /* @__PURE__ */ new Map(), l = a.getSource(), c = [
    l.on("addfeature", ({ feature: m }) => {
      s.raiseEvent();
      const g = [
        m.on("propertychange", () => {
          s.raiseEvent();
        }),
        m.getGeometry().on("change", () => {
          s.raiseEvent();
        })
      ];
      r.set(m, g);
    }),
    l.on("removefeature", ({ feature: m }) => {
      s.raiseEvent();
      const g = r.get(m);
      g && Le(g), r.delete(m);
    })
  ];
  a.addFeatures(
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    [...t].filter((m) => m[Q] === e._id)
  );
  const p = M(!1), f = new Set(
    [...n.layers].filter(
      (m) => m instanceof De && m.state !== Ze.INACTIVE
    ).map((m) => m.name)
  ), v = [
    n.layers.added.addEventListener((m) => {
      m instanceof De && m.state !== Ze.INACTIVE && f.add(m.name);
    }),
    n.layers.stateChanged.addEventListener((m) => {
      m instanceof De && (m.state !== Ze.INACTIVE ? f.add(m.name) : f.delete(m.name));
    }),
    t.replaced.addEventListener(({ old: m, new: g }) => {
      const V = m.getId();
      a.removeFeaturesById([V]), a.addFeatures([g]);
    }),
    t.added.addEventListener((m) => {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      m[Q] === e._id && !a.getFeatureById(m.getId()) && a.addFeatures([m]);
    }),
    t.removed.addEventListener((m) => {
      a.removeFeaturesById([m.getId()]);
    })
  ];
  return {
    editing: p,
    changed: s,
    startSession() {
      o || (o = qo(n, a, we.Polygon), o.stopped.addEventListener(() => {
        o = void 0, p.value = !1;
      }), o.creationFinished.addEventListener((m) => {
        var g;
        if (m) {
          m.set("discard", i.value, !0), m.set("layerNames", [...f], !0), t.add(m), o == null || o.stop();
          const b = (g = n.plugins.getByKey(S).instanceEditingSession) == null ? void 0 : g.collectionManager.getCollection(
            t
          );
          b && b.forEach((h) => {
            const _ = h.getListItemForItem(m);
            _ && (_.hasUpdate = !0, h.selection.value = [_]);
          });
        }
      })), p.value = !0;
    },
    stopSession() {
      o == null || o.stop(), o = void 0, p.value = !1;
    },
    layer: a,
    discard: i,
    destroy() {
      a.deactivate(), n.layers.remove(a), a.destroy(), o == null || o.stop(), v.forEach((m) => {
        m();
      }), r.forEach((m) => {
        Le(m);
      }), r.clear(), Le(c), o = void 0;
    }
  };
}
function zn(e) {
  var a;
  const t = e.properties, n = t.planningObjectType, o = {
    _id: t.planningObjectId,
    planningId: t.planningId,
    type: n,
    name: t.title,
    description: t.description,
    properties: t.planningObjectProperties,
    visibility: e.state !== Ze.INACTIVE,
    zIndex: e.zIndex
  };
  if (o.type === "gltf") {
    const [i] = e.getFeatures(), s = i.getGeometry(), r = ye.mercatorToWgs84(s.getCoordinates());
    o.modelMeta = {
      heading: i.get("olcs_modelHeading"),
      pitch: i.get("olcs_modelPitch"),
      roll: i.get("olcs_modelRoll"),
      scale: i.get("olcs_modelScaleX"),
      longitude: r[0],
      latitude: r[1],
      height: r[2]
    };
  } else if (o.type === "image")
    o.imageMeta = {
      extent: e.extent.extent,
      opacity: e.opacity,
      size: t.size
    };
  else if (o.type === "tiled" && ((a = e.modelMatrix) == null ? void 0 : a.equals(
    ue.IDENTITY
  )) === !1) {
    const { modelMatrix: i } = e;
    i && !i.equals(ue.IDENTITY) && (o.modelMatrix = ue.pack(i, new Array(16)));
  } else o.type === "featureStore" && (o.properties.defaultVectorLayer = !!t.defaultVectorLayer);
  return o;
}
async function Io(e, t) {
  e.public !== t && (await Gs({
    _id: e._id,
    public: t
  }), e.public = t);
}
function ao(e, t) {
  var I;
  const n = e.plugins.getByKey(S), o = n.config, {
    _id: a,
    planningObjects: i,
    name: s,
    description: r,
    properties: l,
    public: c,
    created: p,
    lastUpdated: f,
    permissions: v
  } = {
    ...t
  }, m = Je.from(
    i.filter(
      (C) => C.type === "processing" || C.type === "failed" || C.type === "featureStore" && (C.status === "optimizing" || C.status === "converting")
    ).map((C) => ({
      ...C,
      [Q]: a
    })),
    "_id"
  );
  let g;
  const V = async (C) => {
    if ((C == null ? void 0 : C.type) === "processing" || (C == null ? void 0 : C.type) === "failed")
      m.add({ ...C, [Q]: a });
    else if (C) {
      const E = await oo(
        C,
        o,
        t
      );
      if (E) {
        g || (g = await Ot(e, {
          ...t
        }));
        const P = g.config.layers.findIndex(
          ($) => $.name === E.name
        );
        P > -1 ? g.config.layers.splice(P, 1, E) : g.config.layers.push(E);
        const L = e.layerClassRegistry.createFromTypeOptions(E);
        if (L && e.modules.find(($) => $._id === a)) {
          L[Q] = a;
          const $ = e.layers.getByKey(L.name);
          $ && ($.deactivate(), e.layers.remove($), $.destroy()), e.layers.add(L), await L.activate();
        }
      }
    }
    return C == null ? void 0 : C._id;
  }, b = window.setInterval(() => {
    for (const C of m)
      (C.type === "processing" || C.type === "featureStore" && (C.status === "optimizing" || C.status === "converting")) && Ys({ id: C._id }).then((E) => E === '"ready"' || E === '"failed"' ? pn({ id: t._id }) : Promise.resolve(void 0)).then(
        (E) => {
          const P = E == null ? void 0 : E.planningObjects.find(
            (L) => L._id === C._id
          );
          return P ? (m.remove(C), e.notifier.add({
            type: B.SUCCESS,
            title: "planning.administration.success.task",
            message: C.name || C.type
          }), V(P)) : (E && (ee(s).error(
            `failed to get new object with id ${C._id}`
          ), e.notifier.add({
            type: B.ERROR,
            title: "planning.administration.error.task",
            message: C.name || C.type
          })), Promise.resolve());
        }
      ).catch((E) => {
        ee(s).error(E);
      });
  }, 2e4);
  let h;
  const _ = (I = i.find(
    (C) => {
      var E;
      return (E = C.properties) == null ? void 0 : E.defaultVectorLayer;
    }
  )) == null ? void 0 : I._id;
  return ie({
    _id: a,
    name: s,
    description: r,
    properties: l ?? {},
    public: c,
    created: p,
    lastUpdated: f,
    tasks: m,
    state: "inactive",
    defaultVectorLayerId: _,
    async activate(C = !0) {
      this.state === "inactive" && (this.state = "loading", g || (g = await Ot(e, {
        ...t
      })), this.state === "loading" && (await e.addModule(g), await Promise.all(
        [...e.layers].filter(
          (E) => E[Q] === g._id && !E.initialized
        ).map((E) => E.initialize())
        // we need all layers initialized to determine location & extent
      )), this.state === "loading" && C && await this.goToDefaultViewpoint(), this.state === "loading" && (this.state = "active"));
    },
    async deactivate() {
      this.state !== "inactive" && this.state !== "unloading" && (this.state = "unloading", g && ([...e.layers].filter((C) => C[Q] === g._id).forEach((C) => {
        C.deactivate();
      }), await e.removeModule(g._id)), this.state = "inactive");
    },
    async goToDefaultViewpoint() {
      var E;
      const C = e.viewpoints.getByKey(g == null ? void 0 : g.startingViewpointName) || [...e.viewpoints].find(
        (P) => P[Q] === (g == null ? void 0 : g._id)
      );
      C && await ((E = e.maps.activeMap) == null ? void 0 : E.gotoViewpoint(C));
    },
    async goToViewpoint(C) {
      var P, L;
      const E = (P = g == null ? void 0 : g.config.viewpoints) == null ? void 0 : P[C];
      E && await ((L = e.maps.activeMap) == null ? void 0 : L.gotoViewpoint(new rn(E)));
    },
    async publish() {
      await Io(this, !0);
    },
    async unpublish() {
      await Io(this, !1);
    },
    async uploadFile(C, E = []) {
      const { planningObjects: P } = await Bs(
        {
          planning_id: this._id
        },
        C
      );
      return g || (g = await Ot(e, {
        ...t
      })), (await Promise.all(
        P.filter(($) => {
          var O;
          return !m.hasKey($._id) && !((O = g == null ? void 0 : g.config.layers) != null && O.find((A) => A.name === $._id)) && !E.includes($._id);
        }).map(V)
      )).filter(($) => !!$);
    },
    /**
     * Updates the config of the vcsModule according to the current app state.
     * Should be called after editing planningObjects, hiddenObjects and viewpoints
     */
    syncModule() {
      g == null || g.setConfigFromApp(e), g && (g._config.flattenMesh = n.getFlattenMeshCollection().serializeModule(g == null ? void 0 : g._id));
    },
    getFlattenMeshEditing() {
      return h || (h = Fr(
        this,
        n.getFlattenMeshCollection(),
        e
      )), h;
    },
    hasPermission(C) {
      return v.includes(C);
    },
    async setDefaultVectorLayer(C, E) {
      g || (g = await Ot(e, {
        ...t
      }));
      const P = e.layers.getByKey(C);
      if (!P || !(P instanceof Ge))
        throw new Error(`No feature store layer with id ${C}`);
      P.properties.defaultVectorLayer = !0;
      const L = [C];
      let $;
      return this.defaultVectorLayerId && ($ = e.layers.getByKey(this.defaultVectorLayerId)), $ && ($.properties.defaultVectorLayer = !1, L.push($.name)), E && (await Jt(zn(P)), $ && await Jt(
        zn($)
      )), this.defaultVectorLayerId = C, L;
    },
    destroy() {
      this.deactivate(), g = void 0, clearInterval(b), h == null || h.destroy(), h = void 0;
    }
  });
}
const Y = "planning-editor", ke = "planningInstanceEditorToolbox";
async function Aa(e, t) {
  await vo({ _id: e._id });
  const n = setInterval(() => {
    vo({ _id: e._id });
  }, t);
  return async () => {
    clearInterval(n);
    try {
      await Hs({ _id: e._id });
    } catch (o) {
      ee(S).error(o), ee(S).error(
        `failed to unlock planning ${e._id}`
      );
    }
  };
}
function Ut(e, t) {
  return e.type === t;
}
function Tr(e, t) {
  const n = (t == null ? void 0 : t[e.key]) ?? void 0;
  return {
    type: e.type,
    key: e.key,
    title: e.title,
    value: n
  };
}
function at(e, t) {
  const n = e.metadata, o = [];
  return t.filter((a) => o.includes(a.key) ? !1 : (o.push(a.key), !0)).map((a) => Tr(a, n));
}
function gn(e) {
  const t = e.filter((n) => n.value != null).map((n) => [n.key, n.value]);
  return Object.fromEntries(t);
}
async function Mr(e, t) {
  const n = gn(e.metadata), o = {
    ...t.properties,
    metadata: n
  };
  await Ia({
    _id: t._id,
    name: e.name,
    description: e.description,
    properties: o
  }), t.name = e.name, t.description = e.description, t.properties = o;
}
async function kr(e, t, n) {
  const o = await Aa(n, t.config.lockInterval), a = new Ct();
  async function i() {
    await o(), a.raiseEvent(), a.destroy();
  }
  const { metadataSchemas: s } = t.config, r = at(
    n.properties,
    (s == null ? void 0 : s.project) ?? []
  );
  return ie({
    name: n.name,
    description: n.description ?? "",
    metadata: r,
    get stopped() {
      return a;
    },
    async apply() {
      const l = {
        type: B.SUCCESS,
        message: "planning.administration.success.saved",
        timeout: 5e3
      };
      try {
        await Mr(this, n);
      } catch (c) {
        l.type = B.ERROR, l.message = c == null ? void 0 : c.reason;
      }
      e.notifier.add(l), n.lastUpdated = {
        ...n.lastUpdated,
        on: (/* @__PURE__ */ new Date()).toISOString(),
        user: t.user.value._id
      };
    },
    async save() {
      await this.apply(), await i();
    },
    async cancel() {
      await i();
    }
  });
}
const Ln = {
  alphaAsc(e, t) {
    var a, i;
    const n = (a = e.name) == null ? void 0 : a.toLocaleLowerCase(), o = (i = t.name) == null ? void 0 : i.toLocaleLowerCase();
    return n < o ? -1 : n > o ? 1 : 0;
  },
  alphaDesc(e, t) {
    var a, i;
    const n = (a = e.name) == null ? void 0 : a.toLocaleLowerCase(), o = (i = t.name) == null ? void 0 : i.toLocaleLowerCase();
    return n > o ? -1 : n < o ? 1 : 0;
  },
  updatedDesc(e, t) {
    var a, i;
    const n = new Date((a = e.lastUpdated || e.created) == null ? void 0 : a.on), o = new Date((i = t.lastUpdated || t.created) == null ? void 0 : i.on);
    return n > o ? -1 : n < o ? 1 : 0;
  },
  updatedAsc(e, t) {
    var a, i;
    const n = new Date((a = e.lastUpdated || e.created) == null ? void 0 : a.on), o = new Date((i = t.lastUpdated || t.created) == null ? void 0 : i.on);
    return n < o ? -1 : n > o ? 1 : 0;
  },
  createdDesc(e, t) {
    var a, i;
    const n = new Date((a = e.created) == null ? void 0 : a.on), o = new Date((i = t.created) == null ? void 0 : i.on);
    return n > o ? -1 : n < o ? 1 : 0;
  },
  createdAsc(e, t) {
    var a, i;
    const n = new Date((a = e.created) == null ? void 0 : a.on), o = new Date((i = t.created) == null ? void 0 : i.on);
    return n < o ? -1 : n > o ? 1 : 0;
  }
};
function io(e, t) {
  return new Date(e).toLocaleString(t);
}
function Oa(e, t) {
  if (Ut(e, "string") || Ut(e, "number"))
    return e.value ?? "-";
  if (e.value) {
    if (Ut(e, "dateTime"))
      return io(e.value, t);
    if (Ut(e, "date"))
      return new Intl.DateTimeFormat(t, {
        dateStyle: "short"
      }).format(Date.parse(e.value));
  }
  return "-";
}
async function xr(e, t) {
  return (await Ns({ mapId: t })).map(
    (o) => ao(e, o)
  );
}
async function $r(e, t) {
  const n = await pn({ id: t });
  return ao(e, n);
}
async function Wt(e, t) {
  await Promise.all(
    [...t.planningInstances].map(async (o) => {
      await o.deactivate(), o.destroy();
    })
  ), t.planningInstances.clear(), (await xr(e, t.config.mapId)).forEach((o) => {
    t.planningInstances.add(o);
  });
}
const Ar = H({
  name: "VcPlanningEditor",
  components: {
    CollectionManagerComponent: na,
    VcsFormButton: Ve
  },
  setup(e, { emit: t }) {
    const n = q("vcsApp"), a = n.plugins.getByKey(S).instanceEditingSession, i = M(!1);
    an("collectionManager", a.collectionManager);
    const s = a.processing, r = a.stopped.addEventListener(
      () => {
        t("close"), n.windowManager.add(po(n), S);
      }
    );
    return Ie(() => {
      r();
    }), {
      loading: s,
      showUpload: i,
      hasUpdate: a.hasUpdate,
      planningInstance: a.planningInstance,
      async cancel() {
        await a.cancel();
      },
      async save() {
        await a.apply();
      }
    };
  }
}), W = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [o, a] of t)
    n[o] = a;
  return n;
}, Or = { class: "d-flex justify-end gc-1 mx-3 pt-2 pb-1" };
function Ur(e, t, n, o, a, i) {
  const s = y("CollectionManagerComponent"), r = y("VcsFormButton");
  return F(), Z("div", null, [
    d(s),
    D("div", Or, [
      d(r, {
        variant: "filled",
        onClick: e.save,
        "has-update": e.hasUpdate,
        disabled: !e.hasUpdate || e.loading
      }, {
        default: u(() => [
          k(
            T(e.$t("planning.administration.save")),
            1
            /* TEXT */
          )
        ]),
        _: 1
        /* STABLE */
      }, 8, ["onClick", "has-update", "disabled"]),
      d(r, {
        onClick: e.cancel,
        disabled: e.loading
      }, {
        default: u(() => [
          e.hasUpdate ? (F(), Z(
            _e,
            { key: 0 },
            [
              k(
                T(e.$t("planning.administration.cancel")),
                1
                /* TEXT */
              )
            ],
            64
            /* STABLE_FRAGMENT */
          )) : (F(), Z(
            _e,
            { key: 1 },
            [
              k(
                T(e.$t("planning.administration.close")),
                1
                /* TEXT */
              )
            ],
            64
            /* STABLE_FRAGMENT */
          ))
        ]),
        _: 1
        /* STABLE */
      }, 8, ["onClick", "disabled"])
    ])
  ]);
}
const zr = /* @__PURE__ */ W(Ar, [["render", Ur]]);
class jr extends oa {
  constructor(n) {
    super();
    ae(this, "_dynamicModuleIdListener");
    let { dynamicModuleId: o } = n;
    const a = (i) => i[Q] === o;
    this.addFilterFunction(a, S), this._dynamicModuleIdListener = n.dynamicModuleIdChanged.addEventListener(
      (i) => {
        o = i, this.reset();
      }
    );
  }
  destroy() {
    this._dynamicModuleIdListener(), super.destroy();
  }
}
function Ua(e, t) {
  return [...t].filter(
    (n) => n[Q] === e.dynamicModuleId
  ).length;
}
function za(e, t, n) {
  return {
    id: t,
    parentId: Y,
    component: Di,
    slot: se.DYNAMIC_CHILD,
    state: {
      headerTitle: "planning.editor.viewpoints.edit",
      headerIcon: "$vcsEdit",
      infoUrlCallback: e.getHelpUrlCallback(
        "editor/planningEditor.html#id_vcPlannerViewpointEditor",
        "vc-planner",
        re
      )
    },
    position: {
      width: 360
    },
    props: {
      setConfigOnCancel: !1,
      ...n
    }
  };
}
const ja = "viewpoints";
function Ba(e, t) {
  const n = e.plugins.getByKey(S);
  return {
    name: "add-viewpoint",
    title: "planning.editor.viewpoints.add",
    icon: "$vcsPlus",
    callback() {
      var a;
      const o = t ?? ((a = n.instanceEditingSession) == null ? void 0 : a.collectionManager.get(
        ja
      ));
      if (o) {
        const i = o.collection, s = Ua(e, i), r = Ht(e.dynamicModuleId, s), l = za(
          e,
          "add-new-viewpoint",
          {
            submitButtonTitle: "components.add",
            getConfig() {
              return {
                ...rn.getDefaultOptions(),
                name: r,
                properties: {
                  title: `viewpoint-${s + 1}`
                }
              };
            },
            async setConfig(c) {
              const p = e.getModuleById(e.dynamicModuleId);
              p && !p.startingViewpointName && (p.startingViewpointName = c.name), await i.parseItems([c], e.dynamicModuleId);
              const f = ka(
                e.dynamicModuleId,
                r
              );
              await e.contentTree.parseItems(
                [f],
                e.dynamicModuleId
              );
              const v = o.getListItemForItem(
                i.getByKey(c.name)
              );
              v && (v.hasUpdate = !0), o.open.value = !0;
            }
          }
        );
        e.windowManager.has(l.id) || e.windowManager.add(l, S);
      }
    }
  };
}
function Br(e) {
  const t = Ba(e);
  return t.icon = "$vcsViewpoint", {
    id: "planning-viewpoint",
    type: We.SINGLE,
    toolboxNames: [ke],
    action: t
  };
}
function Rr(e, t, n, o, a) {
  const i = e.getModuleById(t._id);
  function s(r, l) {
    const c = e.contentTree.getByKey(r);
    c && (c.icon = l);
  }
  return {
    name: "planning.editor.viewpoints.default",
    title: "planning.editor.viewpoints.default",
    icon: (i == null ? void 0 : i.startingViewpointName) === n.name ? "mdi-star" : "mdi-star-outline",
    callback() {
      if (i != null && i.startingViewpointName && s(
        `planning.${t._id}.${i.startingViewpointName}`,
        "$vcsPoi"
      ), i && i.startingViewpointName !== n.name) {
        const r = i.startingViewpointName;
        i.startingViewpointName = n.name, o.items.value.forEach((l) => {
          const c = l.actions.find(
            (p) => p.name === "planning.editor.viewpoints.default"
          );
          c.icon = (i == null ? void 0 : i.startingViewpointName) === l.name ? "mdi-star" : "mdi-star-outline", l.name === r && (l.hasUpdate = !0);
        }), s(
          `planning.${t._id}.${n.name}`,
          "mdi-star"
        ), a.hasUpdate = !0;
      }
    }
  };
}
function Nr(e, t, n) {
  const o = ja, a = n.add(
    {
      id: o,
      title: "planning.editor.viewpoints.title",
      collection: e.viewpoints,
      selectable: !0,
      removable: !0,
      draggable: !0,
      overflowCount: 3
    },
    S
  );
  return st(
    e,
    a,
    {
      editor(i) {
        var r;
        const s = (r = a.getListItemForItem(i)) == null ? void 0 : r.hasUpdate;
        return za(e, `edit-viewpoint-${i.name}`, {
          getConfig() {
            return a.collection.getSerializedByKey(i.name);
          },
          async setConfig(l) {
            const c = new rn(l);
            if (!i.equals(c, 0.01) || i.animate !== c.animate || i.duration !== c.duration) {
              const p = a.getEditorWindowId(i);
              a.collection.replace(
                c
              );
              const f = a.getListItemForItem(i);
              f && (f.hasUpdate = !0), await Me(), e.windowManager.has(p) && e.windowManager.remove(p);
            }
          },
          onCancel() {
            const l = a.getListItemForItem(i);
            l && s != null && (l.hasUpdate = s);
          }
        });
      }
    },
    Y
  ), a.addActions([
    { action: Ba(e, a), owner: S }
  ]), a.addItemMapping({
    predicate: (i, s) => s.id === o,
    mappingFunction: (i, s, r) => {
      r.actions.push(
        Rr(e, t, i, s, r),
        Ni(
          {
            name: "planning.editor.viewpoints.goToViewpoint"
          },
          i,
          s.collection,
          e.maps
        )
      );
    },
    owner: S
  }), () => {
  };
}
function Ra(e, t) {
  var n;
  if (e.feature) {
    const o = e.feature.getId(), a = t.layers.getByKey(e.feature[Et]);
    return (a == null ? void 0 : a[Q]) === Mi || (n = a == null ? void 0 : a.url) != null && n.includes("planning/comment/get-comments?") || a instanceof He && !a.hasFeatureUUID ? void 0 : o;
  }
}
class Dr extends Jo {
  constructor(n) {
    super(Zo.CLICK);
    ae(this, "_app");
    this._app = n;
  }
  pipe(n) {
    const o = Ra(n, this._app);
    return o && this._app.hiddenObject.add({ id: String(o) }), Promise.resolve(n);
  }
  destroy() {
    this._app = void 0, super.destroy();
  }
}
let Gt;
function Hr(e) {
  if (!Gt) {
    const t = ps.fromCssColorString(Hi(e, "primary")).withAlpha(0.2).toCssColorString();
    Gt = new Pt({
      fill: {
        color: t
      },
      stroke: {
        color: t,
        width: 1.5
      },
      image: {
        radius: 5,
        color: t
      }
    });
  }
  return Gt;
}
function Fn(e, t) {
  const n = {};
  t.forEach(({ name: i }) => {
    n[i] = Hr(e);
  });
  const o = Object.keys(n), a = /* @__PURE__ */ new Set();
  e.layers.globalHider.showObjects(o), [...e.layers].filter((i) => i instanceof De || i instanceof He && i.hasFeatureUUID).forEach((i) => {
    o.length > 0 && i.featureVisibility.highlight(n);
    const s = Object.keys(
      i.featureVisibility.highlightedObjects
    ).filter(
      (r) => r !== e.featureInfo.selectedFeatureId && !o.includes(r) && e.hiddenObject.hasKey(r)
    );
    i.featureVisibility.unHighlight(s), s.forEach((r) => a.add(r));
  }), e.layers.globalHider.hideObjects([...a]);
}
function Wr(e, t) {
  const n = [t.id];
  e.layers.globalHider.showObjects(n), [...e.layers].filter((o) => o instanceof De || o instanceof He && o.hasFeatureUUID).forEach((o) => {
    o.featureVisibility.unHighlight(n);
  });
}
const Na = "hiddenObjects";
function Gr(e, t) {
  const n = new Dr(e);
  let o;
  const a = ie({
    name: "hideObjectToolboxAction",
    title: "planning.editor.hiddenObject.activate",
    icon: "mdi-eye-off",
    active: !1,
    callback() {
      o ? (o(), o = void 0, a.active = !1, a.title = "planning.editor.hiddenObject.activate") : (o = e.maps.eventHandler.addExclusiveInteraction(
        n,
        () => {
          a.active = !1, a.title = "planning.editor.hiddenObject.activate", o = void 0;
        }
      ), a.active = !0, a.title = "planning.editor.hiddenObject.deactivate");
    }
  });
  return {
    action: a,
    destroy: () => {
      o == null || o(), n.destroy();
    }
  };
}
function Kr(e) {
  const { action: t, destroy: n } = Gr(e);
  return {
    options: {
      id: Na,
      type: We.SINGLE,
      action: ie(t),
      toolboxNames: [ke]
    },
    destroy: n
  };
}
function qr(e, t) {
  const n = t.add(
    {
      id: Na,
      title: "planning.editor.hiddenObject.title",
      collection: e.hiddenObject,
      selectable: !0,
      removable: !0,
      overflowCount: 3,
      limit: 10,
      removeTitle: "planning.editor.hiddenObject.show",
      bulkRemoveTitle: "planning.editor.hiddenObject.showSelection"
    },
    S
  ), o = (r) => {
    const l = Ra(r, e);
    return l ? n.collection.hasKey(l) ? [
      {
        name: "planning.editor.hiddenObject.show",
        icon: "mdi-eye-outline",
        callback() {
          e.hiddenObject.remove(e.hiddenObject.getByKey(l));
        }
      }
    ] : [
      {
        name: "planning.editor.hiddenObject.hide",
        icon: "mdi-eye-off-outline",
        callback() {
          e.hiddenObject.add({ id: String(l) });
        }
      }
    ] : [];
  };
  e.contextMenuManager.addEventHandler(o, S);
  const a = U(
    n.selection,
    (r) => Fn(e, r),
    { flush: "sync" }
  ), i = (r) => {
    const l = n.items.value.find((c) => c.name === r.id);
    l && (l.hasUpdate = !0);
  }, s = [
    e.hiddenObject.added.addEventListener(i),
    e.hiddenObject.removed.addEventListener((r) => {
      Wr(e, r);
    }),
    e.featureInfo.featureChanged.addEventListener(() => {
      Fn(e, n.selection.value);
    }),
    e.themeChanged.addEventListener(() => {
      Gt = void 0, Fn(e, n.selection.value);
    })
  ];
  return () => {
    e.contextMenuManager.removeHandler(o), s.forEach((r) => r()), a();
  };
}
const Jr = H({
  name: "InfoEditor",
  components: {
    VCol: pe,
    VcsTextArea: rt,
    VRow: le,
    VContainer: X,
    VcsTextField: me,
    VcsFormSection: ge
  },
  props: {
    planningObjectId: {
      type: String,
      required: !0
    }
  },
  setup(e) {
    const n = q("vcsApp").layers.getByKey(e.planningObjectId), o = M(n.properties.title), a = M(
      n.properties.description
    );
    return {
      name: j({
        get() {
          return o.value;
        },
        set(i) {
          i && (n.properties.title = i, o.value = i);
        }
      }),
      description: j({
        get() {
          return a.value;
        },
        set(i) {
          n.properties.description = i, a.value = i;
        }
      })
    };
  }
});
function Zr(e, t, n, o, a, i) {
  const s = y("VcsTextField"), r = y("v-col"), l = y("VcsTextArea"), c = y("v-row"), p = y("v-container"), f = y("VcsFormSection");
  return F(), x(f, {
    heading: "planning.editor.editName",
    expandable: "",
    "start-open": ""
  }, {
    default: u(() => [
      d(p, { class: "py-0 px-1" }, {
        default: u(() => [
          d(c, { "no-gutters": "" }, {
            default: u(() => [
              d(r, { cols: "12" }, {
                default: u(() => [
                  d(s, {
                    modelValue: e.name,
                    "onUpdate:modelValue": t[0] || (t[0] = (v) => e.name = v),
                    placeholder: e.$t("planning.editor.name")
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
                /* STABLE */
              }),
              d(r, { cols: "12" }, {
                default: u(() => [
                  d(l, {
                    modelValue: e.description,
                    "onUpdate:modelValue": t[1] || (t[1] = (v) => e.description = v),
                    placeholder: e.$t("planning.editor.description")
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
                /* STABLE */
              })
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      })
    ]),
    _: 1
    /* STABLE */
  });
}
const fn = /* @__PURE__ */ W(Jr, [["render", Zr]]), Yr = H({
  name: "MetadataInputField",
  components: { VcsCheckbox: lt, VcsDatePicker: Wi, VcsTextField: me },
  props: {
    modelValue: {
      type: [String, Number, Boolean],
      required: !1,
      default: void 0
    },
    type: {
      type: String,
      required: !0
    }
  },
  setup(e, { emit: t }) {
    function n(a) {
      return a && e.type === "date" ? new Date(a) : a;
    }
    const o = M(
      n(e.modelValue)
    );
    return U(
      () => e.modelValue,
      (a) => {
        o.value = n(a);
      }
    ), {
      localValue: o,
      raiseEvent() {
        let { value: a } = o;
        e.type === "number" ? a = Number.isFinite(a) ? a : void 0 : e.type === "date" && a instanceof Date ? a = a.toString() : (e.type === "string" || e.type === "dateTime") && (a = a || void 0), t("update:model-value", a);
      }
    };
  }
});
function Xr(e, t, n, o, a, i) {
  const s = y("VcsTextField"), r = y("VcsCheckbox"), l = y("VcsDatePicker");
  return F(), Z("div", null, [
    e.type === "string" ? (F(), x(s, {
      key: 0,
      modelValue: e.localValue,
      "onUpdate:modelValue": [
        t[0] || (t[0] = (c) => e.localValue = c),
        e.raiseEvent
      ]
    }, null, 8, ["modelValue", "onUpdate:modelValue"])) : e.type === "number" ? (F(), x(s, {
      key: 1,
      modelValue: e.localValue,
      "onUpdate:modelValue": [
        t[1] || (t[1] = (c) => e.localValue = c),
        e.raiseEvent
      ],
      modelModifiers: { number: !0 }
    }, null, 8, ["modelValue", "onUpdate:modelValue"])) : e.type === "boolean" ? (F(), x(r, {
      key: 2,
      modelValue: e.localValue,
      "onUpdate:modelValue": [
        t[2] || (t[2] = (c) => e.localValue = c),
        e.raiseEvent
      ]
    }, null, 8, ["modelValue", "onUpdate:modelValue"])) : e.type === "date" ? (F(), Z(
      _e,
      { key: 3 },
      [
        G(" @vue-ignore "),
        d(l, {
          modelValue: e.localValue,
          "onUpdate:modelValue": [
            t[3] || (t[3] = (c) => e.localValue = c),
            e.raiseEvent
          ]
        }, null, 8, ["modelValue", "onUpdate:modelValue"])
      ],
      2112
      /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
    )) : e.type === "dateTime" ? Vi((F(), Z(
      "input",
      {
        key: 4,
        type: "datetime-local",
        "onUpdate:modelValue": t[4] || (t[4] = (c) => e.localValue = c),
        onInput: t[5] || (t[5] = (...c) => e.raiseEvent && e.raiseEvent(...c))
      },
      null,
      544
      /* NEED_HYDRATION, NEED_PATCH */
    )), [
      [Ii, e.localValue]
    ]) : G("v-if", !0)
  ]);
}
const Qr = /* @__PURE__ */ W(Yr, [["render", Xr]]), el = H({
  name: "VcPlannerMetadataInput",
  components: {
    MetadataInputField: Qr,
    VcsDataTable: qn
  },
  props: {
    modelValue: {
      type: Array,
      default: () => []
    }
  },
  setup(e, { emit: t }) {
    const n = M(e.modelValue.map((o) => ({ ...o })));
    return {
      localMetadata: n,
      headers: [
        { text: "components.vcsTable.key", value: "title", width: "160px" },
        { text: "components.vcsTable.value", value: "value", width: "160px" }
      ],
      emitInput() {
        t(
          "update:model-value",
          n.value.map((o) => ({ ...o }))
        );
      }
    };
  }
});
function tl(e, t, n, o, a, i) {
  const s = y("MetadataInputField"), r = y("VcsDataTable");
  return F(), x(r, {
    items: e.localMetadata,
    headers: e.headers,
    "item-key": "key",
    "show-sarchbar": !1
  }, {
    "item.title": u(({ item: l }) => [
      k(
        T(e.$t(l.title)),
        1
        /* TEXT */
      )
    ]),
    "item.value": u(({ item: l }) => [
      d(s, {
        modelValue: l.value,
        "onUpdate:modelValue": [(c) => l.value = c, e.emitInput],
        type: l.type
      }, null, 8, ["modelValue", "onUpdate:modelValue", "type"])
    ]),
    _: 1
    /* STABLE */
  }, 8, ["items", "headers"]);
}
const hn = /* @__PURE__ */ W(el, [["render", tl]]), nl = H({
  components: {
    VcsCheckbox: lt,
    VListItem: ha,
    VListItemTitle: Xn,
    VListItemSubtitle: ya
  },
  props: {
    item: {
      type: Object,
      required: !0
    }
  },
  name: "MetadataEntry",
  setup(e) {
    const t = q("vcsApp");
    return {
      formattedValue: j(
        () => Oa(e.item, t.vueI18n.locale.value)
      )
    };
  }
});
function ol(e, t, n, o, a, i) {
  const s = y("v-list-item-title"), r = y("VcsCheckbox"), l = y("v-list-item-subtitle"), c = y("v-list-item");
  return F(), x(c, { "two-line": "" }, {
    default: u(() => [
      d(s, null, {
        default: u(() => [
          k(
            T(e.$t(e.item.title ?? e.item.key)),
            1
            /* TEXT */
          )
        ]),
        _: 1
        /* STABLE */
      }),
      d(l, null, {
        default: u(() => [
          e.item.type === "boolean" ? (F(), x(r, {
            key: 0,
            "model-value": e.item.value,
            disabled: !0,
            class: "primary-text"
          }, null, 8, ["model-value"])) : (F(), Z(
            _e,
            { key: 1 },
            [
              k(
                T(e.formattedValue),
                1
                /* TEXT */
              )
            ],
            64
            /* STABLE_FRAGMENT */
          ))
        ]),
        _: 1
        /* STABLE */
      })
    ]),
    _: 1
    /* STABLE */
  });
}
const al = /* @__PURE__ */ W(nl, [["render", ol]]), il = H({
  name: "MetadataList",
  components: { VcsDataTable: qn, VcsCheckbox: lt, VcsFormButton: Ve, VCard: be },
  props: {
    metadata: {
      type: Array,
      required: !0
    }
  },
  setup() {
    const e = q("vcsApp");
    return {
      headers: [
        { text: "components.vcsTable.key", value: "title", width: "160px" },
        { text: "components.vcsTable.value", value: "value", width: "160px" }
      ],
      formattedValue(t) {
        return Oa(t, e.vueI18n.locale.value);
      }
    };
  }
}), sl = { class: "pa-2 d-flex justify-end" };
function rl(e, t, n, o, a, i) {
  const s = y("VcsCheckbox"), r = y("VcsDataTable"), l = y("VcsFormButton"), c = y("v-card");
  return F(), x(c, null, {
    default: u(() => [
      d(r, {
        items: e.metadata,
        headers: e.headers,
        "item-value": "key",
        "show-sarchbar": !1
      }, {
        "item.title": u(({ item: p }) => [
          k(
            T(e.$t(p.title)),
            1
            /* TEXT */
          )
        ]),
        "item.value": u(({ item: p }) => [
          p.type === "boolean" ? (F(), x(s, {
            key: 0,
            "model-value": p.value,
            disabled: !0,
            class: "primary-text"
          }, null, 8, ["model-value"])) : (F(), Z(
            _e,
            { key: 1 },
            [
              k(
                T(e.formattedValue(p)),
                1
                /* TEXT */
              )
            ],
            64
            /* STABLE_FRAGMENT */
          ))
        ]),
        _: 1
        /* STABLE */
      }, 8, ["items", "headers"]),
      D("div", sl, [
        d(l, {
          onClick: t[0] || (t[0] = (p) => e.$emit("close"))
        }, {
          default: u(() => [
            k(
              T(e.$t("planning.administration.close")),
              1
              /* TEXT */
            )
          ]),
          _: 1
          /* STABLE */
        })
      ])
    ]),
    _: 1
    /* STABLE */
  });
}
const ll = /* @__PURE__ */ W(il, [["render", rl]]), cl = H({
  name: "MetadataGrid",
  components: {
    VDialog: et,
    VcsFormButton: Ve,
    MetadataList: ll,
    VCol: pe,
    VRow: le,
    VContainer: X,
    MetadataEntry: al
  },
  props: {
    metadata: {
      type: Array,
      default: () => []
    }
  },
  setup() {
    return {
      metaOverflowOpen: M(!1)
    };
  }
});
function dl(e, t, n, o, a, i) {
  const s = y("MetadataEntry"), r = y("v-col"), l = y("v-row"), c = y("vcs-form-button"), p = y("metadata-list"), f = y("v-dialog"), v = y("v-container");
  return e.metadata.length > 0 ? (F(), x(v, {
    key: 0,
    fluid: "",
    class: "pa-0"
  }, {
    default: u(() => [
      d(l, { "no-gutters": "" }, {
        default: u(() => [
          d(r, { cols: "6" }, {
            default: u(() => [
              e.metadata[0] ? (F(), x(s, {
                key: 0,
                item: e.metadata[0]
              }, null, 8, ["item"])) : G("v-if", !0)
            ]),
            _: 1
            /* STABLE */
          }),
          d(r, null, {
            default: u(() => [
              e.metadata[1] ? (F(), x(s, {
                key: 0,
                item: e.metadata[1]
              }, null, 8, ["item"])) : G("v-if", !0)
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }),
      e.metadata.length > 2 ? (F(), x(l, {
        key: 0,
        "no-gutters": ""
      }, {
        default: u(() => [
          d(r, { cols: "6" }, {
            default: u(() => [
              e.metadata[2] ? (F(), x(s, {
                key: 0,
                item: e.metadata[2]
              }, null, 8, ["item"])) : G("v-if", !0)
            ]),
            _: 1
            /* STABLE */
          }),
          d(r, null, {
            default: u(() => [
              e.metadata[3] ? (F(), x(s, {
                key: 0,
                item: e.metadata[3]
              }, null, 8, ["item"])) : G("v-if", !0)
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      })) : G("v-if", !0),
      e.metadata.length > 4 ? (F(), x(l, {
        key: 1,
        "no-gutters": "",
        class: "justify-end pa-2"
      }, {
        default: u(() => [
          d(c, {
            onClick: t[0] || (t[0] = (m) => e.metaOverflowOpen = !0)
          }, {
            default: u(() => [
              k(
                T(e.$t("planning.view.more")),
                1
                /* TEXT */
              )
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      })) : G("v-if", !0),
      d(f, {
        modelValue: e.metaOverflowOpen,
        "onUpdate:modelValue": t[2] || (t[2] = (m) => e.metaOverflowOpen = m),
        width: "350px"
      }, {
        default: u(() => [
          d(p, {
            onClose: t[1] || (t[1] = (m) => e.metaOverflowOpen = !1),
            metadata: e.metadata
          }, null, 8, ["metadata"])
        ]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue"])
    ]),
    _: 1
    /* STABLE */
  })) : G("v-if", !0);
}
const yn = /* @__PURE__ */ W(cl, [["render", dl]]), ul = H({
  name: "PlanningObjectMetadata",
  components: {
    VcsFormButton: Ve,
    VCard: be,
    VDialog: et,
    VcsFormSection: ge,
    MetadataGrid: yn,
    VcPlannerMetadataInput: hn
  },
  props: {
    planningObjectId: {
      type: String,
      required: !0
    }
  },
  setup(e) {
    var r;
    const t = q("vcsApp"), n = t.plugins.getByKey(S), o = t.layers.getByKey(e.planningObjectId), a = M(
      at(
        o.properties.planningObjectProperties,
        ((r = n.config.metadataSchemas) == null ? void 0 : r.project) ?? []
      )
    ), i = M(!1), s = [
      {
        name: "open-meta-editor",
        icon: "$vcsEdit",
        title: "planning.editor.editMetadata",
        callback() {
          i.value = !0;
        }
      }
    ];
    return {
      metadata: j({
        get() {
          return a.value;
        },
        set(l) {
          a.value = l, o.properties.planningObjectProperties.metadata = gn(l);
        }
      }),
      metaHeaderActions: s,
      metaDialogOpen: i
    };
  }
}), pl = { class: "d-flex gc-2 px-2 pt-2 pb-1" }, ml = { class: "d-flex gc-2 w-100 justify-end" };
function gl(e, t, n, o, a, i) {
  const s = y("MetadataGrid"), r = y("VcsFormSection"), l = y("VcPlannerMetadataInput"), c = y("VcsFormButton"), p = y("v-card"), f = y("v-dialog");
  return F(), Z("div", null, [
    e.metadata.length > 0 ? (F(), x(r, {
      key: 0,
      heading: "planning.editor.metadata",
      expandable: "",
      "header-actions": e.metaHeaderActions
    }, {
      default: u(() => [
        d(s, { metadata: e.metadata }, null, 8, ["metadata"])
      ]),
      _: 1
      /* STABLE */
    }, 8, ["header-actions"])) : G("v-if", !0),
    d(f, {
      modelValue: e.metaDialogOpen,
      "onUpdate:modelValue": t[2] || (t[2] = (v) => e.metaDialogOpen = v),
      width: "350px"
    }, {
      default: u(() => [
        d(p, null, {
          default: u(() => [
            d(l, {
              modelValue: e.metadata,
              "onUpdate:modelValue": t[0] || (t[0] = (v) => e.metadata = v)
            }, null, 8, ["modelValue"]),
            D("div", pl, [
              D("div", ml, [
                d(c, {
                  type: "submit",
                  onClick: t[1] || (t[1] = (v) => e.metaDialogOpen = !1)
                }, {
                  default: u(() => [
                    k(
                      T(e.$t("planning.administration.apply")),
                      1
                      /* TEXT */
                    )
                  ]),
                  _: 1
                  /* STABLE */
                })
              ])
            ])
          ]),
          _: 1
          /* STABLE */
        })
      ]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue"])
  ]);
}
const vn = /* @__PURE__ */ W(ul, [["render", gl]]);
class Da extends Jo {
  constructor() {
    super(Zo.CLICK);
    ae(this, "clicked", new Ct());
  }
  pipe(n) {
    return n.positionOrPixel && this.clicked.raiseEvent(n.positionOrPixel), Promise.resolve(n);
  }
  destroy() {
    this.clicked.destroy(), super.destroy();
  }
}
function Ha(e, t) {
  return {
    name: "planning.editor.zoomToExtent",
    icon: "mdi-target",
    title: "planning.editor.zoomToExtentTooltip",
    async callback() {
      var o;
      const n = t.getZoomToExtent();
      if (n) {
        const a = rn.createViewpointFromExtent(n);
        a && await ((o = e.maps.activeMap) == null ? void 0 : o.gotoViewpoint(a));
      }
    }
  };
}
function fl(e, t, n) {
  const o = ie({
    name: "visibility",
    title: "planning.editor.toggleVisibility",
    icon: "$vcsCheckboxChecked",
    async callback() {
      e.state !== Ze.INACTIVE ? e.deactivate() : await e.activate(), t.hasUpdate = !0, n.add(e.name);
    },
    weight: 1
  }), a = (s) => {
    s !== Ze.INACTIVE ? o.icon = "$vcsCheckboxChecked" : o.icon = "$vcsCheckbox";
  }, i = e.stateChanged.addEventListener(a);
  return a(e.state), {
    action: o,
    destroy: i
  };
}
function so(e, t, n, o = "planning.editor.models.clickPosition") {
  const a = new Da();
  let i = () => {
  };
  const s = ie({
    name: "click-position",
    icon: "$vcsPoi",
    title: o,
    active: !1,
    callback() {
      this.active ? (i(), this.active = !1) : (i = e.maps.eventHandler.addExclusiveInteraction(
        a,
        () => {
          this.active = !1;
        },
        void 0,
        n
      ), this.active = !0);
    }
  });
  return a.clicked.addEventListener((r) => {
    t(r), i(), s.active = !1;
  }), {
    action: s,
    destroy() {
      i(), a.destroy();
    }
  };
}
function ro(e, t, n) {
  return {
    name: "placeOnTerrain",
    icon: "$vcsGround",
    title: "planning.editor.placeOnTerrain",
    async callback() {
      if (e.maps.activeMap instanceof Pe) {
        const o = n.getCoordinates();
        await e.maps.activeMap.getHeightFromTerrain([o]), t(o);
      }
    }
  };
}
function bt(e, t, n, o, a, i = xn.TRANSLATE) {
  const s = qe();
  let r, l;
  i === xn.TRANSLATE ? (r = "mdi-axis-arrow", l = "planning.editor.translate") : (r = "mdi-sync", l = "planning.editor.rotate");
  const c = ie({
    name: "translate",
    icon: r,
    title: l,
    active: !1,
    disabled: !o.value,
    callback() {
      s.value ? s.value.stop() : (s.value = Yo(
        e,
        t,
        a,
        i
      ), s.value.setFeatures([n]), s.value.stopped.addEventListener(() => {
        s.value = void 0, c.active = !1;
      }), c.active = !0);
    }
  }), p = U(o, () => {
    c.disabled = !o.value, c.disabled && s.value && s.value.stop();
  });
  return {
    action: c,
    session: s,
    destroy() {
      var f;
      p(), (f = s.value) == null || f.stop();
    }
  };
}
function _n(e, t, n, o) {
  var a;
  t.deactivate(), e.remove(t), (a = t.destroy) == null || a.call(t), o.delete(t.name), n.add(t.name);
}
function Qt(e, t, n, o, a = {
  name: "planning.editor.remove"
}) {
  return {
    ...a,
    callback() {
      _n(
        e,
        t,
        n,
        o
      );
    }
  };
}
function jn(e, t, n, o) {
  return {
    name: "planning.editor.export.input",
    callback: async () => {
      try {
        const a = await Rs({
          planningId: t,
          planningObjectId: n
        });
        Gi(a, o);
      } catch {
        e.notifier.add({
          type: B.ERROR,
          message: e.vueI18n.t("planning.editor.export.error", {
            fileName: o
          })
        });
      }
    }
  };
}
const So = "model-editor", hl = H({
  name: "ModelEditor",
  components: {
    PlanningObjectMetadata: vn,
    AbstractConfigEditor: Xe,
    InfoEditor: fn,
    VcsSlider: Jn,
    VcsTextField: me,
    VcsLabel: Fe,
    VContainer: X,
    VCol: pe,
    VRow: le,
    VcsCoordinate: Zn,
    VcsFormSection: ge
  },
  props: {
    planningObjectId: {
      type: String,
      required: !0
    },
    onSave: {
      type: Function,
      default: () => () => {
      }
    },
    onCancel: {
      type: Function,
      default: () => {
      }
    }
  },
  setup(e, { emit: t, attrs: n }) {
    const o = q("vcsApp");
    let a = o.layers.getByKey(e.planningObjectId);
    const i = a.getFeatures()[0], s = i.getGeometry(), r = M(a.properties.isPlaced), l = structuredClone(a.toJSON());
    a.activate();
    const c = M(
      ye.mercatorToWgs84(s.getCoordinates())
    ), p = s.on("change", () => {
      c.value = ye.mercatorToWgs84(
        s.getCoordinates()
      ), r.value = c.value.some((N) => N !== 0);
    }), {
      action: f,
      session: v,
      destroy: m
    } = bt(
      o,
      a,
      i,
      r,
      So
    ), {
      action: g,
      session: V,
      destroy: b
    } = bt(
      o,
      a,
      i,
      r,
      void 0,
      xn.ROTATE
    ), h = [v, V], _ = (N) => {
      const z = ye.wgs84ToMercator(
        c.value
      ), fe = h.find((kt) => !!kt.value);
      fe != null && fe.value ? fe.value.translate(
        N[0] - z[0],
        N[1] - z[1],
        N[2] - z[2]
      ) : s.setCoordinates(N);
    }, w = (N) => [
      {
        name: "planning.editor.models.placeModel",
        icon: "$vcsPoi",
        callback() {
          _(N.position);
        }
      }
    ];
    o.contextMenuManager.addEventHandler(w, S);
    const I = M(i.get("olcs_modelHeading")), C = M(i.get("olcs_modelPitch")), E = M(i.get("olcs_modelRoll")), P = M(i.get("olcs_modelScaleX")), L = i.on("propertychange", (N) => {
      N.key === "olcs_modelHeading" ? I.value = i.get("olcs_modelHeading") : N.key === "olcs_modelPitch" ? C.value = i.get("olcs_modelPitch") : N.key === "olcs_modelRoll" ? E.value = i.get("olcs_modelRoll") : N.key === "olcs_modelScaleX" && (P.value = i.get("olcs_modelScaleX"));
    }), { action: $, destroy: O } = so(
      o,
      _,
      So
    ), A = ro(
      o,
      _,
      s
    ), J = ct(
      {
        name: "planning.editor.zoomTo",
        icon: "mdi-target",
        title: "planning.editor.models.zoomToTooltip"
      },
      i,
      o.maps
    ), te = [
      $,
      f,
      g,
      A,
      J
    ];
    U(
      r,
      () => {
        a.properties.isPlaced = r.value, A.disabled = !r.value, J.disabled = !r.value;
      },
      { immediate: !0 }
    );
    const Te = async () => {
      const N = Object.entries(
        a.featureVisibility.highlightedObjects
      ).reduce(
        (kt, [vi, _i]) => (kt[vi] = _i.style, kt),
        {}
      );
      a.deactivate(), a.destroy();
      const z = n["window-state"].id, fe = o.layers.replace(
        new Wn({ ...l })
      );
      fe && (fe.featureVisibility.highlight(N), await fe.activate(), a = fe), await Me(), o.windowManager.has(z) && o.windowManager.remove(z);
    };
    let Se = !1;
    return Ie(() => {
      !Se && !tt(l, a.toJSON()) && e.onSave(), O(), m(), b(), Le(L), Le(p), o.contextMenuManager.removeHandler(w);
    }), {
      isPlaced: r,
      coordinates: j({
        get() {
          return c.value;
        },
        set(N) {
          _(ye.wgs84ToMercator(N));
        }
      }),
      headerActions: te,
      heading: j({
        get() {
          return I.value;
        },
        set(N) {
          Number.isFinite(N) && i.set("olcs_modelHeading", N);
        }
      }),
      pitch: j({
        get() {
          return C.value;
        },
        set(N) {
          Number.isFinite(N) && i.set("olcs_modelPitch", N);
        }
      }),
      roll: j({
        get() {
          return E.value;
        },
        set(N) {
          Number.isFinite(N) && i.set("olcs_modelRoll", N);
        }
      }),
      scale: j({
        get() {
          return P.value;
        },
        set(N) {
          Number.isFinite(N) && (i.set("olcs_modelScaleX", N), i.set("olcs_modelScaleY", N), i.set("olcs_modelScaleZ", N));
        }
      }),
      save() {
        t("close");
      },
      async cancel() {
        Se = !0, e.onCancel(), await Te(), t("close");
      }
    };
  }
});
function yl(e, t, n, o, a, i) {
  const s = y("InfoEditor"), r = y("VcsCoordinate"), l = y("v-col"), c = y("v-row"), p = y("VcsLabel"), f = y("VcsTextField"), v = y("VcsSlider"), m = y("v-container"), g = y("VcsFormSection"), V = y("PlanningObjectMetadata"), b = y("AbstractConfigEditor");
  return F(), x(b, Ue({
    onSubmit: e.save,
    onCancel: e.cancel,
    "auto-close": !1,
    "set-config-on-cancel": !1
  }, { ...e.$attrs, ...e.$props }), {
    default: u(() => [
      d(s, { "planning-object-id": e.planningObjectId }, null, 8, ["planning-object-id"]),
      d(g, {
        heading: "planning.editor.models.positionTitle",
        "header-actions": e.headerActions,
        "action-button-list-overflow-count": e.headerActions.length,
        expandable: "",
        "start-open": ""
      }, {
        default: u(() => [
          d(m, { class: "py-0 px-1" }, {
            default: u(() => [
              d(c, { "no-gutters": "" }, {
                default: u(() => [
                  d(l, { cols: "12" }, {
                    default: u(() => [
                      d(r, {
                        modelValue: e.coordinates,
                        "onUpdate:modelValue": t[0] || (t[0] = (h) => e.coordinates = h),
                        "show-spin-buttons": ""
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              d(c, { "no-gutters": "" }, {
                default: u(() => [
                  d(l, { cols: "9" }, {
                    default: u(() => [
                      d(p, { "html-for": "heading" }, {
                        default: u(() => [
                          k(
                            T(e.$t("components.viewpoint.heading")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(l, { cols: "3" }, {
                    default: u(() => [
                      d(f, {
                        id: "heading",
                        type: "number",
                        unit: "°",
                        modelValue: e.heading,
                        "onUpdate:modelValue": t[1] || (t[1] = (h) => e.heading = h),
                        modelModifiers: { number: !0 },
                        class: "pr-0 ml-6",
                        step: "0.1",
                        "show-spin-buttons": ""
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              d(c, { "no-gutters": "" }, {
                default: u(() => [
                  d(l, { cols: "12" }, {
                    default: u(() => [
                      d(v, {
                        height: "32",
                        "hide-details": "",
                        modelValue: e.heading,
                        "onUpdate:modelValue": t[2] || (t[2] = (h) => e.heading = h),
                        modelModifiers: { number: !0 },
                        min: 0,
                        max: 360,
                        step: 0.1
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              d(c, { "no-gutters": "" }, {
                default: u(() => [
                  d(l, { cols: "9" }, {
                    default: u(() => [
                      d(p, { "html-for": "pitch" }, {
                        default: u(() => [
                          k(
                            T(e.$t("components.viewpoint.pitch")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(l, { cols: "3" }, {
                    default: u(() => [
                      d(f, {
                        id: "pitch",
                        type: "number",
                        unit: "°",
                        modelValue: e.pitch,
                        "onUpdate:modelValue": t[3] || (t[3] = (h) => e.pitch = h),
                        modelModifiers: { number: !0 },
                        class: "pr-0 ml-6",
                        step: "0.1",
                        "show-spin-buttons": ""
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              d(c, { "no-gutters": "" }, {
                default: u(() => [
                  d(l, { cols: "12" }, {
                    default: u(() => [
                      d(v, {
                        height: "32",
                        "hide-details": "",
                        modelValue: e.pitch,
                        "onUpdate:modelValue": t[4] || (t[4] = (h) => e.pitch = h),
                        modelModifiers: { number: !0 },
                        min: -90,
                        max: 90,
                        step: "0.1",
                        "show-spin-buttons": ""
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              d(c, { "no-gutters": "" }, {
                default: u(() => [
                  d(l, { cols: "9" }, {
                    default: u(() => [
                      d(p, { "html-for": "roll" }, {
                        default: u(() => [
                          k(
                            T(e.$t("components.viewpoint.roll")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(l, { cols: "3" }, {
                    default: u(() => [
                      d(f, {
                        id: "roll",
                        type: "number",
                        unit: "°",
                        modelValue: e.roll,
                        "onUpdate:modelValue": t[5] || (t[5] = (h) => e.roll = h),
                        modelModifiers: { number: !0 },
                        class: "pr-0 ml-6",
                        step: "0.1",
                        "show-spin-buttons": ""
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              d(c, { "no-gutters": "" }, {
                default: u(() => [
                  d(l, { cols: "12" }, {
                    default: u(() => [
                      d(v, {
                        height: "32",
                        "hide-details": "",
                        modelValue: e.roll,
                        "onUpdate:modelValue": t[6] || (t[6] = (h) => e.roll = h),
                        modelModifiers: { number: !0 },
                        min: 0,
                        max: 360,
                        step: 0.1
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              d(c, { "no-gutters": "" }, {
                default: u(() => [
                  d(l, { cols: "9" }, {
                    default: u(() => [
                      d(p, { "html-for": "scale" }, {
                        default: u(() => [
                          k(
                            T(e.$t("planning.editor.models.scale")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(l, { cols: "3" }, {
                    default: u(() => [
                      d(f, {
                        id: "scale",
                        type: "number",
                        modelValue: e.scale,
                        "onUpdate:modelValue": t[7] || (t[7] = (h) => e.scale = h),
                        modelModifiers: { number: !0 },
                        class: "pr-0 ml-6",
                        step: "0.1",
                        "show-spin-buttons": ""
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              })
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }, 8, ["header-actions", "action-button-list-overflow-count"]),
      d(V, { "planning-object-id": e.planningObjectId }, null, 8, ["planning-object-id"])
    ]),
    _: 1
    /* STABLE */
  }, 16, ["onSubmit", "onCancel"]);
}
const vl = /* @__PURE__ */ W(hl, [["render", yl]]), Oe = new K(), Bn = new K(), Co = new qt(), Eo = new $n(), Tn = new ue();
function mt(e, t, n, o, a) {
  const i = ye.mercatorToWgs84(n.getCoordinates());
  if (K.fromDegrees(
    i[0],
    i[1],
    i[2],
    void 0,
    Oe
  ), t.usesCesiumRTC)
    K.subtract(
      Oe,
      t.originalCenter,
      Oe
    ), ue.fromTranslation(Oe, Tn);
  else {
    K.fromElements(a, a, a, Bn);
    const s = fa.headingPitchRollToFixedFrame(
      Oe,
      o
    );
    ue.multiplyByScale(s, Bn, Tn);
  }
  e.modelMatrix = Tn;
}
function Wa(e, t) {
  var l;
  const [n] = e.maps.getByType(Pe.className), [o] = t.getImplementationsForMap(
    n
  ), a = K.clone(
    ((l = o.cesium3DTileset) == null ? void 0 : l.boundingSphere.center) ?? K.ZERO
  );
  let i = [0, 0, 0], s = 1;
  const r = t.modelMatrix ?? ue.IDENTITY;
  if (o.usesCesiumRTC) {
    ue.equals(r, ue.IDENTITY) || (ue.getTranslation(r, Oe), K.add(a, Oe, a));
    const c = qt.fromCartesian(
      a,
      void 0,
      Co
    );
    c && (i = [
      $e.toDegrees(c.longitude),
      $e.toDegrees(c.latitude),
      c.height
    ]);
  } else {
    s = ue.getScale(r, Bn).x, fa.fixedFrameToHeadingPitchRoll(
      r,
      void 0,
      void 0,
      Eo
    ), ue.getTranslation(r, Oe);
    const c = qt.fromCartesian(
      Oe,
      void 0,
      Co
    );
    c && (i = [
      $e.toDegrees(c.longitude),
      $e.toDegrees(c.latitude),
      c.height
    ]);
  }
  return {
    feature: new dn({
      geometry: new Yn(ye.wgs84ToMercator(i)),
      olcs_altitudeMode: "absolute"
    }),
    hpr: $n.clone(Eo, new $n()),
    scale: s
  };
}
const Po = "tiled-model-editor", _l = H({
  name: "TiledModelEditor",
  components: {
    PlanningObjectMetadata: vn,
    AbstractConfigEditor: Xe,
    InfoEditor: fn,
    VcsSlider: Jn,
    VcsTextField: me,
    VcsLabel: Fe,
    VContainer: X,
    VCol: pe,
    VRow: le,
    VcsCoordinate: Zn,
    VcsFormSection: ge
  },
  props: {
    planningObjectId: {
      type: String,
      required: !0
    },
    onSave: {
      type: Function,
      default: () => {
      }
    },
    onCancel: {
      type: Function,
      default: () => {
      }
    }
  },
  setup(e, { emit: t, attrs: n }) {
    const o = q("vcsApp"), [a] = o.maps.getByType(
      Pe.className
    );
    let i = o.layers.getByKey(
      e.planningObjectId
    );
    const s = new He({
      projection: Ko.toJSON()
    });
    wt(s), s.activate(), o.layers.add(s), i.activate();
    const [r] = i.getImplementationsForMap(
      a
    ), {
      feature: l,
      hpr: c,
      scale: p
    } = Wa(o, i);
    s.addFeatures([l]);
    const f = l.getGeometry(), v = M(
      l.getGeometry().getCoordinates().some((z) => z !== 0)
    ), m = M(r.usesCesiumRTC), g = structuredClone(i.toJSON()), V = M($e.toDegrees(c.heading)), b = M($e.toDegrees(c.pitch)), h = M($e.toDegrees(c.roll)), _ = M(p), w = M(
      ye.mercatorToWgs84(f.getCoordinates())
    ), I = f.on("change", () => {
      w.value = ye.mercatorToWgs84(
        f.getCoordinates()
      ), v.value = w.value.some((z) => z !== 0), mt(i, r, f, c, _.value);
    }), {
      action: C,
      session: E,
      destroy: P
    } = bt(
      o,
      s,
      l,
      v,
      Po
    ), L = (z) => {
      const fe = ye.wgs84ToMercator(
        w.value
      );
      E.value ? E.value.translate(
        z[0] - fe[0],
        z[1] - fe[1],
        z[2] - fe[2]
      ) : f.setCoordinates(z);
    }, $ = (z) => [
      {
        name: "planning.editor.models.placeModel",
        icon: "$vcsPoi",
        callback() {
          L(z.position);
        }
      }
    ];
    o.contextMenuManager.addEventHandler($, S);
    const { action: O, destroy: A } = so(
      o,
      L,
      Po
    ), J = ro(
      o,
      L,
      f
    ), te = ct(
      {
        name: "planning.editor.zoomTo",
        icon: "mdi-target",
        title: "planning.editor.models.zoomToTooltip"
      },
      l,
      o.maps
    ), Te = [
      O,
      C,
      J,
      te
    ];
    U(
      v,
      () => {
        i.properties.isPlaced = v.value, J.disabled = !v.value, te.disabled = !v.value;
      },
      { immediate: !0 }
    );
    const Se = async () => {
      i.deactivate(), i.destroy();
      const z = n["window-state"].id, fe = o.layers.replace(
        new Xt(g)
      );
      fe && (await fe.activate(), i = fe), await Me(), o.windowManager.has(z) && o.windowManager.remove(z);
    };
    let N = !1;
    return Ie(() => {
      N || e.onSave(), A(), P(), Le(I), o.contextMenuManager.removeHandler($), s.deactivate(), o.layers.remove(s), s.destroy();
    }), {
      isPlaced: v,
      usesCesiumRTC: m,
      coordinates: j({
        get() {
          return w.value;
        },
        set(z) {
          L(ye.wgs84ToMercator(z));
        }
      }),
      headerActions: Te,
      heading: j({
        get() {
          return V.value;
        },
        set(z) {
          Number.isFinite(z) && V.value !== z && (V.value = z, c.heading = $e.toRadians(z), mt(i, r, f, c, _.value));
        }
      }),
      pitch: j({
        get() {
          return b.value;
        },
        set(z) {
          Number.isFinite(z) && b.value !== z && (b.value = z, c.pitch = $e.toRadians(z), mt(i, r, f, c, _.value));
        }
      }),
      roll: j({
        get() {
          return h.value;
        },
        set(z) {
          Number.isFinite(z) && h.value !== z && (h.value = z, c.roll = $e.toRadians(z), mt(i, r, f, c, _.value));
        }
      }),
      scale: j({
        get() {
          return _.value;
        },
        set(z) {
          Number.isFinite(z) && _.value !== z && (_.value = z, mt(i, r, f, c, _.value));
        }
      }),
      save() {
        t("close");
      },
      async cancel() {
        N = !0, e.onCancel(), await Se();
      }
    };
  }
});
function wl(e, t, n, o, a, i) {
  const s = y("InfoEditor"), r = y("VcsCoordinate"), l = y("v-col"), c = y("v-row"), p = y("VcsLabel"), f = y("VcsTextField"), v = y("VcsSlider"), m = y("v-container"), g = y("VcsFormSection"), V = y("PlanningObjectMetadata"), b = y("AbstractConfigEditor");
  return F(), x(b, Ue({
    onSubmit: e.save,
    "set-config-on-cancel": !1
  }, { ...e.$attrs, ...e.$props }), {
    default: u(() => [
      d(s, { "planning-object-id": e.planningObjectId }, null, 8, ["planning-object-id"]),
      d(g, {
        heading: "planning.editor.models.positionTitle",
        "header-actions": e.headerActions,
        "action-button-list-overflow-count": 4,
        expandable: "",
        "start-open": ""
      }, {
        default: u(() => [
          d(m, { class: "py-0 px-1" }, {
            default: u(() => [
              d(c, { "no-gutters": "" }, {
                default: u(() => [
                  d(l, { cols: "12" }, {
                    default: u(() => [
                      d(r, {
                        modelValue: e.coordinates,
                        "onUpdate:modelValue": t[0] || (t[0] = (h) => e.coordinates = h),
                        "show-spin-buttons": ""
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              e.usesCesiumRTC ? G("v-if", !0) : (F(), Z(
                _e,
                { key: 0 },
                [
                  d(c, { "no-gutters": "" }, {
                    default: u(() => [
                      d(l, { cols: "9" }, {
                        default: u(() => [
                          d(p, { "html-for": "heading" }, {
                            default: u(() => [
                              k(
                                T(e.$t("components.viewpoint.heading")),
                                1
                                /* TEXT */
                              )
                            ]),
                            _: 1
                            /* STABLE */
                          })
                        ]),
                        _: 1
                        /* STABLE */
                      }),
                      d(l, { cols: "3" }, {
                        default: u(() => [
                          d(f, {
                            id: "heading",
                            type: "number",
                            unit: "°",
                            modelValue: e.heading,
                            "onUpdate:modelValue": t[1] || (t[1] = (h) => e.heading = h),
                            modelModifiers: { number: !0 },
                            class: "pr-0 ml-6",
                            step: "0.1",
                            "show-spin-buttons": ""
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(c, { "no-gutters": "" }, {
                    default: u(() => [
                      d(l, { cols: "12" }, {
                        default: u(() => [
                          d(v, {
                            height: "32",
                            "hide-details": "",
                            modelValue: e.heading,
                            "onUpdate:modelValue": t[2] || (t[2] = (h) => e.heading = h),
                            modelModifiers: { number: !0 },
                            min: 0,
                            max: 360,
                            step: 0.1
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(c, { "no-gutters": "" }, {
                    default: u(() => [
                      d(l, { cols: "9" }, {
                        default: u(() => [
                          d(p, { "html-for": "pitch" }, {
                            default: u(() => [
                              k(
                                T(e.$t("components.viewpoint.pitch")),
                                1
                                /* TEXT */
                              )
                            ]),
                            _: 1
                            /* STABLE */
                          })
                        ]),
                        _: 1
                        /* STABLE */
                      }),
                      d(l, { cols: "3" }, {
                        default: u(() => [
                          d(f, {
                            id: "pitch",
                            type: "number",
                            unit: "°",
                            modelValue: e.pitch,
                            "onUpdate:modelValue": t[3] || (t[3] = (h) => e.pitch = h),
                            modelModifiers: { number: !0 },
                            class: "pr-0 ml-6",
                            step: "0.1",
                            "show-spin-buttons": ""
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(c, { "no-gutters": "" }, {
                    default: u(() => [
                      d(l, { cols: "12" }, {
                        default: u(() => [
                          d(v, {
                            height: "32",
                            "hide-details": "",
                            modelValue: e.pitch,
                            "onUpdate:modelValue": t[4] || (t[4] = (h) => e.pitch = h),
                            modelModifiers: { number: !0 },
                            min: -90,
                            max: 90,
                            step: "0.1",
                            "show-spin-buttons": ""
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(c, { "no-gutters": "" }, {
                    default: u(() => [
                      d(l, { cols: "9" }, {
                        default: u(() => [
                          d(p, { "html-for": "roll" }, {
                            default: u(() => [
                              k(
                                T(e.$t("components.viewpoint.roll")),
                                1
                                /* TEXT */
                              )
                            ]),
                            _: 1
                            /* STABLE */
                          })
                        ]),
                        _: 1
                        /* STABLE */
                      }),
                      d(l, { cols: "3" }, {
                        default: u(() => [
                          d(f, {
                            id: "roll",
                            type: "number",
                            unit: "°",
                            modelValue: e.roll,
                            "onUpdate:modelValue": t[5] || (t[5] = (h) => e.roll = h),
                            modelModifiers: { number: !0 },
                            class: "pr-0 ml-6",
                            step: "0.1",
                            "show-spin-buttons": ""
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(c, { "no-gutters": "" }, {
                    default: u(() => [
                      d(l, { cols: "12" }, {
                        default: u(() => [
                          d(v, {
                            height: "32",
                            "hide-details": "",
                            modelValue: e.roll,
                            "onUpdate:modelValue": t[6] || (t[6] = (h) => e.roll = h),
                            modelModifiers: { number: !0 },
                            min: 0,
                            max: 360,
                            step: 0.1
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(c, { "no-gutters": "" }, {
                    default: u(() => [
                      d(l, { cols: "9" }, {
                        default: u(() => [
                          d(p, { "html-for": "scale" }, {
                            default: u(() => [
                              k(
                                T(e.$t("planning.editor.models.scale")),
                                1
                                /* TEXT */
                              )
                            ]),
                            _: 1
                            /* STABLE */
                          })
                        ]),
                        _: 1
                        /* STABLE */
                      }),
                      d(l, { cols: "3" }, {
                        default: u(() => [
                          d(f, {
                            id: "scale",
                            type: "number",
                            modelValue: e.scale,
                            "onUpdate:modelValue": t[7] || (t[7] = (h) => e.scale = h),
                            modelModifiers: { number: !0 },
                            class: "pr-0 ml-6",
                            step: "0.1",
                            "show-spin-buttons": ""
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ],
                64
                /* STABLE_FRAGMENT */
              ))
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }, 8, ["header-actions"]),
      d(V, { "planning-object-id": e.planningObjectId }, null, 8, ["planning-object-id"])
    ]),
    _: 1
    /* STABLE */
  }, 16, ["onSubmit"]);
}
const bl = /* @__PURE__ */ W(_l, [["render", wl]]), Ga = "models";
function Vl(e) {
  const [t] = e.getFeatures();
  return t.getGeometry().getCoordinates().some((n) => n !== 0);
}
function Ka(e, t) {
  const { feature: n } = Wa(e, t);
  return n.getGeometry().getCoordinates().some((o) => o !== 0);
}
async function qa(e, t, n) {
  t.initialized || await t.initialize();
  const [o] = t.getFeatures();
  n.actions.push(
    ct(
      {
        name: "planning.editor.zoomTo",
        icon: "mdi-target",
        title: "planning.editor.models.zoomToTooltip"
      },
      o,
      e.maps
    )
  ), n.icon = void 0;
}
function Ja(e, t, n) {
  n.actions.push(Ha(e, t)), n.icon = void 0;
}
function Il(e) {
  return dt(e.selection, {
    name: "planning.editor.export.geojson",
    callback: () => {
      const t = [...e.selection.value].map((o) => e.collection.getByKey(
        o.name
      ).getFeatures()).flat(), n = Kn(
        {
          features: t
        },
        {
          writeStyle: !0,
          embedIcons: !0,
          prettyPrint: !0,
          writeId: !0
        }
      );
      ln(n, "plannings.json");
    }
  });
}
function Sl(e, t) {
  return {
    name: "planning.editor.export.gltf",
    title: "planning.editor.export.gltf",
    callback() {
      try {
        const n = t.getFeatures()[0];
        Ki(
          n.getProperty("olcs_modelUrl"),
          `${n.getId()}.glb`
        );
      } catch {
        e.notifier.add({
          type: B.ERROR,
          message: e.vueI18n.t("planning.editor.export.error", {
            fileName: t.properties.inputFile
          })
        });
      }
    }
  };
}
function Lo(e, t, n, o) {
  var i;
  const a = (i = n.getListItemForItem(t)) == null ? void 0 : i.hasUpdate;
  return {
    id: `edit-model-${t.name}`,
    parentId: Y,
    component: vl,
    slot: se.DYNAMIC_CHILD,
    state: {
      headerTitle: "planning.editor.models.edit",
      headerIcon: "$vcsEdit",
      infoUrlCallback: e.getHelpUrlCallback(
        "editor/planningEditor.html#id_vcPlannerModelEditor",
        "vc-planner",
        re
      )
    },
    position: {
      width: 360
    },
    props: {
      planningObjectId: t.name,
      async onSave() {
        const s = n.getListItemForItem(t);
        (s == null ? void 0 : s.icon) === "mdi-alert" && Vl(t) && await qa(e, t, s), o.add(t.name), s && (s.hasUpdate = !0, s.title = t.properties.title);
      },
      onCancel() {
        const s = n.getListItemForItem(t);
        s && a != null && (s.hasUpdate = a);
      }
    }
  };
}
function Fo(e, t, n, o) {
  var i;
  const a = (i = n.getListItemForItem(t)) == null ? void 0 : i.hasUpdate;
  return {
    id: `edit-model-${t.name}`,
    parentId: Y,
    component: bl,
    slot: se.DYNAMIC_CHILD,
    state: {
      headerTitle: "planning.editor.models.edit",
      headerIcon: "$vcsEdit",
      infoUrlCallback: e.getHelpUrlCallback(
        "editor/planningEditor.html#id_vcPlannerModelEditor",
        "vc-planner",
        re
      )
    },
    position: {
      width: 360
    },
    props: {
      planningObjectId: t.name,
      onSave() {
        const s = n.getListItemForItem(t);
        (s == null ? void 0 : s.icon) === "mdi-alert" && Ka(e, t) && Ja(e, t, s), o.add(t.name), s && (s.hasUpdate = !0, s.title = t.properties.title);
      },
      onCancel() {
        const s = n.getListItemForItem(t);
        s && a != null && (s.hasUpdate = a);
      }
    }
  };
}
function Cl(e, t) {
  const n = e.getFeatures().map((o) => o.getId()).reduce(
    (o, a) => (a && (o[a] = t), o),
    {}
  );
  e.featureVisibility.highlight(n);
}
function El(e, t, n, o, a) {
  const i = n.add(
    {
      id: Ga,
      title: "planning.editor.models.title",
      collection: e.layers,
      selectable: !0,
      overflowCount: 3
    },
    S
  ), s = st(
    e,
    i,
    {
      predicate: (g) => {
        const V = g.properties.planningObjectType;
        return V === "gltf" || V === "tiled";
      },
      editor: (g) => {
        const V = g.properties.planningObjectType;
        if (V === "gltf")
          return Lo(
            e,
            g,
            i,
            a
          );
        if (V === "tiled")
          return Fo(
            e,
            g,
            i,
            a
          );
      },
      selectionBased: !0
    },
    Y
  );
  i.addItemFilter({
    filterFunction: (g) => {
      const V = g.properties.planningObjectType;
      return V === "gltf" || V === "tiled";
    },
    owner: S
  }), i.addItemMapping({
    mappingFunction(g, V, b) {
      const h = g.properties.planningObjectType, _ = [];
      let w = !1;
      h === "gltf" ? (w = !!g.properties.isPlaced, w && qa(e, g, b), _.push(
        Sl(e, g),
        jn(
          e,
          t._id,
          g.name,
          g.properties.inputFile
        )
      )) : (w = Ka(e, g), b.destroyFunctions.push(
        e.maps.mapActivated.addEventListener((I) => {
          b.disabled = !(I instanceof Pe), b.disabled && s.closeEditorWindow(g);
        })
      ), b.disabled = !(e.maps.activeMap instanceof Pe), w && Ja(e, g, b), _.push(
        jn(
          e,
          t._id,
          g.name,
          g.properties.inputFile
        )
      )), w || (b.icon = "mdi-alert"), b.actions.push(
        Qt(
          i.collection,
          g,
          o,
          a,
          { name: "planning.editor.models.remove" }
        ),
        ..._
      ), b.hasUpdate = !1;
    },
    owner: S
  });
  const { action: r, destroy: l } = dt(i.selection, {
    name: "list.delete",
    callback: () => {
      [...i.selection.value].forEach((g) => {
        const V = i.collection.getByKey(g.name);
        _n(
          i.collection,
          V,
          o,
          a
        );
      });
    }
  }), { action: c, destroy: p } = Il(i);
  i.addActions([
    { action: r, owner: S },
    { action: c, owner: S }
  ]);
  const f = Gn(), v = (g) => {
    var h;
    const V = [], b = (h = g.feature) == null ? void 0 : h[Et];
    if (b) {
      const _ = e.layers.getByKey(b), w = _ == null ? void 0 : _.properties;
      if ((w == null ? void 0 : w.planningId) === t._id && ((w == null ? void 0 : w.planningObjectType) === "gltf" || (w == null ? void 0 : w.planningObjectType) === "tiled")) {
        const I = Qt(
          i.collection,
          _,
          o,
          a,
          { name: "planning.editor.models.remove", icon: "$vcsTrashCan" }
        ), C = {
          name: "planning.editor.models.edit",
          icon: "$vcsEdit",
          title: "planning.editor.models.edit",
          callback() {
            var P;
            const E = i.getListItemForItem(_);
            if (E)
              if ((P = i.selection.value) != null && P.includes(E)) {
                let L;
                (w == null ? void 0 : w.planningObjectType) === "gltf" && (L = Lo(
                  e,
                  _,
                  i,
                  a
                )), (w == null ? void 0 : w.planningObjectType) === "tiled" && (L = Fo(
                  e,
                  _,
                  i,
                  a
                )), L && (e.windowManager.has(L.id) ? e.windowManager.bringWindowToTop(L.id) : e.windowManager.add(L, S));
              } else
                i.selection.value = [E];
          }
        };
        V.push(C, I);
      }
    }
    return V;
  };
  e.contextMenuManager.addEventHandler(v, S);
  const m = U(
    i.selection,
    (g, V) => {
      const b = V.filter(
        (_) => !g.includes(_)
      ), h = g.filter((_) => !V.includes(_));
      b.forEach((_) => {
        const w = e.layers.getByKey(_.name);
        w instanceof He && w.featureVisibility.clearHighlighting();
      }), h.forEach((_) => {
        const w = e.layers.getByKey(_.name);
        w instanceof He && Cl(w, f);
      });
    },
    { flush: "sync" }
  );
  return () => {
    l(), p(), m(), e.contextMenuManager.removeHandler(v);
  };
}
const Pl = H({
  name: "RasterLayerEditor",
  components: {
    VcsSlider: Jn,
    VcsTextField: me,
    VcsLabel: Fe,
    VCol: pe,
    VRow: le,
    VContainer: X,
    VcsExtent: qi,
    VcsFormSection: ge,
    AbstractConfigEditor: Xe,
    InfoEditor: fn,
    PlanningObjectMetadata: vn
  },
  props: {
    planningObjectId: {
      type: String,
      required: !0
    },
    onSave: {
      type: Function,
      default: () => () => {
      }
    },
    onCancel: {
      type: Function,
      default: () => {
      }
    }
  },
  setup(e, { emit: t, attrs: n }) {
    const o = q("vcsApp");
    let a = o.layers.getByKey(
      e.planningObjectId
    );
    const i = M(a.properties.isPlaced), s = M(!1), r = M(a.opacity), l = M(a.zIndex), c = structuredClone(a.toJSON());
    a.activate();
    const p = M(a.extent.toJSON()), f = j({
      get() {
        return new ki(p.value);
      },
      set(b) {
        p.value = b.toJSON();
      }
    }), { actions: v, destroy: m } = Ji(o, f);
    U(f, () => {
      a.setExtent(f.value), f.value.isValid() && (i.value = !0, a.properties.isPlaced = !0);
    }), U(i, () => {
      v[2].disabled = !i.value;
    }), v[2].disabled = !i.value, U([v[2], v[3]], () => {
      s.value = !!v[2].active || !!v[3].active;
    });
    const g = async () => {
      a.deactivate(), a.destroy();
      const b = n["window-state"].id, h = o.layers.replace(
        new Go({ ...c })
      );
      h && (a = h, await h.activate()), await Me(), o.windowManager.has(b) && o.windowManager.remove(b);
    };
    let V = !1;
    return Ie(() => {
      !V && !tt(c, a.toJSON()) && e.onSave(), m();
    }), {
      isPlaced: i,
      localExtent: p,
      disableInputs: s,
      headerActions: v,
      save() {
        t("close");
      },
      async cancel() {
        V = !0, e.onCancel(), await g(), t("close");
      },
      opacity: j({
        get() {
          return r.value;
        },
        set(b) {
          Number.isFinite(b) && b >= 0 && b <= 1 && (r.value = b, a.opacity = b);
        }
      }),
      zIndex: j({
        get() {
          return l.value;
        },
        set(b) {
          Number.isFinite(b) && (l.value = b, a.zIndex = b);
        }
      }),
      opacityRule(b) {
        return b > 1 || b < 0 ? "planning.editor.rasterLayers.opacityError" : !0;
      }
    };
  }
});
function Ll(e, t, n, o, a, i) {
  const s = y("InfoEditor"), r = y("VcsExtent"), l = y("VcsFormSection"), c = y("VcsLabel"), p = y("v-col"), f = y("VcsTextField"), v = y("v-row"), m = y("VcsSlider"), g = y("v-container"), V = y("PlanningObjectMetadata"), b = y("AbstractConfigEditor");
  return F(), x(b, Ue({
    onSubmit: e.save,
    onCancel: e.cancel,
    "auto-close": !1,
    "set-config-on-cancel": !1
  }, { ...e.$attrs, ...e.$props }), {
    default: u(() => [
      d(s, { "planning-object-id": e.planningObjectId }, null, 8, ["planning-object-id"]),
      d(l, {
        heading: "planning.editor.rasterLayers.position",
        "header-actions": e.headerActions,
        "action-button-list-overflow-count": 6,
        expandable: "",
        "start-open": ""
      }, {
        default: u(() => [
          d(r, {
            modelValue: e.localExtent,
            "onUpdate:modelValue": t[0] || (t[0] = (h) => e.localExtent = h),
            disabled: e.disableInputs
          }, null, 8, ["modelValue", "disabled"])
        ]),
        _: 1
        /* STABLE */
      }, 8, ["header-actions"]),
      d(l, {
        heading: "planning.editor.layerOptions",
        expandable: "",
        "start-open": ""
      }, {
        default: u(() => [
          d(g, null, {
            default: u(() => [
              d(v, {
                "no-gutters": "",
                class: "py-0 px-1"
              }, {
                default: u(() => [
                  d(p, { cols: "9" }, {
                    default: u(() => [
                      d(c, { "html-for": "opacity" }, {
                        default: u(() => [
                          k(
                            T(e.$t("planning.editor.rasterLayers.opacity")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(p, { cols: "3" }, {
                    default: u(() => [
                      d(f, {
                        id: "opacity",
                        type: "number",
                        modelValue: e.opacity,
                        "onUpdate:modelValue": t[1] || (t[1] = (h) => e.opacity = h),
                        modelModifiers: { number: !0 },
                        class: "pr-0 ml-6",
                        step: "0.01",
                        rules: [e.opacityRule],
                        "show-spin-buttons": ""
                      }, null, 8, ["modelValue", "rules"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              d(v, { "no-gutters": "" }, {
                default: u(() => [
                  d(p, { cols: "12" }, {
                    default: u(() => [
                      d(m, {
                        height: "32",
                        "hide-details": "",
                        modelValue: e.opacity,
                        "onUpdate:modelValue": t[2] || (t[2] = (h) => e.opacity = h),
                        modelModifiers: { number: !0 },
                        min: 0,
                        max: 1,
                        step: 0.01
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              d(v, {
                "no-gutters": "",
                class: "py-0 px-1"
              }, {
                default: u(() => [
                  d(p, { cols: "9" }, {
                    default: u(() => [
                      d(c, { "html-for": "zIndex" }, {
                        default: u(() => [
                          k(
                            T(e.$t("planning.editor.mapHandling.zIndex")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(p, { cols: "3" }, {
                    default: u(() => [
                      d(f, {
                        id: "zIndex",
                        type: "number",
                        modelValue: e.zIndex,
                        "onUpdate:modelValue": t[3] || (t[3] = (h) => e.zIndex = h),
                        modelModifiers: { number: !0 },
                        class: "pr-0 ml-6",
                        step: 1,
                        "show-spin-buttons": ""
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              })
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }),
      d(V, { "planning-object-id": e.planningObjectId }, null, 8, ["planning-object-id"])
    ]),
    _: 1
    /* STABLE */
  }, 16, ["onSubmit", "onCancel"]);
}
const Fl = /* @__PURE__ */ W(Pl, [["render", Ll]]), Za = "rasterLayers";
function Tl(e) {
  const { extent: t } = e.extent;
  return !(t[0] === -0.5 && t[1] === -0.5 && t[2] === 0.5 && t[3] === 0.5);
}
function Ya(e, t, n) {
  const o = Zi(
    e,
    j(() => t.extent)
  );
  o.name = "planning.editor.zoomTo", o.icon = "mdi-target", o.title = "planning.editor.rasterLayers.zoomToTooltip", n.actions.push(o), n.icon = void 0;
}
function Ml(e, t, n, o) {
  var i;
  const a = (i = n.getListItemForItem(t)) == null ? void 0 : i.hasUpdate;
  return {
    id: `edit-rasterLayer-${t.name}`,
    parentId: Y,
    component: Fl,
    slot: se.DYNAMIC_CHILD,
    state: {
      headerTitle: "planning.editor.rasterLayers.edit",
      headerIcon: "$vcsEdit",
      infoUrlCallback: e.getHelpUrlCallback(
        "editor/planningEditor.html#id_vcPlannerRasterEditor",
        "vc-planner",
        re
      )
    },
    position: {
      width: 360
    },
    props: {
      planningObjectId: t.name,
      onSave() {
        const s = n.getListItemForItem(t);
        t && ((s == null ? void 0 : s.icon) === "mdi-alert" && Tl(t) && Ya(e, t, s), o.add(t.name), s && (s.hasUpdate = !0, s.title = t.properties.title));
      },
      onCancel() {
        const s = n.getListItemForItem(t);
        s && a != null && (s.hasUpdate = a);
      }
    }
  };
}
function kl(e, t, n, o, a) {
  const i = n.add(
    {
      id: Za,
      title: "planning.editor.rasterLayers.title",
      collection: e.layers,
      selectable: !0,
      overflowCount: 3
    },
    S
  );
  st(
    e,
    i,
    {
      editor: (l) => Ml(
        e,
        l,
        i,
        a
      ),
      selectionBased: !1
    },
    Y
  ), i.addItemFilter({
    filterFunction: (l) => l.properties.planningObjectType === "image",
    owner: S
  }), i.addItemMapping({
    mappingFunction(l, c, p) {
      let f = !1;
      f = !!l.properties.isPlaced, f && Ya(e, l, p), f || (p.icon = "mdi-alert"), p.actions.push(
        Qt(
          i.collection,
          l,
          o,
          a
        ),
        jn(
          e,
          t._id,
          l.name,
          l.properties.title
        )
      ), p.hasUpdate = !1;
    },
    owner: S
  });
  const { action: s, destroy: r } = dt(i.selection, {
    name: "list.delete",
    callback: () => {
      [...i.selection.value].forEach((l) => {
        const c = i.collection.getByKey(l.name);
        _n(
          i.collection,
          c,
          o,
          a
        );
      });
    }
  });
  return i.addActions([{ action: s, owner: S }]), () => {
    r();
  };
}
const Ye = Symbol("catalogSession");
function xl(e, t, n, o) {
  var s, r;
  function a(l) {
    var c, p, f;
    if (((c = l.target) == null ? void 0 : c.tagName) !== "INPUT")
      switch (l.code) {
        case "Escape":
          t.value ? t.value.stop() : (p = e.value) != null && p.currentFeatures.length && e.value.clearSelection();
          break;
        case "Delete":
          if (n.value && ((f = e.value) != null && f.currentFeatures.length)) {
            const v = e.value.currentFeatures.map((m) => m.getId());
            e.value.clearSelection(), n.value.removeFeaturesById(v);
          }
          break;
      }
  }
  function i(l) {
    var c, p, f, v, m;
    if (((c = l.target) == null ? void 0 : c.tagName) !== "INPUT")
      switch (l.code) {
        case "Escape":
          (f = n.value) == null || f.removeFeaturesById([
            ((p = o.value[0]) == null ? void 0 : p.getId()) ?? ""
          ]), (v = e.value) == null || v.finish();
          break;
        case "Enter":
          (m = e.value) == null || m.finish();
          break;
      }
  }
  return ((s = e.value) == null ? void 0 : s.type) === ve.CREATE ? (window.addEventListener("keydown", i), () => {
    window.removeEventListener("keydown", i);
  }) : ((r = e.value) == null ? void 0 : r.type) === ve.SELECT ? (window.addEventListener("keydown", a), () => {
    window.removeEventListener("keydown", a);
  }) : () => {
  };
}
function $l(e, t, n, o) {
  let a = () => {
  };
  const i = U(e, (s) => {
    a(), s ? a = xl(
      e,
      t,
      n,
      o
    ) : a = () => {
    };
  });
  return () => {
    a(), i();
  };
}
const zt = "select_interaction_id";
function Xa(e) {
  let t;
  const n = `drawing.create.${e}`;
  switch (e) {
    case we.Point:
      t = new Yn([]);
      break;
    case we.LineString:
      t = new ws([]);
      break;
    default:
      t = new _s([]);
      break;
  }
  const o = new dn({ geometry: t });
  return o.setId(n), o;
}
function Al(e, t, n, o) {
  const a = [];
  return t.type === ve.SELECT && a.push(
    t.featuresChanged.addEventListener((i) => {
      n.value = i;
    })
  ), t.type === ve.CREATE && a.push(
    t.featureCreated.addEventListener((i) => {
      var l;
      n.value = [i];
      const s = (l = o.value.getStyle()) == null ? void 0 : l.clone(), r = o.value.getProperties();
      delete r.geometry, e.maps.activeMap instanceof xi && (r.olcs_altitudeMode = "clampToGround"), s && (n.value[0].setStyle(s), n.value[0][Qo] = new Pt(
        $i(s)
      )), Object.keys(r).length && n.value[0].setProperties(r);
    }),
    t.creationFinished.addEventListener(() => {
      const i = Xa(t.geometryType);
      o.value = i, n.value = [i];
    }),
    () => {
      e.maps.eventHandler.featureInteraction.pullPickedPosition = 0;
    }
  ), () => {
    a.forEach((i) => i());
  };
}
function Ol(e, t) {
  let n = () => {
  };
  t.type === ve.EDIT_FEATURES ? n = (i) => {
    t.setFeatures(i);
  } : t.type === ve.EDIT_GEOMETRY && (n = (i) => {
    t.setFeature(i[0]);
  });
  const o = e.featuresChanged.addEventListener(n), a = e.stopped.addEventListener(
    t.stop.bind(t)
  );
  return () => {
    o(), a();
  };
}
function Ul(e, t, n) {
  const o = qe(), a = qe(), i = qe([]), s = qe(new dn()), r = qe(void 0);
  let l = () => {
  }, c = () => {
  }, p = () => {
  }, f = () => {
  };
  function v(E) {
    var P, L;
    p(), l(), i.value = [], (L = (P = o.value) == null ? void 0 : P.stop) == null || L.call(P), o.value = E, o.value && r.value ? (p = o.value.stopped.addEventListener(
      () => {
        v();
      }
    ), l = Al(
      e,
      o.value,
      i,
      s
    )) : (p = () => {
    }, l = () => {
    });
  }
  function m(E) {
    var P, L, $;
    if (f(), c(), (L = (P = a.value) == null ? void 0 : P.stop) == null || L.call(P), a.value = E, a.value && r.value) {
      const O = a.value.type === ve.EDIT_GEOMETRY ? Vn.SINGLE : Vn.MULTI;
      (($ = o.value) == null ? void 0 : $.type) !== ve.SELECT ? v(
        go(
          e,
          r.value,
          zt,
          O
        )
      ) : o.value.setMode(O), f = a.value.stopped.addEventListener(() => {
        m();
      }), c = Ol(
        o.value,
        a.value
      );
    } else
      f = () => {
      }, c = () => {
      };
  }
  const g = U(r, () => {
    v();
  }), V = e.layers.replaced.addEventListener(
    (E) => {
      r.value === E.old && (r.value = E.new);
    }
  ), b = $l(
    o,
    a,
    r,
    i
  ), h = () => {
    v(), m();
  }, _ = (E) => {
    var P, L, $, O;
    (P = r.value) == null || P.changeTracker.pauseTracking("addfeature"), (L = r.value) == null || L.changeTracker.pauseTracking("removefeature"), ($ = r.value) == null || $.changeTracker.pauseTracking("changefeature"), h(), r.value = E, (O = r.value) == null || O.changeTracker.track();
  }, w = M(!1), I = U(w, () => {
    w.value && _();
  });
  async function C(E) {
    if (!E.value) {
      const P = t.defaultVectorLayerId ? e.layers.getByKey(t.defaultVectorLayerId) : void 0, L = n.get(lo);
      L && (L.selection.value = [
        L.getListItemForItem(P)
      ]), _(P), await Me();
    }
    if (!E.value)
      throw new Error(
        "Cannot start a session without a layer active or a default layer"
      );
    return E.value;
  }
  return {
    currentSession: o,
    currentEditSession: a,
    currentFeatures: i,
    currentLayer: r,
    disabled: w,
    async startCreateSession(E, P, L = void 0) {
      const $ = Xa(E);
      s.value = $, L && $.set("olcs_altitudeMode", L);
      const O = await C(r), A = qo(
        e,
        O,
        E,
        L
      );
      P && (A[Ye] = P);
      let J = () => {
      }, te = () => {
      };
      te = U(
        s,
        () => {
          J(), L && s.value.set("olcs_altitudeMode", L);
          const Te = s.value.on(
            "propertychange",
            ({ key: Se }) => {
              Se === "olcs_altitudeMode" && (A.featureAltitudeMode = s.value.get(Se));
            }
          );
          A.featureAltitudeMode = s.value.get(
            "olcs_altitudeMode"
          ), J = () => {
            Le(Te);
          };
        },
        {
          immediate: !0
        }
      ), A.stopped.addEventListener(() => {
        J(), te();
      }), v(A), i.value = [$], e.maps.eventHandler.featureInteraction.pullPickedPosition = 0.05;
    },
    setLayer: _,
    async startSelectSession(E) {
      var L;
      const P = await C(r);
      v(
        go(e, P, zt, void 0)
      ), E && await ((L = o.value) == null ? void 0 : L.setCurrentFeatures(E));
    },
    async startEditSession(E) {
      var $;
      const P = await C(r);
      m(
        Xo(e, P, zt)
      );
      const L = o.value;
      E ? await (L == null ? void 0 : L.setCurrentFeatures([E])) : L != null && L.firstFeature && (($ = a.value) == null || $.setFeature(L.firstFeature));
    },
    async startTransformSession(E, P) {
      var O, A;
      const L = await C(r);
      ((O = a.value) == null ? void 0 : O.type) === ve.EDIT_FEATURES ? a.value.setMode(E) : m(
        Yo(e, L, zt, E)
      );
      const $ = o.value;
      P ? await ($ == null ? void 0 : $.setCurrentFeatures(P)) : $ != null && $.currentFeatures && ((A = a.value) == null || A.setFeatures($.currentFeatures));
    },
    stop: h,
    stopEditing() {
      var E;
      m(), ((E = o == null ? void 0 : o.value) == null ? void 0 : E.type) === ve.SELECT && o.value.setMode(Vn.MULTI);
    },
    destroy() {
      v(), m(), g(), V(), b(), I();
    }
  };
}
const zl = H({
  name: "VectorLayerEditor",
  components: {
    VcsVectorStyleComponent: aa,
    VcsVectorPropertiesComponent: ia,
    VcsTextField: me,
    VcsLabel: Fe,
    VCol: pe,
    VRow: le,
    VContainer: X,
    VcsFormSection: ge,
    AbstractConfigEditor: Xe,
    InfoEditor: fn,
    PlanningObjectMetadata: vn
  },
  props: {
    planningObjectId: {
      type: String,
      required: !0
    },
    onSave: {
      type: Function,
      default: () => () => {
      }
    },
    onCancel: {
      type: Function,
      default: () => {
      }
    }
  },
  setup(e, { emit: t }) {
    const n = q("vcsApp");
    let o = n.layers.getByKey(
      e.planningObjectId
    );
    const a = M(o.zIndex), i = M(
      o.vectorProperties.getValues()
    ), s = structuredClone(o.toJSON()), r = o.changeTracker.getChanges(), { featureVisibility: l } = o;
    o.activate();
    let c = !1;
    const p = async () => {
      const g = s.properties;
      o.deactivate(), o.destroy();
      const V = await Ta(
        g.planningObjectId,
        g.planningId,
        g.serviceUrl
      ), b = n.layers.replace(
        new Ge({
          ...V,
          ...s
        })
      );
      if (b) {
        await b.activate(), o = b, o.changeTracker.track();
        const h = [...r.remove].map((_) => _.getId()).filter((_) => !!_);
        o.removeFeaturesById(h), o.addFeatures([...r.add]), [...r.edit].forEach((_) => {
          const w = _.getId();
          if (w) {
            const I = o.getFeatureById(w);
            I && (I.setProperties(_.getProperties()), I.setStyle(_.getStyle()), I.setGeometry(_.getGeometry()));
          }
        }), Ai(
          l,
          o.featureVisibility
        );
      }
    };
    Ie(() => {
      !c && !tt(s, o.toJSON()) && e.onSave();
    });
    const { style: f } = o, v = f.toJSON(), m = M(
      f.toJSON()
    );
    return {
      save() {
        t("close");
      },
      async cancel() {
        c = !0, await p(), e.onCancel(), t("close");
      },
      defaultStyleOptions: v,
      styleOptions: j({
        get() {
          return m.value;
        },
        set(g) {
          m.value = g, o.setStyle(new Pt(Do(m.value)));
        }
      }),
      defaultVectorProperties: Nt.getDefaultOptions(),
      vectorProperties: j({
        get() {
          return i.value;
        },
        set(g) {
          i.value = g, o.vectorProperties.setValues(g);
        }
      }),
      zIndex: j({
        get() {
          return a.value;
        },
        set(g) {
          Number.isFinite(g) && (a.value = g, o.zIndex = g);
        }
      })
    };
  }
});
function jl(e, t, n, o, a, i) {
  const s = y("InfoEditor"), r = y("VcsLabel"), l = y("v-col"), c = y("VcsTextField"), p = y("v-row"), f = y("v-container"), v = y("VcsFormSection"), m = y("VcsVectorStyleComponent"), g = y("VcsVectorPropertiesComponent"), V = y("PlanningObjectMetadata"), b = y("AbstractConfigEditor");
  return F(), x(b, Ue({
    onSubmit: e.save,
    onCancel: e.cancel,
    "auto-close": !1,
    "set-config-on-cancel": !1
  }, { ...e.$attrs, ...e.$props }), {
    default: u(() => [
      d(s, { "planning-object-id": e.planningObjectId }, null, 8, ["planning-object-id"]),
      d(v, {
        heading: "planning.editor.layerOptions",
        expandable: "",
        "start-open": ""
      }, {
        default: u(() => [
          d(f, { class: "px-1 py-0" }, {
            default: u(() => [
              d(p, { "no-gutters": "" }, {
                default: u(() => [
                  d(l, { cols: "9" }, {
                    default: u(() => [
                      d(r, { "html-for": "zIndex" }, {
                        default: u(() => [
                          k(
                            T(e.$t("planning.editor.mapHandling.zIndex")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(l, { cols: "3" }, {
                    default: u(() => [
                      d(c, {
                        id: "zIndex",
                        type: "number",
                        modelValue: e.zIndex,
                        "onUpdate:modelValue": t[0] || (t[0] = (h) => e.zIndex = h),
                        modelModifiers: { number: !0 },
                        class: "pr-0 ml-6",
                        step: 1,
                        "show-spin-buttons": ""
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              })
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }),
      d(v, {
        heading: "planning.editor.vectorLayers.styleOptions",
        expandable: ""
      }, {
        default: u(() => [
          d(m, {
            "value-default": e.defaultStyleOptions,
            modelValue: e.styleOptions,
            "onUpdate:modelValue": t[1] || (t[1] = (h) => e.styleOptions = h)
          }, null, 8, ["value-default", "modelValue"])
        ]),
        _: 1
        /* STABLE */
      }),
      d(g, {
        "value-default": e.defaultVectorProperties,
        modelValue: e.vectorProperties,
        "onUpdate:modelValue": t[2] || (t[2] = (h) => e.vectorProperties = h),
        expandable: ""
      }, null, 8, ["value-default", "modelValue"]),
      d(V, { "planning-object-id": e.planningObjectId }, null, 8, ["planning-object-id"])
    ]),
    _: 1
    /* STABLE */
  }, 16, ["onSubmit", "onCancel"]);
}
const Bl = /* @__PURE__ */ W(zl, [["render", jl]]), Rl = H({
  name: "FeatureStoreFeatureEditingWindow",
  components: {
    VContainer: X,
    VRow: le,
    VCol: pe,
    VcsTextArea: rt,
    VcsTextField: me,
    VcsFormButton: Ve,
    VCard: be,
    VDialog: et,
    VSheet: Qn,
    VcPlannerMetadataInput: hn,
    VcsFormSection: ge,
    MetadataGrid: yn,
    VcsFeatureEditingWindow: sa
  },
  setup() {
    const t = q("vcsApp").plugins.getByKey(S), n = t.instanceEditingSession.editorManager;
    an("manager", n);
    const o = M(!1), a = [
      {
        name: "open-meta-editor",
        icon: "$vcsEdit",
        title: "planning.editor.editMetadata",
        callback() {
          o.value = !0;
        }
      }
    ], i = t.config.metadataSchemas.feature, s = M([]), r = M(""), l = M("");
    return U(
      n.currentFeatures,
      () => {
        const c = n.currentFeatures.value;
        c.length === 1 ? (i && (s.value = at(
          c[0].getProperties(),
          i
        )), r.value = c[0].get("name") ?? "", l.value = c[0].get("description") ?? "") : c.length > 1 ? (i && (s.value = at({}, i)), r.value = "", l.value = "") : (s.value = [], r.value = "", l.value = "");
      },
      { immediate: !0 }
    ), {
      vectorProperties: ra,
      metaHeaderActions: a,
      metaDialogOpen: o,
      name: j({
        get() {
          return r.value;
        },
        set(c) {
          r.value = c, n.currentFeatures.value.forEach((p) => {
            p.set("name", c);
          });
        }
      }),
      description: j({
        get() {
          return l.value;
        },
        set(c) {
          l.value = c, n.currentFeatures.value.forEach((p) => {
            p.set("description", c);
          });
        }
      }),
      metadata: j({
        get() {
          return s.value;
        },
        set(c) {
          s.value = c;
          const p = gn(c);
          n.currentFeatures.value.forEach((f) => {
            f.set("metadata", p);
          });
        }
      })
    };
  }
}), Nl = { class: "d-flex gc-2 px-2 pt-2 pb-1" }, Dl = { class: "d-flex gc-2 w-100 justify-end" };
function Hl(e, t, n, o, a, i) {
  const s = y("VcsTextField"), r = y("v-col"), l = y("VcsTextArea"), c = y("v-row"), p = y("v-container"), f = y("VcsFormSection"), v = y("VcsFeatureEditingWindow"), m = y("MetadataGrid"), g = y("VcPlannerMetadataInput"), V = y("VcsFormButton"), b = y("v-card"), h = y("v-dialog"), _ = y("v-sheet");
  return F(), x(_, null, {
    default: u(() => {
      var w;
      return [
        d(f, {
          heading: "planning.editor.editName",
          expandable: "",
          "start-open": ""
        }, {
          default: u(() => [
            d(p, { class: "py-0 px-1" }, {
              default: u(() => [
                d(c, { "no-gutters": "" }, {
                  default: u(() => [
                    d(r, { cols: "12" }, {
                      default: u(() => [
                        d(s, {
                          modelValue: e.name,
                          "onUpdate:modelValue": t[0] || (t[0] = (I) => e.name = I),
                          placeholder: e.$t("planning.editor.name")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    d(r, { cols: "12" }, {
                      default: u(() => [
                        d(l, {
                          modelValue: e.description,
                          "onUpdate:modelValue": t[1] || (t[1] = (I) => e.description = I),
                          placeholder: e.$t("planning.editor.description")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                      /* STABLE */
                    })
                  ]),
                  _: 1
                  /* STABLE */
                })
              ]),
              _: 1
              /* STABLE */
            })
          ]),
          _: 1
          /* STABLE */
        }),
        d(v, {
          "allowed-vector-properties": e.vectorProperties,
          "expandable-vector-properties": !0,
          "start-open-vector-properties": !0,
          "hide-reset-vector-properties": !0,
          expandable: ""
        }, null, 8, ["allowed-vector-properties"]),
        ((w = e.metadata) == null ? void 0 : w.length) > 0 ? (F(), x(f, {
          key: 0,
          heading: "planning.editor.editMetadata",
          "header-actions": e.metaHeaderActions,
          expandable: "",
          "start-open": !1
        }, {
          default: u(() => [
            d(m, { metadata: e.metadata }, null, 8, ["metadata"])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["header-actions"])) : G("v-if", !0),
        d(h, {
          modelValue: e.metaDialogOpen,
          "onUpdate:modelValue": t[4] || (t[4] = (I) => e.metaDialogOpen = I),
          width: "350px"
        }, {
          default: u(() => [
            d(b, null, {
              default: u(() => [
                d(g, {
                  modelValue: e.metadata,
                  "onUpdate:modelValue": t[2] || (t[2] = (I) => e.metadata = I)
                }, null, 8, ["modelValue"]),
                D("div", Nl, [
                  D("div", Dl, [
                    d(V, {
                      type: "submit",
                      onClick: t[3] || (t[3] = (I) => e.metaDialogOpen = !1)
                    }, {
                      default: u(() => [
                        k(
                          T(e.$t("planning.administration.apply")),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    })
                  ])
                ])
              ]),
              _: 1
              /* STABLE */
            })
          ]),
          _: 1
          /* STABLE */
        }, 8, ["modelValue"])
      ];
    }),
    _: 1
    /* STABLE */
  });
}
const Wl = /* @__PURE__ */ W(Rl, [["render", Hl]]);
function Rn(e, t) {
  const n = e.getStroke();
  return n && n.getColor() ? (t.strokeStyle = ea(n.getColor()), t.lineWidth = n.getWidth() ? n.getWidth() * 3 : 3, !0) : !1;
}
function Qa(e, t) {
  const n = e.getFill();
  return n && n.getColor() ? (t.fillStyle = ea(n.getColor()), !0) : !1;
}
function Gl(e, t, n) {
  t.font = e.text.getFont(), Qa(e.text, t) && t.fillText("Aa", 20, 50 + n / 2, 80), Rn(e.text, t) && t.strokeText("Aa", 20, 50 + n / 2, 80);
}
const Kl = H({
  name: "ObjectCatalogItem",
  components: { VSheet: Qn, VTooltip: va },
  props: {
    item: {
      type: Object,
      required: !0
    },
    active: {
      type: Boolean,
      default: !1
    }
  },
  setup(e) {
    const t = M(null);
    return Ho(() => {
      var p;
      const { geometryType: n, style: o, icon: a } = e.item;
      let i = document.createElement("canvas");
      const s = i.getContext("2d");
      let r = 12;
      i.height = 100, i.width = 100;
      const l = { ...o };
      if (l.image && l.image.radius && (l.image = { ...l.image }, l.image.radius *= 2.5), l.text && l.text.font) {
        l.text = { ...l.text };
        const f = Oi(l.text.font);
        if (f.fontSize) {
          const v = f.fontSize.match(/(\d+)/)[0];
          r = Number(v) * 3, f.fontSize = f.fontSize.replace(
            /(\d+)/,
            String(r)
          );
        }
        l.text.font = Ui(f);
      }
      const c = new Pt(l);
      if (a)
        i = new Image(100, 100), i.src = a;
      else if (n === "Point") {
        const f = c.style.getImage();
        if (f instanceof bs)
          i = new Image(100, 100), i.src = f.getSrc();
        else if (f) {
          const v = f.getImage(0);
          s.drawImage(v, 0, 0, 100, 100);
        } else c.text && Gl(c, s, r);
      } else n === "LineString" && Rn(c.style, s) ? (s.beginPath(), s.moveTo(0, 100), s.lineTo(30, 10), s.lineTo(50, 70), s.lineTo(70, 30), s.lineTo(100, 50), s.stroke()) : n === "Polygon" && (Qa(c.style, s) && s.fillRect(0, 0, 100, 100), Rn(c.style, s) && s.strokeRect(0, 0, 100, 100));
      ((p = t.value) == null ? void 0 : p.$el).appendChild(i);
    }), {
      parent: t
    };
  }
});
function ql(e, t, n, o, a, i) {
  const s = y("v-tooltip"), r = y("v-sheet");
  return F(), x(r, {
    ref: "parent",
    class: Kt(["large ma-1 pa-1 cursor-pointer", { "bg-base": e.active }]),
    elevation: "2",
    rounded: "lg"
  }, {
    default: u(() => [
      d(s, {
        text: e.$st(e.item.title),
        activator: "parent"
      }, null, 8, ["text"])
    ]),
    _: 1
    /* STABLE */
  }, 8, ["class"]);
}
const Jl = /* @__PURE__ */ W(Kl, [["render", ql], ["__scopeId", "data-v-d8db91aa"]]), Zl = H({
  name: "ObjectLibraryComponent",
  components: {
    ObjectCatalogItem: Jl,
    VcsSelect: ut,
    VcsFormSection: ge,
    VCard: be,
    VCardTitle: Lt,
    VContainer: X
  },
  props: {
    catalogs: {
      type: Array,
      required: !0
    },
    modelValue: {
      type: Object,
      default: void 0
    }
  },
  setup(e, { emit: t }) {
    const n = M(0), o = M(e.catalogs[n.value]), a = la(e, "modelValue", t);
    return U(n, (i) => {
      o.value = e.catalogs[i], a.value = o.value.items[0].predefinedObjects[0];
    }), {
      selectedIdx: n,
      currentCatalog: o,
      activeItem: a,
      selectItem(i) {
        a.value = i;
      },
      catalogItems: e.catalogs.map(({ title: i }, s) => ({
        title: i,
        value: s
      }))
    };
  }
});
function Yl(e, t, n, o, a, i) {
  const s = y("VcsSelect"), r = y("v-card-title"), l = y("ObjectCatalogItem"), c = y("v-container"), p = y("v-card"), f = y("VcsFormSection");
  return F(), x(f, {
    heading: "planning.objectLibrary.title",
    expandable: "",
    "start-open": ""
  }, {
    default: u(() => [
      d(c, { class: "px-1 py-0" }, {
        default: u(() => [
          d(s, {
            modelValue: e.selectedIdx,
            "onUpdate:modelValue": t[0] || (t[0] = (v) => e.selectedIdx = v),
            items: e.catalogItems
          }, null, 8, ["modelValue", "items"]),
          e.currentCatalog ? (F(!0), Z(
            _e,
            { key: 0 },
            vt(e.currentCatalog.items, (v) => (F(), x(p, {
              class: "mb-1",
              category: v,
              key: `catalog-category-${v.title}`
            }, {
              default: u(() => [
                d(
                  r,
                  { class: "pa-1 pl-2 pb-0" },
                  {
                    default: u(() => [
                      k(
                        T(e.$t(v.title)),
                        1
                        /* TEXT */
                      )
                    ]),
                    _: 2
                    /* DYNAMIC */
                  },
                  1024
                  /* DYNAMIC_SLOTS */
                ),
                d(
                  c,
                  { class: "d-flex flex-wrap ma-0 pa-1 pt-0" },
                  {
                    default: u(() => [
                      (F(!0), Z(
                        _e,
                        null,
                        vt(v.predefinedObjects, (m, g) => (F(), x(l, {
                          key: `${v.title}-item-${g}`,
                          item: m,
                          onClick: (V) => e.selectItem(m),
                          active: m === e.activeItem
                        }, null, 8, ["item", "onClick", "active"]))),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ]),
                    _: 2
                    /* DYNAMIC */
                  },
                  1024
                  /* DYNAMIC_SLOTS */
                )
              ]),
              _: 2
              /* DYNAMIC */
            }, 1032, ["category"]))),
            128
            /* KEYED_FRAGMENT */
          )) : G("v-if", !0)
        ]),
        _: 1
        /* STABLE */
      })
    ]),
    _: 1
    /* STABLE */
  });
}
const Xl = /* @__PURE__ */ W(Zl, [["render", Yl]]), Ql = H({
  name: "FeatureStoreCatalog",
  components: {
    ObjectLibraryComponent: Xl,
    VcsFormButton: Ve,
    VcsTextArea: rt,
    VcsFeatureEditingWindow: sa,
    VCard: be,
    VDialog: et,
    MetadataGrid: yn,
    VcPlannerMetadataInput: hn,
    VcsFormSection: ge,
    VCol: pe,
    VRow: le,
    VContainer: X,
    VSheet: Qn,
    VcsTextField: me
  },
  setup(e, { emit: t }) {
    const n = q("vcsApp"), o = n.plugins.getByKey(S), a = o.instanceEditingSession.editorManager;
    let i = !1;
    an("manager", a);
    const s = M(""), r = M(""), l = M([]), c = M(!1), p = M(
      o.catalogs[0].items[0].predefinedObjects[0]
    ), f = o.config.metadataSchemas.feature, v = (h = {}) => {
      f && (l.value = at(h, f));
    };
    v(), U(
      p,
      () => {
        var w;
        const h = a.currentSession.value, _ = ((w = p.value) == null ? void 0 : w.geometryType) ?? we.Point;
        (h == null ? void 0 : h.geometryType) !== _ && (i = !0, a.startCreateSession(_, !0, "absolute").catch((I) => {
          ee(S).error("failed to restart", String(I));
        }).finally(() => {
          i = !1;
        }));
      },
      { immediate: !0 }
    );
    let m = () => {
    }, g = () => {
    };
    U(
      a.currentSession,
      () => {
        m(), g();
        const h = a.currentSession.value;
        (h == null ? void 0 : h.type) === ve.CREATE && h[Ye] ? (m = h.featureCreated.addEventListener((_) => {
          var w, I;
          if (l.value.length > 0 && _.set("metadata", gn(l.value), !0), (w = p.value) != null && w.properties && _.setProperties(
            structuredClone(Do(p.value.properties)),
            !0
          ), v(_.getProperties()), (I = p.value) != null && I.style) {
            const C = new Pt(
              p.value.style
            );
            _[Qo] = C, _.setStyle(C.style);
          }
          _.set("name", s.value, !0), _.set("description", r.value);
        }), g = h.creationFinished.addEventListener(() => {
          v();
        }), h.stopped.addEventListener(() => {
          v(), i || t("close");
        })) : t("close");
      },
      { immediate: !0 }
    );
    const V = n.maps.mapActivated.addEventListener(
      (h) => {
        h instanceof Pe || t("close");
      }
    ), b = [
      {
        name: "open-meta-editor",
        icon: "$vcsEdit",
        title: "planning.editor.editMetadata",
        callback() {
          c.value = !0;
        }
      },
      {
        name: "reset-meta-editor",
        icon: "mdi-undo",
        title: "planning.editor.resetMetadata",
        callback: v
      }
    ];
    return Ie(() => {
      var h;
      m(), g(), V(), (h = a.currentSession.value) != null && h[Ye] && a.stop();
    }), {
      name: s,
      description: r,
      metadata: l,
      vectorProperties: ra,
      metaDialogOpen: c,
      metaHeaderActions: b,
      catalogs: o.catalogs,
      currentItem: p
    };
  }
}), ec = { class: "d-flex gc-2 px-2 pt-2 pb-1" }, tc = { class: "d-flex gc-2 w-100 justify-end" };
function nc(e, t, n, o, a, i) {
  const s = y("ObjectLibraryComponent"), r = y("VcsTextField"), l = y("v-col"), c = y("VcsTextArea"), p = y("v-row"), f = y("v-container"), v = y("VcsFormSection"), m = y("VcsFeatureEditingWindow"), g = y("MetadataGrid"), V = y("VcPlannerMetadataInput"), b = y("VcsFormButton"), h = y("v-card"), _ = y("v-dialog"), w = y("v-sheet");
  return F(), x(w, null, {
    default: u(() => {
      var I;
      return [
        d(s, {
          catalogs: e.catalogs,
          modelValue: e.currentItem,
          "onUpdate:modelValue": t[0] || (t[0] = (C) => e.currentItem = C)
        }, null, 8, ["catalogs", "modelValue"]),
        d(v, {
          heading: "planning.editor.editName",
          expandable: "",
          "start-open": ""
        }, {
          default: u(() => [
            d(f, { class: "py-0 px-1" }, {
              default: u(() => [
                d(p, { "no-gutters": "" }, {
                  default: u(() => [
                    d(l, { cols: "12" }, {
                      default: u(() => [
                        d(r, {
                          modelValue: e.name,
                          "onUpdate:modelValue": t[1] || (t[1] = (C) => e.name = C),
                          placeholder: e.$t("planning.editor.name")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    d(l, { cols: "12" }, {
                      default: u(() => [
                        d(c, {
                          modelValue: e.description,
                          "onUpdate:modelValue": t[2] || (t[2] = (C) => e.description = C),
                          placeholder: e.$t("planning.editor.description")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                      /* STABLE */
                    })
                  ]),
                  _: 1
                  /* STABLE */
                })
              ]),
              _: 1
              /* STABLE */
            })
          ]),
          _: 1
          /* STABLE */
        }),
        d(m, {
          "allowed-vector-properties": e.vectorProperties,
          "expandable-vector-properties": !0,
          "start-open-vector-properties": !0,
          "hide-reset-vector-properties": !0,
          "show-style": !1,
          expandable: ""
        }, null, 8, ["allowed-vector-properties"]),
        ((I = e.metadata) == null ? void 0 : I.length) > 0 ? (F(), x(v, {
          key: 0,
          heading: "planning.editor.editMetadata",
          "header-actions": e.metaHeaderActions,
          expandable: "",
          "start-open": !1
        }, {
          default: u(() => [
            d(g, { metadata: e.metadata }, null, 8, ["metadata"])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["header-actions"])) : G("v-if", !0),
        d(_, {
          modelValue: e.metaDialogOpen,
          "onUpdate:modelValue": t[5] || (t[5] = (C) => e.metaDialogOpen = C),
          width: "350px"
        }, {
          default: u(() => [
            d(h, null, {
              default: u(() => [
                d(V, {
                  modelValue: e.metadata,
                  "onUpdate:modelValue": t[3] || (t[3] = (C) => e.metadata = C)
                }, null, 8, ["modelValue"]),
                D("div", ec, [
                  D("div", tc, [
                    d(b, {
                      type: "submit",
                      onClick: t[4] || (t[4] = (C) => e.metaDialogOpen = !1)
                    }, {
                      default: u(() => [
                        k(
                          T(e.$t("planning.administration.apply")),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    })
                  ])
                ])
              ]),
              _: 1
              /* STABLE */
            })
          ]),
          _: 1
          /* STABLE */
        }, 8, ["modelValue"])
      ];
    }),
    _: 1
    /* STABLE */
  });
}
const oc = /* @__PURE__ */ W(Ql, [["render", nc]]), lo = "vectorLayers", ze = "planningFeatureWindowId", ot = "planningCatalogWindowId";
function ei(e, t, n, o) {
  var i;
  const a = (i = n.getListItemForItem(t)) == null ? void 0 : i.hasUpdate;
  return {
    id: `edit-vector-layer-${t.name}`,
    parentId: Y,
    component: Bl,
    slot: se.DYNAMIC_CHILD,
    state: {
      headerTitle: "planning.editor.vectorLayers.edit",
      headerIcon: "$vcsEdit",
      infoUrlCallback: e.getHelpUrlCallback(
        "editor/planningEditor.html#id_vcPlannerVectorEditor",
        "vc-planner",
        re
      )
    },
    position: {
      width: 360
    },
    props: {
      planningObjectId: t.name,
      onSave() {
        if (t) {
          const s = n.getListItemForItem(t);
          o.add(t.name), s && (s.hasUpdate = !0, s.title = t.properties.title);
        }
      },
      onCancel() {
        const s = n.getListItemForItem(t);
        s && a != null && (s.hasUpdate = a);
      }
    }
  };
}
function ac(e, t, n, o) {
  const { action: a, destroy: i } = Qe(
    {
      name: "planning.editor.vectorLayers.edit",
      icon: "$vcsEdit",
      title: "planning.editor.vectorLayers.edit"
    },
    ei(
      e,
      t,
      n,
      o
    ),
    e.windowManager,
    S
  );
  return { action: a, destroy: i };
}
const ic = {
  [we.Point]: "$vcsPoint",
  [we.Polygon]: "$vcsTriangle",
  [we.LineString]: "$vcsLine",
  [we.BBox]: "$vcsBoundingBox",
  [we.Circle]: "$vcsCircle"
}, sc = "vectorLayersToolbox";
function rc(e, t) {
  const n = (m) => ({
    name: m,
    title: `planning.editor.vectorLayers.create.${m}`,
    icon: ic[m]
  });
  let o;
  const a = [
    {
      name: ve.SELECT,
      icon: "$vcsPointSelect",
      title: "planning.editor.vectorLayers.select"
    },
    n(we.Point),
    n(we.LineString),
    n(we.Polygon),
    n(we.Circle),
    n(we.BBox)
  ], i = async (m) => {
    const g = a[m].name;
    g === ve.SELECT ? await (o == null ? void 0 : o.startSelectSession()) : await (o == null ? void 0 : o.startCreateSession(g));
  }, s = {
    type: We.SELECT,
    id: sc,
    toolboxNames: [ke],
    action: ie({
      name: "creation",
      currentIndex: 3,
      active: !1,
      disabled: !1,
      async callback() {
        this.active ? o == null || o.stop() : await i(this.currentIndex);
      },
      selected(m) {
        m !== this.currentIndex && (this.currentIndex = m, i(this.currentIndex));
      },
      tools: a
    })
  };
  let r, l = () => {
  };
  t.catalogs.length > 0 && (r = {
    type: We.SINGLE,
    toolboxNames: [ke],
    action: ie({
      name: "catalog",
      icon: "mdi-bookshelf",
      title: "planning.objectLibrary.title",
      disabled: !(t.config.catalogsAllMaps || e.maps.activeMap instanceof Pe),
      async callback() {
        var m, g, V, b;
        (g = (m = t.instanceEditingSession) == null ? void 0 : m.editorManager.currentSession.value) != null && g[Ye] ? (V = t.instanceEditingSession) == null || V.editorManager.stop() : await ((b = t.instanceEditingSession) == null ? void 0 : b.editorManager.startCreateSession(
          we.Point,
          !0,
          "absolute"
        ));
      }
    })
  }, l = e.maps.mapActivated.addEventListener((m) => {
    r.action.disabled = !(t.config.catalogsAllMaps || m instanceof Pe);
  }));
  let c = () => {
  }, p = () => {
  };
  const f = U(t.isEditing, () => {
    c(), t.instanceEditingSession ? (o = t.instanceEditingSession.editorManager, c = U(
      [o.currentSession, o.disabled, o.currentLayer],
      () => {
        var g, V;
        const m = o == null ? void 0 : o.currentSession.value;
        if (s.action.active = m && !m[Ye], s.action.disabled = o == null ? void 0 : o.disabled.value, r && (r.action.disabled = (o == null ? void 0 : o.disabled.value) || !(e.maps.activeMap instanceof Pe), r.action.active = m == null ? void 0 : m[Ye]), s.action.active) {
          (g = o == null ? void 0 : o.currentLayer.value) == null || g.activate();
          const b = (m == null ? void 0 : m.type) === ve.CREATE ? m.geometryType : ve.SELECT, h = s.action.tools.findIndex(
            (_) => _.name === b
          );
          s.action.currentIndex !== h && (s.action.currentIndex = h);
        } else r != null && r.action.active && ((V = o == null ? void 0 : o.currentLayer.value) == null || V.activate());
        o != null && o.currentLayer.value && (p(), p = o.currentLayer.value.stateChanged.addEventListener(() => {
          var b;
          ((b = o == null ? void 0 : o.currentLayer.value) == null ? void 0 : b.state) === Ze.INACTIVE && o.stop();
        }));
      }
    )) : (s.action.disabled = !1, r && (r.action.disabled = !1));
  }), v = [s];
  return r && v.push(r), {
    options: v,
    destroy() {
      f(), c(), l();
    }
  };
}
function lc(e, t) {
  let n = () => {
  };
  function o() {
    var l, c;
    n();
    const r = "planning.editor.vectorLayers.editFeature";
    if ((l = t.currentSession.value) != null && l[Ye])
      e.windowManager.has(ze) && e.windowManager.remove(ze), e.windowManager.has(ot) || e.windowManager.add(
        {
          id: ot,
          component: oc,
          parentId: Y,
          slot: se.DYNAMIC_CHILD,
          state: {
            styles: { width: "280px", height: "auto" },
            headerTitle: r,
            infoUrlCallback: e.getHelpUrlCallback(
              "editor/planningEditor.html#id_vcPlannerObjLib",
              "vc-planner",
              re
            )
          }
        },
        S
      );
    else if (t.currentFeatures.value.length > 0) {
      e.windowManager.has(ot) && e.windowManager.remove(ot);
      let p;
      e.windowManager.has(ze) ? p = e.windowManager.get(ze) : p = e.windowManager.add(
        {
          id: ze,
          component: Wl,
          parentId: Y,
          slot: se.DYNAMIC_CHILD,
          state: {
            styles: { width: "280px", height: "auto" },
            headerTitle: r,
            infoUrlCallback: e.getHelpUrlCallback(
              "editor/planningEditor.html#id_vcPlannerVectorEditor",
              "vc-planner",
              re
            )
          }
        },
        S
      );
      const f = t.currentFeatures.value;
      if (f.length > 1)
        p.state.headerTitle = `(${f.length}) Features`;
      else if (((c = t.currentSession.value) == null ? void 0 : c.type) === ve.CREATE)
        p.state.headerTitle = `planning.editor.vectorLayers.create.${t.currentSession.value.geometryType}`;
      else if (f.length > 0) {
        const v = f[0].on(
          "propertychange",
          ({ key: m }) => {
            m === "name" && (p.state.headerTitle = f[0].get(m) || r);
          }
        );
        n = () => {
          Le(v);
        }, p.state.headerTitle = f[0].get("name") || r;
      }
    } else
      e.windowManager.remove(ze), e.windowManager.remove(ot);
  }
  function a() {
    n();
  }
  const i = U(t.currentFeatures, () => {
    a(), o();
  }), s = U(t.currentSession, () => {
    o();
  });
  return {
    ensureWindow: o,
    destroy() {
      e.windowManager.remove(ze), i(), s(), n();
    }
  };
}
async function ti(e, t, n, o) {
  const a = n._id, i = await or({ planningId: a }), s = [...e.layers].filter(
    (p) => p[Q] === a && p.className === Ge.className
  ).length + 1;
  i.name = `${i.name}-${s}`, await Jt({
    ...i,
    planningId: a
  });
  const { defaultFeatureStoreVcsMeta: r } = t.config;
  r && await Ca(
    {
      planningId: a,
      planningObjectId: i._id
    },
    r
  );
  const l = await oo(
    i,
    t.config,
    n
  ), c = new Ge(l);
  return e.layers.add(c), await c.activate(), n.syncModule(), o && await n.setDefaultVectorLayer(i._id, !0), c;
}
function cc(e, t, n, o, a) {
  const i = e.plugins.getByKey(S), s = ie({
    name: "planning.editor.vectorLayers.addEmptyLayer",
    title: "planning.editor.vectorLayers.addEmptyLayerTooltip",
    icon: "$vcsPlus",
    disabled: a.value,
    async callback() {
      const l = await ti(e, i, t);
      e.windowManager.add(
        ei(
          e,
          l,
          n,
          o
        ),
        S
      ), n.selection.value = [
        n.getListItemForItem(l)
      ];
    }
  }), r = U(a, () => {
    s.disabled = a.value, s.title = a.value ? "planning.editor.requiresCleanState" : "planning.editor.vectorLayers.addEmptyLayerTooltip";
  });
  return {
    action: s,
    destroy: r
  };
}
function dc(e, t, n, o, a, i) {
  const s = ie({
    name: "planning.editor.vectorLayers.optimizeLayer",
    title: "planning.editor.vectorLayers.optimizeLayerTooltip",
    disabled: !1,
    async callback() {
      a.selection.value.includes(i) && (a.selection.value = a.selection.value.filter((l) => l !== i)), e.windowManager.has(`edit-vector-layer-${n}`) && e.windowManager.remove(`edit-vector-layer-${n}`), i.disabled = !0;
      try {
        await ir(
          {
            planningId: t._id,
            planningObjectId: n
          },
          {}
        );
        const c = (await pn({
          id: t._id
        })).planningObjects.find(
          (p) => p._id === n
        );
        if ((c == null ? void 0 : c.status) === "optimizing")
          t.tasks.add({
            ...c,
            [Q]: t._id
          });
        else
          throw new Error("Failed to retrieve optimizing planning object");
      } catch (l) {
        i.disabled = !1, e.notifier.add({
          type: B.ERROR,
          message: l.message
        });
      }
    }
  }), r = U(
    [
      o,
      () => t.defaultVectorLayerId
    ],
    () => {
      t.defaultVectorLayerId === n ? (s.disabled = !0, s.title = "planning.editor.vectorLayers.cannotOnDefault") : (s.disabled = o.value, s.title = o.value ? "planning.editor.requiresCleanState" : "planning.editor.vectorLayers.optimizeLayerTooltip");
    },
    { immediate: !0 }
  );
  return { action: s, destroy: r };
}
function uc(e, t, n, o, a, i) {
  const { action: s, destroy: r } = Qe(
    {
      name: "planning.editor.vectorLayers.append",
      title: "planning.editor.vectorLayers.appendTooltip"
    },
    {
      id: "vectorLayerAppend",
      parentId: Y,
      component: ca,
      slot: se.DYNAMIC_CHILD,
      state: {
        headerTitle: "planning.editor.vectorLayers.append",
        headerIcon: "$vcsPlus",
        infoUrlCallback: e.getHelpUrlCallback(
          "editor/planningEditor.html#id_vcPlannerUpload",
          "vc-planner",
          re
        )
      },
      props: {
        async importFiles(c) {
          a.selection.value.includes(i) && (a.selection.value = a.selection.value.filter((m) => m !== i)), e.windowManager.has(`edit-vector-layer-${n}`) && e.windowManager.remove(`edit-vector-layer-${n}`), i.disabled = !0;
          const { config: p } = e.plugins.getByKey(S), f = new FormData();
          c.forEach((m) => {
            f.append(m.name, m);
          });
          const v = {};
          p.terrainUrl && (v.terrain = v.terrain || p.terrainUrl), v.defaultProjection = ta().epsg, f.append("converterOptions", JSON.stringify(v));
          try {
            await nr(
              { planningObjectId: n, planningId: t._id },
              f
            );
            const g = (await pn({
              id: t._id
            })).planningObjects.find(
              (V) => V._id === n
            );
            if ((g == null ? void 0 : g.status) === "converting")
              t.tasks.add({
                ...g,
                [Q]: t._id
              });
            else
              throw new Error("Failed to retrieve converting planning object");
          } catch (m) {
            return (m == null ? void 0 : m.error) === "fileType" ? e.notifier.add({
              type: B.ERROR,
              message: e.vueI18n.t("planning.editor.fileTypeError")
            }) : e.notifier.add({
              type: B.ERROR,
              message: String(m.message)
            }), !1;
          }
          return !0;
        },
        fileTypes: ["json", "geojson", "zip"]
      }
    },
    e.windowManager,
    S
  );
  s.disabled = o.value;
  const l = U(
    [
      o,
      () => t.defaultVectorLayerId
    ],
    () => {
      t.defaultVectorLayerId === n ? (s.disabled = !0, s.title = "planning.editor.vectorLayers.cannotOnDefault") : (s.disabled = o.value, s.title = o.value ? "planning.editor.requiresCleanState" : "planning.editor.vectorLayers.appendTooltip");
    },
    { immediate: !0 }
  );
  return {
    action: ie(s),
    destroy() {
      r(), l();
    }
  };
}
function pc(e, t, n, o) {
  const a = ie({
    name: "planning.editor.vectorLayers.defaultLayer",
    title: "planning.editor.vectorLayers.setDefaultLayerTooltip",
    icon: "mdi-star-outline",
    async callback() {
      if (this.icon === "mdi-star")
        return;
      (await e.setDefaultVectorLayer(t)).forEach((r) => {
        o.add(r);
      });
    }
  }), i = U(
    () => e.defaultVectorLayerId,
    () => {
      const s = a.icon;
      a.icon = e.defaultVectorLayerId === t ? "mdi-star" : "mdi-star-outline", a.title = e.defaultVectorLayerId === t ? "planning.editor.vectorLayers.defaultLayerTooltip" : "planning.editor.vectorLayers.setDefaultLayerTooltip", a.icon !== s && (n.hasUpdate = !0);
    },
    { immediate: !0 }
  );
  return {
    action: a,
    destroy: i
  };
}
function mc(e, t, n, o, a) {
  const i = Qt(
    e,
    t,
    n,
    o
  );
  i.disabled = !1;
  const s = U(
    () => a.defaultVectorLayerId,
    () => {
      i.disabled = a.defaultVectorLayerId === t.name;
    },
    { immediate: !0 }
  );
  return {
    action: i,
    destroy: s
  };
}
function gc(e, t, n, o) {
  return {
    name: "planning.editor.export.geojson",
    title: "planning.editor.export.geojson",
    async callback() {
      try {
        const a = await Sa({
          planningId: t,
          planningObjectId: n
        });
        ln(
          JSON.stringify(a),
          `${o.replace(/\.(geo)?json$/, "")}.json`
        );
      } catch {
        e.notifier.add({
          type: B.ERROR,
          message: e.vueI18n.t("planning.editor.export.error", {
            fileName: o
          })
        });
      }
    }
  };
}
function fc(e, t, n, o, a) {
  const i = Gn();
  let s = () => {
  };
  const r = (l) => {
    var f, v;
    const c = [], p = (f = l.feature) == null ? void 0 : f[Et];
    if (p) {
      const m = e.layers.getByKey(p), g = m == null ? void 0 : m.properties;
      if ((g == null ? void 0 : g.planningId) === t._id && (g == null ? void 0 : g.planningObjectType) === "featureStore") {
        const V = l.feature, b = n.currentLayer.value === m, h = n.currentFeatures.value.includes(V), _ = b && h && ((v = n.currentSession.value) == null ? void 0 : v.type) === ve.CREATE, w = h ? n.currentFeatures.value : [V];
        c.push({
          name: "planning.editor.vectorLayers.editProperties",
          disabled: _,
          icon: "$vcsEdit",
          async callback() {
            h ? a() : (b || (n.currentLayer.value = m, o.selection.value = [
              o.getListItemForItem(m)
            ]), await n.startSelectSession([V]));
          }
        }), c.push({
          name: "planning.editor.vectorLayers.editFeature",
          disabled: _,
          icon: "$vcsEditVertices",
          async callback() {
            b || (n.currentLayer.value = m, o.selection.value = [
              o.getListItemForItem(m)
            ]), await n.startEditSession(V);
          }
        });
        const I = new Set(
          w.map(
            (E) => {
              var P, L;
              return ((P = E.getGeometry()) == null ? void 0 : P.get("_vcsGeomType")) ?? ((L = E.getGeometry()) == null ? void 0 : L.getType()) ?? we.Point;
            }
          )
        );
        if (Yi(
          I,
          w,
          m,
          l.map instanceof Pe
        ).forEach((E) => {
          c.push({
            disabled: _,
            name: `components.editor.${E}`,
            icon: Xi[E],
            async callback() {
              b || (n.currentLayer.value = m, o.selection.value = [
                o.getListItemForItem(m)
              ]), await n.startTransformSession(
                E,
                w
              );
            }
          });
        }), c.push({
          disabled: _,
          name: "planning.editor.vectorLayers.exportSelection",
          icon: "$vcsExport",
          callback() {
            const E = {
              writeStyle: !0,
              embedIcons: !0,
              prettyPrint: !0,
              writeId: !0
            }, P = Kn(
              {
                features: w,
                vcsMeta: m.getVcsMeta(
                  E
                )
              },
              E
            );
            ln(P, "drawings.json");
          }
        }), c.push({
          name: "planning.editor.vectorLayers.removeSelection",
          icon: "$vcsTrashCan",
          disabled: _,
          callback() {
            m.removeFeaturesById(
              w.map((E) => E.getId())
            );
          }
        }), !h) {
          const E = V.getId();
          s = e.contextMenuManager.closed.addEventListener(() => {
            s(), n.currentFeatures.value.includes(V) || m.featureVisibility.unHighlight([E]);
          }), m.featureVisibility.highlight({
            [E]: i
          });
        }
      }
    }
    return c;
  };
  return e.contextMenuManager.addEventHandler(r, S), () => {
    e.contextMenuManager.removeHandler(r), s();
  };
}
function hc(e, t, n, o, a, i, s) {
  const r = n.add(
    {
      id: lo,
      title: "planning.editor.vectorLayers.title",
      collection: e.layers,
      selectable: !0,
      overflowCount: 3
    },
    S
  );
  r.addItemFilter({
    filterFunction: (h) => {
      const _ = h.properties.planningObjectType;
      return _ === "geojson" || _ === "featureStore";
    },
    owner: S
  });
  const l = U(
    r.selection,
    (h) => {
      if (i.disabled.value = h.length > 1, h.length === 1) {
        const _ = r.collection.getByKey(h[0].name);
        i.setLayer(_);
      } else
        i.setLayer();
    },
    { immediate: !0 }
  );
  r.addItemMapping({
    mappingFunction(h, _, w) {
      const { planningObjectType: I, planningObjectId: C } = h.properties;
      if (I === "featureStore") {
        const { action: E, destroy: P } = ac(
          e,
          h,
          r,
          a
        ), { action: L, destroy: $ } = dc(
          e,
          t,
          C,
          s,
          r,
          w
        ), { action: O, destroy: A } = uc(
          e,
          t,
          C,
          s,
          r,
          w
        ), { action: J, destroy: te } = pc(
          t,
          C,
          w,
          a
        ), { action: Te, destroy: Se } = mc(
          r.collection,
          h,
          o,
          a,
          t
        );
        w.destroyFunctions.push(
          P,
          $,
          A,
          te,
          Se
        ), w.actions.push(
          J,
          Ha(e, h),
          E,
          Te,
          L,
          O,
          gc(
            e,
            t._id,
            h.name,
            h.properties.title
          )
        ), w.destroyFunctions.push(
          h.changeTracker.changed.addEventListener(
            () => {
              w.hasUpdate = !0;
            }
          )
        ), w.disabled = t.tasks.hasKey(h.name), w.clickedCallbacks.push(() => {
          (async () => {
            await Me(), !(i.currentSession.value || i.currentEditSession.value) && i.currentLayer.value === h && r.selection.value.length === 1 && r.selection.value[0] === w && await i.startSelectSession();
          })().catch(() => {
            ee(S).error("failed to set select session on layer");
          });
        });
      } else
        w.disabled = !0;
      w.hasUpdate = !1;
    },
    owner: S
  });
  const { action: c, destroy: p } = dt(r.selection, {
    name: "list.delete",
    callback: () => {
      [...r.selection.value].forEach((h) => {
        const _ = r.collection.getByKey(h.name);
        _.properties.defaultVectorLayer || _n(
          r.collection,
          _,
          o,
          a
        );
      });
    }
  }), { action: f, destroy: v } = cc(
    e,
    t,
    r,
    a,
    s
  );
  r.addActions([
    {
      action: f,
      owner: S
    },
    { action: c, owner: S }
  ]);
  const { ensureWindow: m, destroy: g } = lc(e, i), V = t.tasks.removed.addEventListener(
    (h) => {
      const _ = r.items.value.find((w) => w.name === h._id);
      _ && (_.disabled = !1);
    }
  ), b = fc(
    e,
    t,
    i,
    r,
    m
  );
  return () => {
    p(), v(), l(), g(), V(), b();
  };
}
function yc(e, t, n, o, a, i, s) {
  const r = [
    El(
      e,
      t,
      o,
      a,
      i
    ),
    hc(
      e,
      t,
      o,
      a,
      i,
      s,
      n
    ),
    kl(
      e,
      t,
      o,
      a,
      i
    )
  ];
  return o.addMappingFunction(
    () => !0,
    (l, c, p) => {
      const { action: f, destroy: v } = fl(
        l,
        p,
        i
      );
      p.actions.push(f), p.destroyFunctions.push(v);
    },
    S,
    [Ga, lo, Za]
  ), () => {
    r.forEach((l) => l());
  };
}
function ni(e, t, n) {
  return {
    id: t,
    parentId: Y,
    component: os,
    slot: se.DYNAMIC_CHILD,
    state: {
      headerTitle: "planning.editor.flights.edit",
      headerIcon: "$vcsEdit",
      infoUrlCallback: e.getHelpUrlCallback(
        "editor/planningEditor.html#id_vcPlannerFlightEditor",
        "vc-planner",
        re
      )
    },
    position: {
      width: 320
    },
    props: {
      hideName: !0,
      autoClose: !1,
      ...n
    }
  };
}
const oi = "flights";
function ai(e, t) {
  const n = e.plugins.getByKey(S);
  return {
    name: "add-flight",
    title: "planning.editor.flights.add",
    icon: "$vcsPlus",
    callback() {
      var a;
      const o = t ?? ((a = n.instanceEditingSession) == null ? void 0 : a.collectionManager.get(
        oi
      ));
      if (o) {
        const i = o.collection, s = Ua(e, i), r = Un(e.dynamicModuleId, s), l = ni(
          e,
          "add-new-flight",
          {
            submitButtonTitle: "components.add",
            getFlightInstance() {
              return new zi({
                name: r,
                properties: {
                  title: `flight-${s + 1}`
                }
              });
            },
            async setFlightInstance(c) {
              i.add(c);
              const p = xa(
                e.dynamicModuleId,
                r
              );
              await e.contentTree.parseItems(
                [p],
                e.dynamicModuleId
              );
              const f = o.getListItemForItem(c);
              f && (f.hasUpdate = !0), o.open.value = !0;
            }
          }
        );
        e.windowManager.has(l.id) || e.windowManager.add(l, S);
      }
    }
  };
}
function vc(e) {
  const t = ai(e);
  return t.icon = "$vcsViewpointFlight", {
    id: "planning-flight",
    type: We.SINGLE,
    toolboxNames: [ke],
    action: t
  };
}
function _c(e, t) {
  const n = t.add(
    {
      id: oi,
      title: "planning.editor.flights.title",
      collection: e.flights,
      selectable: !0,
      removable: !0,
      overflowCount: 3
    },
    S
  );
  st(
    e,
    n,
    {
      editor(i) {
        var r;
        const s = (r = n.getListItemForItem(i)) == null ? void 0 : r.hasUpdate;
        return ni(e, `edit-flight-${i.name}`, {
          getFlightInstance() {
            return i;
          },
          async setFlightInstance(l) {
            const c = n.getEditorWindowId(i);
            n.collection.replace(l);
            const p = n.getListItemForItem(i);
            p && (p.hasUpdate = !0), await Me(), e.windowManager.has(c) && e.windowManager.remove(c);
          },
          async resetFlightInstance(l) {
            const c = n.getEditorWindowId(i);
            n.collection.replace(l), await Me(), await Me(), e.windowManager.has(c) && e.windowManager.remove(c);
          },
          onCancel() {
            const l = n.getListItemForItem(i);
            l && s != null && (l.hasUpdate = s);
          }
        });
      }
    },
    Y
  ), n.addItemMapping({
    mappingFunction: Qi(
      [Pe.className],
      e.maps
    ),
    owner: S
  }), n.addItemMapping({
    mappingFunction(i, s, r) {
      const { action: l, destroy: c } = es(e, i), { action: p, destroy: f } = ho(i), { action: v, destroy: m } = ho(i, !0);
      r.actions.push(l, p, v);
      const g = ts(
        e,
        i,
        r.actions
      );
      r.destroyFunctions.push(
        c,
        f,
        m,
        g
      );
    },
    owner: S
  });
  const { action: o, destroy: a } = da(
    (i) => ns(e, i, void 0, (s) => {
      s.forEach((r) => {
        const l = [...e.flights].at(r), c = n.getListItemForItem(l);
        c && (c.hasUpdate = !0);
      }), n.open.value = !0;
    }),
    e.windowManager,
    S,
    Y
  );
  return n.addActions([
    { action: ai(e, n), owner: S },
    o
  ]), () => {
    a();
  };
}
const wc = H({
  name: "StdoutMessages",
  components: { VCard: be, VCardText: Ft },
  props: {
    messages: {
      type: Array,
      required: !0
    }
  }
});
function bc(e, t, n, o, a, i) {
  const s = y("v-card-text"), r = y("v-card");
  return F(), x(r, null, {
    default: u(() => [
      (F(!0), Z(
        _e,
        null,
        vt(e.messages, (l, c) => (F(), x(s, {
          class: Kt(["base", c > 0 && c % 2 === 0 ? "lighten-2" : "lighten-4"]),
          key: `${l}-${c}`
        }, {
          default: u(() => [
            k(
              T(l),
              1
              /* TEXT */
            )
          ]),
          _: 2
          /* DYNAMIC */
        }, 1032, ["class"]))),
        128
        /* KEYED_FRAGMENT */
      ))
    ]),
    _: 1
    /* STABLE */
  });
}
const Vc = /* @__PURE__ */ W(wc, [["render", bc]]);
function Ic(e, t) {
  if (e.type !== "failed")
    throw new Error("Cannot show error messages on not failed item");
  return Qe(
    {
      name: "planning.editor.tasks.showErrorMessages",
      title: "planning.editor.tasks.showErrorMessagesTooltip"
    },
    {
      id: "planning-task-error-messages",
      component: Vc,
      parentId: Y,
      state: {
        headerTitle: "planning.editor.tasks.errorMessages",
        headerIcon: "mdi-alert",
        infoUrlCallback: t.getHelpUrlCallback(
          "/editor/planningEditor.html#id_vcPlannerPlanningEditorWindowTasks",
          "vc-planner",
          re
        )
      },
      slot: se.DYNAMIC_CHILD,
      props: {
        messages: e.stdoutMsgs
      }
    },
    t.windowManager,
    S
  );
}
const en = "tasks";
function Sc(e, t, n, o, a) {
  const i = o.add(
    {
      id: en,
      title: "planning.editor.tasks.title",
      collection: t,
      overflowCount: 3
    },
    S
  );
  return i.addItemMapping({
    mappingFunction(s, r, l) {
      if (l.title = s.name ?? l.title, s.type === "failed") {
        l.icon = "mdi-alert";
        const { action: c, destroy: p } = Ic(s, e);
        l.actions.push(c, {
          name: "list.deleteItem",
          callback: () => {
            i.collection.remove(s);
          }
        }), l.destroyFunctions.push(p);
      } else
        l.icon = "$vcsProgress";
    },
    owner: S
  }), t.removed.addEventListener((s) => {
    s.type === "failed" && (a.add(s._id), n.value = !0);
  });
}
function co(e) {
  return e !== "" || "planning.login.required";
}
function ii(e) {
  return !!e || "planning.editor.mustNotBeEmpty";
}
function To(e, t) {
  const n = M(e.getProperty(t));
  return j({
    get() {
      return n.value;
    },
    set(o) {
      e.set(t, o), n.value = o;
    }
  });
}
const Mo = "commentInteractionId", Cc = H({
  name: "CommentEditor",
  components: {
    VcsRadio: ua,
    VcsCoordinate: Zn,
    AbstractConfigEditor: Xe,
    VCol: pe,
    VRow: le,
    VContainer: X,
    VcsTextArea: rt,
    VcsTextField: me,
    VcsFormSection: ge
  },
  props: {
    planningInstanceId: {
      type: String,
      required: !0
    },
    commentId: {
      type: String,
      required: !0
    },
    onSave: {
      type: Function,
      default: () => () => {
      }
    },
    layerName: {
      type: String,
      default: void 0
    }
  },
  setup(e, { emit: t }) {
    const n = q("vcsApp"), o = n.plugins.getByKey(S), a = n.layers.getByKey(
      e.layerName ?? Mt(e.planningInstanceId)
    ), i = a.getFeatureById(
      e.commentId
    ), s = i.getGeometry(), r = M(
      ye.mercatorToWgs84(s.getCoordinates())
    ), l = M(i.getProperty("commentType")), c = M(r.value.some((O) => O !== 0)), p = i.getProperties(), f = s.getCoordinates().slice(), v = s.on("change", () => {
      r.value = ye.mercatorToWgs84(
        s.getCoordinates()
      ), c.value = r.value.some((O) => O !== 0);
    }), {
      action: m,
      session: g,
      destroy: V
    } = bt(
      n,
      a,
      i,
      c,
      Mo
    ), b = (O) => {
      const A = ye.wgs84ToMercator(
        r.value
      );
      g.value ? g.value.translate(
        O[0] - A[0],
        O[1] - A[1],
        O[2] - A[2]
      ) : s.setCoordinates(O);
    }, h = (O) => [
      {
        name: "planning.editor.comments.placeComment",
        icon: "$vcsPoi",
        callback() {
          b(O.position);
        }
      }
    ];
    n.contextMenuManager.addEventHandler(h, S);
    const { action: _, destroy: w } = so(
      n,
      b,
      Mo,
      "planning.editor.comments.clickPosition"
    ), I = ro(
      n,
      b,
      s
    ), C = ct(
      {
        name: "planning.editor.comments.zoomTo",
        icon: "mdi-target",
        title: "planning.editor.comments.zoomTo"
      },
      i,
      n.maps
    ), E = [
      _,
      m,
      I,
      C
    ];
    U(
      c,
      () => {
        I.disabled = !c.value, C.disabled = !c.value;
      },
      { immediate: !0 }
    );
    function P() {
      e.commentId !== tn && (i.setProperties(p), s.setCoordinates(f), l.value = p.commentType);
    }
    async function L() {
      try {
        await Bc(i, e.planningInstanceId), e.onSave(i), n.notifier.add({
          type: B.SUCCESS,
          message: "planning.editor.comments.success.save",
          timeout: 5e3
        });
      } catch (O) {
        n.notifier.add({
          type: B.ERROR,
          title: "planning.editor.comments.error.save",
          message: O.reason ?? O.toString(),
          timeout: 5e3
        });
      }
    }
    let $ = !1;
    return Ie(() => {
      const O = {
        ...i.getProperties(),
        commentType: l.value
      };
      !$ && !tt(p, O) && (i.set("commentType", l.value), L()), w(), V(), Le(v), n.contextMenuManager.removeHandler(h);
    }), {
      title: To(i, "title"),
      description: To(i, "description"),
      commentType: l,
      icons: Object.entries(Lr(n, o.config)).map(
        (O) => ({
          value: O[0],
          src: O[1]
        })
      ),
      coordinates: j({
        get() {
          return r.value;
        },
        set(O) {
          b(ye.wgs84ToMercator(O));
        }
      }),
      headerActions: E,
      save() {
        t("close");
      },
      cancel() {
        $ = !0, P(), t("close");
      },
      nonEmptyStringRule: ii,
      isPlaced: c,
      placedRule(O) {
        return c.value && O !== 0 || "planning.editor.comments.mustBePlaced";
      },
      getTitle(O) {
        return n.vueI18n.t(`planning.editor.comments.${O}Title`);
      }
    };
  }
}), Ec = ["src", "alt", "title"], Pc = { class: "d-flex justify-center pb-1" };
function Lc(e, t, n, o, a, i) {
  const s = y("VcsRadio"), r = y("v-container"), l = y("VcsFormSection"), c = y("VcsTextField"), p = y("v-col"), f = y("v-row"), v = y("VcsTextArea"), m = y("VcsCoordinate"), g = y("AbstractConfigEditor");
  return F(), x(g, Ue({
    onSubmit: e.save,
    onCancel: e.cancel,
    "set-config-on-cancel": !1,
    "submit-button-title": "planning.administration.save"
  }, { ...e.$attrs, ...e.$props }), {
    default: u(() => [
      d(l, { heading: "planning.editor.comments.type" }, {
        default: u(() => [
          d(r, null, {
            default: u(() => [
              d(s, {
                modelValue: e.commentType,
                "onUpdate:modelValue": t[0] || (t[0] = (V) => e.commentType = V),
                items: e.icons,
                inline: "",
                "label-position": "top",
                class: "d-flex justify-center"
              }, {
                label: u(({ item: V }) => [
                  D("img", {
                    src: V.src,
                    alt: e.getTitle(V.value),
                    title: e.getTitle(V.value),
                    width: "24",
                    height: "24"
                  }, null, 8, Ec)
                ]),
                _: 1
                /* STABLE */
              }, 8, ["modelValue", "items"]),
              D(
                "span",
                Pc,
                T(e.getTitle(`${e.commentType}`)),
                1
                /* TEXT */
              )
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }),
      d(l, { heading: "planning.editor.comments.titleAndDescription" }, {
        default: u(() => [
          d(r, {
            fluid: "",
            class: "py-0 px-1"
          }, {
            default: u(() => [
              d(f, { "no-gutters": "" }, {
                default: u(() => [
                  d(p, null, {
                    default: u(() => [
                      d(c, {
                        modelValue: e.title,
                        "onUpdate:modelValue": t[1] || (t[1] = (V) => e.title = V),
                        rules: [e.nonEmptyStringRule],
                        placeholder: e.$t("planning.editor.comments.titlePlaceholder")
                      }, null, 8, ["modelValue", "rules", "placeholder"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              d(f, { "no-gutters": "" }, {
                default: u(() => [
                  d(p, null, {
                    default: u(() => [
                      d(v, {
                        modelValue: e.description,
                        "onUpdate:modelValue": t[2] || (t[2] = (V) => e.description = V),
                        placeholder: e.$t("planning.editor.comments.descriptionPlaceholder")
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              })
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }),
      d(l, {
        heading: "planning.editor.comments.position",
        "header-actions": e.headerActions,
        "action-button-list-overflow-count": 4
      }, {
        default: u(() => [
          d(r, {
            fluid: "",
            class: "py-0 px-1"
          }, {
            default: u(() => [
              d(m, {
                modelValue: e.coordinates,
                "onUpdate:modelValue": t[3] || (t[3] = (V) => e.coordinates = V),
                "show-spin-buttons": "",
                "axis-rules": [[e.placedRule], [e.placedRule]]
              }, null, 8, ["modelValue", "axis-rules"])
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }, 8, ["header-actions"])
    ]),
    _: 1
    /* STABLE */
  }, 16, ["onSubmit", "onCancel"]);
}
const si = /* @__PURE__ */ W(Cc, [["render", Lc]]), Fc = H({
  name: "CommentCreator",
  components: { CommentEditor: si },
  props: {
    planningInstanceId: {
      type: String,
      required: !0
    },
    commentType: {
      type: String,
      default: "default"
    },
    /**
     * @type {Coordinate} in WGS84
     */
    position: {
      type: Array,
      default: () => [0, 0, 0]
    }
  },
  setup(e) {
    const t = q("vcsApp"), n = t.plugins.getByKey(S), o = $a(t, n.config), a = new He(
      Ma(mn(), o)
    );
    wt(a), a.activate(), t.layers.add(a);
    const i = new dn({
      geometry: new Yn(e.position, "XYZ")
    });
    return i.setProperties({
      title: "",
      description: "",
      commentType: e.commentType
    }), i.setId(tn), a.addFeatures([i]), Ie(() => {
      a.deactivate(), t.layers.remove(a), a.destroy();
    }), {
      layerName: a.name,
      newCommentId: tn,
      onSave(s) {
        var c;
        t.layers.getByKey(
          Mt(e.planningInstanceId)
        ).addFeatures([s]);
        const l = (c = n.commentEditingSession) == null ? void 0 : c.collectionManager.get(
          `component-class-${s.get("commentType")}`
        );
        l && (l.open.value = !0);
      }
    };
  }
});
function Tc(e, t, n, o, a, i) {
  const s = y("CommentEditor");
  return F(), x(s, Ue({
    "comment-id": e.newCommentId,
    "planning-instance-id": e.planningInstanceId,
    "layer-name": e.layerName,
    "on-save": e.onSave,
    onClose: t[0] || (t[0] = (r) => e.$emit("close"))
  }, { ...e.$attrs }), null, 16, ["comment-id", "planning-instance-id", "layer-name", "on-save"]);
}
const Mc = /* @__PURE__ */ W(Fc, [["render", Tc]]), kc = H({
  name: "CommentsView",
  components: { VcsFormButton: Ve, CollectionManagerComponent: na },
  setup(e, { emit: t }) {
    const n = q("vcsApp"), a = n.plugins.getByKey(S).commentEditingSession;
    an("collectionManager", a.collectionManager);
    const i = a.stopped.addEventListener(() => {
      t("close"), n.windowManager.add(po(n), S);
    });
    return Ie(() => {
      i();
    }), {
      stop() {
        a.stop();
      }
    };
  }
}), xc = { class: "d-flex justify-end gc-1 mx-3 pt-2 pb-1" };
function $c(e, t, n, o, a, i) {
  const s = y("CollectionManagerComponent"), r = y("VcsFormButton");
  return F(), Z("div", null, [
    d(s),
    D("div", xc, [
      d(r, { onClick: e.stop }, {
        default: u(() => [
          k(
            T(e.$t("planning.administration.close")),
            1
            /* TEXT */
          )
        ]),
        _: 1
        /* STABLE */
      }, 8, ["onClick"])
    ])
  ]);
}
const Ac = /* @__PURE__ */ W(kc, [["render", $c]]), Ke = "CommentsCollectionWindow", tn = "newComment";
function wn(e, t) {
  return t != null && e.get("createdBy") === t;
}
function Oc(e, t) {
  const n = "id_", o = {
    default: new Je(n),
    info: new Je(n),
    success: new Je(n),
    warning: new Je(n)
  }, a = (s) => {
    const r = s.get("commentType");
    o[r].add(s);
  };
  e.getFeatures().forEach(a);
  const i = [
    e.getSource().on("addfeature", ({ feature: s }) => {
      s != null && s.get("createdBy") || s == null || s.set("createdBy", t), a(s);
    }),
    e.getSource().on("removefeature", ({ feature: s }) => {
      const r = s.get("commentType");
      o[r].remove(s);
    }),
    e.getSource().on("changefeature", ({ feature: s }) => {
      const r = s.get("commentType");
      o[r].has(s) || Object.entries(o).forEach(([l, c]) => {
        l === r ? c.add(s) : c.remove(s);
      });
    })
  ];
  return {
    collections: o,
    destroy() {
      Object.values(o).forEach((s) => {
        s.clear(), s.destroy();
      }), Le(i);
    }
  };
}
function ri(e, t, n, o) {
  const a = t.getId();
  return {
    id: `comment-editor-${a}`,
    component: si,
    parentId: Ke,
    slot: se.DYNAMIC_CHILD,
    props: {
      planningInstanceId: n,
      commentId: a,
      onSave: () => {
        const i = o == null ? void 0 : o.getListItemForItem(t);
        i && (i.title = t.get("title"));
      }
    },
    state: {
      headerTitle: "planning.editor.comments.edit",
      headerIcon: "mdi-comment-edit",
      infoUrlCallback: e.getHelpUrlCallback(
        "comments/comments.html#id_commentsEditor",
        "vc-planner",
        re
      )
    }
  };
}
async function li(e, t, n, o, a) {
  if (!(wn(t, a) || n.hasPermission("Planning.deleteComment")))
    return !1;
  try {
    await er(
      { planningId: n._id },
      { id: t.getId() }
    ), o.removeFeaturesById([t.getId()]), e.notifier.add({
      type: B.SUCCESS,
      message: "planning.editor.comments.success.remove",
      timeout: 5e3
    });
  } catch (s) {
    e.notifier.add({
      type: B.ERROR,
      title: "planning.editor.comments.error.remove",
      message: s.reason ?? s.toString(),
      timeout: 5e3
    });
  }
  return !0;
}
function ci(e, t, n, o, a) {
  return {
    name: "planning.editor.comments.remove",
    icon: "mdi-comment-minus",
    disabled: !(wn(t, a) || n.hasPermission("Planning.deletePlanning")),
    async callback() {
      await li(e, t, n, o, a);
    }
  };
}
function uo(e, t, n = "default") {
  return {
    id: `comment-creator-${n}`,
    component: Mc,
    parentId: Ke,
    slot: se.DYNAMIC_CHILD,
    props: {
      commentType: n,
      planningInstanceId: t
    },
    state: {
      headerTitle: "planning.editor.comments.addComment",
      headerIcon: "mdi-comment-plus",
      infoUrlCallback: e.getHelpUrlCallback(
        "comments/comments.html#id_createComments",
        "vc-planner",
        re
      )
    }
  };
}
function Uc(e, t, n) {
  const { action: o, destroy: a } = Qe(
    {
      name: "planning.editor.comments.addComment",
      title: "planning.editor.comments.addComment",
      icon: "$vcsPlus"
    },
    uo(e, t._id, n),
    e.windowManager,
    S
  );
  return o.disabled = !t.hasPermission("Planning.createComment"), { action: o, destroy: a };
}
function zc(e, t, n, o, a, i, s) {
  const r = e.add(
    {
      id: `component-class-${n}`,
      title: `planning.editor.comments.${n}Title`,
      collection: t,
      selectable: !0,
      overflowCount: 3
    },
    S
  );
  st(
    a,
    r,
    {
      predicate: (v) => wn(v, s) || o.hasPermission("Planning.editComment"),
      editor: (v) => ri(
        a,
        v,
        o._id,
        r
      )
    },
    Ke
  );
  const { action: l, destroy: c } = Uc(a, o, n), { action: p, destroy: f } = dt(r.selection, {
    name: "list.delete",
    callback: async () => {
      (await Promise.all(
        [...r.selection.value].map((m) => {
          const g = r.collection.getByKey(m.name);
          return li(
            a,
            g,
            o,
            i,
            s
          );
        })
      )).every((m) => m) || a.notifier.add({
        type: B.WARNING,
        message: "planning.editor.comment.notAllDeleted"
      });
    }
  });
  return r.addActions([
    {
      action: l,
      owner: S
    },
    {
      action: p,
      owner: S
    }
  ]), () => {
    c(), f();
  };
}
function jc(e, t, n) {
  const o = new oa(), a = e.layers.getByKey(
    Mt(t._id)
  ), { collections: i, destroy: s } = Oc(a, n), r = [];
  return Object.entries(i).forEach(([l, c]) => {
    r.push(
      zc(
        o,
        c,
        l,
        t,
        e,
        a,
        n
      )
    );
  }), o.addMappingFunction(
    () => !0,
    (l, c, p) => {
      p.title = l.get("title");
      const f = ci(
        e,
        l,
        t,
        a,
        n
      );
      f.icon = void 0, p.actions.push(
        ct(
          {
            name: "planning.editor.comments.zoomTo"
          },
          l,
          e.maps
        ),
        f
      );
    },
    S
  ), {
    collectionManager: o,
    destroy() {
      s(), r.forEach((l) => {
        l();
      }), r.splice(0), o.destroy();
    }
  };
}
async function Bc(e, t) {
  const n = _t(e, {
    asObject: !0
  });
  delete n.vcsMeta;
  let o;
  e.getId() !== tn ? (n.id = e.getId(), o = await Qs(
    { planningId: t },
    n
  )) : (o = await Xs(
    { planningId: t },
    n
  ), e.setId(o.id)), e.setProperties(o.properties);
}
function di(e, t, n) {
  var r;
  const o = (r = t.user.value) == null ? void 0 : r._id, a = () => t.instanceEditingSession ? Y : Ke, i = Mt(n._id), s = uo(e, n._id);
  return (l) => {
    var p, f;
    s.parentId = a(), s.props.position = ye.mercatorToWgs84(l.position);
    const c = [
      {
        name: "planning.editor.comments.createHere",
        icon: "mdi-comment-plus",
        disabled: !n.hasPermission("Planning.createComment"),
        callback() {
          e.windowManager.has(s.id) || e.windowManager.add(s, S);
        }
      }
    ];
    if (((p = l.feature) == null ? void 0 : p[Et]) === i) {
      const v = l.feature.getProperty("commentType"), m = (f = t.commentEditingSession) == null ? void 0 : f.collectionManager.get(
        `component-class-${v}`
      ), g = ri(
        e,
        l.feature,
        n._id,
        m
      );
      g.parentId = a(), c.push(
        {
          name: "planning.editor.comments.edit",
          icon: "mdi-comment-edit",
          disabled: !(n.hasPermission("Planning.editComment") || wn(l.feature, o)),
          // TODO own comment may be edited!
          callback() {
            if (e.windowManager.has(g.id) || e.windowManager.add(g, S), m) {
              const V = m.getListItemForItem(
                l.feature
              );
              V && (m.selection.value = [V]);
            }
          }
        },
        ci(
          e,
          l.feature,
          n,
          e.layers.getByKey(i),
          o
        )
      );
    }
    return c;
  };
}
const nn = "planningCommentToolbox";
function Rc(e, t) {
  const n = new Da();
  let o;
  const a = ie({
    name: "createCommentToolboxAction",
    title: "planning.editor.comments.addComment",
    icon: "mdi-comment-plus",
    active: !1,
    disabled: !1,
    callback() {
      o ? (o(), o = void 0, a.active = !1) : (o = e.maps.eventHandler.addExclusiveInteraction(
        n,
        () => {
          a.active = !1, o = void 0;
        }
      ), a.active = !0);
    }
  });
  n.clicked.addEventListener((r) => {
    var c, p;
    o == null || o(), o = void 0, a.active = !1;
    const l = ((c = t.commentEditingSession) == null ? void 0 : c.planningInstance._id) ?? ((p = t.instanceEditingSession) == null ? void 0 : p.planningInstance._id);
    if (l) {
      const f = uo(
        e,
        l
      );
      f.props.position = ye.mercatorToWgs84(r), e.windowManager.has(f.id) || e.windowManager.add(f, S);
    }
  });
  const i = U(t.isEditing, () => {
    var r, l;
    a.disabled = !(((r = t.instanceEditingSession) == null ? void 0 : r.planningInstance.hasPermission(
      "Planning.createComment"
    )) ?? ((l = t.commentEditingSession) == null ? void 0 : l.planningInstance.hasPermission(
      "Planning.createComment"
    )) ?? !1);
  }), s = e.toolboxManager.toolboxNameChanged.addEventListener(() => {
    o == null || o(), o = void 0, a.active = !1;
  });
  return {
    action: a,
    destroy() {
      i(), o == null || o(), s(), n.destroy();
    }
  };
}
function Nc(e, t) {
  const { action: n, destroy: o } = Rc(e, t), a = "createCommentToolboxComponent";
  return e.toolboxManager.add(
    {
      id: a,
      type: We.SINGLE,
      action: n,
      toolboxNames: [nn, ke]
    },
    S
  ), () => {
    e.toolboxManager.remove(a), o();
  };
}
function Dc(e, t, n) {
  var l;
  const o = (l = t.user.value) == null ? void 0 : l._id, { collectionManager: a, destroy: i } = jc(
    e,
    n,
    o
  ), s = new Ct(), r = di(
    e,
    t,
    n
  );
  return e.contextMenuManager.addEventHandler(r, S), e.toolboxManager.toolboxName = nn, {
    planningInstance: n,
    collectionManager: a,
    stopped: s,
    stop() {
      e.contextMenuManager.removeHandler(r), e.toolboxManager.setDefaultToolboxName(), i(), s.raiseEvent(), s.destroy();
    }
  };
}
function ui(e, t) {
  return {
    id: Ke,
    component: Ac,
    slot: se.DYNAMIC_LEFT,
    props: {
      planningInstanceId: t.planningInstance._id
    },
    state: {
      headerTitle: [
        "planning.editor.comments.title",
        " - ",
        t.planningInstance.name
      ],
      headerIcon: "mdi-comment-edit",
      infoUrlCallback: e.getHelpUrlCallback(
        "comments/comments.html",
        "vc-planner",
        re
      )
    }
  };
}
function Hc(e, t, n) {
  let o;
  return {
    action: {
      name: "edit-geometry",
      title: "planning.editor.flattenMesh.editGeometry",
      active: !1,
      icon: "$vcsEditVertices",
      callback() {
        o ? o.stop() : (o = Xo(e, t), o.setFeature(n), o.stopped.addEventListener(() => {
          o = void 0, this.active = !1;
        }), this.active = !0);
      }
    },
    destroy() {
      o == null || o.stop();
    }
  };
}
const Wc = H({
  name: "FlattenMeshEditor",
  components: {
    VcsLabel: Fe,
    VRow: le,
    VCol: pe,
    VContainer: X,
    VcsRadio: ua,
    AbstractConfigEditor: Xe,
    VcsSelect: ut,
    VcsTextField: me,
    VcsFormSection: ge
  },
  props: {
    featureId: {
      type: String,
      required: !0
    },
    onCancel: {
      type: Function,
      default: () => {
      }
    },
    onSave: {
      type: Function,
      default: () => {
      }
    }
  },
  setup(e, { emit: t, attrs: n }) {
    const o = q("vcsApp"), a = o.plugins.getByKey(S), s = a.instanceEditingSession.planningInstance.getFlattenMeshEditing(), r = a.getFlattenMeshCollection(), l = r.getByKey(e.featureId), { action: c, destroy: p } = bt(o, s.layer, l, M(!0)), { action: f, destroy: v } = Hc(o, s.layer, l), m = _t(l, {
      writeId: !0,
      asObject: !0
    }), g = M(l.get("layerNames") ?? []), V = M(l.get("name") ?? ""), b = M(l.get("discard") ?? !1), h = M(
      l.get("absoluteHeight") ?? void 0
    ), _ = M([]), w = () => {
      _.value = [...o.layers].filter((P) => P instanceof De).map((P) => {
        let L = P.name;
        const { title: $ } = P.properties;
        return $ && (L = o.vueI18n.t($)), {
          value: P.name,
          title: L
        };
      });
    };
    w();
    const I = [
      o.layers.added.addEventListener(w),
      o.layers.removed.addEventListener(w)
    ];
    let C = !1;
    Ie(() => {
      const P = _t(l, {
        writeId: !0,
        asObject: !0
      });
      !C && !tt(m, P) && e.onSave(), p(), v(), I.forEach((L) => {
        L();
      });
    });
    function E() {
      const P = [...r].filter(
        (L) => L.get("discard") === b.value
      ).length;
      /(cut|flat)-\d+/.test(V.value) && (V.value = b.value ? `cut-${P}` : `flat-${P}`, l.set("name", V.value));
    }
    return {
      possibleLayerNames: _,
      layerNames: j({
        get() {
          return g.value;
        },
        set(P) {
          g.value = P, l.set("layerNames", P);
        }
      }),
      name: j({
        get() {
          return V.value;
        },
        set(P) {
          V.value = P, l.set("name", P);
        }
      }),
      discard: j({
        get() {
          return b.value;
        },
        set(P) {
          b.value = P, l.set("discard", P), E();
        }
      }),
      absoluteHeight: j({
        get() {
          return h.value;
        },
        set(P) {
          Number.isFinite(P) ? (h.value = P, l.set("absoluteHeight", P)) : l.unset("absoluteHeight");
        }
      }),
      translateAction: c,
      editAction: f,
      nonEmptyStringRule: ii,
      async cancel() {
        e.onCancel(), C = !0;
        const P = n["window-state"].id;
        r.replace(
          sn(m).features[0]
        ), await Me(), await Me(), o.windowManager.has(P) && o.windowManager.remove(P);
      },
      save() {
        t("close");
      }
    };
  }
});
function Gc(e, t, n, o, a, i) {
  const s = y("VcsTextField"), r = y("v-col"), l = y("v-row"), c = y("VcsLabel"), p = y("VcsSelect"), f = y("VcsRadio"), v = y("v-container"), m = y("VcsFormSection"), g = y("AbstractConfigEditor");
  return F(), x(g, Ue({
    onSubmit: e.save,
    onCancel: e.cancel,
    "set-config-on-cancel": !1
  }, { ...e.$attrs, ...e.$props }), {
    default: u(() => [
      d(m, {
        heading: "planning.editor.flattenMesh.sectionTitle",
        "header-actions": [e.translateAction, e.editAction],
        "action-button-list-overflow-count": 3
      }, {
        default: u(() => [
          d(v, { class: "py-0 px-1" }, {
            default: u(() => [
              d(l, { "no-gutters": "" }, {
                default: u(() => [
                  d(r, null, {
                    default: u(() => [
                      d(s, {
                        modelValue: e.name,
                        "onUpdate:modelValue": t[0] || (t[0] = (V) => e.name = V),
                        placeholder: e.$t("planning.editor.flattenMesh.name"),
                        rules: [e.nonEmptyStringRule]
                      }, null, 8, ["modelValue", "placeholder", "rules"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              d(l, { "no-gutters": "" }, {
                default: u(() => [
                  d(c, null, {
                    default: u(() => [
                      k(
                        T(e.$t("planning.editor.flattenMesh.layerNames")),
                        1
                        /* TEXT */
                      )
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              d(l, { "no-gutters": "" }, {
                default: u(() => [
                  d(r, null, {
                    default: u(() => [
                      d(p, {
                        modelValue: e.layerNames,
                        "onUpdate:modelValue": t[1] || (t[1] = (V) => e.layerNames = V),
                        items: e.possibleLayerNames,
                        placeholder: e.$t("planning.editor.flattenMesh.layerNames"),
                        multiple: ""
                      }, null, 8, ["modelValue", "items", "placeholder"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              d(l, { "no-gutters": "" }, {
                default: u(() => [
                  d(f, {
                    items: [
                      {
                        label: "planning.editor.flattenMesh.flat",
                        value: !1
                      },
                      {
                        label: "planning.editor.flattenMesh.cut",
                        value: !0
                      }
                    ],
                    modelValue: e.discard,
                    "onUpdate:modelValue": t[2] || (t[2] = (V) => e.discard = V),
                    row: ""
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
                /* STABLE */
              }),
              e.discard ? G("v-if", !0) : (F(), x(l, {
                key: 0,
                "no-gutters": ""
              }, {
                default: u(() => [
                  d(r, { cols: "8" }, {
                    default: u(() => [
                      d(c, { "html-for": "absoluteHeight" }, {
                        default: u(() => [
                          k(
                            T(e.$t("planning.editor.flattenMesh.absoluteHeight")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(r, { cols: "4" }, {
                    default: u(() => [
                      d(s, {
                        id: "absoluteHeight",
                        type: "number",
                        unit: "m",
                        modelValue: e.absoluteHeight,
                        "onUpdate:modelValue": t[3] || (t[3] = (V) => e.absoluteHeight = V),
                        modelModifiers: { number: !0 },
                        class: "pr-0 ml-6",
                        step: "0.1",
                        "show-spin-buttons": "",
                        clearable: ""
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }))
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }, 8, ["header-actions"])
    ]),
    _: 1
    /* STABLE */
  }, 16, ["onSubmit", "onCancel"]);
}
const Kc = /* @__PURE__ */ W(Wc, [["render", Gc]]);
function ko(e, t, n) {
  var i;
  const o = ((i = n.getListItemForItem(t)) == null ? void 0 : i.hasUpdate) ?? !1, a = t.getId();
  return {
    id: `edit-flatten-mesh-${a}`,
    parentId: Y,
    component: Kc,
    slot: se.DYNAMIC_CHILD,
    state: {
      headerTitle: "planning.editor.flattenMesh.edit",
      headerIcon: "$vcsEdit",
      infoUrlCallback: e.getHelpUrlCallback(
        "editor/planningEditor.html#id_vcPlannerMeshEditor",
        "vc-planner",
        re
      )
    },
    position: {
      width: 320
    },
    props: {
      featureId: a,
      onSave() {
        const s = n.getListItemForItem(t);
        s && (s.hasUpdate = !0);
      },
      onCancel() {
        const s = n.getListItemForItem(t);
        s && (s.hasUpdate = o);
      }
    }
  };
}
function qc(e) {
  let t, n = () => {
  };
  const o = ie({
    name: "planning.editor.flattenMesh.create",
    icon: "mdi-plus",
    active: !1,
    callback() {
      t != null && t.editing.value ? t == null || t.stopSession() : t == null || t.startSession();
    }
  }), a = U(
    e.isEditing,
    () => {
      var s;
      n();
      const i = (s = e.instanceEditingSession) == null ? void 0 : s.planningInstance;
      i ? (t = i.getFlattenMeshEditing(), n = U(
        t.editing,
        () => {
          o.active = (t == null ? void 0 : t.editing.value) ?? !1;
        },
        { immediate: !0 }
      )) : (o.active = !1, t = void 0);
    },
    { immediate: !0 }
  );
  return {
    action: o,
    destroy() {
      t == null || t.stopSession(), t = void 0, a(), n();
    }
  };
}
function Jc(e, t) {
  const n = e.getId();
  let o = t.featureVisibility.hiddenObjects[n];
  const a = ie({
    name: o ? "planning.editor.flattenMesh.showFeature" : "planning.editor.flattenMesh.hideFeature",
    callback() {
      o ? t.featureVisibility.showObjects([n]) : t.featureVisibility.hideObjects([n]);
    }
  }), i = t.featureVisibility.changed.addEventListener(() => {
    o = t.featureVisibility.hiddenObjects[n], a.name = o ? "planning.editor.flattenMesh.showFeature" : "planning.editor.flattenMesh.hideFeature";
  });
  return {
    action: a,
    destroy: i
  };
}
async function Zc(e, t, n) {
  const [o] = e, a = await o.text();
  try {
    const { features: i } = sn(a), s = i.filter(
      (p) => {
        var f;
        return ((f = p.getGeometry()) == null ? void 0 : f.getType()) === "Polygon";
      }
    ), r = i.length - s.length;
    r > 0 && t.notifier.add({
      type: B.WARNING,
      message: t.vueI18n.t("components.import.predicateFailure", [
        r
      ])
    });
    const l = s.map((p) => {
      const f = n.collection.add(p);
      if (f) {
        const v = n.getListItemForItem(p);
        v && (v.hasUpdate = !0);
      }
      return f;
    }).filter((p) => p != null), c = s.length - l.length;
    return c > 0 && t.notifier.add({
      type: B.WARNING,
      message: t.vueI18n.t("components.import.addFailure", [c])
    }), l.length > 0 ? t.notifier.add({
      type: B.SUCCESS,
      message: t.vueI18n.t("components.import.featuresAdded", [
        l.length
      ])
    }) : t.notifier.add({
      type: B.ERROR,
      message: t.vueI18n.t("components.import.nothingAdded")
    }), !0;
  } catch (i) {
    return t.notifier.add({
      type: B.ERROR,
      message: i.message
    }), !1;
  }
}
function Yc(e) {
  const { action: t, destroy: n } = qc(e);
  let o;
  const a = t;
  a.selected = (r) => {
    o && (o.discard.value = r === 1), a.currentIndex = r;
  }, a.tools = [
    {
      icon: "mdi-arrow-down-thick",
      name: "planning.editor.flattenMesh.flatten",
      title: "planning.editor.flattenMesh.flattenTooltip"
    },
    {
      icon: "mdi-scissors-cutting",
      name: "planning.editor.flattenMesh.toCut",
      title: "planning.editor.flattenMesh.toCutTooltip"
    }
  ], a.currentIndex = o != null && o.discard.value ? 1 : 0;
  let i = () => {
  };
  const s = U(
    e.isEditing,
    () => {
      var l;
      i();
      const r = (l = e.instanceEditingSession) == null ? void 0 : l.planningInstance;
      r ? (o = r.getFlattenMeshEditing(), i = U(
        o.discard,
        () => {
          a.currentIndex = o != null && o.discard.value ? 1 : 0;
        },
        { immediate: !0 }
      )) : o = void 0;
    },
    { immediate: !0 }
  );
  return {
    options: {
      id: "planning-flattenMesh",
      type: We.SELECT,
      toolboxNames: [ke],
      action: a
    },
    destroy() {
      s(), i(), n();
    }
  };
}
function Xc(e, t, n) {
  const o = e.plugins.getByKey(S), a = t.getFlattenMeshEditing(), i = o.getFlattenMeshCollection();
  a.layer.activate().catch((g) => {
    ee(S).error(g);
  });
  const s = n.add(
    {
      collection: i,
      title: "planning.editor.flattenMesh.title",
      overflowCount: 3,
      selectable: !0,
      removable: !0
    },
    S
  );
  st(
    e,
    s,
    {
      editor(g) {
        return ko(
          e,
          g,
          s
        );
      }
    },
    Y
  );
  const { action: r, destroy: l } = da(
    (g) => Zc(g, e, s),
    e.windowManager,
    S,
    Y
  ), { action: c, destroy: p } = dt(s.selection, {
    name: "planning.editor.export.geojson",
    callback: () => {
      const g = [...s.selection.value].map(
        (b) => s.collection.getByKey(b.name)
      ), V = Kn(
        {
          features: g
        },
        {
          writeStyle: !0,
          embedIcons: !0,
          prettyPrint: !0,
          writeId: !0
        }
      );
      ln(V, "flattenMesh.json");
    }
  });
  s.addItemMapping({
    predicate: () => !0,
    mappingFunction(g, V, b) {
      b.title = String(g.get("name") ?? g.getId());
      const { action: h, destroy: _ } = Jc(g, a.layer);
      b.actions.push(
        ct(
          {
            name: "planning.editor.flattenMesh.zoomTo"
          },
          g,
          e.maps
        ),
        h
      );
      const w = g.on("propertychange", ({ key: I }) => {
        I === "name" && (b.title = g.get("name") ?? g.getId());
      });
      b.destroyFunctions.push(() => {
        Le(w);
      }, _);
    },
    owner: S
  }), s.addActions([
    r,
    { action: c, owner: S }
  ]);
  const f = (g) => g.feature && g.feature[Et] === a.layer.name ? [
    {
      name: "planning.editor.flattenMesh.edit",
      icon: "$vcsEdit",
      callback() {
        const V = g.feature, b = `edit-flatten-mesh-${V.getId()}`;
        e.windowManager.has(b) || e.windowManager.add(
          ko(
            e,
            V,
            s
          ),
          S
        );
      }
    },
    {
      name: "planning.editor.flattenMesh.hideFeature",
      icon: "mdi-eye-off",
      callback() {
        a.layer.featureVisibility.hideObjects([
          g.feature.getId()
        ]);
      }
    },
    {
      name: "planning.editor.flattenMesh.remove",
      icon: "$vcsTrashCan",
      callback() {
        i.remove(g.feature);
      }
    }
  ] : [];
  e.contextMenuManager.addEventHandler(f, S);
  const v = Gn(), m = U(
    s.selection,
    (g, V) => {
      const b = V.filter((_) => !g.includes(_)).map((_) => _.name), h = g.filter((_) => !V.includes(_)).map((_) => _.name).reduce(
        (_, w) => (w && (_[w] = v), _),
        {}
      );
      a.layer.featureVisibility.unHighlight(b), a.layer.featureVisibility.highlight(h);
    }
  );
  return () => {
    e.contextMenuManager.removeHandler(f), l(), p(), a.stopSession(), a.layer.deactivate(), a.layer.featureVisibility.clearHiddenObjects(), m();
  };
}
function pi(e, t) {
  return {
    id: Y,
    component: zr,
    slot: se.DYNAMIC_LEFT,
    state: {
      headerTitle: [
        "planning.editor.title",
        " - ",
        t.planningInstance.name
      ],
      headerIcon: "mdi-puzzle-edit",
      infoUrlCallback: e.getHelpUrlCallback(
        "editor/planningEditor.html",
        "vc-planner",
        re
      )
    }
  };
}
function Qc(e) {
  const t = [
    ".png",
    ".jpeg",
    ".jpg",
    ".tif",
    ".tiff",
    ".gltf",
    ".glb",
    ".dae",
    ".xml",
    ".gml",
    ".kml",
    ".kmz",
    ".zip",
    ".json",
    ".geojson"
  ];
  return e && t.push(".3ds", ".dxf", ".obj", ".ifc", ".stl", ".dwg", ".fbx"), t;
}
function ed(e, t) {
  const { action: n, destroy: o } = Qe(
    {
      name: "upload",
      icon: "mdi-import",
      title: "planning.editor.upload"
    },
    {
      id: "upload",
      parentId: Y,
      component: ca,
      slot: se.DYNAMIC_CHILD,
      state: {
        headerTitle: "planning.editor.upload",
        headerIcon: "mdi-import",
        infoUrlCallback: e.getHelpUrlCallback(
          "editor/planningEditor.html#id_vcPlannerUpload",
          "vc-planner",
          re
        )
      },
      props: {
        async importFiles(s) {
          var c, p, f, v;
          const r = new FormData();
          s.forEach((m) => {
            r.append(m.name, m);
          });
          const l = {};
          t.config.terrainUrl && (l.terrain = l.terrain || t.config.terrainUrl), l.defaultProjection = ta().epsg, r.append("converterOptions", JSON.stringify(l));
          try {
            await ((p = t.instanceEditingSession) == null ? void 0 : p.planningInstance.uploadFile(
              r,
              (c = t.instanceEditingSession) == null ? void 0 : c.deletedPlanningObjectIds
            ));
            const m = (v = (f = t.instanceEditingSession) == null ? void 0 : f.collectionManager.get(
              en
            )) == null ? void 0 : v.open;
            m && (m.value = !0);
          } catch (m) {
            return (m == null ? void 0 : m.error) === "fileType" ? e.notifier.add({
              type: B.ERROR,
              message: e.vueI18n.t("planning.editor.fileTypeError")
            }) : e.notifier.add({
              type: B.ERROR,
              message: String(m.message)
            }), !1;
          }
          return !0;
        },
        fileTypes: Qc(t.config.isExtendedPlanner)
      }
    },
    e.windowManager,
    S
  );
  let a = () => {
  };
  const i = U(
    t.isEditing,
    () => {
      if (t.instanceEditingSession) {
        const { hasUpdate: s } = t.instanceEditingSession;
        a = U(
          s,
          () => {
            n.disabled = s.value, n.title = s.value ? "planning.editor.requiresCleanState" : "planning.editor.upload";
          },
          { immediate: !0 }
        );
      }
    },
    { immediate: !0 }
  );
  return {
    options: {
      type: We.SINGLE,
      action: n,
      toolboxNames: [ke]
    },
    destroy() {
      o(), i(), a();
    }
  };
}
function td(e, t) {
  const { options: n, destroy: o } = ed(e, t), {
    options: a,
    destroy: i
  } = Kr(e), {
    options: s,
    destroy: r
  } = rc(e, t), {
    options: l,
    destroy: c
  } = Yc(t), f = [
    n,
    ...s,
    Br(e),
    vc(e),
    a,
    l
  ].map((v) => e.toolboxManager.add(v, S).id);
  return () => {
    f.forEach((v) => {
      e.toolboxManager.remove(v);
    }), i(), r(), c(), o();
  };
}
function nd(e) {
  const t = ji(e);
  return t.features.forEach((n) => {
    n.properties.cameraPosition = n.geometry.coordinates.slice();
  }), t;
}
function xo(e, t, n) {
  return e.collection.removed.addEventListener(
    (o) => {
      o[Q] === t && (n.value = !0);
    }
  );
}
function od(e, t, n, o) {
  const a = j(
    () => e.componentIds.map((r) => e.get(r).items.value).flat()
  ), i = [
    ...e.componentIds.filter((r) => r !== en).map(
      (r) => xo(
        e.get(r),
        t,
        n
      )
    ),
    e.added.addEventListener((r) => {
      r.id !== en && i.push(
        xo(
          r,
          t,
          n
        )
      );
    })
  ], s = U(
    a,
    (r) => {
      o.value = n.value || r.some((l) => l.hasUpdate);
    },
    { deep: !0 }
  );
  return () => {
    i.forEach((r) => r()), s();
  };
}
async function ad(e, t, n) {
  const o = await Aa(n, t.config.lockInterval), a = new Ct(), i = M(!1), s = M(!1);
  e.setDynamicModule(e.getModuleById(n._id));
  const r = new jr(e);
  n.defaultVectorLayerId || await ti(e, t, n, !0);
  const l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), p = Ul(
    e,
    n,
    r
  ), f = [
    Nr(e, n, r),
    _c(e, r),
    yc(
      e,
      n,
      i,
      r,
      l,
      c,
      p
    ),
    qr(e, r),
    Xc(e, n, r),
    Sc(
      e,
      n.tasks,
      i,
      r,
      l
    ),
    od(
      r,
      n._id,
      s,
      i
    )
  ], v = e.getModuleById(
    n._id
  ), m = di(
    e,
    t,
    n
  );
  e.contextMenuManager.addEventHandler(m, S), e.toolboxManager.toolboxName = ke;
  async function g() {
    await o(), p.destroy(), e.resetDynamicModule(), e.toolboxManager.setDefaultToolboxName(), f.forEach((h) => h()), r.destroy(), e.contextMenuManager.removeHandler(m), a.raiseEvent(), a.destroy();
  }
  const V = async () => {
    const h = {
      type: B.SUCCESS,
      message: "planning.administration.success.saved",
      timeout: 5e3
    };
    try {
      await Ia({
        _id: n._id,
        viewpoints: [...e.viewpoints].filter((_) => _[Q] === (v == null ? void 0 : v._id)).map((_) => ({
          ..._.toJSON(),
          name: _.properties.title,
          default: (v == null ? void 0 : v.startingViewpointName) === _.name
        })),
        hiddenObjects: [...e.hiddenObject].filter((_) => _[Q] === (v == null ? void 0 : v._id)).map(({ id: _ }) => _),
        flights: [...e.flights].filter((_) => _[Q] === (v == null ? void 0 : v._id)).map(nd),
        flattenMesh: t.getFlattenMeshCollection().serializeModule(n._id)
      }), await Promise.allSettled(
        [...e.layers].filter(
          (_) => _[Q] === (v == null ? void 0 : v._id) && _ instanceof Wo && _.changeTracker.hasChanges()
        ).map(async (_) => {
          await _.changeTracker.commitChanges(
            (w) => sr(
              {
                planningId: n._id,
                planningObjectId: _.properties.planningObjectId
              },
              w
            )
          ), _.changeTracker.unTrack(), p.currentLayer.value === _ && _.changeTracker.track();
        })
      ), n.syncModule(), await Promise.allSettled(
        [...l].map(
          (_) => Zs({
            _id: _,
            planningId: n._id
          })
        )
      ), l.clear(), await Promise.allSettled(
        [...c].map(async (_) => {
          const w = e.layers.getByKey(_);
          w && (await Jt(
            zn(w)
          ), w.properties.planningObjectType === "featureStore" && await Ca(
            {
              planningId: n._id,
              planningObjectId: w.name
            },
            w.getVcsMeta({
              writeStyle: !0,
              embedIcons: !0
            })
          ));
        })
      ), c.clear(), h.title = n.name, s.value = !1, r.componentIds.forEach((_) => {
        var w;
        (w = r.get(_)) == null || w.items.value.forEach((I) => {
          I.hasUpdate = !1;
        });
      }), i.value = !1;
    } catch (_) {
      h.type = B.ERROR, h.message = _.reason;
    }
    e.notifier.add(h);
  }, b = M(!1);
  return {
    collectionManager: r,
    planningInstance: n,
    editorManager: p,
    hasUpdate: i,
    stopped: a,
    processing: b,
    get deletedPlanningObjectIds() {
      return [...l];
    },
    /**
     * saves changes persistently on the server
     * @returns {Promise<void>}
     */
    async save() {
      b.value = !0, await V(), await g(), b.value = !1;
    },
    /**
     * rollback of all unsaved changes
     */
    async cancel() {
      if (b.value = !0, i.value) {
        const h = await $r(
          e,
          n._id
        );
        await n.deactivate(), n.destroy(), t.planningInstances.remove(n), t.planningInstances.add(h);
        const _ = {
          type: B.SUCCESS,
          message: "planning.administration.success.canceled",
          timeout: 5e3
        };
        e.notifier.add(_);
      }
      await g(), b.value = !1;
    },
    async apply() {
      b.value = !0, await V(), b.value = !1;
    }
  };
}
const id = H({
  name: "VcPlanningMetaEditor",
  components: {
    VcsTextArea: rt,
    VcsTextField: me,
    VcsFormSection: ge,
    VcsFormButton: Ve,
    VCard: be,
    VcPlannerMetadataInput: hn,
    VContainer: X
  },
  props: {
    planningInstance: {
      type: Object,
      required: !0
    }
  },
  setup(e, { emit: t }) {
    const n = q("vcsApp"), o = n.plugins.getByKey(S), a = M(!1), i = M(!1), s = qe(null);
    return a.value = !0, kr(n, o, e.planningInstance).then((r) => {
      s.value = r, r.stopped.addEventListener(() => {
        t("close");
      }), U(r, () => {
        i.value = !0;
      });
    }).catch((r) => {
      ee(S).error(String(r)), (r == null ? void 0 : r.error) === "locked" && n.notifier.add({
        type: B.ERROR,
        message: "planning.editor.inUse",
        timeout: 5e3
      }), t("close");
    }).finally(() => {
      a.value = !1;
    }), {
      session: s,
      hasUpdate: i,
      loading: a,
      async save() {
        var r;
        a.value = !0, await ((r = s.value) == null ? void 0 : r.save()), a.value = !1, t("close");
      },
      async cancel() {
        var r;
        a.value = !0, await ((r = s.value) == null ? void 0 : r.cancel()), a.value = !1, t("close");
      }
    };
  }
}), sd = { class: "d-flex justify-end pa-2 gc-1" };
function rd(e, t, n, o, a, i) {
  const s = y("VcsTextField"), r = y("VcsTextArea"), l = y("v-container"), c = y("VcsFormSection"), p = y("VcPlannerMetadataInput"), f = y("VcsFormButton"), v = y("v-card");
  return F(), x(v, null, {
    default: u(() => [
      e.session ? (F(), x(c, {
        key: 0,
        heading: "planning.editor.editName"
      }, {
        default: u(() => [
          d(l, { class: "py-0 px-1" }, {
            default: u(() => [
              d(s, {
                modelValue: e.session.name,
                "onUpdate:modelValue": t[0] || (t[0] = (m) => e.session.name = m)
              }, null, 8, ["modelValue"]),
              d(r, {
                modelValue: e.session.description,
                "onUpdate:modelValue": t[1] || (t[1] = (m) => e.session.description = m)
              }, null, 8, ["modelValue"])
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      })) : G("v-if", !0),
      e.session && e.session.metadata.length > 0 ? (F(), x(c, {
        key: 1,
        heading: "planning.editor.editMetadata"
      }, {
        default: u(() => [
          d(p, {
            modelValue: e.session.metadata,
            "onUpdate:modelValue": t[2] || (t[2] = (m) => e.session.metadata = m)
          }, null, 8, ["modelValue"])
        ]),
        _: 1
        /* STABLE */
      })) : G("v-if", !0),
      D("div", sd, [
        d(f, {
          variant: "filled",
          onClick: e.save,
          disabled: !e.hasUpdate || e.loading
        }, {
          default: u(() => [
            k(
              T(e.$t("planning.administration.save")),
              1
              /* TEXT */
            )
          ]),
          _: 1
          /* STABLE */
        }, 8, ["onClick", "disabled"]),
        d(f, {
          onClick: e.cancel,
          disabled: e.loading
        }, {
          default: u(() => [
            k(
              T(e.$t("planning.administration.cancel")),
              1
              /* TEXT */
            )
          ]),
          _: 1
          /* STABLE */
        }, 8, ["onClick", "disabled"])
      ])
    ]),
    _: 1
    /* STABLE */
  });
}
const ld = /* @__PURE__ */ W(id, [["render", rd]]);
function cd(e, t, n) {
  const o = {
    name: "planning.administration.remove",
    icon: "$vcsTrashCan",
    disabled: !1,
    callback: async () => {
      try {
        const i = t.planningInstances.getByKey(
          n.value._id
        );
        i && (await i.deactivate(), await Ws({ _id: i._id }), t.planningInstances.remove(i), i.destroy());
      } catch (i) {
        e.notifier.add({
          type: B.ERROR,
          title: "planning.administration.error.remove",
          message: i.reason ?? i.toString(),
          timeout: 5e3
        });
      }
    }
  }, a = U(
    n,
    () => {
      o.disabled = !n.value.hasPermission(
        "Planning.deletePlanning"
      );
    },
    { immediate: !0 }
  );
  return { action: o, destroy: a };
}
function dd(e, t) {
  const n = {
    name: "edit-planning",
    title: "planning.administration.edit",
    icon: "$vcsEdit",
    active: !1,
    disabled: !1,
    callback() {
      e.value = !e.value;
    }
  }, o = U(e, () => {
    n.active = e.value;
  }), a = U(
    t,
    () => {
      n.disabled = !t.value.hasPermission(
        "Planning.editPlanning"
      );
    },
    { immediate: !0 }
  );
  return {
    action: n,
    destroy() {
      o(), a();
    }
  };
}
function ud(e, t, n) {
  const o = {
    name: "planning.editor.title",
    title: "planning.editor.title",
    icon: "mdi-puzzle-edit",
    disabled: !1,
    async callback() {
      if (!t.instanceEditingSession)
        try {
          const i = await t.startEditInstanceSession(
            n.value
          );
          e.windowManager.remove(it), e.windowManager.add(
            pi(e, i),
            t.name
          );
        } catch (i) {
          ee(S).error(String(i)), (i == null ? void 0 : i.error) === "locked" && e.notifier.add({
            type: B.ERROR,
            message: "planning.editor.inUse",
            timeout: 5e3
          });
        }
    }
  }, a = U(
    n,
    () => {
      o.disabled = !n.value.hasPermission(
        "Planning.editPlanning"
      );
    },
    { immediate: !0 }
  );
  return { action: o, destroy: a };
}
function pd(e, t, n) {
  const o = {
    name: "planning.editor.comments.title",
    title: "planning.editor.comments.title",
    icon: "mdi-comment-edit",
    disabled: !1,
    async callback() {
      if (!t.commentEditingSession) {
        const i = await t.startCommentSession(n.value);
        e.windowManager.remove(it), e.windowManager.add(
          ui(e, i),
          t.name
        );
      }
    }
  }, a = U(
    n,
    () => {
      const i = n.value.hasPermission("Planning.createComment") || n.value.hasPermission("Planning.editComment") || n.value.hasPermission("Planning.deleteComment");
      o.disabled = !i;
    },
    { immediate: !0 }
  );
  return { action: o, destroy: a };
}
const md = H({
  name: "VcPlanningView",
  components: {
    MetadataGrid: yn,
    VcPlanningMetaEditor: ld,
    VcsLabel: Fe,
    VcsActionButtonList: pa,
    VContainer: X,
    VRow: le,
    VCol: pe,
    VCard: be,
    VCardTitle: Lt,
    VCardSubtitle: Vs,
    VListItem: ha,
    VListItemTitle: Xn,
    VListItemSubtitle: ya,
    VDialog: et
  },
  props: {
    planningInstance: {
      type: Object,
      required: !0
    }
  },
  setup(e) {
    const t = q("vcsApp"), n = t.plugins.getByKey(S), o = M(!1), a = M(e.planningInstance);
    U(
      () => e.planningInstance,
      () => {
        a.value = e.planningInstance;
      }
    );
    const { action: i, destroy: s } = cd(t, n, a), { action: r, destroy: l } = dd(o, a), { action: c, destroy: p } = ud(t, n, a), { action: f, destroy: v } = pd(t, n, a);
    return Ie(() => {
      o.value = !1, s(), l(), p(), v();
    }), {
      metadata: j(
        () => {
          var m;
          return at(
            a.value.properties,
            ((m = n.config.metadataSchemas) == null ? void 0 : m.project) ?? []
          );
        }
      ),
      planningRemoveAction: i,
      editMetaAction: r,
      editorAction: c,
      editCommentAction: f,
      metaSessionOpen: o,
      metaOverflowOpen: M(!1),
      formatDate: io,
      getUserName: (m) => n.getUserName(m)
    };
  }
}), gd = /* @__PURE__ */ D(
  "hr",
  null,
  null,
  -1
  /* HOISTED */
), fd = /* @__PURE__ */ D(
  "hr",
  null,
  null,
  -1
  /* HOISTED */
);
function hd(e, t, n, o, a, i) {
  const s = y("VcsLabel"), r = y("v-card-title"), l = y("v-card-subtitle"), c = y("v-col"), p = y("VcsActionButtonList"), f = y("v-row"), v = y("v-container"), m = y("v-list-item-title"), g = y("v-list-item-subtitle"), V = y("v-list-item"), b = y("MetadataGrid"), h = y("vc-planning-meta-editor"), _ = y("v-dialog"), w = y("v-card");
  return F(), x(w, {
    flat: "",
    color: "base-lighten-4 h-100"
  }, {
    default: u(() => [
      d(v, {
        fluid: "",
        class: "px-0"
      }, {
        default: u(() => [
          d(f, { "no-gutters": "" }, {
            default: u(() => [
              d(c, null, {
                default: u(() => [
                  d(r, { class: "font-weight-bold px-3 py-1" }, {
                    default: u(() => [
                      d(s, null, {
                        default: u(() => [
                          k(
                            T(e.$t(e.planningInstance.name)),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(l, { class: "px-3 py-2" }, {
                    default: u(() => [
                      d(s, null, {
                        default: u(() => [
                          k(
                            T(e.$t(e.planningInstance.description ?? "")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              d(c, { cols: "3" }, {
                default: u(() => [
                  d(p, {
                    actions: [
                      e.editMetaAction,
                      e.editorAction,
                      e.editCommentAction,
                      e.planningRemoveAction
                    ],
                    "overflow-count": 3,
                    class: "py-3"
                  }, null, 8, ["actions"])
                ]),
                _: 1
                /* STABLE */
              })
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }),
      gd,
      d(v, {
        fluid: "",
        class: "pa-0"
      }, {
        default: u(() => [
          d(f, { "no-gutters": "" }, {
            default: u(() => [
              d(c, { cols: "6" }, {
                default: u(() => [
                  d(V, { "two-line": "" }, {
                    default: u(() => [
                      d(m, null, {
                        default: u(() => [
                          k(
                            T(e.$t("planning.view.createdBy")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      }),
                      d(g, null, {
                        default: u(() => [
                          k(
                            T(e.getUserName(e.planningInstance.created.user)),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              d(c, null, {
                default: u(() => [
                  d(V, { "two-line": "" }, {
                    default: u(() => [
                      d(m, null, {
                        default: u(() => [
                          k(
                            T(e.$t("planning.view.createdAt")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      }),
                      d(g, null, {
                        default: u(() => [
                          k(
                            T(e.formatDate(e.planningInstance.created.on, e.$i18n.locale)),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              })
            ]),
            _: 1
            /* STABLE */
          }),
          d(f, { "no-gutters": "" }, {
            default: u(() => [
              d(c, { cols: "6" }, {
                default: u(() => [
                  d(V, { "two-line": "" }, {
                    default: u(() => [
                      d(m, null, {
                        default: u(() => [
                          k(
                            T(e.$t("planning.view.updatedBy")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      }),
                      d(g, null, {
                        default: u(() => {
                          var I, C;
                          return [
                            k(
                              T((I = e.planningInstance.lastUpdated) != null && I.user ? e.getUserName((C = e.planningInstance.lastUpdated) == null ? void 0 : C.user) : "-"),
                              1
                              /* TEXT */
                            )
                          ];
                        }),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              d(c, null, {
                default: u(() => [
                  d(V, { "two-line": "" }, {
                    default: u(() => [
                      d(m, null, {
                        default: u(() => [
                          k(
                            T(e.$t("planning.view.updatedAt")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      }),
                      d(g, null, {
                        default: u(() => [
                          k(
                            T(e.planningInstance.lastUpdated ? e.formatDate(e.planningInstance.lastUpdated.on, e.$i18n.locale) : "-"),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              })
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }),
      fd,
      d(b, { metadata: e.metadata }, null, 8, ["metadata"]),
      d(_, {
        "model-value": e.metaSessionOpen,
        persistent: !0,
        width: "350px"
      }, {
        default: u(() => [
          e.metaSessionOpen ? (F(), x(h, {
            key: 0,
            onClose: t[0] || (t[0] = (I) => e.metaSessionOpen = !1),
            "planning-instance": e.planningInstance
          }, null, 8, ["planning-instance"])) : G("v-if", !0)
        ]),
        _: 1
        /* STABLE */
      }, 8, ["model-value"])
    ]),
    _: 1
    /* STABLE */
  });
}
const yd = /* @__PURE__ */ W(md, [["render", hd]]), vd = H({
  name: "VcPlanningPublish",
  components: {
    VcsFormSection: ge,
    VcsFormButton: Ve,
    VCard: be,
    VContainer: X
  },
  props: {
    planningInstance: {
      type: Object,
      required: !0
    }
  },
  setup(e, { emit: t }) {
    const n = q("vcsApp");
    async function o(a) {
      try {
        await a();
      } catch (i) {
        ee(S).error(String(i)), n.notifier.add({
          type: B.ERROR,
          title: "planning.administration.error.publish",
          message: i.reason ?? i.toString(),
          timeout: 5e3
        });
      }
      t("close");
    }
    return {
      async publish() {
        await o(() => e.planningInstance.publish());
      },
      async unpublish() {
        await o(() => e.planningInstance.unpublish());
      }
    };
  }
}), _d = { class: "pa-2 d-flex gc-1 justify-end" };
function wd(e, t, n, o, a, i) {
  const s = y("v-container"), r = y("VcsFormSection"), l = y("VcsFormButton"), c = y("v-card");
  return F(), x(c, null, {
    default: u(() => [
      e.planningInstance.public ? (F(), x(r, {
        key: 1,
        heading: "planning.unpublish.title"
      }, {
        default: u(() => [
          d(s, { class: "pa-2" }, {
            default: u(() => [
              D(
                "span",
                null,
                T(e.$t("planning.unpublish.tooltip")),
                1
                /* TEXT */
              )
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      })) : (F(), x(r, {
        key: 0,
        heading: "planning.publish.title"
      }, {
        default: u(() => [
          d(s, { class: "pa-2" }, {
            default: u(() => [
              D(
                "span",
                null,
                T(e.$t("planning.publish.tooltip")),
                1
                /* TEXT */
              )
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      })),
      D("div", _d, [
        e.planningInstance.public ? (F(), x(l, {
          key: 1,
          onClick: e.unpublish,
          variant: "filled"
        }, {
          default: u(() => [
            k(
              T(e.$t("planning.unpublish.button")),
              1
              /* TEXT */
            )
          ]),
          _: 1
          /* STABLE */
        }, 8, ["onClick"])) : (F(), x(l, {
          key: 0,
          onClick: e.publish,
          variant: "filled"
        }, {
          default: u(() => [
            k(
              T(e.$t("planning.publish.button")),
              1
              /* TEXT */
            )
          ]),
          _: 1
          /* STABLE */
        }, 8, ["onClick"]))
      ])
    ]),
    _: 1
    /* STABLE */
  });
}
const bd = /* @__PURE__ */ W(vd, [["render", wd]]), Mn = [
  {
    title: ["planning.permission.read"],
    permissions: ["Planning.readPlanning"],
    value: 0
  },
  {
    title: ["planning.permission.write"],
    permissions: ["Planning.readPlanning", "Planning.editPlanning"],
    value: 1
  },
  {
    title: ["planning.permission.read", "planning.permission.comment"],
    permissions: ["Planning.readPlanning", "Planning.createComment"],
    value: 2
  },
  {
    title: ["planning.permission.write", "planning.permission.comment"],
    permissions: [
      "Planning.readPlanning",
      "Planning.editPlanning",
      "Planning.createComment"
    ],
    value: 3
  }
], Vd = H({
  name: "PermissionSelector",
  components: {
    VcsLabel: Fe,
    VcsSelect: ut,
    VContainer: X,
    VRow: le,
    VCol: pe
  },
  props: {
    planningInstance: {
      type: Object,
      required: !0
    },
    actors: {
      type: Array,
      required: !0
    }
  },
  setup(e) {
    const t = q("vcsApp");
    async function n(o) {
      if (o._id)
        try {
          await Pa(
            e.planningInstance._id,
            o._id,
            o.permissions
          ), t.notifier.add({
            type: B.SUCCESS,
            message: "planning.administration.success.share",
            timeout: 5e3
          });
        } catch (a) {
          t.notifier.add({
            type: B.ERROR,
            title: "planning.administration.error.share",
            message: a.reason ?? a.toString(),
            timeout: 5e3
          });
        }
    }
    return {
      permissionOptions: Mn,
      hasActors: j(() => e.actors.length > 0),
      actorPermissions: (o) => j({
        get() {
          const a = Mn.findIndex(
            (i) => JSON.stringify(i.permissions) === JSON.stringify(o.permissions)
          );
          return a > -1 ? a : null;
        },
        set(a) {
          a != null ? o.permissions = Mn[a].permissions : o.permissions = void 0, n(o);
        }
      }),
      isValidEmail: Zt
    };
  }
}), Id = { key: 1 };
function Sd(e, t, n, o, a, i) {
  const s = y("VcsLabel"), r = y("v-col"), l = y("VcsSelect"), c = y("v-row"), p = y("v-container");
  return F(), x(p, null, {
    default: u(() => [
      e.hasActors ? (F(!0), Z(
        _e,
        { key: 0 },
        vt(e.actors, (f, v) => (F(), x(
          c,
          {
            "no-gutters": "",
            key: v
          },
          {
            default: u(() => [
              d(
                r,
                null,
                {
                  default: u(() => [
                    Si(e.$slots, "default", { actor: f }, () => [
                      d(
                        s,
                        { "html-for": "permissions" },
                        {
                          default: u(() => [
                            k(
                              T(f.name),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 2
                          /* DYNAMIC */
                        },
                        1024
                        /* DYNAMIC_SLOTS */
                      )
                    ])
                  ]),
                  _: 2
                  /* DYNAMIC */
                },
                1024
                /* DYNAMIC_SLOTS */
              ),
              d(
                r,
                null,
                {
                  default: u(() => [
                    d(l, {
                      id: "permissions",
                      items: e.permissionOptions.map((m) => ({
                        ...m,
                        title: m.title.map((g) => e.$st(g)).join(" & ")
                      })),
                      placeholder: e.$t("planning.permission.title"),
                      modelValue: e.actorPermissions(f).value,
                      "onUpdate:modelValue": (m) => e.actorPermissions(f).value = m,
                      clearable: ""
                    }, null, 8, ["items", "placeholder", "modelValue", "onUpdate:modelValue"])
                  ]),
                  _: 2
                  /* DYNAMIC */
                },
                1024
                /* DYNAMIC_SLOTS */
              )
            ]),
            _: 2
            /* DYNAMIC */
          },
          1024
          /* DYNAMIC_SLOTS */
        ))),
        128
        /* KEYED_FRAGMENT */
      )) : (F(), Z(
        "span",
        Id,
        T(e.$t("planning.share.empty")),
        1
        /* TEXT */
      ))
    ]),
    _: 3
    /* FORWARDED */
  });
}
const mi = /* @__PURE__ */ W(Vd, [["render", Sd]]), Cd = H({
  name: "UserInvite",
  components: {
    VcsTextField: me,
    VcsFormSection: ge,
    VcsFormButton: Ve,
    VForm: un,
    PermissionSelector: mi
  },
  props: {
    planningInstance: {
      type: Object,
      required: !0
    },
    search: {
      type: String,
      default: ""
    }
  },
  setup(e, { emit: t }) {
    const n = q("vcsApp"), o = n.plugins.getByKey(S), a = M([]), i = M(!1), s = M(null), r = {
      name: "planning.share.invite.title",
      title: "planning.share.invite.tooltip",
      icon: "$vcsPlus",
      callback() {
        a.value.push({
          name: "",
          emailName: "",
          permissions: void 0
        }), s.value && (s.value.open = !0);
      }
    };
    async function l() {
      try {
        await Promise.all(
          a.value.filter((p) => !!p.emailName).map(async (p) => {
            const f = await o.registerUser(p.emailName);
            f && (await Pa(
              e.planningInstance._id,
              f._id,
              p.permissions
            ), t("user-added", {
              ...f,
              name: o.getUserName(f._id),
              permissions: p.permissions
            }));
          })
        ), n.notifier.add({
          type: B.SUCCESS,
          message: "planning.share.invite.success"
        }), a.value.splice(0);
      } catch (p) {
        ee(S).error(String(p)), n.notifier.add({
          type: B.ERROR,
          message: "planning.share.invite.failure"
        });
      }
    }
    const c = j(
      () => a.value.filter(
        (p) => p.emailName || e.search ? p.emailName.includes(e.search) : !0
      )
    );
    return U(
      a,
      () => {
        i.value = a.value.every(
          (p) => {
            var f;
            return Zt(p.emailName) && ((f = p.permissions) == null ? void 0 : f.length) && p.permissions.length > 0;
          }
        );
      },
      { deep: !0 }
    ), {
      filteredInvites: c,
      inviteAction: r,
      formSectionRef: s,
      isValid: i,
      isValidEmail: Zt,
      invite: l
    };
  }
}), Ed = { class: "pa-2 d-flex gc-1 justify-end" };
function Pd(e, t, n, o, a, i) {
  const s = y("VcsTextField"), r = y("PermissionSelector"), l = y("VcsFormButton"), c = y("v-form"), p = y("VcsFormSection");
  return F(), x(p, {
    heading: "planning.share.invite.title",
    expandable: "",
    "header-actions": [e.inviteAction],
    ref: "formSectionRef"
  }, {
    default: u(() => [
      d(c, {
        onSubmit: je(e.invite, ["prevent"])
      }, {
        default: u(() => [
          d(r, {
            "planning-instance": e.planningInstance,
            actors: e.filteredInvites
          }, {
            default: u(({ actor: f }) => [
              d(s, {
                placeholder: e.$t("planning.share.invite.email"),
                modelValue: f.emailName,
                "onUpdate:modelValue": (v) => f.emailName = v,
                rules: [e.isValidEmail]
              }, null, 8, ["placeholder", "modelValue", "onUpdate:modelValue", "rules"])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["planning-instance", "actors"]),
          D("div", Ed, [
            d(l, {
              type: "submit",
              variant: "filled",
              disabled: !e.isValid
            }, {
              default: u(() => [
                k(
                  T(e.$t("planning.share.invite.button")),
                  1
                  /* TEXT */
                )
              ]),
              _: 1
              /* STABLE */
            }, 8, ["disabled"])
          ])
        ]),
        _: 1
        /* STABLE */
      }, 8, ["onSubmit"])
    ]),
    _: 1
    /* STABLE */
  }, 8, ["header-actions"]);
}
const Ld = /* @__PURE__ */ W(Cd, [["render", Pd]]);
function $o(e, t) {
  const n = t.find((o) => o._id === e._id);
  return n ? { ...e, ...n } : { ...e, permissions: [] };
}
async function Fd(e, t) {
  const n = await Js({
    _id: t
  });
  return {
    users: e.getProjectUsers().filter((o) => {
      var a;
      return o._id !== ((a = e.user.value) == null ? void 0 : a._id);
    }).map((o) => $o(
      { ...o, name: e.getUserName(o._id) },
      n
    )),
    groups: e.getProjectGroups().map((o) => $o(o, n))
  };
}
const Td = H({
  name: "VcPlanningShare",
  components: {
    VcsTreeviewSearchbar: ma,
    VcsFormSection: ge,
    VCard: be,
    VContainer: X,
    PermissionSelector: mi,
    UserInvite: Ld
  },
  props: {
    planningInstance: {
      type: Object,
      required: !0
    }
  },
  setup(e) {
    var l, c;
    const n = q("vcsApp").plugins.getByKey(S), o = M([]), a = M([]), i = M("");
    U(
      e,
      () => {
        Fd(n, e.planningInstance._id).then((p) => {
          o.value = p.users, a.value = p.groups;
        }).catch((p) => ee("VcPlanningShare.vue").error(p));
      },
      { immediate: !0 }
    );
    const s = j(
      () => o.value.filter(
        (p) => i.value ? p.name.includes(i.value) : !0
      )
    ), r = j(
      () => a.value.filter(
        (p) => i.value ? p.name.includes(i.value) : !0
      )
    );
    return {
      userAdded(p) {
        o.value.push(p);
      },
      search: i,
      filteredUsers: s,
      filteredGroups: r,
      showUserInvite: ((l = n.project) == null ? void 0 : l.userInvite) && ((c = n.project) == null ? void 0 : c.hasMail)
    };
  }
});
function Md(e, t, n, o, a, i) {
  const s = y("VcsTreeviewSearchbar"), r = y("v-container"), l = y("VcsFormSection"), c = y("PermissionSelector"), p = y("UserInvite"), f = y("v-card");
  return F(), x(f, null, {
    default: u(() => [
      d(l, { heading: "planning.share.title" }, {
        default: u(() => [
          d(r, { class: "pa-0" }, {
            default: u(() => [
              d(s, {
                modelValue: e.search,
                "onUpdate:modelValue": t[0] || (t[0] = (v) => e.search = v)
              }, null, 8, ["modelValue"])
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }),
      d(l, {
        heading: "planning.share.users",
        expandable: "",
        "start-open": ""
      }, {
        default: u(() => [
          d(c, {
            "planning-instance": e.planningInstance,
            actors: e.filteredUsers
          }, null, 8, ["planning-instance", "actors"])
        ]),
        _: 1
        /* STABLE */
      }),
      d(l, {
        heading: "planning.share.groups",
        expandable: "",
        "start-open": ""
      }, {
        default: u(() => [
          d(c, {
            "planning-instance": e.planningInstance,
            actors: e.filteredGroups
          }, null, 8, ["planning-instance", "actors"])
        ]),
        _: 1
        /* STABLE */
      }),
      e.showUserInvite ? (F(), x(p, {
        key: 0,
        "planning-instance": e.planningInstance,
        search: e.search,
        onUserAdded: e.userAdded
      }, null, 8, ["planning-instance", "search", "onUserAdded"])) : G("v-if", !0)
    ]),
    _: 1
    /* STABLE */
  });
}
const kd = /* @__PURE__ */ W(Td, [["render", Md]]);
function xd(e, t) {
  return {
    name: "list-planning",
    title: "planning.administration.refresh",
    icon: "mdi-refresh",
    async callback() {
      await Wt(e, t);
    }
  };
}
function $d(e, t, n) {
  const { mapId: o } = t.config;
  return {
    name: "add-planning",
    title: "planning.administration.add",
    icon: "$vcsPlus",
    // disabled: await postPlanningPermission({ mapId }),
    async callback() {
      try {
        const a = await Ds({
          name: "new planning",
          mapId: o,
          properties: {},
          viewpoints: [],
          hiddenObjects: []
        }), i = ao(e, a);
        t.planningInstances.add(i), n(i);
      } catch (a) {
        e.notifier.add({
          type: B.ERROR,
          title: "planning.administration.error.add",
          message: a.reason ?? a.toString(),
          timeout: 5e3
        });
      }
    }
  };
}
async function Ao(e, t) {
  t === "loading" || t === "active" ? await e.activate(!1) : await e.deactivate();
}
const Ad = H({
  name: "VcPlannerAdministration",
  components: {
    VListItemTitle: Xn,
    VTooltip: va,
    VcsListItemComponent: as,
    VcPlanningPublish: bd,
    VcPlanningShare: kd,
    VContainer: X,
    VCard: be,
    VCardText: Ft,
    VRow: le,
    VCol: pe,
    VList: Is,
    VDivider: Ss,
    VDialog: et,
    VcsButton: is,
    VcsPlanningView: yd,
    VcsSelect: ut,
    VcsTreeviewSearchbar: ma
  },
  setup() {
    const e = q("vcsApp"), t = e.plugins.getByKey(S), n = M(""), o = M(), a = ie({
      item: void 0,
      active: !1,
      type: void 0,
      open(h, _) {
        a.item = h, a.active = !0, a.type = _;
      },
      close() {
        a.item = void 0, a.active = !1, a.type = void 0;
      }
    });
    let i = "inactive", s = () => {
    };
    const r = (h) => {
      s(), o.value && Ao(o.value, i), h ? (i = h.state, h.activate().then(() => {
        o.value === h && (s = U(
          () => h.state,
          () => {
            i = h.state;
          }
        ));
      }).catch((_) => {
        e.notifier.add({
          type: B.ERROR,
          message: `Failed to activate planning: ${_.message}`
        });
      })) : i = "inactive", t.state.selectedId = h == null ? void 0 : h._id, t.state.selectedState = i, o.value = h;
    }, l = j({
      get() {
        return t.state.sorting ?? "alphaAsc";
      },
      set(h) {
        t.state.sorting = h;
      }
    }), c = Object.keys(Ln).map((h) => ({
      title: `planning.administration.sort.${h}`,
      value: h
    })), p = $d(
      e,
      t,
      r
    ), f = xd(e, t), v = (h, _ = "") => e.vueI18n.t(h.name).toLocaleLowerCase().includes(_.toLocaleLowerCase()), m = M([...t.planningInstances]), g = [
      t.planningInstances.added.addEventListener((h) => {
        const _ = m.value.findIndex(
          (w) => w._id === h._id
        );
        _ < 0 ? m.value.push(h) : m.value.splice(_, 1, h);
      }),
      t.planningInstances.removed.addEventListener((h) => {
        const _ = m.value.indexOf(h);
        _ > 0 && m.value.splice(_, 1), h === o.value && r();
      }),
      () => {
        s();
      }
    ], V = j(() => n.value ? m.value.filter((h) => v(h, n.value)).sort(Ln[l.value]) : [...m.value].sort(
      Ln[l.value]
    )), b = j(() => {
      var h;
      return (h = t.user.value) == null ? void 0 : h.mayCreate;
    });
    return Ie(() => {
      g.forEach((h) => h()), o.value && !(t.instanceEditingSession || t.commentEditingSession) && Ao(o.value, i);
    }), Ho(() => {
      var _, w;
      const { selectedState: h } = t.state;
      if (t.state.selectedId) {
        r(
          t.planningInstances.getByKey(t.state.selectedId)
        );
        const I = ((w = (_ = Ci()) == null ? void 0 : _.proxy) == null ? void 0 : w.$el).querySelector(".vcs-planning-item--active");
        I && I.scrollIntoView();
      }
      h && (i = h);
    }), {
      userMayCreate: b,
      planningAddAction: p,
      planningListAction: f,
      selected: o,
      query: n,
      dialog: a,
      filteredPlanningInstances: V,
      sortOptions: c,
      sortFunction: l,
      select(h) {
        var _;
        if (h === ((_ = o.value) == null ? void 0 : _._id))
          r();
        else {
          const w = t.planningInstances.getByKey(h);
          r(w);
        }
      }
    };
  }
}), Od = { class: "d-flex align-center justify-start" }, Ud = { class: "mx-2 my-1" };
function zd(e, t, n, o, a, i) {
  const s = y("VcsButton"), r = y("v-col"), l = y("v-row"), c = y("vcs-treeview-searchbar"), p = y("VcsSelect"), f = y("v-list-item-title"), v = y("v-tooltip"), m = y("vcs-list-item-component"), g = y("v-list"), V = y("v-divider"), b = y("VcsPlanningView"), h = y("v-card-text"), _ = y("v-card"), w = y("VcPlanningPublish"), I = y("VcPlanningShare"), C = y("v-dialog"), E = y("v-container");
  return F(), x(E, { fluid: "" }, {
    default: u(() => [
      d(l, { "no-gutters": "" }, {
        default: u(() => [
          d(r, { cols: "4" }, {
            default: u(() => [
              D("div", Od, [
                d(s, {
                  class: "d-flex pa-1",
                  small: "",
                  tooltip: e.planningAddAction.title,
                  icon: e.planningAddAction.icon,
                  onClick: t[0] || (t[0] = je((P) => e.planningAddAction.callback(P), ["stop"])),
                  disabled: !e.userMayCreate
                }, null, 8, ["tooltip", "icon", "disabled"]),
                d(s, {
                  class: "d-flex pa-1",
                  small: "",
                  tooltip: e.planningListAction.title,
                  icon: e.planningListAction.icon,
                  onClick: t[1] || (t[1] = je((P) => e.planningListAction.callback(P), ["stop"]))
                }, null, 8, ["tooltip", "icon"]),
                D(
                  "h2",
                  Ud,
                  T(e.$t("planning.administration.planningInstances")),
                  1
                  /* TEXT */
                )
              ])
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }),
      d(l, { "no-gutters": "" }, {
        default: u(() => [
          d(r, {
            cols: "4",
            class: "pr-2"
          }, {
            default: u(() => {
              var P;
              return [
                d(c, {
                  placeholder: "planning.administration.search",
                  modelValue: e.query,
                  "onUpdate:modelValue": t[2] || (t[2] = (L) => e.query = L)
                }, null, 8, ["modelValue"]),
                d(p, {
                  items: e.sortOptions,
                  modelValue: e.sortFunction,
                  "onUpdate:modelValue": t[3] || (t[3] = (L) => e.sortFunction = L)
                }, null, 8, ["items", "modelValue"]),
                d(g, {
                  nav: "",
                  class: "vcs-planning-list px-0 mt-1",
                  "item-value": "_id",
                  selected: [(P = e.selected) == null ? void 0 : P._id]
                }, {
                  default: u(() => [
                    (F(!0), Z(
                      _e,
                      null,
                      vt(e.filteredPlanningInstances, (L, $) => (F(), x(m, {
                        key: $,
                        item: L,
                        class: Kt(["px-1 vcs-planning-item", {
                          "vcs-planning-item--active": L.state !== "inactive"
                        }]),
                        "model-value": L._id,
                        onClick: (O) => e.select(L._id)
                      }, {
                        title: u(({ tooltip: O }) => {
                          var A;
                          return [
                            d(f, {
                              class: Kt(["vcs-planning-item-title", {
                                "text-primary": L._id == ((A = e.selected) == null ? void 0 : A._id)
                              }])
                            }, {
                              default: u(() => [
                                k(
                                  T(e.$st(L.name)),
                                  1
                                  /* TEXT */
                                )
                              ]),
                              _: 2
                              /* DYNAMIC */
                            }, 1032, ["class"]),
                            O ? (F(), x(
                              v,
                              {
                                key: 0,
                                activator: "parent"
                              },
                              {
                                default: u(() => [
                                  k(
                                    T(e.$st(O)),
                                    1
                                    /* TEXT */
                                  )
                                ]),
                                _: 2
                                /* DYNAMIC */
                              },
                              1024
                              /* DYNAMIC_SLOTS */
                            )) : G("v-if", !0)
                          ];
                        }),
                        append: u(() => [
                          d(s, {
                            icon: "$vcsShare",
                            tooltip: "planning.share.title",
                            disabled: !L.hasPermission("Planning.sharePlanning"),
                            onClick: je((O) => e.dialog.open(L, "share"), ["prevent", "stop"])
                          }, null, 8, ["disabled", "onClick"]),
                          d(s, {
                            icon: "mdi-earth",
                            tooltip: L.public ? "planning.publish.state" : "planning.unpublish.state",
                            active: L.public,
                            disabled: !L.hasPermission("Planning.publishPlanning"),
                            onClick: je((O) => e.dialog.open(L, "publish"), ["prevent", "stop"])
                          }, null, 8, ["tooltip", "active", "disabled", "onClick"])
                        ]),
                        _: 2
                        /* DYNAMIC */
                      }, 1032, ["item", "class", "model-value", "onClick"]))),
                      128
                      /* KEYED_FRAGMENT */
                    ))
                  ]),
                  _: 1
                  /* STABLE */
                }, 8, ["selected"])
              ];
            }),
            _: 1
            /* STABLE */
          }),
          d(V, { vertical: "" }),
          d(r, {
            cols: "8",
            class: "pl-2"
          }, {
            default: u(() => [
              e.selected && e.selected.state === "active" ? (F(), x(b, {
                key: 0,
                "planning-instance": e.selected
              }, null, 8, ["planning-instance"])) : (F(), x(_, {
                key: 1,
                flat: "",
                color: "base-lighten-4",
                class: "h-100"
              }, {
                default: u(() => [
                  d(h, null, {
                    default: u(() => [
                      k(
                        T(e.$t("planning.administration.help")),
                        1
                        /* TEXT */
                      )
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              }))
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }),
      d(C, {
        modelValue: e.dialog.active,
        "onUpdate:modelValue": t[6] || (t[6] = (P) => e.dialog.active = P),
        width: "400px"
      }, {
        default: u(() => [
          e.dialog.item && e.dialog.type === "publish" ? (F(), x(w, {
            key: 0,
            onClose: t[4] || (t[4] = (P) => e.dialog.close()),
            "planning-instance": e.dialog.item
          }, null, 8, ["planning-instance"])) : G("v-if", !0),
          e.dialog.item && e.dialog.type === "share" ? (F(), x(I, {
            key: 1,
            onClose: t[5] || (t[5] = (P) => e.dialog.close()),
            "planning-instance": e.dialog.item
          }, null, 8, ["planning-instance"])) : G("v-if", !0)
        ]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue"])
    ]),
    _: 1
    /* STABLE */
  });
}
const jd = /* @__PURE__ */ W(Ad, [["render", zd], ["__scopeId", "data-v-c60c0b8e"]]), it = "planning-administration";
function po(e) {
  return {
    id: it,
    component: jd,
    slot: se.DETACHED,
    position: {
      width: "700px",
      top: "42px",
      left: "30%"
    },
    state: {
      headerTitle: "planning.administration.title",
      headerIcon: "mdi-nature-people",
      infoUrlCallback: e.getHelpUrlCallback(
        "administration/administration.html",
        "vc-planner",
        re
      )
    }
  };
}
function Bd(e, t) {
  return e.length >= t.length;
}
const kn = /* @__PURE__ */ new Map();
function Rd(e) {
  return kn.has(e) || kn.set(e, new RegExp(e)), kn.get(e);
}
function Nd(e, t) {
  return Rd(t.regex).test(e) === (t.match !== !1);
}
function Dd(e, t) {
  const n = e.length, o = t.maxOccurrence + 1;
  if (o < 2)
    return !0;
  for (let a = 0; a <= n - o; a++) {
    let i = "", s = !0;
    for (let r = 0; r < o; r++) {
      const l = e[a + r];
      if (r === 0)
        i = l;
      else if (i !== l) {
        s = !1;
        break;
      }
    }
    if (s)
      return !1;
  }
  return !0;
}
function Hd(e, t) {
  if (t.type === "regex")
    return Nd(e, t);
  if (t.type === "min")
    return Bd(e, t);
  if (t.type === "repeat")
    return Dd(e, t);
  throw new Error(`Unknown rule type in rule: ${t.type}`);
}
function Oo(e, t) {
  const n = t.map((o) => Hd(e, o));
  return n.every((o) => o) ? !0 : n;
}
function Uo(e, t) {
  return e === t || "planning.reset.noMatch";
}
function Wd(e, t) {
  const n = [];
  e && n.push(e), t && n.push(t);
  const o = n.filter((a) => a).flatMap((a) => a.split(/(@|\s)/)).filter((a) => a.trim()).join("|");
  if (o)
    return {
      type: "regex",
      regex: `(${o})`,
      match: !1,
      label: "planning.login.passwordRules.mustNotIncludeUsername"
    };
}
const Gd = H({
  name: "PasswordInput",
  components: { VcsList: ga, VcsLabel: Fe, VcsTextField: me, VRow: le, VCol: pe },
  props: {
    password: {
      type: String,
      default: ""
    },
    username: {
      type: String,
      default: ""
    },
    email: {
      type: String,
      default: ""
    }
  },
  setup(e, { emit: t }) {
    const n = q("vcsApp"), o = n.plugins.getByKey(S), a = la(e, "password", t), i = M(""), s = j(() => {
      var f;
      const c = ((f = o.passwordValidation) == null ? void 0 : f.rules.slice()) ?? [], p = Wd(e.username, e.email);
      return p ? [...c, p] : c;
    }), r = j(() => s.value.length > 0 ? Oo(a.value, s.value) : !0);
    U([r, i], () => {
      t(
        "update:valid",
        r.value === !0 && i.value === a.value
      );
    });
    const l = j(() => {
      const c = s.value.map((p) => {
        let { label: f } = p;
        return p.type === "min" && p.label === "planning.login.passwordRules.minLength" && (f = n.vueI18n.t(p.label, {
          length: p.length
        })), {
          title: f,
          icon: "mdi-check"
        };
      });
      return Array.isArray(r.value) && r.value.forEach((p, f) => {
        p || (c[f].icon = "mdi-close");
      }), c;
    });
    return {
      match: Uo,
      nonEmpty: co,
      validationRule(c) {
        return (s.value.length > 0 ? Oo(c, s.value) : !0) === !0 ? !0 : "planning.login.passwordRules.mustBeValid";
      },
      confirmRule(c) {
        return Uo(c, a.value);
      },
      localPassword: a,
      confirmPassword: i,
      valid: r,
      passwordRuleItems: l,
      passwordRules: s,
      validationTitle: n.vueI18n.t("planning.login.passwordRules.title")
    };
  }
});
function Kd(e, t, n, o, a, i) {
  const s = y("VcsLabel"), r = y("v-col"), l = y("v-row"), c = y("VcsTextField"), p = y("vcs-list");
  return F(), Z("div", null, [
    d(l, { "no-gutters": "" }, {
      default: u(() => [
        d(r, null, {
          default: u(() => [
            d(s, {
              "html-for": "password",
              required: ""
            }, {
              default: u(() => [
                k(
                  T(e.$t("planning.login.password")),
                  1
                  /* TEXT */
                )
              ]),
              _: 1
              /* STABLE */
            })
          ]),
          _: 1
          /* STABLE */
        })
      ]),
      _: 1
      /* STABLE */
    }),
    d(l, { "no-gutters": "" }, {
      default: u(() => [
        d(c, {
          id: "password",
          type: "password",
          modelValue: e.localPassword,
          "onUpdate:modelValue": t[0] || (t[0] = (f) => e.localPassword = f),
          class: "w-100",
          rules: [e.nonEmpty, e.validationRule]
        }, null, 8, ["modelValue", "rules"])
      ]),
      _: 1
      /* STABLE */
    }),
    e.valid === !0 ? (F(), Z(
      _e,
      { key: 0 },
      [
        d(l, { "no-gutters": "" }, {
          default: u(() => [
            d(r, null, {
              default: u(() => [
                d(s, {
                  "html-for": "password",
                  required: ""
                }, {
                  default: u(() => [
                    k(
                      T(e.$t("planning.login.confirmPassword")),
                      1
                      /* TEXT */
                    )
                  ]),
                  _: 1
                  /* STABLE */
                })
              ]),
              _: 1
              /* STABLE */
            })
          ]),
          _: 1
          /* STABLE */
        }),
        d(l, { "no-gutters": "" }, {
          default: u(() => [
            d(c, {
              id: "password",
              type: "password",
              modelValue: e.confirmPassword,
              "onUpdate:modelValue": t[1] || (t[1] = (f) => e.confirmPassword = f),
              class: "w-100",
              rules: [e.confirmRule]
            }, null, 8, ["modelValue", "rules"])
          ]),
          _: 1
          /* STABLE */
        })
      ],
      64
      /* STABLE_FRAGMENT */
    )) : G("v-if", !0),
    e.passwordRules.length > 0 ? (F(), x(l, {
      key: 1,
      "no-gutters": ""
    }, {
      default: u(() => [
        d(r, null, {
          default: u(() => [
            d(p, {
              items: e.passwordRuleItems,
              title: e.validationTitle
            }, null, 8, ["items", "title"])
          ]),
          _: 1
          /* STABLE */
        })
      ]),
      _: 1
      /* STABLE */
    })) : G("v-if", !0)
  ]);
}
const gi = /* @__PURE__ */ W(Gd, [["render", Kd]]), qd = H({
  name: "VcPlannerRegistration",
  components: {
    VcsFormButton: Ve,
    PasswordInput: gi,
    VcsTextField: me,
    VcsLabel: Fe,
    VCardTitle: Lt,
    VRow: le,
    VCardText: Ft,
    VCol: pe,
    VContainer: X,
    VForm: un,
    VCard: be
  },
  setup(e, { emit: t }) {
    const n = q("vcsApp"), o = n.plugins.getByKey(S), a = M(!1), i = M(!1), s = M(""), r = M(""), l = M("");
    return {
      valid: a,
      passwordValid: i,
      email: s,
      username: r,
      password: l,
      submit: async () => {
        try {
          const { projectId: p, mapId: f } = o.config;
          await Va({
            email: s.value,
            password: no(l.value),
            projectId: p,
            mapId: f,
            profile: {
              name: r.value
            }
          }), n.notifier.add({
            type: B.SUCCESS,
            message: "planning.administration.success.registration",
            timeout: 5e3
          }), t("close");
        } catch (p) {
          ee(S).error(String(p)), n.notifier.add({
            type: B.ERROR,
            message: "planning.administration.error.registration",
            timeout: 5e3
          });
        }
      },
      nonEmpty: co,
      close() {
        t("close");
      },
      logoUrl: Ee(n, S, "plugin-assets/vcp_logo.png")
    };
  }
}), Jd = ["src"], Zd = { class: "d-flex gc-2 mt-2" };
function Yd(e, t, n, o, a, i) {
  const s = y("v-card-title"), r = y("VcsLabel"), l = y("v-col"), c = y("v-row"), p = y("VcsTextField"), f = y("password-input"), v = y("VcsFormButton"), m = y("v-card-text"), g = y("v-card"), V = y("v-form"), b = y("v-container");
  return F(), x(b, { class: "pa-0" }, {
    default: u(() => [
      d(V, {
        modelValue: e.valid,
        "onUpdate:modelValue": t[4] || (t[4] = (h) => e.valid = h),
        onSubmit: je(e.submit, ["prevent"])
      }, {
        default: u(() => [
          d(g, null, {
            default: u(() => [
              d(s, null, {
                default: u(() => [
                  D("img", {
                    src: e.logoUrl,
                    alt: "VC Planner Logo",
                    height: "32",
                    class: "px-1"
                  }, null, 8, Jd),
                  k(
                    " " + T(e.$t("planning.registration.title")),
                    1
                    /* TEXT */
                  )
                ]),
                _: 1
                /* STABLE */
              }),
              d(m, null, {
                default: u(() => [
                  d(c, { "no-gutters": "" }, {
                    default: u(() => [
                      d(l, null, {
                        default: u(() => [
                          d(r, {
                            "html-for": "email",
                            required: ""
                          }, {
                            default: u(() => [
                              k(
                                T(e.$t("planning.login.email")),
                                1
                                /* TEXT */
                              )
                            ]),
                            _: 1
                            /* STABLE */
                          })
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(c, { "no-gutters": "" }, {
                    default: u(() => [
                      d(p, {
                        id: "email",
                        type: "email",
                        modelValue: e.email,
                        "onUpdate:modelValue": t[0] || (t[0] = (h) => e.email = h),
                        class: "w-100",
                        rules: [e.nonEmpty]
                      }, null, 8, ["modelValue", "rules"])
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(c, { "no-gutters": "" }, {
                    default: u(() => [
                      d(l, null, {
                        default: u(() => [
                          d(r, {
                            "html-for": "username",
                            required: ""
                          }, {
                            default: u(() => [
                              k(
                                T(e.$t("planning.registration.username")),
                                1
                                /* TEXT */
                              )
                            ]),
                            _: 1
                            /* STABLE */
                          })
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(c, { "no-gutters": "" }, {
                    default: u(() => [
                      d(p, {
                        id: "username",
                        modelValue: e.username,
                        "onUpdate:modelValue": t[1] || (t[1] = (h) => e.username = h),
                        class: "w-100",
                        rules: [e.nonEmpty]
                      }, null, 8, ["modelValue", "rules"])
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(f, {
                    password: e.password,
                    "onUpdate:password": t[2] || (t[2] = (h) => e.password = h),
                    username: e.username,
                    email: e.email,
                    "onUpdate:valid": t[3] || (t[3] = (h) => e.passwordValid = h)
                  }, null, 8, ["password", "username", "email"]),
                  d(c, { "no-gutters": "" }, {
                    default: u(() => [
                      D("div", Zd, [
                        d(v, {
                          variant: "filled",
                          type: "submit",
                          disabled: !e.valid || !e.passwordValid
                        }, {
                          default: u(() => [
                            k(
                              T(e.$t("planning.registration.submit")),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 1
                          /* STABLE */
                        }, 8, ["disabled"]),
                        d(v, { onClick: e.close }, {
                          default: u(() => [
                            k(
                              T(e.$t("planning.administration.cancel")),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 1
                          /* STABLE */
                        }, 8, ["onClick"])
                      ])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              })
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "onSubmit"])
    ]),
    _: 1
    /* STABLE */
  });
}
const Xd = /* @__PURE__ */ W(qd, [["render", Yd]]), Qd = H({
  name: "VcPlannerLogin",
  components: {
    VContainer: X,
    VForm: un,
    VCard: be,
    VCardTitle: Lt,
    VCardText: Ft,
    VRow: le,
    VCol: pe,
    VcsLabel: Fe,
    VcsTextField: me,
    VcsCheckbox: lt,
    VcsFormButton: Ve
  },
  props: {
    title: {
      type: String,
      default: "planning.title"
    }
  },
  setup(e, { attrs: t, emit: n }) {
    var h, _;
    const o = q("vcsApp"), a = o.plugins.getByKey(S), i = (h = a.project) == null ? void 0 : h.hasMail, s = (_ = a.project) == null ? void 0 : _.selfRegister, r = M(!1), l = M(""), c = M(""), p = M(!1), f = M(!1);
    function v() {
      n("close");
    }
    async function m() {
      var w;
      await a.login({
        email: l.value,
        password: c.value,
        rememberMe: p.value,
        mapId: a.config.mapId
      }), (w = a.user.value) != null && w._id && v();
    }
    async function g() {
      await Vr(o, {
        email: l.value,
        mapId: a.config.mapId
      }), v();
    }
    function V() {
      Object.assign(
        o.windowManager.get(t["window-state"].id).state,
        {
          headerTitle: "planning.reset.title",
          headerIcon: "mdi-lock-reset"
        }
      ), f.value = !0;
    }
    function b() {
      o.windowManager.add(
        {
          state: {
            headerTitle: "planning.registration.title",
            headerIcon: "mdi-account-register"
          },
          component: Xd,
          parentId: t["window-state"].id,
          slot: se.DYNAMIC_CHILD,
          position: {
            width: 400
          }
        },
        S
      );
    }
    return {
      valid: r,
      email: l,
      password: c,
      rememberMe: p,
      resetForm: f,
      hasMail: i,
      hasRegistration: s,
      showResetForm: V,
      showRegistrationForm: b,
      async submit() {
        f.value ? await g() : await m();
      },
      close: v,
      isValidEmail: Zt,
      nonEmpty: co,
      logoUrl: Ee(o, S, "plugin-assets/vcp_logo.png")
    };
  }
}), eu = ["src"], tu = { class: "ma-2" }, nu = { class: "ma-2" }, ou = { class: "d-flex gc-2 ml-auto" };
function au(e, t, n, o, a, i) {
  const s = y("v-card-title"), r = y("VcsLabel"), l = y("v-col"), c = y("v-row"), p = y("VcsTextField"), f = y("VcsCheckbox"), v = y("VcsFormButton"), m = y("v-card-text"), g = y("v-card"), V = y("v-form"), b = y("v-container");
  return F(), x(b, { class: "pa-0" }, {
    default: u(() => [
      d(V, {
        modelValue: e.valid,
        "onUpdate:modelValue": t[5] || (t[5] = (h) => e.valid = h),
        onSubmit: je(e.submit, ["prevent"])
      }, {
        default: u(() => [
          d(g, null, {
            default: u(() => [
              d(s, null, {
                default: u(() => [
                  D("img", {
                    src: e.logoUrl,
                    alt: "VC Planner Logo",
                    height: "32",
                    class: "px-1"
                  }, null, 8, eu),
                  k(
                    " " + T(e.$t(e.title)),
                    1
                    /* TEXT */
                  )
                ]),
                _: 1
                /* STABLE */
              }),
              d(m, null, {
                default: u(() => [
                  d(c, { "no-gutters": "" }, {
                    default: u(() => [
                      d(l, null, {
                        default: u(() => [
                          d(r, {
                            "html-for": "email",
                            required: ""
                          }, {
                            default: u(() => [
                              k(
                                T(e.$t("planning.login.email")),
                                1
                                /* TEXT */
                              )
                            ]),
                            _: 1
                            /* STABLE */
                          })
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(c, { "no-gutters": "" }, {
                    default: u(() => [
                      d(p, {
                        id: "email",
                        type: "email",
                        modelValue: e.email,
                        "onUpdate:modelValue": t[0] || (t[0] = (h) => e.email = h),
                        class: "w-100",
                        placeholder: e.$t("planning.login.emailPlaceholder"),
                        rules: [e.nonEmpty]
                      }, null, 8, ["modelValue", "placeholder", "rules"])
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  e.resetForm ? G("v-if", !0) : (F(), Z(
                    _e,
                    { key: 0 },
                    [
                      d(c, { "no-gutters": "" }, {
                        default: u(() => [
                          d(l, null, {
                            default: u(() => [
                              d(r, {
                                "html-for": "password",
                                required: ""
                              }, {
                                default: u(() => [
                                  k(
                                    T(e.$t("planning.login.password")),
                                    1
                                    /* TEXT */
                                  )
                                ]),
                                _: 1
                                /* STABLE */
                              })
                            ]),
                            _: 1
                            /* STABLE */
                          })
                        ]),
                        _: 1
                        /* STABLE */
                      }),
                      d(c, { "no-gutters": "" }, {
                        default: u(() => [
                          d(p, {
                            id: "password",
                            type: "password",
                            modelValue: e.password,
                            "onUpdate:modelValue": t[1] || (t[1] = (h) => e.password = h),
                            class: "w-100",
                            placeholder: e.$t("planning.login.passwordPlaceholder"),
                            rules: [e.nonEmpty]
                          }, null, 8, ["modelValue", "placeholder", "rules"])
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  )),
                  e.resetForm ? G("v-if", !0) : (F(), x(c, {
                    key: 1,
                    "no-gutters": ""
                  }, {
                    default: u(() => [
                      d(l, null, {
                        default: u(() => [
                          d(f, {
                            modelValue: e.rememberMe,
                            "onUpdate:modelValue": t[2] || (t[2] = (h) => e.rememberMe = h),
                            label: "planning.login.rememberMe"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                        /* STABLE */
                      }),
                      e.hasMail ? (F(), Z(
                        _e,
                        { key: 0 },
                        [
                          d(l, null, {
                            default: u(() => [
                              D("div", tu, [
                                D(
                                  "a",
                                  {
                                    class: "underline",
                                    onClick: t[3] || (t[3] = (...h) => e.showResetForm && e.showResetForm(...h))
                                  },
                                  T(e.$t("planning.reset.button")),
                                  1
                                  /* TEXT */
                                )
                              ])
                            ]),
                            _: 1
                            /* STABLE */
                          }),
                          e.hasRegistration ? (F(), x(l, { key: 0 }, {
                            default: u(() => [
                              D("div", nu, [
                                D(
                                  "a",
                                  {
                                    class: "underline",
                                    onClick: t[4] || (t[4] = (...h) => e.showRegistrationForm && e.showRegistrationForm(...h))
                                  },
                                  T(e.$t("planning.registration.button")),
                                  1
                                  /* TEXT */
                                )
                              ])
                            ]),
                            _: 1
                            /* STABLE */
                          })) : G("v-if", !0)
                        ],
                        64
                        /* STABLE_FRAGMENT */
                      )) : G("v-if", !0)
                    ]),
                    _: 1
                    /* STABLE */
                  })),
                  d(c, { "no-gutters": "" }, {
                    default: u(() => [
                      D("div", ou, [
                        d(v, {
                          variant: "filled",
                          type: "submit",
                          disabled: !e.valid
                        }, {
                          default: u(() => [
                            k(
                              T(e.resetForm ? e.$t("planning.reset.submit") : e.$t("planning.login.login")),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 1
                          /* STABLE */
                        }, 8, ["disabled"]),
                        d(v, { onClick: e.close }, {
                          default: u(() => [
                            k(
                              T(e.$t("planning.administration.cancel")),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 1
                          /* STABLE */
                        }, 8, ["onClick"])
                      ])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              })
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "onSubmit"])
    ]),
    _: 1
    /* STABLE */
  });
}
const iu = /* @__PURE__ */ W(Qd, [["render", au], ["__scopeId", "data-v-15ff77d2"]]), su = H({
  name: "VcPlannerLogout",
  components: {
    VcsActionList: ss
  },
  setup(e, { emit: t }) {
    var i, s;
    const o = q("vcsApp").plugins.getByKey(S), a = ie({
      name: `Logout ${(s = (i = o.user.value) == null ? void 0 : i.profile) == null ? void 0 : s.name}`,
      icon: "$vcsLogout",
      disabled: o.isEditing.value,
      async callback() {
        await o.logout(), t("close");
      }
    });
    return U(
      () => o.isEditing.value,
      () => {
        a.disabled = o.isEditing.value;
      }
    ), {
      logoutAction: a
    };
  }
});
function ru(e, t, n, o, a, i) {
  const s = y("VcsActionList");
  return F(), x(s, {
    actions: [e.logoutAction],
    "tooltip-position": "left",
    "show-icon": !0
  }, null, 8, ["actions"]);
}
const lu = /* @__PURE__ */ W(su, [["render", ru]]), fi = "planning-login";
function mo(e) {
  return {
    id: fi,
    component: iu,
    slot: se.DETACHED,
    position: {
      width: 400,
      top: "25%",
      left: "30%"
    },
    state: {
      headerTitle: "planning.login.title",
      headerIcon: "mdi-login",
      infoUrlCallback: e.getHelpUrlCallback(
        "index.html#id_planner_login_logout",
        "vc-planner",
        re
      )
    }
  };
}
function cu(e) {
  const t = mo(e), n = "login-button", { action: o, destroy: a } = Qe(
    {
      name: "planning.login.title",
      icon: "mdi-login"
    },
    t,
    e.windowManager,
    S
  );
  return e.navbarManager.add({ id: n, action: o }, S, cn.MENU), () => {
    a(), e.navbarManager.remove(n);
  };
}
function du(e, t) {
  var i, s;
  const n = "logout-button", { action: o, destroy: a } = rs(
    {
      name: "planning.logout.title",
      title: (s = (i = t.user.value) == null ? void 0 : i.profile) == null ? void 0 : s.name,
      icon: "mdi-account"
    },
    {
      component: lu,
      position: {
        width: 200
      }
    },
    e,
    S
  );
  return e.navbarManager.add({ id: n, action: o }, S, cn.PROJECT), () => {
    a(), e.navbarManager.remove(n);
  };
}
let ht = null, yt = null;
function zo() {
  ht && (ht(), ht = null), yt && (yt(), yt = null);
}
function Nn(e) {
  [
    it,
    Y,
    fi,
    Ke,
    ze,
    ot
  ].forEach((t) => {
    e.windowManager.has(t) && e.windowManager.remove(t);
  });
}
function uu(e) {
  const t = mo(e), { action: n, destroy: o } = Qe(
    {
      name: "planning.title",
      title: "planning.title",
      icon: "mdi-nature-people"
    },
    t,
    e.windowManager,
    S
  );
  return e.navbarManager.add(
    { id: "planning-button", action: n },
    S,
    cn.TOOL
  ), () => {
    e.navbarManager.has("planning-button") && e.navbarManager.remove("planning-button"), o();
  };
}
function pu(e, t, n) {
  const o = po(e), a = ie({
    name: "planning.title",
    title: "planning.title",
    icon: "mdi-nature-people",
    active: !1,
    background: !1,
    hasUpdate: (t.isEditing.value && t.instanceEditingSession.hasUpdate.value) ?? !1,
    disabled: !1,
    callback() {
      if (this.active)
        if (this.background) {
          if (t.instanceEditingSession) {
            const l = pi(
              e,
              t.instanceEditingSession
            );
            e.windowManager.add(l, S);
            return;
          }
          if (t.commentEditingSession) {
            e.windowManager.add(
              ui(e, t.commentEditingSession),
              S
            );
            return;
          }
          e.windowManager.add(o, S);
        } else
          Nn(e);
      else
        e.windowManager.add(o, S);
    }
  }), i = [
    e.windowManager.removed.addEventListener(({ id: l }) => {
      (l === Y || l === Ke) && (a.active = !0, a.background = !0), l === it && (a.active = !1, a.background = !1);
    }),
    e.windowManager.added.addEventListener(({ id: l }) => {
      (l === it || l === Y || l === Ke) && (a.active = !0, a.background = !1);
    })
  ];
  let s = () => {
  };
  const r = U(
    () => t.isEditing.value,
    () => {
      var l;
      a.hasUpdate = ((l = t.instanceEditingSession) == null ? void 0 : l.hasUpdate.value) ?? !1, s(), t.instanceEditingSession && (s = U(
        t.instanceEditingSession.hasUpdate,
        () => {
          var c;
          a.hasUpdate = ((c = t.instanceEditingSession) == null ? void 0 : c.hasUpdate.value) ?? !1;
        }
      ));
    }
  );
  return e.navbarManager.add(
    { id: "planning-button", action: a },
    S,
    cn.TOOL
  ), n && e.windowManager.add(o, S), () => {
    e.navbarManager.has("planning-button") && e.navbarManager.remove("planning-button"), i.forEach((l) => l()), r(), s();
  };
}
function mu(e, t) {
  const n = (a) => {
    zo(), t.user.value ? (ht = pu(
      e,
      t,
      !a
    ), yt = du(e, t)) : (ht = uu(e), yt = cu(e));
  }, o = U(t.user, () => n());
  return n(!0), () => {
    o(), zo();
  };
}
function gu(e) {
  const { toolboxManager: t } = e, n = (a) => {
    a.id === "featureInfo" && (a.toolboxNames.includes(nn) || a.toolboxNames.push(nn), a.toolboxNames.includes(ke) || a.toolboxNames.push(ke));
  }, o = t.get("featureInfo");
  return o && n(o), t.added.addEventListener(n);
}
class fu extends ls {
  constructor(n, o) {
    super(n, o);
    ae(this, "_instance");
    ae(this, "_stateWatcher");
    this._instance = n.instance, this.clickable = !0, this._setState(), this._stateWatcher = U(
      () => this._instance.state,
      () => {
        this._setState();
      }
    );
  }
  _setState() {
    this._instance.state === "active" ? this.state = Sn.ACTIVE : this._instance.state === "inactive" ? this.state = Sn.INACTIVE : this.state = Sn.LOADING;
  }
  async clicked() {
    await super.clicked(), this._instance.state === "inactive" ? await this._instance.activate() : await this._instance.deactivate();
  }
  destroy() {
    this._stateWatcher(), super.destroy();
  }
}
function hu(e, t) {
  const n = /* @__PURE__ */ new Map(), o = new cs(
    {
      name: "planning",
      title: "planning.contentTree.title",
      weight: t.config.contentTreeWeight
    },
    e
  );
  wt(o), e.contentTree.add(o);
  const a = (s) => {
    const r = `planning.${s._id}`, l = new fu(
      {
        name: r,
        title: s.name,
        instance: s
      },
      e
    );
    wt(l);
    const c = U(
      () => s.name,
      () => {
        l.title = s.name;
      }
    );
    e.contentTree.add(l);
    const p = U(
      () => t.isEditing.value,
      () => {
        var f, v;
        l.disabled = ((f = t.instanceEditingSession) == null ? void 0 : f.planningInstance._id) === s._id || ((v = t.commentEditingSession) == null ? void 0 : v.planningInstance._id) === s._id;
      }
    );
    n.set(s._id, {
      item: l,
      destroy() {
        e.contentTree.remove(l), l.destroy(), c(), p();
      }
    });
  }, i = [
    t.planningInstances.added.addEventListener(a),
    t.planningInstances.removed.addEventListener((s) => {
      var r;
      (r = n.get(s._id)) == null || r.destroy(), n.delete(s._id);
    })
    // TODO listen to session changes and disable accordingly.
  ];
  return [...t.planningInstances].forEach(a), () => {
    i.forEach((s) => {
      s();
    }), n.forEach(({ destroy: s }) => {
      s();
    }), n.clear(), e.contentTree.remove(o), o.destroy();
  };
}
const yu = H({
  name: "CommentsBalloonComponent",
  props: {
    featureId: {
      type: String,
      required: !0
    },
    attributes: {
      type: Object,
      required: !0
    },
    tags: {
      type: Object,
      default: void 0
    },
    position: {
      type: Array,
      default: null
    }
  },
  components: {
    VCol: pe,
    VRow: le,
    VContainer: X,
    VIcon: Cs,
    BalloonComponent: ds
  },
  setup() {
    const t = q("vcsApp").plugins.getByKey(S);
    return {
      formatDate: io,
      getUserName: (n) => t.getUserName(n),
      getIcon(n) {
        return n === "warning" ? "mdi-comment-alert" : n === "success" ? "mdi-comment-check" : n === "info" ? "mdi-comment-quote" : "mdi-comment";
      },
      getColor(n) {
        return n === "warning" ? "error" : n === "success" ? "success" : n === "info" ? "info" : "grey";
      }
    };
  }
}), vu = { class: "pl-1 pr-2" }, _u = /* @__PURE__ */ D(
  "hr",
  null,
  null,
  -1
  /* HOISTED */
);
function wu(e, t, n, o, a, i) {
  const s = y("v-icon"), r = y("v-col"), l = y("v-row"), c = y("v-container"), p = y("BalloonComponent");
  return F(), x(p, Ue({ ...e.$attrs }, {
    "feature-id": e.featureId,
    position: e.position,
    attributes: e.attributes,
    "balloon-title": e.attributes.title,
    "balloon-subtitle": ""
  }), {
    prepend: u(() => [
      D("div", vu, [
        d(s, {
          color: e.getColor(e.attributes.commentType)
        }, {
          default: u(() => [
            k(
              T(e.getIcon(e.attributes.commentType)),
              1
              /* TEXT */
            )
          ]),
          _: 1
          /* STABLE */
        }, 8, ["color"])
      ])
    ]),
    default: u(() => [
      d(c, {
        fluid: "",
        class: "px-2"
      }, {
        default: u(() => [
          d(l, {
            "no-gutters": "",
            class: "mb-2"
          }, {
            default: u(() => [
              d(r, null, {
                default: u(() => [
                  k(
                    T(e.attributes.description),
                    1
                    /* TEXT */
                  )
                ]),
                _: 1
                /* STABLE */
              })
            ]),
            _: 1
            /* STABLE */
          }),
          _u,
          d(l, {
            "no-gutters": "",
            class: "mt-2"
          }, {
            default: u(() => [
              d(r, null, {
                default: u(() => [
                  D("small", null, [
                    e.attributes.editedOn ? (F(), Z(
                      _e,
                      { key: 0 },
                      [
                        D(
                          "i",
                          null,
                          T(e.$t("planning.editor.comments.edited")),
                          1
                          /* TEXT */
                        ),
                        k(
                          " " + T(e.attributes.editedBy ? e.getUserName(e.attributes.editedBy) : "-") + ": " + T(e.formatDate(e.attributes.editedOn, e.$i18n.locale)),
                          1
                          /* TEXT */
                        )
                      ],
                      64
                      /* STABLE_FRAGMENT */
                    )) : (F(), Z(
                      _e,
                      { key: 1 },
                      [
                        k(
                          T(e.attributes.createdBy ? e.getUserName(e.attributes.createdBy) : "-") + ": " + T(e.formatDate(e.attributes.createdOn ?? "", e.$i18n.locale)),
                          1
                          /* TEXT */
                        )
                      ],
                      64
                      /* STABLE_FRAGMENT */
                    ))
                  ])
                ]),
                _: 1
                /* STABLE */
              })
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      })
    ]),
    _: 1
    /* STABLE */
  }, 16, ["feature-id", "position", "attributes", "balloon-title"]);
}
const bu = /* @__PURE__ */ W(yu, [["render", wu]]);
class jo extends us {
  static get className() {
    return "PlanningCommentsBalloon";
  }
  constructor(t) {
    super(
      t,
      bu
    );
  }
}
function Bo(e, t, n) {
  const o = new URL(n || window.location.href), a = new URL(e, o), i = new URL(t, a);
  return n && i.host === a.host && a.host === o.host ? i.pathname.substring(o.pathname.length) : i.toString();
}
function nt(e, t) {
  let n;
  if (typeof e.title == "string")
    ({ title: n } = e);
  else {
    const o = mn();
    Object.entries(e.title).forEach(([a, i]) => {
      t.vueI18n.mergeLocaleMessage(a, { [o]: i });
    }), n = o;
  }
  return /^i18n_planning_objectLibrary_/.test(n) && (n = n.replace(
    /^i18n_planning_objectLibrary_/,
    "planning.objectLibrary."
  )), e.title = n, e;
}
async function Vu(e, t, n) {
  const { url: o } = e;
  if (o) {
    const a = new URL(t, window.location.href).toString(), i = a ? new URL(o, a).toString() : o;
    let s;
    try {
      return s = await (await fetch(
        new URL(o, a || window.location.href).toString()
      )).json(), s.title = e.title ?? s.title, s.startClosed = e.startClosed ?? s.startClosed, s.baseUrl = t, s.items.forEach((l) => {
        l.predefinedObjects.forEach(
          (c) => {
            c.properties && c.properties.olcs_modelUrl && (c.properties.olcs_modelUrl = Bo(
              o,
              c.properties.olcs_modelUrl,
              a || window.location.href
              // we always want relative model URLs so they are more flexible when persisted
            )), c.icon && (c.icon = Bo(i, c.icon)), nt(c, n);
          }
        ), nt(l, n);
      }), nt(s, n);
    } catch {
      return ee(S).error(`Failed to load catalog ${o}`), null;
    }
  } else {
    const a = {
      title: e.title,
      startClosed: e.startClosed,
      copyright: e.copyright,
      items: e.items.map((i) => {
        const s = {
          title: i.title,
          startClosed: i.startClosed,
          predefinedObjects: i.predefinedObjects.map(
            (r) => nt(r, n)
          )
        };
        return nt(s, n);
      }),
      baseUrl: t
    };
    return nt(a, n);
  }
}
async function Iu(e, t, n) {
  return (await Promise.all(e.map((o) => Vu(o, t, n)))).filter((o) => !!o);
}
function Su(e, t, n = 2) {
  const o = e.length;
  let a = Cu(e, 0, o, n, !0);
  const i = [];
  if (!a || a.next === a.prev) return i;
  let s, r, l;
  if (e.length > 80 * n) {
    s = 1 / 0, r = 1 / 0;
    let c = -1 / 0, p = -1 / 0;
    for (let f = n; f < o; f += n) {
      const v = e[f], m = e[f + 1];
      v < s && (s = v), m < r && (r = m), v > c && (c = v), m > p && (p = m);
    }
    l = Math.max(c - s, p - r), l = l !== 0 ? 32767 / l : 0;
  }
  return It(a, i, n, s, r, l, 0), i;
}
function Cu(e, t, n, o, a) {
  let i;
  if (a === Ou(e, t, n, o) > 0)
    for (let s = t; s < n; s += o) i = Ro(s / o | 0, e[s], e[s + 1], i);
  else
    for (let s = n - o; s >= t; s -= o) i = Ro(s / o | 0, e[s], e[s + 1], i);
  return i && bn(i, i.next) && (St(i), i = i.next), i;
}
function Vt(e, t) {
  if (!e) return e;
  t || (t = e);
  let n = e, o;
  do
    if (o = !1, !n.steiner && (bn(n, n.next) || oe(n.prev, n, n.next) === 0)) {
      if (St(n), n = t = n.prev, n === n.next) break;
      o = !0;
    } else
      n = n.next;
  while (o || n !== t);
  return t;
}
function It(e, t, n, o, a, i, s) {
  if (!e) return;
  !s && i && Tu(e, o, a, i);
  let r = e;
  for (; e.prev !== e.next; ) {
    const l = e.prev, c = e.next;
    if (i ? Pu(e, o, a, i) : Eu(e)) {
      t.push(l.i, e.i, c.i), St(e), e = c.next, r = c.next;
      continue;
    }
    if (e = c, e === r) {
      s ? s === 1 ? (e = Lu(Vt(e), t), It(e, t, n, o, a, i, 2)) : s === 2 && Fu(e, t, n, o, a, i) : It(Vt(e), t, n, o, a, i, 1);
      break;
    }
  }
}
function Eu(e) {
  const t = e.prev, n = e, o = e.next;
  if (oe(t, n, o) >= 0) return !1;
  const a = t.x, i = n.x, s = o.x, r = t.y, l = n.y, c = o.y, p = a < i ? a < s ? a : s : i < s ? i : s, f = r < l ? r < c ? r : c : l < c ? l : c, v = a > i ? a > s ? a : s : i > s ? i : s, m = r > l ? r > c ? r : c : l > c ? l : c;
  let g = o.next;
  for (; g !== t; ) {
    if (g.x >= p && g.x <= v && g.y >= f && g.y <= m && gt(a, r, i, l, s, c, g.x, g.y) && oe(g.prev, g, g.next) >= 0) return !1;
    g = g.next;
  }
  return !0;
}
function Pu(e, t, n, o) {
  const a = e.prev, i = e, s = e.next;
  if (oe(a, i, s) >= 0) return !1;
  const r = a.x, l = i.x, c = s.x, p = a.y, f = i.y, v = s.y, m = r < l ? r < c ? r : c : l < c ? l : c, g = p < f ? p < v ? p : v : f < v ? f : v, V = r > l ? r > c ? r : c : l > c ? l : c, b = p > f ? p > v ? p : v : f > v ? f : v, h = Dn(m, g, t, n, o), _ = Dn(V, b, t, n, o);
  let w = e.prevZ, I = e.nextZ;
  for (; w && w.z >= h && I && I.z <= _; ) {
    if (w.x >= m && w.x <= V && w.y >= g && w.y <= b && w !== a && w !== s && gt(r, p, l, f, c, v, w.x, w.y) && oe(w.prev, w, w.next) >= 0 || (w = w.prevZ, I.x >= m && I.x <= V && I.y >= g && I.y <= b && I !== a && I !== s && gt(r, p, l, f, c, v, I.x, I.y) && oe(I.prev, I, I.next) >= 0)) return !1;
    I = I.nextZ;
  }
  for (; w && w.z >= h; ) {
    if (w.x >= m && w.x <= V && w.y >= g && w.y <= b && w !== a && w !== s && gt(r, p, l, f, c, v, w.x, w.y) && oe(w.prev, w, w.next) >= 0) return !1;
    w = w.prevZ;
  }
  for (; I && I.z <= _; ) {
    if (I.x >= m && I.x <= V && I.y >= g && I.y <= b && I !== a && I !== s && gt(r, p, l, f, c, v, I.x, I.y) && oe(I.prev, I, I.next) >= 0) return !1;
    I = I.nextZ;
  }
  return !0;
}
function Lu(e, t) {
  let n = e;
  do {
    const o = n.prev, a = n.next.next;
    !bn(o, a) && hi(o, n, n.next, a) && on(o, a) && on(a, o) && (t.push(o.i, n.i, a.i), St(n), St(n.next), n = e = a), n = n.next;
  } while (n !== e);
  return Vt(n);
}
function Fu(e, t, n, o, a, i) {
  let s = e;
  do {
    let r = s.next.next;
    for (; r !== s.prev; ) {
      if (s.i !== r.i && ku(s, r)) {
        let l = Au(s, r);
        s = Vt(s, s.next), l = Vt(l, l.next), It(s, t, n, o, a, i, 0), It(l, t, n, o, a, i, 0);
        return;
      }
      r = r.next;
    }
    s = s.next;
  } while (s !== e);
}
function Tu(e, t, n, o) {
  let a = e;
  do
    a.z === 0 && (a.z = Dn(a.x, a.y, t, n, o)), a.prevZ = a.prev, a.nextZ = a.next, a = a.next;
  while (a !== e);
  a.prevZ.nextZ = null, a.prevZ = null, Mu(a);
}
function Mu(e) {
  let t, n = 1;
  do {
    let o = e, a;
    e = null;
    let i = null;
    for (t = 0; o; ) {
      t++;
      let s = o, r = 0;
      for (let c = 0; c < n && (r++, s = s.nextZ, !!s); c++)
        ;
      let l = n;
      for (; r > 0 || l > 0 && s; )
        r !== 0 && (l === 0 || !s || o.z <= s.z) ? (a = o, o = o.nextZ, r--) : (a = s, s = s.nextZ, l--), i ? i.nextZ = a : e = a, a.prevZ = i, i = a;
      o = s;
    }
    i.nextZ = null, n *= 2;
  } while (t > 1);
  return e;
}
function Dn(e, t, n, o, a) {
  return e = (e - n) * a | 0, t = (t - o) * a | 0, e = (e | e << 8) & 16711935, e = (e | e << 4) & 252645135, e = (e | e << 2) & 858993459, e = (e | e << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, e | t << 1;
}
function gt(e, t, n, o, a, i, s, r) {
  return (a - s) * (t - r) >= (e - s) * (i - r) && (e - s) * (o - r) >= (n - s) * (t - r) && (n - s) * (i - r) >= (a - s) * (o - r);
}
function ku(e, t) {
  return e.next.i !== t.i && e.prev.i !== t.i && !xu(e, t) && // dones't intersect other edges
  (on(e, t) && on(t, e) && $u(e, t) && // locally visible
  (oe(e.prev, e, t.prev) || oe(e, t.prev, t)) || // does not create opposite-facing sectors
  bn(e, t) && oe(e.prev, e, e.next) > 0 && oe(t.prev, t, t.next) > 0);
}
function oe(e, t, n) {
  return (t.y - e.y) * (n.x - t.x) - (t.x - e.x) * (n.y - t.y);
}
function bn(e, t) {
  return e.x === t.x && e.y === t.y;
}
function hi(e, t, n, o) {
  const a = Bt(oe(e, t, n)), i = Bt(oe(e, t, o)), s = Bt(oe(n, o, e)), r = Bt(oe(n, o, t));
  return !!(a !== i && s !== r || a === 0 && jt(e, n, t) || i === 0 && jt(e, o, t) || s === 0 && jt(n, e, o) || r === 0 && jt(n, t, o));
}
function jt(e, t, n) {
  return t.x <= Math.max(e.x, n.x) && t.x >= Math.min(e.x, n.x) && t.y <= Math.max(e.y, n.y) && t.y >= Math.min(e.y, n.y);
}
function Bt(e) {
  return e > 0 ? 1 : e < 0 ? -1 : 0;
}
function xu(e, t) {
  let n = e;
  do {
    if (n.i !== e.i && n.next.i !== e.i && n.i !== t.i && n.next.i !== t.i && hi(n, n.next, e, t)) return !0;
    n = n.next;
  } while (n !== e);
  return !1;
}
function on(e, t) {
  return oe(e.prev, e, e.next) < 0 ? oe(e, t, e.next) >= 0 && oe(e, e.prev, t) >= 0 : oe(e, t, e.prev) < 0 || oe(e, e.next, t) < 0;
}
function $u(e, t) {
  let n = e, o = !1;
  const a = (e.x + t.x) / 2, i = (e.y + t.y) / 2;
  do
    n.y > i != n.next.y > i && n.next.y !== n.y && a < (n.next.x - n.x) * (i - n.y) / (n.next.y - n.y) + n.x && (o = !o), n = n.next;
  while (n !== e);
  return o;
}
function Au(e, t) {
  const n = Hn(e.i, e.x, e.y), o = Hn(t.i, t.x, t.y), a = e.next, i = t.prev;
  return e.next = t, t.prev = e, n.next = a, a.prev = n, o.next = n, n.prev = o, i.next = o, o.prev = i, o;
}
function Ro(e, t, n, o) {
  const a = Hn(e, t, n);
  return o ? (a.next = o.next, a.prev = o, o.next.prev = a, o.next = a) : (a.prev = a, a.next = a), a;
}
function St(e) {
  e.next.prev = e.prev, e.prev.next = e.next, e.prevZ && (e.prevZ.nextZ = e.nextZ), e.nextZ && (e.nextZ.prevZ = e.prevZ);
}
function Hn(e, t, n) {
  return {
    i: e,
    // vertex index in coordinates array
    x: t,
    y: n,
    // vertex coordinates
    prev: null,
    // previous and next vertex nodes in a polygon ring
    next: null,
    z: 0,
    // z-order curve value
    prevZ: null,
    // previous and next nodes in z-order
    nextZ: null,
    steiner: !1
    // indicates whether this is a steiner point
  };
}
function Ou(e, t, n, o) {
  let a = 0;
  for (let i = t, s = n - o; i < n; i += o)
    a += (e[s] - e[i]) * (e[i + 1] + e[s + 1]), s = i;
  return a;
}
const Uu = `struct ProjectionPlane {
    vec3 origin;
    vec3 s_axis;
    vec3 t_axis;
    vec3 u_axis;
    vec3 oy3z;
    float z;
    vec3 plane_bce;
    vec3 plane_mno;
};

struct OBB {
    vec3 center;
    vec3 half_size;
    vec3 x_axis;
    vec3 y_axis;
    vec3 z_axis;
};

struct Triangle {
    vec3 p0;
    vec3 p1;
    vec3 p2;
};

ProjectionPlane read_projection(int index)
{
    vec3 origin = texelFetch(u_planes, ivec2(0, index), 0).xyz;
    vec3 s_axis = texelFetch(u_planes, ivec2(1, index), 0).xyz;
    vec3 t_axis = texelFetch(u_planes, ivec2(2, index), 0).xyz;
    vec3 u_axis = texelFetch(u_planes, ivec2(3, index), 0).xyz;
    vec3 oy3z = texelFetch(u_planes, ivec2(4, index), 0).xyz;
    float z = texelFetch(u_planes, ivec2(5, index), 0).z;
    vec3 plane_bce = texelFetch(u_planes, ivec2(6, index), 0).xyz;
    vec3 plane_mno = texelFetch(u_planes, ivec2(7, index), 0).xyz;

    return ProjectionPlane(
        origin,
        s_axis,
        t_axis,
        u_axis,
        oy3z,
        z,
        plane_bce,
        plane_mno
    );
}

OBB read_obb(int index)
{
    vec3 center = texelFetch(u_polygonOBBs, ivec2(0, index), 0).xyz;
    vec3 half_size = texelFetch(u_polygonOBBs, ivec2(1, index), 0).xyz;
    vec3 x_axis = texelFetch(u_polygonOBBs, ivec2(2, index), 0).xyz;
    vec3 y_axis = texelFetch(u_polygonOBBs, ivec2(3, index), 0).xyz;
    vec3 z_axis = texelFetch(u_polygonOBBs, ivec2(4, index), 0).xyz;

    return OBB(center, half_size, x_axis, y_axis, z_axis);
}

Triangle read_triangle(int index)
{
    vec3 p0 = texelFetch(u_triangles, ivec2(0, index), 0).xyz;
    vec3 p1 = texelFetch(u_triangles, ivec2(1, index), 0).xyz;
    vec3 p2 = texelFetch(u_triangles, ivec2(2, index), 0).xyz;

    return Triangle(p0, p1, p2);
}

ivec2 read_offset(int index)
{
    return ivec2(texelFetch(u_polygonTriangleOffset, ivec2(0, index), 0).xy);
}

bool inside_obb(vec3 p, OBB obb)
{
    vec3 v = p - obb.center;
    float d_x = abs(dot(obb.x_axis, v));
    float d_y = abs(dot(obb.y_axis, v));
    float d_z = abs(dot(obb.z_axis, v));

    return d_x <= obb.half_size.x &&
        d_y <= obb.half_size.y &&
        d_z <= obb.half_size.z;
}

bool inside_triangle(vec2 p, Triangle triangle)
{
    vec3 p0 = triangle.p0;
    vec3 p1 = triangle.p1;
    vec3 p2 = triangle.p2;

    float area = 0.5 * (-p1.y * p2.x + p0.y * (-p1.x + p2.x) + p0.x * (p1.y - p2.y) + p1.x*p2.y);
    float s = 1.0 / (2.0 * area) * (p0.y * p2.x - p0.x * p2.y + (p2.y - p0.y) * p.x + (p0.x - p2.x) * p.y);
    float t = 1.0 / (2.0 * area) * (p0.x * p1.y - p0.y * p1.x + (p0.y - p1.y) * p.x + (p1.x - p0.x) * p.y);
    return (0.0 <=s && s <= 1.0 && 0.0 <= t && t <= 1.0 && s + t <= 1.0);
}

vec3 plane_project(vec3 ecef_point, ProjectionPlane plane)
{
    float uu =
    (
        plane.plane_mno.x + ecef_point.x * plane.plane_bce.x + plane.s_axis.x *
        (
            ecef_point.y * plane.t_axis.z - plane.oy3z.x + (plane.origin.z - ecef_point.z) * plane.t_axis.y
        ) +
        (
            -ecef_point.y * plane.s_axis.z + plane.oy3z.z + (ecef_point.z - plane.origin.z) *plane.s_axis.y
        ) * plane.t_axis.x
    ) / plane.z;
    float tt =
    -(
        plane.plane_mno.y + ecef_point.x * plane.plane_bce.z + plane.s_axis.x *
        (
            ecef_point.y * plane.u_axis.z - plane.oy3z.y + (plane.origin.z - ecef_point.z) * plane.u_axis.y
        ) +
        (
         -ecef_point.y * plane.s_axis.z + plane.oy3z.z + (ecef_point.z - plane.origin.z) * plane.s_axis.y
        ) * plane.u_axis.x
    ) / plane.z;
    float ss =
    (
        plane.plane_mno.z + ecef_point.x * plane.plane_bce.y + plane.t_axis.x *
        (
            ecef_point.y * plane.u_axis.z - plane.oy3z.y + (plane.origin.z - ecef_point.z) * plane.u_axis.y
        ) +
        (
            -ecef_point.y * plane.t_axis.z + plane.oy3z.x + (ecef_point.z - plane.origin.z) * plane.t_axis.y
        ) * plane.u_axis.x
    ) / plane.z;
    return vec3(ss,tt,uu);
}

vec3 reverse_project(vec3 coordinate, ProjectionPlane plane)
{
    float x = plane.origin.x + coordinate.x * plane.s_axis.x + coordinate.y * plane.t_axis.x + coordinate.z * plane.u_axis.x;
    float y = plane.origin.y + coordinate.x * plane.s_axis.y + coordinate.y * plane.t_axis.y + coordinate.z * plane.u_axis.y;
    float z = plane.origin.z + coordinate.x * plane.s_axis.z + coordinate.y * plane.t_axis.z + coordinate.z * plane.u_axis.z;
    return vec3(x, y, z);
}

void vertexMain(VertexInput vsInput, inout czm_modelVertexOutput vsOutput)
{
    vec3 position_wc = vec3(czm_model * vec4(vsInput.attributes.positionMC, 1.0));
    v_position_wc = position_wc;


    for (int polygon_index = 0; polygon_index < u_discardOffset; polygon_index++)
    {
        OBB obb = read_obb(polygon_index);
        bool found = false;
        if (inside_obb(v_position_wc, obb))
        {
            ProjectionPlane plane = read_projection(polygon_index);
            ivec2 offset = read_offset(polygon_index);
            vec3 position_plane = plane_project(v_position_wc, plane);
            for (int triangle_index = offset.x; triangle_index < offset.y; triangle_index++)
            {
                Triangle triangle = read_triangle(triangle_index);
                if (inside_triangle(position_plane.xy, triangle))
                {
                    vec3 new_position = vec3(position_plane.x, position_plane.y, 0.0);
                    vec3 new_position_wc = reverse_project(new_position, plane);
                    vsOutput.positionMC = (czm_inverseModel * vec4(new_position_wc, 1.0)).xyz;
                    found = true;
                    break;
                }
            }
        }
        if (found) {
            break;
        }
    }
}
`, zu = `struct ProjectionPlane {
    vec3 origin;
    vec3 s_axis;
    vec3 t_axis;
    vec3 u_axis;
    vec3 oy3z;
    float z;
    vec3 plane_bce;
    vec3 plane_mno;
};

struct OBB {
    vec3 center;
    vec3 half_size;
    vec3 x_axis;
    vec3 y_axis;
    vec3 z_axis;
};

struct Triangle {
    vec3 p0;
    vec3 p1;
    vec3 p2;
};

ProjectionPlane read_projection(int index)
{
    vec3 origin = texelFetch(u_planes, ivec2(0, index), 0).xyz;
    vec3 s_axis = texelFetch(u_planes, ivec2(1, index), 0).xyz;
    vec3 t_axis = texelFetch(u_planes, ivec2(2, index), 0).xyz;
    vec3 u_axis = texelFetch(u_planes, ivec2(3, index), 0).xyz;
    vec3 oy3z = texelFetch(u_planes, ivec2(4, index), 0).xyz;
    float z = texelFetch(u_planes, ivec2(5, index), 0).z;
    vec3 plane_bce = texelFetch(u_planes, ivec2(6, index), 0).xyz;
    vec3 plane_mno = texelFetch(u_planes, ivec2(7, index), 0).xyz;

    return ProjectionPlane(
        origin,
        s_axis,
        t_axis,
        u_axis,
        oy3z,
        z,
        plane_bce,
        plane_mno
    );
}

OBB read_obb(int index)
{
    vec3 center = texelFetch(u_polygonOBBs, ivec2(0, index), 0).xyz;
    vec3 half_size = texelFetch(u_polygonOBBs, ivec2(1, index), 0).xyz;
    vec3 x_axis = texelFetch(u_polygonOBBs, ivec2(2, index), 0).xyz;
    vec3 y_axis = texelFetch(u_polygonOBBs, ivec2(3, index), 0).xyz;
    vec3 z_axis = texelFetch(u_polygonOBBs, ivec2(4, index), 0).xyz;

    return OBB(center, half_size, x_axis, y_axis, z_axis);
}

Triangle read_triangle(int index)
{
    vec3 p0 = texelFetch(u_triangles, ivec2(0, index), 0).xyz;
    vec3 p1 = texelFetch(u_triangles, ivec2(1, index), 0).xyz;
    vec3 p2 = texelFetch(u_triangles, ivec2(2, index), 0).xyz;

    return Triangle(p0, p1, p2);
}

ivec2 read_offset(int index)
{
    return ivec2(texelFetch(u_polygonTriangleOffset, ivec2(0, index), 0).xy);
}

bool inside_obb(vec3 p, OBB obb)
{
    vec3 v = p - obb.center;
    float d_x = abs(dot(obb.x_axis, v));
    float d_y = abs(dot(obb.y_axis, v));
    float d_z = abs(dot(obb.z_axis, v));

    return d_x <= obb.half_size.x &&
        d_y <= obb.half_size.y &&
        d_z <= obb.half_size.z;
}

bool inside_triangle(vec2 p, Triangle triangle)
{
    vec3 p0 = triangle.p0;
    vec3 p1 = triangle.p1;
    vec3 p2 = triangle.p2;

    float area = 0.5 * (-p1.y * p2.x + p0.y * (-p1.x + p2.x) + p0.x * (p1.y - p2.y) + p1.x*p2.y);
    float s = 1.0 / (2.0 * area) * (p0.y * p2.x - p0.x * p2.y + (p2.y - p0.y) * p.x + (p0.x - p2.x) * p.y);
    float t = 1.0 / (2.0 * area) * (p0.x * p1.y - p0.y * p1.x + (p0.y - p1.y) * p.x + (p1.x - p0.x) * p.y);
    return (0.0 <=s && s <= 1.0 && 0.0 <= t && t <= 1.0 && s + t <= 1.0);
}

vec3 plane_project(vec3 ecef_point, ProjectionPlane plane)
{
    float uu =
    (
    plane.plane_mno.x + ecef_point.x * plane.plane_bce.x + plane.s_axis.x *
    (
    ecef_point.y * plane.t_axis.z - plane.oy3z.x + (plane.origin.z - ecef_point.z) * plane.t_axis.y
    ) +
    (
    -ecef_point.y * plane.s_axis.z + plane.oy3z.z + (ecef_point.z - plane.origin.z) *plane.s_axis.y
    ) * plane.t_axis.x
    ) / plane.z;
    float tt =
    -(
    plane.plane_mno.y + ecef_point.x * plane.plane_bce.z + plane.s_axis.x *
    (
    ecef_point.y * plane.u_axis.z - plane.oy3z.y + (plane.origin.z - ecef_point.z) * plane.u_axis.y
    ) +
    (
    -ecef_point.y * plane.s_axis.z + plane.oy3z.z + (ecef_point.z - plane.origin.z) * plane.s_axis.y
    ) * plane.u_axis.x
    ) / plane.z;
    float ss =
    (
    plane.plane_mno.z + ecef_point.x * plane.plane_bce.y + plane.t_axis.x *
    (
    ecef_point.y * plane.u_axis.z - plane.oy3z.y + (plane.origin.z - ecef_point.z) * plane.u_axis.y
    ) +
    (
    -ecef_point.y * plane.t_axis.z + plane.oy3z.x + (ecef_point.z - plane.origin.z) * plane.t_axis.y
    ) * plane.u_axis.x
    ) / plane.z;
    return vec3(ss,tt,uu);
}

vec3 reverse_project(vec3 coordinate, ProjectionPlane plane)
{
    float x = plane.origin.x + coordinate.x * plane.s_axis.x + coordinate.y * plane.t_axis.x + coordinate.z * plane.u_axis.x;
    float y = plane.origin.y + coordinate.x * plane.s_axis.y + coordinate.y * plane.t_axis.y + coordinate.z * plane.u_axis.y;
    float z = plane.origin.z + coordinate.x * plane.s_axis.z + coordinate.y * plane.t_axis.z + coordinate.z * plane.u_axis.z;
    return vec3(x, y, z);
}

void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material) {
    bool is_within = false;
    for (int polygon_index = u_discardOffset; polygon_index < u_numPolygons; polygon_index++)
    {
        OBB obb = read_obb(polygon_index);
        if (inside_obb(v_position_wc, obb))
        {
            ProjectionPlane plane = read_projection(polygon_index);
            ivec2 offset = read_offset(polygon_index);
            vec3 position_plane = plane_project(v_position_wc, plane);
            for (int triangle_index = offset.x; triangle_index < offset.y; triangle_index++)
            {
                Triangle triangle = read_triangle(triangle_index);
                if (inside_triangle(position_plane.xy, triangle))
                {
                    is_within = true;
                    break;
                }
            }
        }
        if (is_within) {
            break;
        }
    }

    if (is_within) {
        discard;
    }
}
`, xe = Symbol("FlattenMeshFeature"), ju = new ue(), Bu = new Dt();
function Ru(e) {
  const t = e.length / 3, n = new K();
  for (let L = 0; L < t; L++) {
    const $ = L * 3;
    n.x += e[$], n.y += e[$ + 1], n.z += e[$ + 2];
  }
  n.x /= t, n.y /= t, n.z /= t;
  const o = ys.WGS84.geodeticSurfaceNormal(n), a = K.cross(
    K.UNIT_Z,
    o,
    new K()
  );
  K.normalize(a, a);
  const i = K.cross(
    o,
    a,
    new K()
  );
  K.normalize(i, i);
  const s = o, r = a.y * i.z, l = a.z * i.y, c = a.z * s.y, p = a.y * s.z, f = i.z * s.y, v = i.y * s.z, m = new K(
    n.y * i.z,
    n.y * s.z,
    n.y * a.z
  ), g = r - l, V = p - c, b = v - f, h = l - r, _ = f - v, w = c - p, I = new K(h, _, w), C = new K(n.x * g, n.x * V, n.x * b), E = new K(
    0,
    0,
    a.x * _ + i.x * V + h * s.x
  ), P = new Array(t);
  for (let L = 0; L < t; L++) {
    const $ = new K(), O = L * 3, A = e[O], J = e[O + 1], te = e[O + 2];
    $.z = (C.x + A * I.x + a.x * (J * i.z - m.x + (n.z - te) * i.y) + (-J * a.z + m.z + (te - n.z) * a.y) * i.x) / E.z, $.y = -(C.y + A * I.z + a.x * (J * s.z - m.y + (n.z - te) * s.y) + (-J * a.z + m.z + (te - n.z) * a.y) * s.x) / E.z, $.x = (C.z + A * I.y + i.x * (J * s.z - m.y + (n.z - te) * s.y) + (-J * i.z + m.x + (te - n.z) * i.y) * s.x) / E.z, P[L] = $;
  }
  return {
    flatProjectedCoordinates: K.packArray(P),
    flatPlane: K.packArray([
      n,
      a,
      i,
      s,
      m,
      E,
      I,
      C
    ])
  };
}
function Nu(e) {
  const t = vs.fromPoints(e), n = t.computeTransformation(ju), o = ue.getRotation(n, Bu), a = Dt.getColumn(o, 0, new K()), i = Dt.getColumn(o, 1, new K()), s = Dt.getColumn(o, 2, new K()), r = t.computeCorners(), l = Bi.fromCoordinates(
    r.map((p) => [p.x, p.y, p.z])
  ), c = K.fromArray(l.getSize());
  return K.packArray([t.center, c, a, i, s]);
}
function Rt(e) {
  const t = e.getGeometry(), n = e.get("absoluteHeight"), a = t.getLinearRing(0).getCoordinates();
  if (a.length < 3) {
    delete e[xe];
    return;
  }
  const i = new Array(a.length * 2);
  a.forEach((m, g) => {
    const V = g * 2;
    i[V] = m[0], i[V + 1] = m[1];
  });
  const s = Su(i), r = a.map((m) => n != null ? In([m[0], m[1], n]) : In(m)), l = K.packArray(r), { flatProjectedCoordinates: c, flatPlane: p } = Ru(
    l
  ), f = new Array(
    s.length * 3
  );
  s.forEach((m, g) => {
    const V = m * 3, b = g * 3;
    f[b] = c[V], f[b + 1] = c[V + 1], f[b + 2] = c[V + 2];
  });
  const v = a.map(
    (m) => In([m[0], m[1], 1e4])
  );
  e[xe] = {
    flatTriangleVertices: f,
    obb: Nu([...r, ...v]),
    flatPlane: p,
    discard: !!e.get("discard")
  };
}
function Du() {
  return {
    u_numPolygons: {
      type: Ce.INT,
      value: 0
    },
    u_discardOffset: {
      type: Ce.INT,
      value: 0
    },
    u_polygonOBBs: {
      value: new Be({
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        typedArray: new Float32Array(5 * 3).fill(0),
        width: 5,
        height: 1,
        pixelFormat: Re.RGB,
        pixelDatatype: Ne.FLOAT
      }),
      type: Ce.SAMPLER_2D
    },
    u_triangles: {
      value: new Be({
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        typedArray: new Float32Array(3 * 3).fill(0),
        width: 3,
        height: 1,
        pixelFormat: Re.RGB,
        pixelDatatype: Ne.FLOAT
      }),
      type: Ce.SAMPLER_2D
    },
    u_planes: {
      value: new Be({
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        typedArray: new Float32Array(8 * 3).fill(0),
        width: 8,
        height: 1,
        pixelFormat: Re.RGB,
        pixelDatatype: Ne.FLOAT
      }),
      type: Ce.SAMPLER_2D
    },
    u_polygonTriangleOffset: {
      value: new Be({
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        typedArray: new Float32Array(3).fill(0),
        width: 1,
        height: 1,
        pixelFormat: Re.RGB,
        pixelDatatype: Ne.FLOAT
      }),
      type: Ce.SAMPLER_2D
    }
  };
}
function yi(e) {
  const t = e.filter((c) => !!c[xe]).slice().sort((c) => c[xe].discard ? 1 : -1);
  if (t.length === 0)
    return Du();
  const n = e.length, o = Float32Array.from(
    t.flatMap((c) => c[xe].obb)
  ), a = Float32Array.from(
    t.flatMap((c) => c[xe].flatTriangleVertices)
  ), i = Float32Array.from(
    t.flatMap((c) => c[xe].flatPlane)
  ), s = new Float32Array(e.length * 3);
  let r = 0;
  t.forEach((c, p) => {
    const f = p * 3;
    s[f] = r;
    const v = r + c[xe].flatTriangleVertices.length / 9;
    s[f + 1] = v, s[f + 2] = 0, r = v;
  });
  const l = t.findIndex(
    (c) => c[xe].discard
  );
  return {
    u_discardOffset: {
      type: Ce.INT,
      value: l > -1 ? l : n
    },
    u_numPolygons: {
      type: Ce.INT,
      value: n
    },
    u_polygonOBBs: {
      value: new Be({
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        typedArray: o,
        width: 5,
        height: n,
        pixelFormat: Re.RGB,
        pixelDatatype: Ne.FLOAT,
        magnificationFilter: xt.NEAREST,
        minificationFilter: $t.NEAREST
      }),
      type: Ce.SAMPLER_2D
    },
    u_triangles: {
      value: new Be({
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        typedArray: a,
        width: 3,
        height: a.length / 9,
        pixelFormat: Re.RGB,
        pixelDatatype: Ne.FLOAT,
        magnificationFilter: xt.NEAREST,
        minificationFilter: $t.NEAREST
      }),
      type: Ce.SAMPLER_2D
    },
    u_planes: {
      value: new Be({
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        typedArray: i,
        width: 8,
        height: n,
        pixelFormat: Re.RGB,
        pixelDatatype: Ne.FLOAT,
        magnificationFilter: xt.NEAREST,
        minificationFilter: $t.NEAREST
      }),
      type: Ce.SAMPLER_2D
    },
    u_polygonTriangleOffset: {
      value: new Be({
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        typedArray: s,
        width: 1,
        height: n,
        pixelFormat: Re.RGB,
        pixelDatatype: Ne.FLOAT,
        magnificationFilter: xt.NEAREST,
        minificationFilter: $t.NEAREST
      }),
      type: Ce.SAMPLER_2D
    }
  };
}
function Hu(e) {
  return new ms({
    uniforms: yi(e),
    mode: gs.MODIFY_MATERIAL,
    lightingModel: fs.PBR,
    vertexShaderText: Uu,
    fragmentShaderText: zu,
    varyings: {
      v_position_wc: hs.VEC3
    }
  });
}
class Wu extends Je {
  constructor(n) {
    super("id_");
    ae(this, "_app");
    ae(this, "_shaders", /* @__PURE__ */ new Map());
    ae(this, "_listeners");
    ae(this, "_featureListeners", /* @__PURE__ */ new Map());
    ae(this, "_featureTargetMap", /* @__PURE__ */ new Map());
    this._app = n, this.added.addEventListener((o) => {
      if (!o.get("name")) {
        const a = o.get("discard"), i = this._array.filter((s) => s.get("discard") === a).length + 1;
        o.set("name", a ? `cut-${i}` : `flat-${i}`);
      }
      Rt(o), this._setupFeatureListeners(o), this._applyFeatureToTargets(o);
    }), this.removed.addEventListener((o) => {
      var i;
      (i = this._featureListeners.get(o)) == null || i(), this._featureListeners.delete(o), this._featureTargetMap.delete(o), (o.get("layerNames") ?? []).forEach((s) => {
        this._updateLayer(s);
      });
    }), this._listeners = [
      this._app.layers.added.addEventListener((o) => {
        this._addLayer(o);
      }),
      this._app.layers.removed.addEventListener((o) => {
        this._removeLayer(o);
      })
    ], [...this._app.layers].forEach((o) => {
      this._addLayer(o);
    });
  }
  _addLayer(n) {
    if (n instanceof De)
      if (this._shaders.has(n.name))
        n.customShader = this._shaders.get(n.name);
      else {
        const o = Hu(
          this._getFeaturesForLayer(n.name)
        );
        n.customShader = o, this._shaders.set(n.name, o);
      }
  }
  _removeLayer(n) {
    const o = this._shaders.get(n.name);
    o && (this._shaders.delete(n.name), n.customShader === o && (n.customShader = void 0));
  }
  _getFeaturesForLayer(n) {
    return this._array.filter(
      (o) => {
        var a;
        return (a = o.get("layerNames")) == null ? void 0 : a.includes(n);
      }
    );
  }
  _updateLayer(n) {
    const o = this._shaders.get(n);
    if (o) {
      const a = yi(
        this._getFeaturesForLayer(n)
      );
      Object.entries(a).forEach(([i, s]) => {
        o.setUniform(i, s.value);
      });
    }
  }
  _applyFeatureToTargets(n) {
    const o = n.get("layerNames") ?? [], a = this._featureTargetMap.get(n) ?? [], i = [], s = [];
    a.forEach((r) => {
      o.includes(r) || s.push(r);
    }), o.forEach((r) => {
      a.includes(r) || i.push(r);
    }), [...i, ...s].forEach((r) => {
      this._updateLayer(r);
    }), this._featureTargetMap.set(n, o);
  }
  _updateFeature(n) {
    (n.get("layerNames") ?? []).forEach((a) => {
      this._updateLayer(a);
    });
  }
  _setupFeatureListeners(n) {
    var s;
    (s = this._featureListeners.get(n)) == null || s();
    const o = n.on("change:geometry", () => {
      var r;
      if (((r = n.getGeometry()) == null ? void 0 : r.getType()) !== "Polygon") {
        ee("FlattenMeshCollection").error(
          "Can only add features with polygon geometry"
        ), this.remove(n);
        return;
      }
      this._setupFeatureListeners(n), Rt(n), this._updateFeature(n);
    }), a = n.getGeometry().on("change", () => {
      Rt(n), this._updateFeature(n);
    }), i = n.on("propertychange", ({ key: r }) => {
      r === "layerNames" ? this._applyFeatureToTargets(n) : r === "discard" ? (n[xe].discard = !!n.get(r), this._updateFeature(n)) : r === "absoluteHeight" && (Rt(n), this._updateFeature(n));
    });
    this._featureListeners.set(n, () => {
      Le([
        o,
        a,
        i
      ]);
    });
  }
  add(n) {
    var o;
    if (n.getId() || n.setId(mn()), ((o = n.getGeometry()) == null ? void 0 : o.getType()) !== "Polygon")
      throw new Error("Can only add features with polygon geometry");
    return super.add(n);
  }
  destroy() {
    this._featureListeners.forEach((n) => {
      n();
    }), this._featureListeners.clear(), this._listeners.forEach((n) => {
      n();
    }), this._featureTargetMap.clear(), super.destroy();
  }
}
const Gu = H({
  name: "CatalogsConfigEditor",
  title: "Planning Editor",
  components: {
    VcsCheckbox: lt,
    VDialog: et,
    VRow: le,
    VCol: pe,
    VCard: be,
    VContainer: X,
    VcsFormSection: ge,
    VcsList: ga,
    VcsLabel: Fe,
    VcsTextField: me,
    VcsFormButton: Ve
  },
  props: {
    modelValue: {
      type: Array,
      required: !0
    }
  },
  setup(e, { emit: t }) {
    const n = M({
      open: !1,
      idx: -1,
      item: void 0
    }), o = ft().catalogs, a = M(
      e.modelValue ?? []
    ), i = M([]);
    function s(c) {
      const p = (g) => g.name === c.url, f = (g) => g.url === c.url, v = !!o.find(f), m = {
        name: c.url,
        title: c.title || c.url,
        actions: [
          {
            name: "planning.config.catalogs.entry.edit",
            callback() {
              const g = i.value.findIndex(p);
              n.value.item = c, n.value.idx = g, n.value.open = !0;
            }
          },
          {
            name: "planning.config.catalogs.entry.remove",
            disabled: v,
            callback() {
              const g = i.value.findIndex(p);
              g > -1 && (i.value.splice(g, 1), a.value.splice(g, 1));
            }
          }
        ]
      };
      return v && m.actions.push({
        name: "toggle-default-active",
        title: "planning.config.catalogs.entry.deactivate",
        icon: "$vcsCheckboxChecked",
        active: !0,
        callback() {
          if (this.active) {
            const g = a.value.findIndex(f);
            g > -1 && a.value.splice(g, 1);
          } else
            a.value.push(c);
          this.active = !this.active, this.icon = this.active ? "$vcsCheckboxChecked" : "$vcsCheckbox", this.title = this.active ? "planning.config.catalogs.entry.deactivate" : "planning.config.catalogs.entry.activate";
        }
      }), m;
    }
    Array.isArray(e.modelValue) && (i.value = e.modelValue.map(
      (c) => s(c)
    ));
    const r = {
      title: "",
      url: ""
    }, l = {
      name: "planning.config.catalogs.entry.add",
      title: "planning.config.catalogs.entry.add",
      icon: "$vcsPlus",
      callback() {
        n.value.open = !0, n.value.idx = -1, n.value.item = {
          ...r
        };
      }
    };
    return U(
      a,
      () => {
        t(
          "update:model-value",
          a.value.map((c) => {
            const p = {
              url: c.url
            };
            return c.title && c.title !== c.url && (p.title = c.title), c.startClosed !== void 0 && (p.startClosed = c.startClosed), p;
          })
        );
      },
      { deep: !0 }
    ), {
      listItems: i,
      catalogDialog: n,
      addCatalogAction: l,
      apply() {
        n.value.item && n.value.idx > -1 ? i.value[n.value.idx].title = n.value.item.title || n.value.item.url : n.value.item && n.value.idx < 0 && (a.value.push(n.value.item), i.value.push(
          s(n.value.item)
        )), n.value.open = !1, n.value.idx = -1, n.value.item = void 0;
      }
    };
  }
}), Ku = { class: "pa-2 d-flex justify-end" };
function qu(e, t, n, o, a, i) {
  const s = y("VcsList"), r = y("VcsLabel"), l = y("v-col"), c = y("VcsTextField"), p = y("v-row"), f = y("VcsCheckbox"), v = y("v-container"), m = y("VcsFormButton"), g = y("VcsFormSection"), V = y("v-card"), b = y("v-dialog");
  return F(), x(g, {
    heading: "planning.config.catalogs.title",
    "header-actions": [e.addCatalogAction],
    expandable: ""
  }, {
    default: u(() => [
      d(v, { class: "pa-0" }, {
        default: u(() => [
          d(s, {
            items: e.listItems,
            "show-title": !1
          }, null, 8, ["items"]),
          d(b, {
            modelValue: e.catalogDialog.open,
            "onUpdate:modelValue": t[3] || (t[3] = (h) => e.catalogDialog.open = h),
            width: "400"
          }, {
            default: u(() => [
              e.catalogDialog.item ? (F(), x(V, { key: 0 }, {
                default: u(() => [
                  d(g, { heading: "planning.config.catalogs.entry.dialog" }, {
                    default: u(() => [
                      d(v, { class: "pa-2" }, {
                        default: u(() => [
                          d(p, { "no-gutters": "" }, {
                            default: u(() => [
                              d(l, null, {
                                default: u(() => [
                                  d(r, { "html-for": "title" }, {
                                    default: u(() => [
                                      k(
                                        T(e.$t("planning.config.catalogs.entry.title")),
                                        1
                                        /* TEXT */
                                      )
                                    ]),
                                    _: 1
                                    /* STABLE */
                                  })
                                ]),
                                _: 1
                                /* STABLE */
                              }),
                              d(l, null, {
                                default: u(() => [
                                  d(c, {
                                    id: "title",
                                    clearable: "",
                                    modelValue: e.catalogDialog.item.title,
                                    "onUpdate:modelValue": t[0] || (t[0] = (h) => e.catalogDialog.item.title = h)
                                  }, null, 8, ["modelValue"])
                                ]),
                                _: 1
                                /* STABLE */
                              })
                            ]),
                            _: 1
                            /* STABLE */
                          }),
                          d(p, { "no-gutters": "" }, {
                            default: u(() => [
                              d(l, null, {
                                default: u(() => [
                                  d(r, {
                                    "html-for": "url",
                                    required: ""
                                  }, {
                                    default: u(() => [
                                      k(
                                        T(e.$t("planning.config.catalogs.entry.url")),
                                        1
                                        /* TEXT */
                                      )
                                    ]),
                                    _: 1
                                    /* STABLE */
                                  })
                                ]),
                                _: 1
                                /* STABLE */
                              }),
                              d(l, null, {
                                default: u(() => [
                                  d(c, {
                                    id: "url",
                                    clearable: "",
                                    modelValue: e.catalogDialog.item.url,
                                    "onUpdate:modelValue": t[1] || (t[1] = (h) => e.catalogDialog.item.url = h)
                                  }, null, 8, ["modelValue"])
                                ]),
                                _: 1
                                /* STABLE */
                              })
                            ]),
                            _: 1
                            /* STABLE */
                          }),
                          d(p, { "no-gutters": "" }, {
                            default: u(() => [
                              d(l, null, {
                                default: u(() => [
                                  d(r, { "html-for": "startClosed" }, {
                                    default: u(() => [
                                      k(
                                        T(e.$t("planning.config.catalogs.entry.startClosed")),
                                        1
                                        /* TEXT */
                                      )
                                    ]),
                                    _: 1
                                    /* STABLE */
                                  })
                                ]),
                                _: 1
                                /* STABLE */
                              }),
                              d(l, null, {
                                default: u(() => [
                                  d(f, {
                                    id: "startClosed",
                                    modelValue: e.catalogDialog.item.startClosed,
                                    "onUpdate:modelValue": t[2] || (t[2] = (h) => e.catalogDialog.item.startClosed = h)
                                  }, null, 8, ["modelValue"])
                                ]),
                                _: 1
                                /* STABLE */
                              })
                            ]),
                            _: 1
                            /* STABLE */
                          })
                        ]),
                        _: 1
                        /* STABLE */
                      }),
                      D("div", Ku, [
                        d(m, {
                          onClick: e.apply,
                          disabled: !e.catalogDialog.item.url
                        }, {
                          default: u(() => [
                            k(
                              T(e.$t("planning.administration.apply")),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 1
                          /* STABLE */
                        }, 8, ["onClick", "disabled"])
                      ])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              })) : G("v-if", !0)
            ]),
            _: 1
            /* STABLE */
          }, 8, ["modelValue"])
        ]),
        _: 1
        /* STABLE */
      })
    ]),
    _: 1
    /* STABLE */
  }, 8, ["header-actions"]);
}
const Ju = /* @__PURE__ */ W(Gu, [["render", qu]]), Zu = H({
  name: "MetadataConfigEditor",
  components: {
    VContainer: X,
    VcsSelect: ut,
    VcsTextField: me,
    VcsDataTable: qn,
    VcsFormSection: ge,
    VcsActionButtonList: pa
  },
  props: {
    modelValue: {
      type: Array,
      required: !0
    },
    heading: {
      type: String,
      required: !0
    }
  },
  setup(e, { emit: t }) {
    const n = M(
      e.modelValue.map((i, s) => ({ id: `key-${s}`, ...i }))
    ), o = {
      name: "planning.config.metadataSchemas.addKey",
      title: "planning.config.metadataSchemas.addKey",
      icon: "$vcsPlus",
      callback() {
        n.value.push({
          id: `key-${n.value.length + 1}`,
          key: "",
          type: "string"
        });
      }
    };
    function a(i) {
      return {
        name: "planning.config.metadataSchemas.removeKey",
        title: "planning.config.metadataSchemas.removeKey",
        icon: "$vcsTrashCan",
        callback() {
          const s = n.value.findIndex((r) => r.key === i.key);
          s > -1 && n.value.splice(s, 1);
        }
      };
    }
    return U(n, () => {
      t(
        "update:model-value",
        n.value.map((i) => {
          const { id: s, ...r } = i;
          return r;
        })
      );
    }), {
      types: ["string", "number", "date", "dateTime", "boolean"],
      headers: [
        { text: "components.vcsTable.key", value: "key" },
        { text: "planning.config.metadataSchemas.type", value: "type" },
        { text: "planning.config.metadataSchemas.title", value: "title" },
        { text: "planning.config.metadataSchemas.actions", value: "actions" }
      ],
      schema: n,
      addKeyAction: o,
      createRemoveKeyAction: a
    };
  }
});
function Yu(e, t, n, o, a, i) {
  const s = y("VcsTextField"), r = y("VcsSelect"), l = y("VcsActionButtonList"), c = y("VcsDataTable"), p = y("v-container"), f = y("VcsFormSection");
  return F(), x(f, {
    heading: e.heading,
    "header-actions": [e.addKeyAction],
    expandable: ""
  }, {
    default: u(() => [
      d(p, { class: "pa-0" }, {
        default: u(() => [
          d(c, {
            items: e.schema,
            headers: e.headers,
            "item-value": "id",
            "show-searchbar": !1
          }, {
            "item.key": u(({ item: v }) => [
              d(s, {
                modelValue: v.key,
                "onUpdate:modelValue": (m) => v.key = m
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ]),
            "item.type": u(({ item: v }) => [
              d(r, {
                items: e.types,
                modelValue: v.type,
                "onUpdate:modelValue": (m) => v.type = m
              }, null, 8, ["items", "modelValue", "onUpdate:modelValue"])
            ]),
            "item.title": u(({ item: v }) => [
              d(s, {
                modelValue: v.title,
                "onUpdate:modelValue": (m) => v.title = m
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ]),
            "item.actions": u(({ item: v }) => [
              d(l, {
                actions: [e.createRemoveKeyAction(v)],
                "block-overflow": !0,
                "overflow-count": 2
              }, null, 8, ["actions"])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["items", "headers"])
        ]),
        _: 1
        /* STABLE */
      })
    ]),
    _: 1
    /* STABLE */
  }, 8, ["heading", "header-actions"]);
}
const Xu = /* @__PURE__ */ W(Zu, [["render", Yu]]);
function No(e) {
  try {
    return !!new URL(e);
  } catch {
    return "planning.config.invalidUrl";
  }
}
const Qu = H({
  name: "VcPlannerConfigEditor",
  components: {
    VcsSelect: ut,
    VcsTextArea: rt,
    VContainer: X,
    VRow: le,
    VCol: pe,
    AbstractConfigEditor: Xe,
    VcsFormSection: ge,
    VcsLabel: Fe,
    VcsTextField: me,
    VcsCheckbox: lt,
    CatalogsConfigEditor: Ju,
    MetaSchemaConfigEditor: Xu,
    VcsVectorPropertiesComponent: ia,
    VcsVectorStyleComponent: aa
  },
  props: {
    getConfig: {
      type: Function,
      required: !0
    },
    setConfig: {
      type: Function,
      required: !0
    }
  },
  setup(e) {
    var v, m;
    const t = M(void 0), n = ft(), o = q("vcsApp"), a = fo(), i = M(
      ((m = (v = t.value) == null ? void 0 : v.defaultFeatureStoreVcsMeta) == null ? void 0 : m.style) || fo()
    ), s = j({
      get() {
        var g;
        return !!((g = t.value) != null && g.passwordValidation);
      },
      set(g) {
        var V, b;
        !g && ((V = t.value) != null && V.passwordValidation) ? t.value.passwordValidation = void 0 : g && t.value && !((b = t.value) != null && b.passwordValidation) && (t.value.passwordValidation = {
          rules: [
            {
              type: "min",
              length: 10,
              label: "planning.login.passwordRules.minLength"
            },
            {
              type: "regex",
              regex: "[@#$%^&\\*()\\[\\]{}\\-_+=~`|:;'\"<>,.?!\\/]",
              label: "planning.login.passwordRules.includeSpecial"
            },
            {
              type: "regex",
              regex: "[A-Z]",
              label: "planning.login.passwordRules.includeUppercase"
            },
            {
              type: "regex",
              regex: "[a-z]",
              label: "planning.login.passwordRules.includeLowercase"
            },
            {
              type: "regex",
              regex: "[0-9]",
              label: "planning.login.passwordRules.includeNumber"
            }
          ],
          excludeUsername: !1
        });
      }
    }), r = j({
      get() {
        var g, V;
        return JSON.stringify(
          ((V = (g = t.value) == null ? void 0 : g.passwordValidation) == null ? void 0 : V.rules) ?? [],
          null,
          2
        );
      },
      set(g) {
        var V;
        if ((V = t.value) != null && V.passwordValidation) {
          let b;
          try {
            b = JSON.parse(g);
          } catch (h) {
            ee(S).error(String(h));
          }
          b && (t.value.passwordValidation.rules = b);
        }
      }
    });
    t.value = { ...n, ...e.getConfig() };
    const l = M([]), { featureInfo: c } = o, p = () => {
      const g = [...c].map((V) => ({
        title: V.name,
        value: V.name
      }));
      l.value = [
        { title: "planning.config.noFeatureInfo", value: null },
        ...g
      ];
    }, f = [
      c.added.addEventListener(p),
      c.removed.addEventListener(p)
    ];
    return p(), Ie(() => {
      f.forEach((g) => {
        g();
      });
    }), {
      localConfig: t,
      defaultStyleOptions: a,
      styleOptions: i,
      usePasswordValidation: s,
      passwordValidationRules: r,
      defaultVectorProperties: Nt.getDefaultOptions(),
      vectorProperties: j({
        get() {
          var g;
          return {
            ...Nt.getDefaultOptions(),
            ...(g = t.value) == null ? void 0 : g.defaultFeatureStoreVcsMeta
          };
        },
        set(g) {
          t.value.defaultFeatureStoreVcsMeta || (t.value.defaultFeatureStoreVcsMeta = n.defaultFeatureStoreVcsMeta);
          const V = new Nt(g);
          t.value.defaultFeatureStoreVcsMeta = {
            ...V.getVcsMeta(),
            version: t.value.defaultFeatureStoreVcsMeta.version,
            style: t.value.defaultFeatureStoreVcsMeta.style,
            embeddedIcons: t.value.defaultFeatureStoreVcsMeta.embeddedIcons,
            flightOptions: t.value.defaultFeatureStoreVcsMeta.flightOptions,
            baseUrl: t.value.defaultFeatureStoreVcsMeta.baseUrl,
            layerProperties: t.value.defaultFeatureStoreVcsMeta.layerProperties
          };
        }
      }),
      isUrl: No,
      isOptionalUrl(g) {
        return g === void 0 || g === "" || No(g);
      },
      apply() {
        tt(i, a) || (t.value.defaultFeatureStoreVcsMeta || (t.value.defaultFeatureStoreVcsMeta = n.defaultFeatureStoreVcsMeta), t.value.defaultFeatureStoreVcsMeta.style = i.value), e.setConfig(t.value);
      },
      availableFeatureInfoNames: l
    };
  }
});
function ep(e, t, n, o, a, i) {
  const s = y("VcsLabel"), r = y("v-col"), l = y("VcsTextField"), c = y("v-row"), p = y("v-container"), f = y("VcsFormSection"), v = y("VcsCheckbox"), m = y("VcsTextArea"), g = y("VcsSelect"), V = y("CatalogsConfigEditor"), b = y("VcsVectorStyleComponent"), h = y("VcsVectorPropertiesComponent"), _ = y("MetaSchemaConfigEditor"), w = y("AbstractConfigEditor");
  return F(), x(w, Ue({ onSubmit: e.apply }, { ...e.$attrs, ...e.$props }), {
    default: u(() => {
      var I, C, E, P, L, $, O;
      return [
        e.localConfig ? (F(), x(f, {
          key: 0,
          heading: "planning.config.general",
          expandable: "",
          "start-open": !0
        }, {
          default: u(() => [
            d(p, { class: "py-0 px-1" }, {
              default: u(() => [
                d(c, { "no-gutters": "" }, {
                  default: u(() => [
                    d(r, null, {
                      default: u(() => [
                        d(s, {
                          "html-for": "serviceUrl",
                          required: ""
                        }, {
                          default: u(() => [
                            k(
                              T(e.$t("planning.config.serviceUrl")),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 1
                          /* STABLE */
                        })
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    d(r, null, {
                      default: u(() => [
                        d(l, {
                          id: "serviceUrl",
                          modelValue: e.localConfig.serviceUrl,
                          "onUpdate:modelValue": t[0] || (t[0] = (A) => e.localConfig.serviceUrl = A),
                          rules: [e.isUrl]
                        }, null, 8, ["modelValue", "rules"])
                      ]),
                      _: 1
                      /* STABLE */
                    })
                  ]),
                  _: 1
                  /* STABLE */
                }),
                d(c, { "no-gutters": "" }, {
                  default: u(() => [
                    d(r, null, {
                      default: u(() => [
                        d(s, {
                          "html-for": "projectId",
                          required: ""
                        }, {
                          default: u(() => [
                            k(
                              T(e.$t("planning.config.projectId")),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 1
                          /* STABLE */
                        })
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    d(r, null, {
                      default: u(() => [
                        d(l, {
                          id: "projectId",
                          modelValue: e.localConfig.projectId,
                          "onUpdate:modelValue": t[1] || (t[1] = (A) => e.localConfig.projectId = A)
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                      /* STABLE */
                    })
                  ]),
                  _: 1
                  /* STABLE */
                }),
                d(c, { "no-gutters": "" }, {
                  default: u(() => [
                    d(r, null, {
                      default: u(() => [
                        d(s, {
                          "html-for": "mapId",
                          required: ""
                        }, {
                          default: u(() => [
                            k(
                              T(e.$t("planning.config.mapId")),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 1
                          /* STABLE */
                        })
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    d(r, null, {
                      default: u(() => [
                        d(l, {
                          id: "mapId",
                          modelValue: e.localConfig.mapId,
                          "onUpdate:modelValue": t[2] || (t[2] = (A) => e.localConfig.mapId = A)
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                      /* STABLE */
                    })
                  ]),
                  _: 1
                  /* STABLE */
                })
              ]),
              _: 1
              /* STABLE */
            })
          ]),
          _: 1
          /* STABLE */
        })) : G("v-if", !0),
        e.localConfig ? (F(), x(f, {
          key: 1,
          heading: "planning.config.extended",
          expandable: ""
        }, {
          default: u(() => [
            d(p, { class: "py-0 px-1" }, {
              default: u(() => [
                d(c, { "no-gutters": "" }, {
                  default: u(() => [
                    d(r, null, {
                      default: u(() => [
                        d(s, { "html-for": "lockInterval" }, {
                          default: u(() => [
                            k(
                              T(e.$t("planning.config.lockInterval")),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 1
                          /* STABLE */
                        })
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    d(r, null, {
                      default: u(() => [
                        d(l, {
                          id: "lockInterval",
                          modelValue: e.localConfig.lockInterval,
                          "onUpdate:modelValue": t[3] || (t[3] = (A) => e.localConfig.lockInterval = A),
                          modelModifiers: { number: !0 },
                          type: "number",
                          min: 0
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                      /* STABLE */
                    })
                  ]),
                  _: 1
                  /* STABLE */
                }),
                d(c, { "no-gutters": "" }, {
                  default: u(() => [
                    d(r, null, {
                      default: u(() => [
                        d(s, { "html-for": "contentTreeWeight" }, {
                          default: u(() => [
                            k(
                              T(e.$t("planning.config.contentTreeWeight")),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 1
                          /* STABLE */
                        })
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    d(r, null, {
                      default: u(() => [
                        d(l, {
                          id: "contentTreeWeight",
                          modelValue: e.localConfig.contentTreeWeight,
                          "onUpdate:modelValue": t[4] || (t[4] = (A) => e.localConfig.contentTreeWeight = A),
                          modelModifiers: { number: !0 },
                          type: "number"
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                      /* STABLE */
                    })
                  ]),
                  _: 1
                  /* STABLE */
                }),
                d(c, { "no-gutters": "" }, {
                  default: u(() => [
                    d(r, null, {
                      default: u(() => [
                        d(s, { "html-for": "terrainUrl" }, {
                          default: u(() => [
                            k(
                              T(e.$t("planning.config.terrainUrl")),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 1
                          /* STABLE */
                        })
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    d(r, null, {
                      default: u(() => [
                        d(l, {
                          id: "terrainUrl",
                          clearable: "",
                          modelValue: e.localConfig.terrainUrl,
                          "onUpdate:modelValue": t[5] || (t[5] = (A) => e.localConfig.terrainUrl = A),
                          rules: [e.isOptionalUrl]
                        }, null, 8, ["modelValue", "rules"])
                      ]),
                      _: 1
                      /* STABLE */
                    })
                  ]),
                  _: 1
                  /* STABLE */
                }),
                d(c, { "no-gutters": "" }, {
                  default: u(() => [
                    d(r, null, {
                      default: u(() => [
                        d(s, { "html-for": "isExtendedPlanner" }, {
                          default: u(() => [
                            k(
                              T(e.$t("planning.config.isExtendedPlanner")),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 1
                          /* STABLE */
                        })
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    d(r, null, {
                      default: u(() => [
                        d(v, {
                          id: "isExtendedPlanner",
                          modelValue: e.localConfig.isExtendedPlanner,
                          "onUpdate:modelValue": t[6] || (t[6] = (A) => e.localConfig.isExtendedPlanner = A),
                          modelModifiers: { number: !0 }
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                      /* STABLE */
                    })
                  ]),
                  _: 1
                  /* STABLE */
                }),
                d(c, { "no-gutters": "" }, {
                  default: u(() => [
                    d(r, null, {
                      default: u(() => [
                        d(s, { "html-for": "usePasswordValidation" }, {
                          default: u(() => [
                            k(
                              T(e.$t("planning.config.usePasswordValidation")),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 1
                          /* STABLE */
                        })
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    d(r, null, {
                      default: u(() => [
                        d(v, {
                          id: "usePasswordValidation",
                          modelValue: e.usePasswordValidation,
                          "onUpdate:modelValue": t[7] || (t[7] = (A) => e.usePasswordValidation = A)
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                      /* STABLE */
                    })
                  ]),
                  _: 1
                  /* STABLE */
                }),
                e.usePasswordValidation && e.localConfig.passwordValidation ? (F(), Z(
                  _e,
                  { key: 0 },
                  [
                    d(c, { "no-gutters": "" }, {
                      default: u(() => [
                        d(r, null, {
                          default: u(() => [
                            d(s, { "html-for": "excludeUsername" }, {
                              default: u(() => [
                                k(
                                  T(e.$t("planning.config.excludeUsername")),
                                  1
                                  /* TEXT */
                                )
                              ]),
                              _: 1
                              /* STABLE */
                            })
                          ]),
                          _: 1
                          /* STABLE */
                        }),
                        d(r, null, {
                          default: u(() => [
                            d(v, {
                              id: "excludeUsername",
                              modelValue: e.localConfig.passwordValidation.excludeUsername,
                              "onUpdate:modelValue": t[8] || (t[8] = (A) => e.localConfig.passwordValidation.excludeUsername = A)
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                          /* STABLE */
                        })
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    d(c, { "no-gutters": "" }, {
                      default: u(() => [
                        d(r, null, {
                          default: u(() => [
                            d(m, {
                              modelValue: e.passwordValidationRules,
                              "onUpdate:modelValue": t[9] || (t[9] = (A) => e.passwordValidationRules = A),
                              title: "planning.config.validationRulesTitle",
                              height: "300"
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                          /* STABLE */
                        })
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    d(c, { "no-gutters": "" }, {
                      default: u(() => [
                        d(r, null, {
                          default: u(() => [
                            d(s, { "html-for": "defaultFeatureInfoName" }, {
                              default: u(() => [
                                k(
                                  T(e.$t("planning.config.defaultFeatureInfoName")),
                                  1
                                  /* TEXT */
                                )
                              ]),
                              _: 1
                              /* STABLE */
                            })
                          ]),
                          _: 1
                          /* STABLE */
                        }),
                        d(r, null, {
                          default: u(() => [
                            d(g, {
                              id: "defaultFeatureInfoName",
                              modelValue: e.localConfig.defaultFeatureInfoName,
                              "onUpdate:modelValue": t[10] || (t[10] = (A) => e.localConfig.defaultFeatureInfoName = A),
                              items: e.availableFeatureInfoNames
                            }, null, 8, ["modelValue", "items"])
                          ]),
                          _: 1
                          /* STABLE */
                        })
                      ]),
                      _: 1
                      /* STABLE */
                    })
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : G("v-if", !0)
              ]),
              _: 1
              /* STABLE */
            })
          ]),
          _: 1
          /* STABLE */
        })) : G("v-if", !0),
        (I = e.localConfig) != null && I.catalogs ? (F(), x(V, {
          key: 2,
          modelValue: e.localConfig.catalogs,
          "onUpdate:modelValue": t[11] || (t[11] = (A) => e.localConfig.catalogs = A)
        }, null, 8, ["modelValue"])) : G("v-if", !0),
        d(f, {
          heading: "planning.editor.vectorLayers.styleOptions",
          expandable: ""
        }, {
          default: u(() => [
            d(b, {
              "value-default": e.defaultStyleOptions,
              modelValue: e.styleOptions,
              "onUpdate:modelValue": t[12] || (t[12] = (A) => e.styleOptions = A)
            }, null, 8, ["value-default", "modelValue"])
          ]),
          _: 1
          /* STABLE */
        }),
        d(h, {
          "value-default": e.defaultVectorProperties,
          modelValue: e.vectorProperties,
          "onUpdate:modelValue": t[13] || (t[13] = (A) => e.vectorProperties = A),
          expandable: ""
        }, null, 8, ["value-default", "modelValue"]),
        (E = (C = e.localConfig) == null ? void 0 : C.metadataSchemas) != null && E.project ? (F(), x(_, {
          key: 3,
          modelValue: e.localConfig.metadataSchemas.project,
          "onUpdate:modelValue": t[14] || (t[14] = (A) => e.localConfig.metadataSchemas.project = A),
          heading: "planning.config.metadataSchemas.project"
        }, null, 8, ["modelValue"])) : G("v-if", !0),
        (L = (P = e.localConfig) == null ? void 0 : P.metadataSchemas) != null && L.object ? (F(), x(_, {
          key: 4,
          modelValue: e.localConfig.metadataSchemas.object,
          "onUpdate:modelValue": t[15] || (t[15] = (A) => e.localConfig.metadataSchemas.object = A),
          heading: "planning.config.metadataSchemas.object"
        }, null, 8, ["modelValue"])) : G("v-if", !0),
        (O = ($ = e.localConfig) == null ? void 0 : $.metadataSchemas) != null && O.feature ? (F(), x(_, {
          key: 5,
          modelValue: e.localConfig.metadataSchemas.feature,
          "onUpdate:modelValue": t[16] || (t[16] = (A) => e.localConfig.metadataSchemas.feature = A),
          heading: "planning.config.metadataSchemas.feature"
        }, null, 8, ["modelValue"])) : G("v-if", !0)
      ];
    }),
    _: 1
    /* STABLE */
  }, 16, ["onSubmit"]);
}
const tp = /* @__PURE__ */ W(Qu, [["render", ep]]), np = H({
  name: "VcPlannerSetPassword",
  components: {
    VcsFormButton: Ve,
    PasswordInput: gi,
    VContainer: X,
    VForm: un,
    VCard: be,
    VCardTitle: Lt,
    VCardText: Ft,
    VRow: le
  },
  props: {
    title: {
      type: String,
      default: "planning.title"
    },
    token: {
      type: String,
      required: !0
    },
    type: {
      type: String,
      default: "reset"
    },
    username: {
      type: String,
      default: ""
    },
    email: {
      type: String,
      default: ""
    }
  },
  setup(e, { emit: t }) {
    const n = q("vcsApp"), o = n.plugins.getByKey(S), a = M(!1), i = M(!1), s = M("");
    function r() {
      t("close");
    }
    async function l() {
      try {
        return await Us({
          password: no(s.value),
          token: e.token
        }), n.notifier.add({
          type: B.SUCCESS,
          message: "planning.administration.success.reset",
          timeout: 5e3
        }), !0;
      } catch (p) {
        return ee(S).error(String(p)), n.notifier.add({
          type: B.ERROR,
          message: "planning.administration.error.reset",
          timeout: 5e3
        }), !1;
      }
    }
    async function c() {
      await l() && e.email && await o.login({
        email: e.email,
        password: s.value,
        mapId: o.config.mapId
      }), r();
    }
    return {
      password: s,
      submit: c,
      close: r,
      valid: a,
      passwordValid: i,
      logoUrl: Ee(n, S, "plugin-assets/vcp_logo.png")
    };
  }
}), op = ["src"], ap = { class: "ma-1" }, ip = { class: "ma-1" }, sp = { class: "d-flex gc-2 mt-2" };
function rp(e, t, n, o, a, i) {
  const s = y("v-card-title"), r = y("v-row"), l = y("password-input"), c = y("VcsFormButton"), p = y("v-card-text"), f = y("v-card"), v = y("v-form"), m = y("v-container");
  return F(), x(m, { class: "pa-0" }, {
    default: u(() => [
      d(v, {
        modelValue: e.valid,
        "onUpdate:modelValue": t[2] || (t[2] = (g) => e.valid = g),
        onSubmit: je(e.submit, ["prevent"])
      }, {
        default: u(() => [
          d(f, null, {
            default: u(() => [
              d(s, null, {
                default: u(() => [
                  D("img", {
                    src: e.logoUrl,
                    alt: "VC Planner Logo",
                    height: "32",
                    class: "px-1"
                  }, null, 8, op),
                  k(
                    " " + T(e.$t(e.title)),
                    1
                    /* TEXT */
                  )
                ]),
                _: 1
                /* STABLE */
              }),
              d(p, null, {
                default: u(() => [
                  d(r, { "no-gutters": "" }, {
                    default: u(() => [
                      D(
                        "p",
                        ap,
                        T(e.$t(`planning.${e.type}.welcome`)) + " " + T(e.username) + "! ",
                        1
                        /* TEXT */
                      ),
                      D(
                        "p",
                        ip,
                        T(e.$t(`planning.${e.type}.tooltip`)),
                        1
                        /* TEXT */
                      )
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  d(l, {
                    password: e.password,
                    "onUpdate:password": t[0] || (t[0] = (g) => e.password = g),
                    username: e.username,
                    email: e.email,
                    "onUpdate:valid": t[1] || (t[1] = (g) => e.passwordValid = g)
                  }, null, 8, ["password", "username", "email"]),
                  d(r, { "no-gutters": "" }, {
                    default: u(() => [
                      D("div", sp, [
                        d(c, {
                          variant: "filled",
                          type: "submit",
                          disabled: !e.valid || !e.passwordValid
                        }, {
                          default: u(() => [
                            k(
                              T(e.$t(`planning.${e.type}.submit`)),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 1
                          /* STABLE */
                        }, 8, ["disabled"]),
                        d(c, { onClick: e.close }, {
                          default: u(() => [
                            k(
                              T(e.$t("planning.administration.cancel")),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 1
                          /* STABLE */
                        }, 8, ["onClick"])
                      ])
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ]),
                _: 1
                /* STABLE */
              })
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "onSubmit"])
    ]),
    _: 1
    /* STABLE */
  });
}
const lp = /* @__PURE__ */ W(np, [["render", rp]]), cp = "planning-password";
function dp(e, t, n, o, a) {
  return {
    id: cp,
    component: lp,
    slot: se.DETACHED,
    position: {
      width: 400,
      top: "25%",
      left: "30%"
    },
    state: {
      headerTitle: n ? "planning.enroll.title" : "planning.reset.title",
      headerIcon: "mdi-login",
      infoUrlCallback: e.getHelpUrlCallback(
        "index.html#id_planner_login_logout",
        "vc-planner",
        re
      )
    },
    props: {
      token: t,
      type: n ? "enroll" : "reset",
      username: o,
      email: a
    }
  };
}
async function up(e) {
  const t = new URL(window.location.href), n = t.searchParams, o = n.get("username"), a = n.get("email"), i = n.get("reset-token"), s = n.get("enrollment"), r = n.get("verify-token");
  i ? e.windowManager.add(
    dp(
      e,
      i,
      s === "true",
      o,
      a
    ),
    S
  ) : r && (await zs({ token: r }), e.notifier.add({
    type: B.SUCCESS,
    message: "planning.administration.success.verified",
    timeout: 5e3
  }), e.windowManager.add(mo(e), S)), t.search = "", window.history.replaceState(null, "", t.toString());
}
function _p(e) {
  const t = ie({
    selectedId: void 0,
    sorting: "updatedDesc"
  });
  e.serviceUrl && !e.serviceUrl.endsWith("/") && (e.serviceUrl = `${e.serviceUrl}/`);
  let n;
  const o = M(null), a = {}, i = [], s = new Je("_id"), r = [], l = e.passwordValidation ?? {
    rules: [],
    excludeUsername: !1
  };
  let c = null, p, f, v;
  const m = M(!1);
  let g = () => {
  };
  function V(_) {
    if (!_)
      throw new Error("PlanningPlugin has been destroyed");
  }
  async function b(_) {
    n = await Ms({
      projectId: _
    });
  }
  let h = [];
  return {
    get name() {
      return S;
    },
    get version() {
      return re;
    },
    get mapVersion() {
      return fr;
    },
    get config() {
      return { ...ft(), ...e };
    },
    get state() {
      return t;
    },
    get project() {
      return n;
    },
    get user() {
      return o;
    },
    get planningInstances() {
      return s;
    },
    get instanceEditingSession() {
      return f;
    },
    get commentEditingSession() {
      return v;
    },
    get isEditing() {
      return m;
    },
    get catalogs() {
      return h;
    },
    get passwordValidation() {
      return l;
    },
    getProjectGroups() {
      return i;
    },
    getProjectUsers() {
      return Object.values(a);
    },
    async registerUser(_) {
      const { mapId: w, projectId: I } = this.config;
      await Va({
        email: _,
        mapId: w,
        projectId: I
      });
      const [C] = await As({
        projectId: I,
        text: _.split("@")[0]
      });
      return C && (a[C._id] = C), C;
    },
    getUserName(_) {
      var I;
      const w = yr(_, a);
      return w ? ((I = w.profile) == null ? void 0 : I.name) ?? w.username ?? w.emailName ?? _ : _;
    },
    async login(_) {
      if (V(c), o.value)
        throw new Error("Cannot log in, another user is already logged in.");
      const w = await wr(c, _, this.config.serviceUrl);
      w && (await wo(w, _.rememberMe, o, this.config), await _o(this.config.projectId, a), await Wt(c, this));
    },
    async logout() {
      if (V(c), !o.value)
        throw new Error("Cannot logout user. Not logged in.");
      Nn(c), await br(c), o.value = null, await Wt(c, this);
    },
    async startEditInstanceSession(_) {
      if (V(c), f || v)
        throw new Error(
          "Cannot start a session, while another session is active"
        );
      await _.activate();
      const w = await ad(c, this, _);
      return g = w.stopped.addEventListener(() => {
        f = void 0, m.value = !1;
      }), f = w, m.value = !0, w;
    },
    async startCommentSession(_) {
      if (V(c), f || v)
        throw new Error(
          "Cannot start a session, while another session is active"
        );
      await _.activate();
      const w = Dc(c, this, _);
      return g = w.stopped.addEventListener(() => {
        v = void 0, m.value = !1;
      }), v = w, m.value = !0, w;
    },
    // eslint-disable-next-line @typescript-eslint/no-misused-promises
    async initialize(_) {
      if (c = _, c.layerClassRegistry.registerClass(
        this[Q],
        Yt.className,
        Yt
      ), c.layerClassRegistry.registerClass(
        this[Q],
        Xt.className,
        Xt
      ), c.layerClassRegistry.registerClass(
        this[Q],
        Ge.className,
        Ge
      ), c.featureInfoClassRegistry.registerClass(
        this[Q],
        jo.className,
        jo
      ), p = Ri(
        new Wu(c),
        () => c.dynamicModuleId,
        (I) => _t(I, { writeId: !0, asObject: !0 }),
        (I) => {
          var E;
          const [C] = sn(
            I
          ).features;
          return ((E = C.getGeometry()) == null ? void 0 : E.getType()) === "Polygon" ? C : null;
        }
      ), await vr(this.config)) {
        h = await Iu(
          this.config.catalogs ?? [],
          this.config.serviceUrl,
          c
        );
        const I = await _r(this.config.serviceUrl);
        await wo(I, !0, o, this.config), await b(this.config.projectId), await _o(this.config.projectId, a), await hr(this.config.projectId, i), await Wt(c, this), await up(c), r.push(
          () => {
            Nn(_);
          },
          mu(_, this),
          hu(_, this),
          () => {
            g();
          },
          gu(_),
          td(_, this),
          Nc(_, this),
          c.moduleAdded.addEventListener((C) => {
            p == null || p.parseItems(
              C.config.flattenMesh,
              C._id
            ).catch((E) => {
              ee(S).error("Failed to parse flatten mesh", E);
            });
          }),
          c.moduleRemoved.addEventListener((C) => {
            p == null || p.removeModule(C._id);
          })
        );
      }
    },
    getDefaultOptions: ft,
    getFlattenMeshCollection() {
      if (!p)
        throw new Error(
          "Accessing flatten mesh collection prior to initialization"
        );
      return p;
    },
    getConfigEditors() {
      return [
        {
          component: tp,
          title: "planning.editor.title",
          infoUrlCallback: c == null ? void 0 : c.getHelpUrlCallback(
            "/components/plugins/planningToolConfig.html",
            "app-configurator"
          )
        }
      ];
    },
    toJSON() {
      var I;
      const _ = ft(), w = {
        serviceUrl: this.config.serviceUrl,
        projectId: this.config.projectId,
        mapId: this.config.mapId
      };
      return this.config.lockInterval !== _.lockInterval && (w.lockInterval = this.config.lockInterval), this.config.contentTreeWeight !== _.contentTreeWeight && (w.contentTreeWeight = this.config.contentTreeWeight), tt(this.config.metadataSchemas, _.metadataSchemas) || (w.metadataSchemas = this.config.metadataSchemas), this.config.commentIcons !== _.commentIcons && (w.commentIcons = this.config.commentIcons), this.config.terrainUrl !== _.terrainUrl && (w.terrainUrl = this.config.terrainUrl), this.config.isExtendedPlanner !== _.isExtendedPlanner && (w.isExtendedPlanner = this.config.isExtendedPlanner), ((I = this.config.catalogs) == null ? void 0 : I.length) !== _.catalogs.length && (w.catalogs = this.config.catalogs), this.config.passwordValidation && (w.passwordValidation = structuredClone(
        this.config.passwordValidation
      )), w;
    },
    i18n: {
      de: pr,
      en: gr
    },
    destroy() {
      f == null || f.cancel(), v == null || v.stop(), o.value && !o.value.rememberMe ? this.logout() : to(""), o.value = null, [...s].forEach((_) => {
        _.destroy();
      }), s.clear(), r.forEach((_) => _()), r.splice(0), p == null || p.destroy(), p = void 0, c = null;
    }
  };
}
export {
  _p as default
};
