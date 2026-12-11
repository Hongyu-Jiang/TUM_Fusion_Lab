var Oe = Object.defineProperty;
var Me = (e, t, o) => t in e ? Oe(e, t, { enumerable: !0, configurable: !0, writable: !0, value: o }) : e[t] = o;
var G = (e, t, o) => Me(e, typeof t != "symbol" ? t + "" : t, o);
import { mercatorToCartesian as P, cartesianToMercator as Ve, VectorLayer as Ee, mercatorProjection as Ie, markVolatile as Le, CesiumMap as M, LayerState as se, AbstractInteraction as Te, VcsEvent as te, EventType as ke, Category as Fe, writeGeoJSONFeature as _e, parseGeoJSON as Re, writeGeoJSON as Ge, FeatureVisibilityAction as Y, Viewpoint as Be, Projection as H, initialBearingBetweenCoords as Ne, SessionType as Q, cursorMap as le, moduleIdSymbol as De } from "../../../assets/core.js";
import { shallowRef as oe, watch as T, reactive as K, defineComponent as We, inject as je, ref as _, onUnmounted as Ue, computed as Pe, resolveComponent as E, openBlock as q, createBlock as ze, withCtx as S, createElementBlock as ce, Fragment as de, createVNode as m, createElementVNode as L, toDisplayString as j, createTextVNode as ue, nextTick as He } from "../../../assets/vue.js";
import { ol$Observable$unByKey as B, ol$style$Style as $, ol$style$Stroke as fe, ol$geom$LineString as z, ol$style$Icon as ge, ol$geom$Point as pe, ol$Feature as xe } from "../../../assets/ol.js";
import { Cartesian3 as I, Ray as Ze, Math as Qe } from "../../../assets/cesium.js";
import { createSupportedMapMappingFunction as Ye, createListExportAction as $e, downloadText as Je, createListImportAction as Xe, importIntoLayer as Ke, makeEditorCollectionComponentClass as qe, createZoomToFeatureAction as et, VcsHelp as tt, VcsFormSection as ot, VcsCoordinate as it, VcsFormButton as nt, VcsCheckbox as st, VcsTextField as at, WindowSlot as rt, ToolboxType as lt } from "../../../assets/ui.js";
import { VSheet as ct, VDivider as dt, VContainer as ut, VRow as ft, VCol as gt } from "../../../assets/vuetify.js";
const O = "@vcmap/line-of-sight", pt = "1.0.2", vt = "^6.0", b = {
  OFF: 1,
  ERROR: 2,
  WARN: 4,
  INFO: 8,
  DEBUG: 16
}, k = {
  ERROR: 0,
  WARN: 0,
  INFO: 0,
  DEBUG: 0
};
k.ERROR = b.ERROR | b.WARN | b.INFO | b.DEBUG;
k.WARN = b.WARN | b.INFO | b.DEBUG;
k.INFO = b.INFO | b.DEBUG;
k.DEBUG = b.DEBUG;
const U = {
  useTimestamp: !1,
  logLevel: b.INFO
}, x = /* @__PURE__ */ new Map();
x.set(b.ERROR, "error");
x.set(b.WARN, "warn");
x.set(b.INFO, "info");
x.set(b.DEBUG, "log");
class mt {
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
  error(t, ...o) {
    U.logLevel & k.ERROR && this._log(String(t), b.ERROR, o);
  }
  /**
   * Logs a warning message
   * @param {string} msg The message to log.
   * @param {...any} optArgs
   */
  warning(t, ...o) {
    U.logLevel & k.WARN && this._log(String(t), b.WARN, o);
  }
  /**
   * Deprecate a function. deprecations are stored on the logger
   * @param {string} functionName
   * @param {string=} alternativeFunctionName
   */
  deprecate(t, o) {
    const i = String(t), n = o ? String(o) : null;
    if (!this.deprecations.has(i)) {
      this.deprecations.set(i, n || null);
      let l = `${i} has been deprecated and will be removed`;
      n && (l = `${l}. ${n}`), this.warning(l);
    }
  }
  /**
   * Logs an info message
   * @param {string} msg The message to log.
   * @param {...any} optArgs
   */
  info(t, ...o) {
    U.logLevel & k.INFO && this._log(String(t), b.INFO, o);
  }
  /**
   * Logs a debug message
   * @param {string} msg The message to log.
   * @param {...any} optArgs
   */
  debug(t, ...o) {
    U.logLevel & k.DEBUG && this._log(String(t), b.DEBUG, o);
  }
  /**
   * Alias for debug
   * @param {string} msg The message to log.
   * @param {...any} optArgs
   */
  log(t, ...o) {
    U.logLevel & k.DEBUG && this._log(String(t), b.DEBUG, o);
  }
  /**
   * Logs a message
   * @param {string} msg The message to log.
   * @param {LOG_LEVEL} level
   * @param {Array} optArgs
   * @private
   */
  _log(t, o, i) {
    let n = t;
    this.className && (n = `[${this.className}] ${n}`), console[x.get(o)](n, ...i), o & b.ERROR && (console.group(), console.trace(), console.groupEnd());
  }
}
const ie = /* @__PURE__ */ new Map();
function ht(e) {
  const t = new mt(e);
  return ie.set(e, t), t;
}
function he(e) {
  return ie.has(e) ? ie.get(e) : ht(e);
}
const F = {
  altitudeMode: "offset",
  offset: 1.6
};
function we(e) {
  const t = new $({
    stroke: new fe({
      color: [10, 255, 10, 1],
      width: 1.25
    })
  }), o = [t], i = e.getGeometry();
  if (!(i instanceof z))
    return o;
  const n = e.get("intersection");
  if (i && n) {
    t.setGeometry(
      new z([i.getCoordinates()[0], n])
    );
    const l = new $({
      stroke: new fe({
        color: [255, 50, 50, 1],
        width: 1.25
      }),
      geometry: new z([n, i.getCoordinates()[1]])
    });
    o.push(l);
  }
  return o;
}
function ae(e) {
  const t = e.getGeometry();
  if (!(t instanceof z))
    return [];
  const o = new $({
    image: new ge({
      src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeCAYAAAA7MK6iAAAA/ElEQVRIS+2VYQ0CMQyF7xyAA3AACjgJSDgUAAoAB6AAHCABUABSkMB7yZYszUHX/llC1mTZ7W7rt77rurYpZG0hbuMFj7DhDo39xbN5D5iwG9osAN/ox1a4B9wDchagLcZHC9wDXgJwFZCVVXIPeEjqKcCUPNs84Oh8Ex6YXCYo13nAjDgmVtzEywq3gncAMFLCpe3x4pCrtQXMKJ+K4zm+M3rVLOAe3uQxkoDs7K7gX/+mSj2kzn8lFyOcoK1DEUkj5s10CtUrq3xajlMEsXqxSqVmqlpcWMFqjcWEKjVVqsml5ornOHXwuhCeHxjfVVoywQO2+P86txj4A5HGNh+APwx4AAAAAElFTkSuQmCC"
    }),
    geometry: t ? new pe(t.getCoordinates()[0]) : void 0
  }), i = new $({
    image: new ge({
      src: `data:image/png;base64,
	iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAGXRFWHRTb2Z0
	d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyZpVFh0WE1MOmNvbS5hZG9i
	ZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2Vo
	aUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6
	bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTM4IDc5
	LjE1OTgyNCwgMjAxNi8wOS8xNC0wMTowOTowMSAgICAgICAgIj4gPHJkZjpS
	REYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJk
	Zi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIg
	eG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxu
	czp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1s
	bnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9S
	ZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9w
	IENDIDIwMTcgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlk
	OkFDN0M0MEFGOEZFQTExRTg5QjBDQ0NCMTJDOTk4NkYwIiB4bXBNTTpEb2N1
	bWVudElEPSJ4bXAuZGlkOkFDN0M0MEIwOEZFQTExRTg5QjBDQ0NCMTJDOTk4
	NkYwIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9Inht
	cC5paWQ6QUM3QzQwQUQ4RkVBMTFFODlCMENDQ0IxMkM5OTg2RjAiIHN0UmVm
	OmRvY3VtZW50SUQ9InhtcC5kaWQ6QUM3QzQwQUU4RkVBMTFFODlCMENDQ0Ix
	MkM5OTg2RjAiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94
	OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz5AejVAAAABI0lEQVR42uyW
	0Q2DIBCGi+kCrMAKrkBHYAVXYIWu4Ap2hDqCjlBH0BHokfBwIYoc0PrCJX+s
	Mfz3ccr1mDHmdmXcUxYxxlq4SCcbM2gBvWBDG8nMViBWEDbx2y470ArSJE9C
	cuUSmAhZSF4MwO189RIo96w7gigJ8EHGNqEA9REV0dkA3g6HnWqEtJYAGJCh
	OPkI96RC/k3EQWnRUePo6MWGCD1sCAabA6CGzAXAlXgmACy5ALO7cvQ6LgFI
	jTGrFbt3aBI1lWpEfSKALAXAvW4YI136z8hCTCWTkwAQiA60YtslW4ofS52I
	YCiRXpecycMIsRH50aHf6qzlHm4kowL+wgd4jf+sQJGoABWgAlSAHIDt5P7n
	rVjgiRl8kka3rwADAMwaCzW8j1/1AAAAAElFTkSuQmCC`
    }),
    geometry: t != null && t.getCoordinates()[1] ? new pe(t.getCoordinates()[1]) : void 0
  });
  return [...we(e), o, i];
}
function N(e, t, o) {
  var s;
  const i = e.getScene(), n = (s = o.getGeometry()) == null ? void 0 : s.getCoordinates();
  let l;
  if (n) {
    const r = P(n[0]), a = P(n[1]), d = I.subtract(a, r, new I()), v = new Ze(r, d), w = (
      // @ts-expect-error {Property '_rootCollection' does not exist on type 'VectorObliqueImpl'.}
      // eslint-disable-next-line no-underscore-dangle
      t.getImplementationsForMap(e)[0]._rootCollection
    ), h = w.get(0), C = w.get(2), u = [];
    for (let g = 0; g < h.length; g++)
      u.push(h.get(g));
    for (let g = 0; g < C.length; g++)
      u.push(C.get(g));
    if (l = i == null ? void 0 : i.pickFromRay(v, u), l != null && l.position) {
      const g = I.distance(
        r,
        l.position
      ), f = I.distance(r, a);
      if (g < f)
        return Ve(l.position);
    }
  }
}
function J(e) {
  const t = e == null ? void 0 : e.getGeometry();
  return !!t && t.getType() === "LineString";
}
function wt(e) {
  const t = [
    e.on("propertychange", (o) => {
      var l, s, r;
      const { key: i, oldValue: n } = o;
      if (i === "viewpoint_altitudeMode") {
        if (e.get(i) === "absolute" && n === "offset") {
          const a = e.getGeometry().getCoordinates();
          a[0][2] -= e.get("viewpoint_offset"), (l = e.getGeometry()) == null || l.setCoordinates(a);
        } else if (e.get(i) === "offset" && n === "absolute") {
          const a = e.getGeometry().getCoordinates();
          a[0][2] += e.get("viewpoint_offset"), (s = e.getGeometry()) == null || s.setCoordinates(a);
        }
      } else if (i === "viewpoint_offset" && e.get("viewpoint_altitudeMode") === "offset") {
        const a = e.getGeometry().getCoordinates();
        a[0][2] += e.get(i) - n, (r = e.getGeometry()) == null || r.setCoordinates(a);
      }
    })
  ];
  return () => {
    t.forEach((o) => B(o));
  };
}
async function yt(e) {
  const t = new Ee({
    projection: Ie.toJSON(),
    name: "line-of-sight-layer"
  });
  Le(t), t.setStyle(we), await t.activate(), e.layers.add(t);
  const o = /* @__PURE__ */ new Map(), i = t.getSource(), n = [
    i.on("addfeature", ({ feature: s }) => {
      if (!J(s)) {
        s && (t.removeFeaturesById([s.getId()]), he(O).warning(
          "feature no valid LineOfSight feature, therefore removed."
        ));
        return;
      }
      s.getProperty("viewpoint_altitudeMode") || s.setProperties({
        olcs_altitudeMode: "absolute",
        viewpoint_altitudeMode: F.altitudeMode,
        viewpoint_offset: F.offset
      }), o.set(s, wt(s));
    }),
    i.on("removefeature", ({ feature: s }) => {
      var r;
      s && ((r = o.get(s)) == null || r(), o.delete(s));
    })
  ], l = e.maps.mapActivated.addEventListener(async (s) => {
    s instanceof M ? await t.activate() : t.deactivate();
  });
  return {
    layer: t,
    destroy() {
      B(n), o.forEach((s) => s()), o.clear(), e.layers.remove(t), t.destroy(), l();
    }
  };
}
function At(e, t, o) {
  const i = oe(), n = T(i, (a, d) => {
    if (d)
      if (t.collection.has(d)) {
        const v = t.getListItemForItem(d);
        v && t.selection.value.includes(v) && t.selection.value.length === 1 && (t.selection.value = []);
      } else
        o.removeFeaturesById([d.getId()]);
  }), l = T(
    t.selection,
    (a, d) => {
      (a.length > 1 || !a.length) && i.value && (i.value = void 0), d.forEach((v) => {
        const w = t.collection.getByKey(v.name);
        w == null || w.setStyle();
      }), a.forEach((v) => {
        var w;
        o.featureVisibility.showObjects([v.name]), (w = t.collection.getByKey(v.name)) == null || w.setStyle(ae);
      });
    }
  ), s = t.collection.removed.addEventListener((a) => {
    i.value === a && (i.value = void 0);
  }), r = o.stateChanged.addEventListener(
    (a) => {
      a !== se.ACTIVE && i.value && (e.windowManager.remove(
        t.getEditorWindowId(i.value)
      ), i.value = void 0);
    }
  );
  return {
    activeLineOfSightFeature: i,
    destroy() {
      var a;
      s(), n(), l(), r(), (a = i.value) == null || a.dispose(), i.value = void 0;
    }
  };
}
function ye(e, t, o) {
  return new xe({
    title: "lineOfSight.temporary",
    geometry: new z(e),
    olcs_altitudeMode: "absolute",
    viewpoint_altitudeMode: t,
    viewpoint_offset: o
  });
}
class St extends Te {
  constructor(o, i) {
    super(ke.CLICK);
    G(this, "_viewpointSet", new te());
    G(this, "_line");
    G(this, "_finished", new te());
    G(this, "viewpointAltitudeMode");
    G(this, "_viewpointOffset");
    this.viewpointAltitudeMode = o ?? F.altitudeMode, this._viewpointOffset = i ?? F.offset, this.setActive();
  }
  get finished() {
    return this._finished;
  }
  get viewpointSet() {
    return this._viewpointSet;
  }
  set offset(o) {
    this._line && this._line.set("viewpoint_offset", o), this._viewpointOffset = o;
  }
  get offset() {
    return this._viewpointOffset;
  }
  pipe(o) {
    if (o.position && !o.position.every((i) => i === 0))
      if (this._line) {
        const i = this._line.getGeometry();
        i.setCoordinates(
          i.getCoordinates().concat([o.position])
        ), this.setActive(!1), this._finished.raiseEvent(this._line);
      } else {
        const i = [...o.position];
        this.viewpointAltitudeMode === "offset" && (i[2] += this._viewpointOffset), this._line = ye(
          [i],
          this.viewpointAltitudeMode,
          this._viewpointOffset
        ), this._viewpointSet.raiseEvent(this._line);
      }
    return Promise.resolve(o);
  }
  destroy() {
    this._finished.destroy(), this._viewpointSet.destroy(), super.destroy();
  }
}
class ne extends Fe {
  static get className() {
    return "LineOfSightCategory";
  }
  // eslint-disable-next-line class-methods-use-this
  _serializeItem(t) {
    return _e(t, {
      asObject: !0,
      writeId: !0
    });
  }
  // eslint-disable-next-line class-methods-use-this
  _deserializeItem(t) {
    const [o] = Re(t).features;
    return J(o) ? Promise.resolve(o) : Promise.reject(new Error("could not deserialize item"));
  }
}
function bt(e) {
  let t, o = 0;
  const i = new Set(
    e.map((n) => n.get("title"))
  );
  for (; !t; )
    o += 1, i.has(`lineOfSight-${o}`) || (t = `lineOfSight-${o}`);
  return t;
}
const X = {
  visible: "$vcsCheckboxChecked",
  indeterminate: "$vcsCheckboxIndeterminate",
  hidden: "$vcsCheckbox"
};
function ve(e) {
  const { hiddenObjects: t } = e.featureVisibility, o = e.getFeatures(), i = o.filter(
    (n) => t[n.getId()]
  );
  return i.length === o.length ? "hidden" : i.length === 0 ? "visible" : "indeterminate";
}
function Ct(e, t, o) {
  function i() {
    return o.featureVisibility.hiddenObjects[e.getId()] ? "hidden" : "visible";
  }
  let n = i();
  const l = K({
    name: "visibilityAction",
    icon: X[n],
    callback() {
      n === "visible" ? o.featureVisibility.hideObjects([e.getId()]) : (o.featureVisibility.showObjects([e.getId()]), t.maps.activeMap instanceof M && e.set(
        "intersection",
        N(t.maps.activeMap, o, e)
      ));
    }
  }), s = o.featureVisibility.changed.addEventListener(
    (r) => {
      (r.action === Y.HIDE || r.action === Y.SHOW) && r.ids.some((a) => a === e.getId()) && (n = i(), l.icon = X[n]);
    }
  );
  return {
    action: l,
    destroy() {
      s();
    }
  };
}
function Ot(e, t) {
  let o = ve(t);
  const i = K({
    name: "globalVisibilityAction",
    icon: X[o],
    callback() {
      if (o === "visible")
        t.featureVisibility.hideObjects(
          t.getFeatures().map((a) => a.getId())
        );
      else {
        t.featureVisibility.clearHiddenObjects();
        const { activeMap: a } = e.maps;
        a instanceof M && t.getFeatures().forEach((d) => {
          d.set(
            "intersection",
            N(a, t, d)
          );
        });
      }
    }
  });
  function n() {
    o = ve(t), i.icon = X[o];
  }
  const l = t.featureVisibility.changed.addEventListener(
    (a) => {
      (a.action === Y.HIDE || a.action === Y.SHOW) && n();
    }
  ), s = t.stateChanged.addEventListener(
    (a) => {
      a === se.ACTIVE ? i.disabled = !1 : i.disabled = !0;
    }
  ), r = [
    t.source.on("addfeature", n),
    t.source.on("removefeature", n)
  ];
  return {
    action: {
      action: i,
      owner: O
    },
    destroy() {
      l(), r.forEach((a) => B(a)), s();
    }
  };
}
async function Mt(e, t) {
  const o = t.lineOfSightLayer, { collectionComponent: i } = await e.categoryManager.requestCategory(
    {
      type: ne.className,
      name: "LineOfSight",
      title: "lineOfSight.linesOfSight",
      keyProperty: "id_"
    },
    O,
    {
      selectable: !0,
      renamable: !0,
      removable: !0
    }
  ), { collection: n } = i;
  i.addItemMapping({
    mappingFunction: Ye(
      [M.className],
      e.maps
    ),
    owner: O
  });
  const l = (u, g, f) => {
    const y = u.getProperties();
    f.title = y.title, f.titleChanged = (c) => {
      u.set("title", c), f.title = c;
    };
    const { action: A, destroy: Z } = Ct(
      u,
      e,
      o
    ), D = et(
      { name: "lineOfSight.zoomTo" },
      u,
      e.maps
    );
    D && f.actions.push(D), f.actions.push(A), f.destroyFunctions.push(Z);
  };
  e.categoryManager.addMappingFunction(
    () => !0,
    l,
    O,
    [i.id]
  );
  const { action: s, destroy: r } = $e(
    i.selection,
    () => {
      const u = i.selection.value.map((f) => i.collection.getByKey(f.name)).filter((f) => !!f), g = Ge({ features: u }, { prettyPrint: !0 });
      typeof g == "string" && Je(g, "linesOfSight.json");
    },
    O
  ), { action: a, destroy: d } = Xe(
    async (u) => {
      const g = [], f = o.getSource().on("addfeature", ({ feature: A }) => {
        g.push(A);
      }), y = await Ke(u, e, o, {
        predicate: J
      });
      return y && g.forEach((A) => {
        o.getFeatureById(A.getId()) && (t.collectionComponent.collection.add(
          A
        ), e.maps.activeMap instanceof M && A.set(
          "intersection",
          N(
            e.maps.activeMap,
            o,
            A
          )
        ));
      }), B(f), y;
    },
    e.windowManager,
    O,
    "category-manager"
  ), { action: v, destroy: w } = Ot(e, o);
  i.addActions([
    s,
    a,
    v
  ]);
  const h = qe(
    e,
    i,
    {
      editor: (u) => Ce(
        e,
        i.getEditorWindowId(u),
        u
      )
    }
  ), C = [
    n.added.addEventListener((u) => {
      J(u) ? o.getFeatureById(u.getId()) || o.addFeatures([u]) : (he(O).error("Found invalid feature in collection, removing"), n.remove(u));
    }),
    n.removed.addEventListener((u) => {
      o.removeFeaturesById([u.getId()]);
    })
  ];
  return {
    collectionComponent: h,
    destroy() {
      r(), d(), w(), C.forEach((u) => u());
    }
  };
}
function Ae(e) {
  return e === "returnTo" ? "lineOfSight.returnToViewpoint" : "lineOfSight.jumpToViewpoint";
}
function ee(e, t, o) {
  e.active = t === "returnTo", e.title = Ae(t), e.icon = t === "loading" ? "$vcsProgress" : "mdi-human-male", e.disabled = t === "loading" || o;
}
function Vt(e, t) {
  const o = e[2] > t[2] ? [e[0], e[1], t[2]] : [t[0], t[1], e[2]], i = P(e), n = P(t), l = P(o), s = I.subtract(
    n,
    i,
    new I()
  ), r = I.subtract(
    l,
    i,
    new I()
  );
  I.normalize(s, s), I.normalize(r, r);
  let a = Qe.toDegrees(
    Math.acos(I.dot(s, r))
  );
  e[2] > t[2] && (a -= 90);
  const d = H.mercatorToWgs84(e), v = H.mercatorToWgs84(t);
  return {
    cameraPosition: d,
    heading: Ne(d, v),
    roll: 0,
    distance: 0,
    pitch: a,
    animate: !0
  };
}
function Et(e, t) {
  var s, r;
  let o, i = () => {
  };
  const n = K({
    name: "lineOfSight-jumpToViewpoint",
    title: Ae("jumpTo"),
    icon: "mdi-human-male",
    active: !1,
    disabled: ((s = e.maps.activeMap) == null ? void 0 : s.movementApiCallsDisabled) ?? !1,
    async callback() {
      var v, w, h, C, u;
      const { activeMap: a } = e.maps, d = (w = (v = t.value) == null ? void 0 : v.getGeometry()) == null ? void 0 : w.getCoordinates();
      if (d && !o && a) {
        o = await ((h = e.maps.activeMap) == null ? void 0 : h.getViewpoint()) || void 0;
        const g = (C = a.getScene()) == null ? void 0 : C.camera;
        let f;
        i = () => {
          f == null || f(), o = void 0, ee(n, "jumpTo", a.movementApiCallsDisabled), i = () => {
          };
        };
        const y = Vt(
          d[0],
          d[1]
        );
        ee(n, "loading", a.movementApiCallsDisabled), await ((u = e.maps.activeMap) == null ? void 0 : u.gotoViewpoint(
          new Be(y)
        )), ee(n, "returnTo", a.movementApiCallsDisabled), f = g == null ? void 0 : g.changed.addEventListener(() => {
          i();
        });
      } else o && (await (a == null ? void 0 : a.gotoViewpoint(o)), i());
    }
  }), l = (r = e.maps.activeMap) == null ? void 0 : r.movementDisabledChanged.addEventListener((a) => {
    n.disabled = a.apiCalls;
  });
  return {
    action: n,
    destroy() {
      i(), l == null || l();
    },
    removeCachedView() {
      i();
    }
  };
}
function Se(e, t) {
  var i;
  const o = (i = e == null ? void 0 : e.getGeometry()) == null ? void 0 : i.getCoordinates()[t];
  return o && H.mercatorToWgs84(o);
}
function me(e, t) {
  const o = Se(e, 0), i = e == null ? void 0 : e.get("viewpoint_offset");
  return o && t === "offset" && i && (o[2] -= i), o;
}
function It(e) {
  return Se(e, 1);
}
const Lt = We({
  name: "LineOfSightWindow",
  components: {
    VSheet: ct,
    VDivider: dt,
    VContainer: ut,
    VRow: ft,
    VCol: gt,
    VcsHelp: tt,
    VcsFormSection: ot,
    VcsCoordinate: it,
    VcsFormButton: nt,
    VcsCheckbox: st,
    VcsTextField: at
  },
  props: {
    featureId: {
      type: String,
      default: void 0,
      required: !1
    },
    windowState: {
      type: Object,
      default: () => ({})
    }
  },
  setup(e) {
    var Z, D;
    const t = je("vcsApp"), o = t.plugins.getByKey(O), {
      activeLineOfSightFeature: i,
      collectionComponent: n,
      editorSession: l,
      lineOfSightLayer: s
    } = o, { windowState: r } = e, a = _(!1), d = _(
      ((Z = l.value) == null ? void 0 : Z.altitudeMode) ?? F.altitudeMode
    ), v = _(
      ((D = l.value) == null ? void 0 : D.offset) ?? F.offset
    ), w = _(), h = _(), C = _(), u = _(), {
      action: g,
      destroy: f,
      removeCachedView: y
    } = Et(t, i);
    let A = [];
    return T(
      i,
      (c) => {
        y(), A.forEach((p) => B(p)), A = [], c && (A = [
          c.on("propertychange", ({ key: p }) => {
            p === "viewpoint_altitudeMode" ? u.value = c.get(p) : p === "title" ? r.headerTitle = c.get(p) : p === "viewpoint_offset" && (h.value = c.get(p));
          }),
          c.getGeometry().on("change", () => {
            const { activeMap: p } = t.maps;
            p instanceof M && c.set(
              "intersection",
              N(p, s, c)
            );
          })
        ], u.value = c.getProperty(
          "viewpoint_altitudeMode"
        ), h.value = c.get("viewpoint_offset"), w.value = me(
          c,
          u.value
        ), C.value = It(c), a.value = n.collection.has(c));
      },
      { immediate: !0 }
    ), T(
      () => e.featureId,
      () => {
        var c;
        if (e.featureId && ((c = i == null ? void 0 : i.value) == null ? void 0 : c.getId()) !== e.featureId) {
          const p = s.getFeatureById(e.featureId);
          p && (i.value = p);
        }
      },
      { immediate: !0 }
    ), T(d, () => {
      var c;
      ((c = l.value) == null ? void 0 : c.type) === Q.CREATE && (l.value.altitudeMode = d.value);
    }), T(v, (c) => {
      var p;
      ((p = l.value) == null ? void 0 : p.type) === Q.CREATE && (l.value.offset = c);
    }), T(u, (c) => {
      var p;
      c && ((p = i.value) == null || p.set(
        "viewpoint_altitudeMode",
        c
      ), w.value = me(
        i.value,
        c
      ));
    }), Ue(() => {
      var c;
      A.forEach((p) => B(p)), f(), (c = l.value) == null || c.stop();
    }), {
      sessionType: Pe(() => {
        var c;
        return (c = l.value) == null ? void 0 : c.type;
      }),
      SessionType: Q,
      altitudeModeOnCreation: d,
      offsetOnCreation: v,
      viewpointAltitudeMode: u,
      viewpointOffset: h,
      viewpointPosition: w,
      targetPosition: C,
      headerActions: [g],
      updateViewpointAltitudeMode(c) {
        var p;
        y(), (p = i.value) == null || p.set("viewpoint_altitudeMode", c);
      },
      /** @param value Coordinate as WGS84 */
      updateViewpointPosition(c) {
        var W;
        y();
        const p = H.wgs84ToMercator(c), V = (W = i.value) == null ? void 0 : W.getGeometry(), R = V == null ? void 0 : V.getCoordinates();
        V && R && (u.value === "offset" && h.value && (p[2] += h.value), V.setCoordinates([p, R[1]]));
      },
      updateViewpointOffset(c) {
        var p;
        (p = i.value) == null || p.set(
          "viewpoint_offset",
          Number(c)
        );
      },
      /** @param value Coordinate as WGS84 */
      updateTargetPosition(c) {
        var W;
        y();
        const p = H.wgs84ToMercator(c), V = (W = i.value) == null ? void 0 : W.getGeometry(), R = V == null ? void 0 : V.getCoordinates();
        V && R && (R[1] = p, V.setCoordinates(R));
      },
      async createNewLineOfSight() {
        await o.startCreateLineOfSightSession(
          u.value,
          h.value
        );
      },
      isPersisted: a,
      addToMyWorkspace() {
        const c = i.value;
        c && (c.set(
          "title",
          bt([...n.collection])
        ), n.collection.add(c), n.selection.value = [
          n.getListItemForItem(c)
        ], a.value = !0);
      },
      cancel() {
        var c;
        (c = l.value) == null || c.stop();
      },
      refresh() {
        const { activeMap: c } = t.maps, p = i.value;
        p && c instanceof M && p.set(
          "intersection",
          N(c, s, p)
        );
      }
    };
  }
}), Tt = (e, t) => {
  const o = e.__vccOpts || e;
  for (const [i, n] of t)
    o[i] = n;
  return o;
}, kt = /* @__PURE__ */ L(
  "svg",
  {
    width: "46",
    height: "42",
    viewBox: "0 0 46 42",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  },
  [
    /* @__PURE__ */ L("path", {
      d: "M22 23.25c0 .189-.091.47-.473.83-.384.363-.992.736-1.827 1.07-1.665.666-4.033 1.1-6.7 1.1s-5.035-.434-6.7-1.1c-.835-.334-1.443-.707-1.827-1.07-.381-.36-.473-.641-.473-.83s.091-.47.473-.83c.384-.363.992-.736 1.827-1.07 1.665-.666 4.033-1.1 6.7-1.1s5.035.434 6.7 1.1c.835.334 1.444.707 1.827 1.07.381.36.473.641.473.83Z",
      fill: "#409D76",
      "fill-opacity": ".212",
      stroke: "#409D76",
      "stroke-width": "2"
    }),
    /* @__PURE__ */ L("path", {
      d: "m7.252 23.783-.1-.079a2.06 2.06 0 0 1-.248-2.901 10.4 10.4 0 0 0 1.95-3.946 16.2 16.2 0 0 0 .417-3.625v-.063a2.26 2.26 0 0 0-.4 1.295c-.09 1.18-1.024 2.043-2.138 2.043l-.049-.004h-.097c-1.222-.066-2.12-1.07-2.055-2.244.063-2.42 1.54-4.653 3.764-5.664a6.38 6.38 0 0 1 6.392.555l.965.69c.386.278.816.493 1.268.636l1.048.33c.939.218 1.62 1.127 1.564 2.144a2.08 2.08 0 0 1-.695 1.449c-.416.373-.96.561-1.513.535-.228-.024-.416-.036-.638-.106l-1.113-.354a8.8 8.8 0 0 1-1.963-.896v.652c0 .029.016.069.049.092a16.2 16.2 0 0 1 4.577 7.152c.34 1.176-.301 2.337-1.407 2.657a2.2 2.2 0 0 1-.652.099h-.04a2.16 2.16 0 0 1-2.016-1.418 14 14 0 0 0-1.609-3.43 16 16 0 0 1-2.21 4.042 2.27 2.27 0 0 1-1.726.806c-.465 0-.93-.147-1.325-.447M11.508 7.27c-1.685.045-3.04-1.306-3.08-2.995.043-1.712 1.438-3.05 3.113-3.023 1.722-.043 3.078 1.309 3.12 2.987l-.02.33c-.178 1.557-1.48 2.703-2.994 2.703z",
      fill: "#333"
    }),
    /* @__PURE__ */ L("path", {
      stroke: "#409D76",
      "stroke-width": "2",
      d: "m17.907 24.9 25.107 14.992"
    }),
    /* @__PURE__ */ L("path", {
      d: "m34.5 39.15 9.323 1.195-2.41-5.095",
      stroke: "#409D76",
      "stroke-width": "2",
      "stroke-linecap": "round"
    })
  ],
  -1
  /* HOISTED */
), Ft = { class: "d-flex w-full justify-end px-2 pt-2 pb-1" }, _t = { class: "px-1 py-0" }, Rt = { class: "px-2 py-0" }, Gt = { class: "d-flex w-full justify-space-between px-2 pt-2 pb-1" };
function Bt(e, t, o, i, n, l) {
  const s = E("v-col"), r = E("v-row"), a = E("VcsHelp"), d = E("VcsCheckbox"), v = E("VcsTextField"), w = E("v-divider"), h = E("VcsFormButton"), C = E("VcsCoordinate"), u = E("v-container"), g = E("VcsFormSection"), f = E("v-sheet");
  return q(), ze(f, null, {
    default: S(() => [
      e.sessionType === e.SessionType.CREATE ? (q(), ce(
        de,
        { key: 0 },
        [
          m(a, null, {
            default: S(() => [
              m(r, { "no-gutters": "" }, {
                default: S(() => [
                  m(s, {
                    cols: "2",
                    class: "pr-1 d-flex justify-center"
                  }, {
                    default: S(() => [
                      kt
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  m(s, { class: "pl-1" }, {
                    default: S(() => [
                      L(
                        "p",
                        null,
                        j(e.$t("lineOfSight.createHelp")),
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
          m(r, {
            "no-gutters": "",
            class: "px-1"
          }, {
            default: S(() => [
              m(s, null, {
                default: S(() => [
                  m(d, {
                    modelValue: e.altitudeModeOnCreation,
                    "onUpdate:modelValue": t[0] || (t[0] = (y) => e.altitudeModeOnCreation = y),
                    "true-value": "offset",
                    "false-value": "absolute",
                    label: "lineOfSight.hasOffset"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
                /* STABLE */
              }),
              m(s, { cols: "3" }, {
                default: S(() => [
                  m(v, {
                    modelValue: e.offsetOnCreation,
                    "onUpdate:modelValue": t[1] || (t[1] = (y) => e.offsetOnCreation = y),
                    modelModifiers: { number: !0 },
                    type: "number",
                    unit: "m",
                    placeholder: "0"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
                /* STABLE */
              })
            ]),
            _: 1
            /* STABLE */
          }),
          m(w),
          L("div", Ft, [
            m(h, {
              onClick: t[2] || (t[2] = (y) => e.cancel()),
              tooltip: "lineOfSight.cancel"
            }, {
              default: S(() => [
                ue(
                  j(e.$t("lineOfSight.cancel")),
                  1
                  /* TEXT */
                )
              ]),
              _: 1
              /* STABLE */
            })
          ])
        ],
        64
        /* STABLE_FRAGMENT */
      )) : (q(), ce(
        de,
        { key: 1 },
        [
          m(g, {
            heading: "lineOfSight.viewpoint",
            "header-actions": e.headerActions
          }, {
            default: S(() => [
              m(u, { class: "py-0 px-1" }, {
                default: S(() => [
                  m(r, { "no-gutters": "" }, {
                    default: S(() => [
                      L(
                        "span",
                        _t,
                        j(e.$t("lineOfSight.position")),
                        1
                        /* TEXT */
                      )
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  m(r, { "no-gutters": "" }, {
                    default: S(() => [
                      m(s, null, {
                        default: S(() => [
                          m(C, {
                            "model-value": e.viewpointPosition,
                            "onUpdate:modelValue": e.updateViewpointPosition
                          }, null, 8, ["model-value", "onUpdate:modelValue"])
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  m(r, { "no-gutters": "" }, {
                    default: S(() => [
                      m(s, null, {
                        default: S(() => [
                          m(d, {
                            "model-value": e.viewpointAltitudeMode,
                            "onUpdate:modelValue": e.updateViewpointAltitudeMode,
                            "true-value": "offset",
                            "false-value": "absolute",
                            label: "lineOfSight.hasOffset"
                          }, null, 8, ["model-value", "onUpdate:modelValue"])
                        ]),
                        _: 1
                        /* STABLE */
                      }),
                      m(s, { cols: "3" }, {
                        default: S(() => [
                          m(v, {
                            "model-value": e.viewpointOffset,
                            "onUpdate:modelValue": e.updateViewpointOffset,
                            type: "number",
                            unit: "m",
                            placeholder: "0"
                          }, null, 8, ["model-value", "onUpdate:modelValue"])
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
          }, 8, ["header-actions"]),
          m(g, { heading: "lineOfSight.target" }, {
            default: S(() => [
              m(r, { "no-gutters": "" }, {
                default: S(() => [
                  L(
                    "span",
                    Rt,
                    j(e.$t("lineOfSight.position")),
                    1
                    /* TEXT */
                  )
                ]),
                _: 1
                /* STABLE */
              }),
              m(r, {
                "no-gutters": "",
                class: "px-1"
              }, {
                default: S(() => [
                  m(C, {
                    "model-value": e.targetPosition,
                    "onUpdate:modelValue": e.updateTargetPosition
                  }, null, 8, ["model-value", "onUpdate:modelValue"])
                ]),
                _: 1
                /* STABLE */
              })
            ]),
            _: 1
            /* STABLE */
          }),
          m(w),
          L("div", Gt, [
            m(h, {
              onClick: t[3] || (t[3] = (y) => e.addToMyWorkspace()),
              tooltip: "lineOfSight.addToMyWorkspace",
              icon: "$vcsComponentsPlus",
              disabled: e.isPersisted,
              class: "mr-auto"
            }, null, 8, ["disabled"]),
            m(h, {
              onClick: t[4] || (t[4] = (y) => e.refresh()),
              tooltip: "lineOfSight.refresh",
              variant: "filled",
              icon: "mdi-refresh",
              class: "mr-2"
            }),
            m(h, {
              onClick: t[5] || (t[5] = (y) => e.createNewLineOfSight()),
              variant: "filled",
              tooltip: "lineOfSight.create"
            }, {
              default: S(() => [
                ue(
                  j(e.$t("lineOfSight.new")),
                  1
                  /* TEXT */
                )
              ]),
              _: 1
              /* STABLE */
            })
          ])
        ],
        64
        /* STABLE_FRAGMENT */
      ))
    ]),
    _: 1
    /* STABLE */
  });
}
const Nt = /* @__PURE__ */ Tt(Lt, [["render", Bt]]), be = "$vcsViewshed360", Dt = "tools/lineofsightTool.html";
function Ce(e, t, o) {
  return {
    id: t,
    component: Nt,
    props: {
      featureId: o == null ? void 0 : o.getId()
    },
    parentId: "category-manager",
    slot: rt.DYNAMIC_LEFT,
    state: {
      headerTitle: (o == null ? void 0 : o.get("title")) ?? "lineOfSight.create",
      headerIcon: be,
      infoUrlCallback: e.getHelpUrlCallback(Dt)
    }
  };
}
function re(e, t, o) {
  const i = t.getEditorWindowId(o);
  e.windowManager.has(i) || (e.windowManager.add(
    Ce(e, i, o),
    O
  ), o && t.collection.has(o) && (t.selection.value = [
    t.getListItemForItem(o)
  ]));
}
function Wt(e, t) {
  const { activeLineOfSightFeature: o, collectionComponent: i, editorSession: n } = t, l = i.getEditorWindowId(
    o.value
  ), s = {
    type: lt.SINGLE,
    action: K({
      name: O,
      title: "lineOfSight.lineOfSight",
      icon: be,
      active: !!o.value,
      background: !e.windowManager.has(l),
      disabled: !(e.maps.activeMap instanceof M),
      async callback() {
        var d;
        this.active ? this.background && o.value ? re(
          e,
          i,
          o.value
        ) : (o.value = void 0, (d = n.value) == null || d.stop(), i.selection.value = [], e.windowManager.remove(l)) : await t.startCreateLineOfSightSession(
          F.altitudeMode
        );
      }
    })
  }, r = T(
    [t.editorSession, t.activeLineOfSightFeature],
    () => {
      s.action.active = !!(t.activeLineOfSightFeature.value || t.editorSession.value);
    }
  ), a = [
    e.maps.mapActivated.addEventListener((d) => {
      s.action.disabled = !(d instanceof M);
    }),
    e.windowManager.added.addEventListener(({ id: d }) => {
      d === l && (s.action.background = !1);
    }),
    e.windowManager.removed.addEventListener(({ id: d }) => {
      d === l && (s.action.background = !0);
    })
  ];
  return {
    destroy() {
      r(), a.forEach((d) => d());
    },
    toolbox: s
  };
}
function jt(e, t) {
  const { toolbox: o, destroy: i } = Wt(e, t), n = e.toolboxManager.add(o, O).id;
  return () => {
    e.toolboxManager.remove(n), i();
  };
}
async function Ut(e, t, o, i) {
  if (!(e.maps.activeMap instanceof M))
    throw new Error("Create LineOfSight session only works for Cesium map");
  const { activeLineOfSightFeature: n, collectionComponent: l, lineOfSightLayer: s } = t, r = l.getEditorWindowId(
    n.value
  );
  e.windowManager.remove(r), n.value = void 0, await He();
  const a = new te(), d = new St(o, i);
  let v = () => {
  };
  const w = e.maps.eventHandler.addExclusiveInteraction(
    d,
    () => {
      v();
    }
  ), h = s.stateChanged.addEventListener(
    (f) => {
      f === se.INACTIVE && v();
    }
  );
  e.maps.target && (e.maps.target.style.cursor = le.select);
  const C = () => {
    w(), d.destroy(), e.maps.target && (e.maps.target.style.cursor = le.auto);
  };
  let u = () => {
  }, g;
  return v = () => {
    u(), C(), h(), g && (s.removeFeaturesById([g.getId()]), g.dispose(), g = void 0), t.editorSession.value = void 0, e.windowManager.remove(
      l.getEditorWindowId(n.value)
    ), a.raiseEvent();
  }, u = T(n, () => {
    v();
  }), d.viewpointSet.addEventListener((f) => {
    f.setStyle(ae), s.addFeatures([f]), g = f;
  }), d.finished.addEventListener((f) => {
    n.value = f, g = void 0, e.maps.activeMap instanceof M && f.set(
      "intersection",
      N(
        e.maps.activeMap,
        s,
        f
      )
    ), C(), v(), re(
      e,
      l,
      n.value
    );
  }), {
    type: Q.CREATE,
    set altitudeMode(f) {
      d.viewpointAltitudeMode = f;
    },
    get altitudeMode() {
      return d.viewpointAltitudeMode;
    },
    set offset(f) {
      d.offset = f;
    },
    get offset() {
      return d.offset;
    },
    stopped: a,
    stop() {
      v();
    }
  };
}
function $t() {
  let e, t, o, i = oe();
  const n = oe();
  let l = () => {
  };
  return {
    get name() {
      return O;
    },
    get version() {
      return pt;
    },
    get mapVersion() {
      return vt;
    },
    get activeLineOfSightFeature() {
      return i;
    },
    get lineOfSightLayer() {
      if (!o)
        throw new Error("line-of-sight plugin not yet initialized");
      return o;
    },
    get editorSession() {
      return n;
    },
    get collectionComponent() {
      if (!e)
        throw new Error("line-of-sight plugin not yet initialized");
      return e;
    },
    async initialize(s, r) {
      t = s;
      const a = await yt(t);
      o = a.layer, t.categoryClassRegistry.registerClass(
        this[De],
        ne.className,
        ne
      );
      const d = await Mt(t, this);
      ({ collectionComponent: e } = d);
      const v = At(
        t,
        e,
        o
      );
      ({ activeLineOfSightFeature: i } = v);
      const w = jt(t, this);
      let h;
      function C(g) {
        if (g instanceof M && (r != null && r.c) && o && i) {
          const f = r.o ? "offset" : "absolute", y = r.o || F.offset, A = ye(
            r.c,
            f,
            y
          );
          r.i && A.set("intersection", r.i), o.addFeatures([A]), A != null && A.getId() && (i.value = o.getFeatureById(
            A.getId()
          ), A.setStyle(ae));
        }
      }
      const { activeMap: u } = s.maps;
      u ? C(u) : r != null && r.c && (h = s.maps.mapActivated.addEventListener(
        (g) => {
          var f;
          (f = n.value) == null || f.stop(), C(g), h == null || h();
        }
      )), l = () => {
        var g;
        v.destroy(), (g = n.value) == null || g.stop(), d.destroy(), w(), a.destroy(), h == null || h();
      };
    },
    async startCreateLineOfSightSession(s, r) {
      if (t && e)
        n.value = await Ut(
          t,
          this,
          s,
          r
        ), re(t, e);
      else
        throw new Error("line-of-sight plugin not yet initialized");
    },
    getState() {
      const s = {}, r = i == null ? void 0 : i.value;
      return r && (s.c = r.getGeometry().getCoordinates(), r.get("viewpoint_altitudeMode") === "offset" && (s.o = r.get("viewpoint_offset")), r.get("intersection") && (s.i = r.get("intersection"))), s;
    },
    destroy() {
      l();
    },
    i18n: {
      en: {
        lineOfSight: {
          lineOfSight: "Create line of sight",
          linesOfSight: "Lines of sight",
          create: "Create line of sight",
          temporary: "Temporary line of sight",
          viewpoint: "Viewpoint",
          target: "Target",
          new: "New",
          addToMyWorkspace: "Add to My Workspace",
          jumpToViewpoint: "Jump to viewpoint",
          returnToViewpoint: "Return to previous viewpoint",
          cancel: "Cancel",
          absolute: "Absolute",
          offset: "Offset",
          zoomTo: "Zoom to item",
          createHelp: "Click the map twice: First click places the origin (viewpoint), second click defines the target position that sets the viewing direction.",
          hasOffset: "Add observer offset",
          position: "Position",
          refresh: "Recalculate intersection"
        }
      },
      de: {
        lineOfSight: {
          lineOfSight: "Sichtachse erstellen",
          linesOfSight: "Sichtachsen",
          create: "Erzeuge Sichtachse",
          temporary: "Temporäre Sichtachse",
          viewpoint: "Standpunkt",
          target: "Ziel",
          new: "Neu",
          addToMyWorkspace: "Zu Mein Arbeitsbereich hinzufügen",
          jumpToViewpoint: "Zu Standpunkt springen",
          returnToViewpoint: "Zu vorherigem Standpunkt zurück springen",
          cancel: "Abbrechen",
          absolute: "Absolut",
          offset: "Versatz",
          zoomTo: "Auf Element zoomen",
          createHelp: "Klicken Sie zweimal in die Karte: Der erste Klick setzt den Ursprung (Standpunkt), der zweite Klick definiert die Zielposition, die die Blickrichtung festlegt.",
          hasOffset: "Beobachter-Versatz hinzufügen",
          position: "Position",
          refresh: "Schnittpunkt neu berechnen"
        }
      }
    }
  };
}
export {
  $t as default
};
