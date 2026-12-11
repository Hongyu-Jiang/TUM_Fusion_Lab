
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
} await loadCss('data:text/css;base64,LmQtZ3JpZFtkYXRhLXYtZTIzM2Y3MjFde2Rpc3BsYXk6Z3JpZDtncmlkLXRlbXBsYXRlLWNvbHVtbnM6MWZyIDFmcn0K');var Ge = Object.defineProperty;
var Re = (e, s, t) => s in e ? Ge(e, s, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[s] = t;
var w = (e, s, t) => Re(e, typeof s != "symbol" ? s + "" : s, t);
import { GeometryType as L, originalFeatureSymbol as Y, getDefaultProjection as ge, CesiumMap as z, OpenlayersMap as ue, ObliqueMap as J, getTextFromOptions as Ne, wgs84Projection as se, getFlatCoordinateReferences as X, alreadyTransformedToImage as ze, transformFromImage as De, Projection as x, mercatorProjection as N, getDefaultHighlightStyle as Z, defaultVectorStyle as Q, transformToImage as Be, checkLineIntersection as We, cartesian3DDistance as Ue, VectorStyleItem as qe, startCreateFeatureSession as Ke, startSelectFeaturesSession as Pe, startEditGeometrySession as Ye, SessionType as k, SelectionMode as me, VectorLayer as Je, maxZIndex as Xe, markVolatile as Ze, doNotTransform as Qe, writeGeoJSON as et, vcsLayerName as tt, Category as st, parseGeoJSON as Me, writeGeoJSONFeature as nt, FeatureVisibilityAction as ce, Viewpoint as rt, Extent as at, moduleIdSymbol as it } from "../../../assets/core.js";
import { shallowRef as H, watch as O, reactive as be, defineComponent as ot, inject as Ce, ref as lt, computed as Te, onUnmounted as ct, resolveComponent as G, openBlock as $, createBlock as q, withCtx as g, createVNode as y, createCommentVNode as E, createElementBlock as te, createTextVNode as C, toDisplayString as T, createElementVNode as ut } from "../../../assets/vue.js";
import { ToolboxType as dt, VcsDataTable as mt, VcsFormSection as ht, VcsLabel as yt, VcsActionButtonList as gt, VcsFormButton as vt, getPluginAssetUrl as pt, downloadText as ft, makeEditorCollectionComponentClass as Dt, createListExportAction as bt, createListImportAction as St, importIntoLayer as Pt, WindowSlot as Mt } from "../../../assets/ui.js";
import { ol$Feature as Ct, ol$sphere$getDistance as ve, ol$geom$LineString as ne, ol$style$Style as R, ol$geom$Point as W, ol$sphere$getArea as Tt, ol$geom$Polygon as ke, ol$proj$transform as Fe, ol$Observable$unByKey as re, Feature as Ft, ol$extent$isEmpty as wt } from "../../../assets/ol.js";
import { Cartesian3 as p, Matrix3 as ie, Cartesian2 as At, PolygonPipeline as kt, Math as Et } from "../../../assets/cesium.js";
import { VRow as Lt, VCol as It, VSheet as xt, VImg as Vt } from "../../../assets/vuetify.js";
const _ = "@vcmap/measurement", $t = "2.0.2", Ht = "^6.0", A = Symbol("measurementModeSymbol"), Se = Symbol("doNotEditAndPersistentSymbol"), Ee = "vcs_measurement_type";
var h = /* @__PURE__ */ ((e) => (e.Position3D = "Position3D", e.Position2D = "Position2D", e.Distance2D = "Distance2D", e.Area2D = "Area2D", e.Distance3D = "Distance3D", e.Area3D = "Area3D", e.Height3D = "Height3D", e.ObliqueHeight2D = "ObliqueHeight2D", e))(h || {});
const Le = {
  Position3D: L.Point,
  Position2D: L.Point,
  Distance2D: L.LineString,
  Area2D: L.Polygon,
  Distance3D: L.LineString,
  Area3D: L.Polygon,
  Height3D: L.LineString,
  ObliqueHeight2D: L.LineString
};
function U(e) {
  var s, t;
  return e[A] ? e[A].values.value : (t = (s = e[Y]) == null ? void 0 : s[A]) == null ? void 0 : t.values.value;
}
function Ot(e, s) {
  var n, i, o;
  return (((n = e[A]) == null ? void 0 : n.supportedMaps) ?? ((o = (i = e[Y]) == null ? void 0 : i[A]) == null ? void 0 : o.supportedMaps) ?? []).includes(s.className);
}
function we(e) {
  return e.epsg === se.epsg ? 6 : 2;
}
class I {
  constructor(s) {
    w(this, "app");
    w(this, "manager");
    w(this, "projection");
    w(this, "crsDecimalPlaces");
    w(this, "decimalPlaces");
    w(this, "templateFeature");
    w(this, "values");
    this.app = s.app, this.manager = s.manager, this.projection = ge(), this.crsDecimalPlaces = we(this.projection), this.decimalPlaces = 2, this.templateFeature = this.createTemplateFeature(), this.values = H(this.defaultValues);
  }
  get defaultValues() {
    return {
      type: this.type,
      area: "0",
      circumference: "0",
      distance: "0",
      height: "0",
      alpha: "0",
      beta: "0",
      horizontal: "0",
      pointPosition: void 0,
      vertexPositions: []
    };
  }
  // eslint-disable-next-line class-methods-use-this
  get type() {
    return "Area2D";
  }
  // eslint-disable-next-line class-methods-use-this
  get geometryType() {
    return L.Polygon;
  }
  // eslint-disable-next-line class-methods-use-this
  get supportedMaps() {
    return [z.className, ue.className, J.className];
  }
  getValue(s, t = !1) {
    let n = Math.abs(s);
    const i = t ? 2 : 1;
    let o = t ? "m²" : "m";
    const r = 1e3 ** i;
    return n > r * (t ? 1 : 10) && (n /= r, o = `k${o}`), `${(s < 0 ? "-" : "") + n.toFixed(this.decimalPlaces)} ${o}`;
  }
  // eslint-disable-next-line class-methods-use-this
  check(s) {
    const t = s.getGeometry();
    return t ? t.getCoordinates().length !== 0 : !1;
  }
  calcMeasurementResult(s) {
    return Promise.resolve(this.check(s));
  }
  // eslint-disable-next-line class-methods-use-this
  createTemplateFeature() {
    const s = new Ct();
    return s.set(Ee, this.type), s;
  }
  static getDefaultText() {
    return Ne({
      font: "bold 18px Arial",
      textBaseline: "bottom",
      offsetY: -20,
      offsetX: 0,
      fill: {
        color: [3, 9, 53, 1]
      },
      stroke: {
        color: [255, 255, 255, 1],
        width: 2
      }
    });
  }
  setProjection(s) {
    s.epsg !== this.projection.epsg && (this.projection = s, this.crsDecimalPlaces = we(s));
  }
}
class Ie extends I {
  constructor(t) {
    super(t);
    w(this, "calcMeasurementResolve");
    w(this, "calcMeasurementTimeout");
    this.calcMeasurementResolve = void 0, this.calcMeasurementTimeout = void 0;
  }
  // eslint-disable-next-line class-methods-use-this
  get type() {
    return h.Distance2D;
  }
  // eslint-disable-next-line class-methods-use-this
  get geometryType() {
    return L.LineString;
  }
  // eslint-disable-next-line class-methods-use-this
  get supportedMaps() {
    return [z.className, ue.className, J.className];
  }
  calcMeasurementResult(t) {
    var n;
    return this.calcMeasurementTimeout && (clearTimeout(this.calcMeasurementTimeout), this.calcMeasurementTimeout = void 0, (n = this.calcMeasurementResolve) == null || n.call(this, !1), this.calcMeasurementResolve = void 0), this.check(t) ? new Promise((i) => {
      const o = this.app.maps.activeMap, r = t.getGeometry(), a = X(r);
      if (r[ze])
        this.calcMeasurementResolve = i, this.calcMeasurementTimeout = setTimeout(async () => {
          this.calcMeasurementResolve = void 0, this.calcMeasurementTimeout = void 0;
          const l = await Promise.all(
            a.map((c) => De(o.currentImage, c, {
              dataProjection: se
            }).then((u) => u.coords))
          ), d = [];
          for (let c = 0; c < l.length; c++) {
            const u = x.transform(
              this.projection,
              se,
              l[c]
            );
            d.push({
              id: (d.length + 1).toString(),
              name: void 0,
              x: +u[0].toFixed(this.crsDecimalPlaces),
              y: +u[1].toFixed(this.crsDecimalPlaces),
              z: 0
            });
          }
          this.values.value.vertexPositions = d, this.values.value.distance = this.getValue(
            this.calculateDistance(l)
          ), i(!0);
        }, 30);
      else {
        const l = [];
        for (let d = 0; d < a.length; d++) {
          const c = x.transform(
            this.projection,
            N,
            a[d]
          );
          l.push({
            id: (l.length + 1).toString(),
            name: void 0,
            x: +c[0].toFixed(this.crsDecimalPlaces),
            y: +c[1].toFixed(this.crsDecimalPlaces),
            z: 0
          });
        }
        for (let d = 0; d < a.length; d++)
          x.mercatorToWgs84(a[d], !0);
        this.values.value = {
          type: this.type,
          distance: this.getValue(this.calculateDistance(a)),
          vertexPositions: l
        }, i(!0);
      }
    }) : Promise.resolve(!1);
  }
  // eslint-disable-next-line class-methods-use-this
  calculateDistance(t) {
    const n = t.length, i = new Array(n - 1);
    let o = 0;
    for (let r = 1; r < n; r++)
      i[r - 1] = ve(
        t[r - 1],
        t[r]
      ), o += i[r - 1];
    return o;
  }
  createTemplateFeature() {
    const t = super.createTemplateFeature();
    return t.setGeometry(new ne([])), t;
  }
  static getStyleFunction(t) {
    const n = t ? Z() : Q.style, i = I.getDefaultText(), o = new R({
      text: i,
      geometry: (r) => {
        const a = r.getGeometry().getCoordinates();
        return a.length > 1 ? new W(a[a.length - 1]) : r.getGeometry();
      }
    });
    return (r) => {
      var a;
      return i.setText((a = U(r)) == null ? void 0 : a.distance), [n, o];
    };
  }
}
class jt extends I {
  // eslint-disable-next-line class-methods-use-this
  get type() {
    return h.Position3D;
  }
  // eslint-disable-next-line class-methods-use-this
  get geometryType() {
    return L.Point;
  }
  // eslint-disable-next-line class-methods-use-this
  get supportedMaps() {
    return [z.className];
  }
  calcMeasurementResult(s) {
    if (!this.check(s))
      return Promise.resolve(!1);
    const t = s.getGeometry(), n = X(t), i = x.transform(
      this.projection,
      N,
      n[0]
    ), o = [];
    return o.push({
      id: "",
      name: void 0,
      x: +i[0].toFixed(this.crsDecimalPlaces),
      y: +i[1].toFixed(this.crsDecimalPlaces),
      z: +i[2].toFixed(this.decimalPlaces)
    }), this.values.value = { type: this.type, vertexPositions: o }, Promise.resolve(!0);
  }
  createTemplateFeature() {
    const s = super.createTemplateFeature();
    return s.setGeometry(new W([])), s.set("olcs_altitudeMode", "absolute"), s;
  }
}
class xe extends I {
  // eslint-disable-next-line class-methods-use-this
  get type() {
    return h.Area2D;
  }
  // eslint-disable-next-line class-methods-use-this
  get geometryType() {
    return L.Polygon;
  }
  // eslint-disable-next-line class-methods-use-this
  get supportedMaps() {
    return [z.className, ue.className];
  }
  calcMeasurementResult(s) {
    if (!this.check(s))
      return Promise.resolve(!1);
    const t = s.getGeometry(), n = X(t);
    let i = 0;
    for (let o = 0; o < n.length; o++)
      x.mercatorToWgs84(n[o], !0), o && (i += ve(n[o - 1], n[o])), o === n.length - 1 && (i += ve(n[o], n[0]));
    return this.values.value = {
      type: this.type,
      area: this.getValue(Tt(t), !0),
      circumference: this.getValue(i)
    }, Promise.resolve(!0);
  }
  createTemplateFeature() {
    const s = super.createTemplateFeature();
    return s.setGeometry(new ke([])), s;
  }
  static getStyleFunction(s) {
    const t = s ? Z() : Q.style, n = I.getDefaultText(), i = new R({
      text: n,
      geometry: (o) => o.getGeometry().getInteriorPoint()
    });
    return (o) => {
      var r;
      return n.setText((r = U(o)) == null ? void 0 : r.area), [t, i];
    };
  }
}
let oe = new p(), le = new p();
class _t extends I {
  // eslint-disable-next-line class-methods-use-this
  get type() {
    return h.Distance3D;
  }
  // eslint-disable-next-line class-methods-use-this
  get geometryType() {
    return L.LineString;
  }
  // eslint-disable-next-line class-methods-use-this
  get supportedMaps() {
    return [z.className];
  }
  calcMeasurementResult(s) {
    if (!this.check(s))
      return Promise.resolve(!1);
    const t = s.getGeometry(), n = X(t), i = [];
    for (let a = 0; a < n.length - 1; a++) {
      const l = x.transform(
        this.projection,
        N,
        n[a]
      );
      i.push({
        id: (i.length + 1).toString(),
        name: void 0,
        x: +l[0].toFixed(this.crsDecimalPlaces),
        y: +l[1].toFixed(this.crsDecimalPlaces),
        z: +l[2].toFixed(this.decimalPlaces)
      });
    }
    let o = 0;
    const r = new Array(n.length - 1);
    x.mercatorToWgs84(n[0], !0), oe = p.fromDegrees(
      n[0][0],
      n[0][1],
      n[0][2],
      void 0,
      oe
    );
    for (let a = 1; a < n.length; a++)
      x.mercatorToWgs84(n[a], !0), le = p.fromDegrees(
        n[a][0],
        n[a][1],
        n[a][2],
        void 0,
        le
      ), r[a - 1] = p.distance(
        oe,
        le
      ), o += r[a - 1], oe = p.clone(le);
    return this.values.value = {
      type: this.type,
      distance: this.getValue(o),
      vertexPositions: i
    }, Promise.resolve(!0);
  }
  createTemplateFeature() {
    const s = super.createTemplateFeature();
    return s.setGeometry(new ne([])), s.set("olcs_altitudeMode", "absolute"), s;
  }
}
class Ve extends I {
  constructor(t) {
    super(t);
    w(this, "set");
    w(this, "selfCall");
    w(this, "measureVecGround");
    w(this, "measureVecOrientation");
    w(this, "startCoordinateTransformationPromise");
    w(this, "startDistorted");
    w(this, "startUndistorted");
    w(this, "liftedUndistorted");
    w(this, "startPointRealWorld");
    this.set = !1, this.selfCall = !1, this.measureVecGround = new p(), this.measureVecOrientation = new p(), this.startCoordinateTransformationPromise = null, this.startDistorted = [], this.startUndistorted = [], this.liftedUndistorted = [], this.startPointRealWorld = [];
  }
  // eslint-disable-next-line class-methods-use-this
  get type() {
    return h.ObliqueHeight2D;
  }
  // eslint-disable-next-line class-methods-use-this
  get geometryType() {
    return L.LineString;
  }
  // eslint-disable-next-line class-methods-use-this
  get supportedMaps() {
    return [J.className];
  }
  calcMeasurementResult(t) {
    if (this.selfCall)
      return this.selfCall = !1, Promise.resolve(!1);
    const n = t.getGeometry().getCoordinates();
    if (n.length === 1)
      return this.values.value = this.defaultValues, Promise.resolve(!1);
    const i = this.app.maps.activeMap, { currentImage: o } = i;
    if (!this.set && n.length === 2)
      return this.startCoordinateTransformationPromise || (this.startCoordinateTransformationPromise = new Promise((r) => {
        this.startUndistorted = o.meta.radialDistortionCoordinate(
          n[0],
          !0
        ), this.startDistorted = n[0].slice(), this.measureVecGround = p.fromElements(
          this.startUndistorted[0],
          this.startUndistorted[1],
          0,
          this.measureVecGround
        ), De(o, n[0]).then((a) => {
          this.startPointRealWorld = a.coords;
          const l = a.coords.slice();
          return l[2] += 10, Be(o, l);
        }).then((a) => {
          this.liftedUndistorted = o.meta.radialDistortionCoordinate(a.coords, !0);
          const l = p.fromElements(
            this.liftedUndistorted[0],
            this.liftedUndistorted[1],
            0
          );
          this.set = !0, this.measureVecOrientation = p.subtract(
            l,
            this.measureVecGround,
            this.measureVecOrientation
          ), this.measureVecOrientation = p.normalize(
            this.measureVecOrientation,
            this.measureVecOrientation
          ), this.selfCall = !0, t.getGeometry().setCoordinates([
            this.startDistorted,
            this.startDistorted
          ]), r(!0);
        });
      })), this.startCoordinateTransformationPromise;
    if (this.set) {
      if (n.length === 3)
        return this.manager.currentSession.value.finish(), this.selfCall = !1, Promise.resolve(!0);
      const r = o.meta.radialDistortionCoordinate(n[1], !0), a = [
        [
          r[0],
          r[1]
        ],
        [
          r[0] + 1,
          r[1]
        ]
      ], l = We(
        // XXX find replacement
        a,
        [this.startUndistorted, this.liftedUndistorted]
      ), d = [
        l.x,
        l.y
      ], c = o.meta.radialDistortionCoordinate(
        d,
        !1
      );
      c.push(0);
      const u = new p(
        d[0],
        d[1],
        0
      );
      let m = p.subtract(
        u,
        this.measureVecGround,
        new p()
      );
      m = p.normalize(
        m,
        m
      );
      const v = p.dot(
        this.measureVecOrientation,
        m
      );
      this.selfCall = !0;
      let b;
      if (v < 0 || Number.isNaN(v))
        this.values.value = {
          type: this.type,
          height: this.getValue(0)
        }, b = [this.startDistorted, this.startDistorted];
      else {
        const S = this.findVertical3DPositionRegardingPixel(
          i,
          d,
          this.startPointRealWorld
        );
        this.values.value = {
          type: this.type,
          height: this.getValue(
            Ue(this.startPointRealWorld, S)
          )
        }, b = [this.startDistorted, c];
      }
      return t.getGeometry().setCoordinates(b), Promise.resolve(!0);
    }
    return Promise.resolve(!1);
  }
  createTemplateFeature() {
    const t = super.createTemplateFeature();
    return t.setGeometry(new ne([])), t;
  }
  static getStyleFunction(t) {
    const n = t ? Z() : Q.style, i = I.getDefaultText(), o = new R({
      text: i,
      geometry: (r) => {
        const a = r.getGeometry().getCoordinates();
        return a.length === 2 ? new W(a[1]) : r.getGeometry();
      }
    });
    return (r) => {
      var a;
      return i.setText(
        (a = r[Y]) == null ? void 0 : a[A].values.value.height
      ), [n, o];
    };
  }
  // eslint-disable-next-line class-methods-use-this
  findVertical3DPositionRegardingPixel(t, n, i) {
    const { currentImage: o } = t;
    let r = new p(
      n[0],
      o.meta.size[1] - n[1],
      1
    );
    r = ie.multiplyByVector(
      o.pToRealworld,
      r,
      r
    );
    let a = new p(0, 0, 1), l = p.cross(
      a,
      r,
      new p()
    );
    const d = Fe(
      i,
      N.proj,
      o.meta.projection.proj
    );
    let c = p.fromArray(d);
    const u = p.subtract(
      o.projectionCenter,
      c,
      new p()
    );
    let m = ie.fromRowMajorArray([
      a.x,
      r.x,
      l.x,
      a.y,
      r.y,
      l.y,
      a.z,
      r.z,
      l.z
    ]);
    m = ie.inverse(m, m);
    const v = ie.multiplyByVector(m, u, new p());
    l = p.multiplyByScalar(l, v.z, l), a = p.multiplyByScalar(
      a,
      v.x,
      a
    ), a = p.add(a, l, a), c = p.add(
      c,
      a,
      c
    );
    const b = [c.x, c.y, c.z];
    return Fe(
      b,
      o.meta.projection.proj,
      N.proj
    );
  }
}
let K = new p(), he = new p();
class $e extends I {
  // eslint-disable-next-line class-methods-use-this
  get type() {
    return h.Area3D;
  }
  // eslint-disable-next-line class-methods-use-this
  get geometryType() {
    return L.Polygon;
  }
  // eslint-disable-next-line class-methods-use-this
  get supportedMaps() {
    return [z.className];
  }
  calcMeasurementResult(s) {
    if (!this.check(s))
      return Promise.resolve(!1);
    const t = s.getGeometry(), n = X(t), i = n.length, o = new Array(i), r = new Array(i);
    let a = n[0][2], l = 0, d = 0;
    for (let m = 0; m < i; m++)
      a = n[m][2] > a ? n[m][2] : a, x.mercatorToWgs84(n[m], !0), o[m] = p.fromDegrees(
        n[m][0],
        n[m][1],
        n[m][2]
      ), r[m] = At.fromCartesian3(o[m]), m && (l += p.distance(
        o[m - 1],
        o[m]
      ));
    l += p.distance(
      o[i - 1],
      o[0]
    );
    const c = kt.triangulate(r), u = c.length;
    for (let m = 0; m < u; m += 3) {
      const v = c[m], b = c[m + 1], S = c[m + 2];
      K = p.subtract(
        o[v],
        o[b],
        K
      ), he = p.subtract(
        o[v],
        o[S],
        he
      ), K = p.cross(K, he, K), d += p.magnitude(K) / 2;
    }
    return this.values.value = {
      type: this.type,
      area: this.getValue(d, !0),
      circumference: this.getValue(l),
      height: a.toString()
    }, Promise.resolve(!0);
  }
  createTemplateFeature() {
    const s = super.createTemplateFeature();
    return s.setGeometry(new ke([])), s.set("olcs_altitudeMode", "absolute"), s;
  }
  static getStyleFunction(s) {
    const t = s ? Z() : Q.style, n = I.getDefaultText(), i = new R({
      text: n,
      geometry: (o) => {
        var l;
        const r = o.getGeometry().getInteriorPoint(), a = r.getCoordinates();
        return a[2] = +(((l = U(o)) == null ? void 0 : l.height) ?? 0), r.setCoordinates(a), r;
      }
    });
    return (o) => {
      var r;
      return n.setText((r = U(o)) == null ? void 0 : r.area), [t, i];
    };
  }
}
const Gt = [
  { key: "height", indices: [0, 1] },
  { key: "horizontal", indices: [1, 2] },
  { key: "distance", indices: [0, 2] }
];
class He extends I {
  // eslint-disable-next-line class-methods-use-this
  get type() {
    return h.Height3D;
  }
  // eslint-disable-next-line class-methods-use-this
  get geometryType() {
    return L.LineString;
  }
  // eslint-disable-next-line class-methods-use-this
  get supportedMaps() {
    return [z.className];
  }
  calcMeasurementResult(s) {
    var i;
    if (!this.check(s))
      return Promise.resolve(!1);
    const t = s.getGeometry().getCoordinates();
    if (t.length === 3 && ((i = this.manager.currentSession.value) == null ? void 0 : i.type) === "create")
      return this.manager.currentSession.value.finish(), Promise.resolve(!1);
    const n = [new p(), new p(), new p()];
    if (t.length === 2) {
      const o = t[0][2] < t[1][2] ? 0 : 1, r = t[o].slice();
      r[2] = t[o ? 0 : 1][2];
      const a = [
        t[o],
        r,
        t[o ? 0 : 1]
      ];
      for (let u = 0; u < 3; u++)
        x.mercatorToWgs84(a[u], !0), p.fromDegrees(
          a[u][0],
          a[u][1],
          a[u][2],
          void 0,
          n[u]
        );
      const l = {
        horizontal: 0,
        height: 0,
        distance: 0
      };
      for (let u = 0; u < 3; u++) {
        const { key: m, indices: v } = Gt[u], b = p.distance(
          n[v[0]],
          n[v[1]]
        );
        l[m] = b, this.values.value[m] = this.getValue(b);
      }
      const d = Et.toDegrees(
        Math.asin(l.horizontal / l.distance)
      ), c = 90 - d;
      this.values.value = {
        ...this.values.value,
        alpha: `${d.toFixed(this.decimalPlaces)}°`,
        beta: `${c.toFixed(this.decimalPlaces)}°`,
        groundAltitude: this.getValue(t[o][2]),
        heightAltitude: this.getValue(r[2])
      };
    }
    return Promise.resolve(!0);
  }
  createTemplateFeature() {
    const s = super.createTemplateFeature();
    return s.setGeometry(new ne([])), s.set("olcs_altitudeMode", "absolute"), s;
  }
  static getStyleFunction(s) {
    const t = s ? Z() : Q.style, n = new R({
      stroke: t.getStroke() ?? void 0,
      geometry: (c) => {
        const u = c.getGeometry().getCoordinates();
        if (u.length === 2) {
          const m = u[0][2] < u[1][2] ? u[0] : u[1], v = u[0][2] < u[1][2] ? u[1] : u[0];
          return new ne([
            m,
            v,
            [m[0], m[1], v[2]],
            m
          ]);
        }
        return c.getGeometry();
      }
    }), i = I.getDefaultText(), o = new R({
      text: i,
      geometry: (c) => {
        const u = c.getGeometry().getCoordinates();
        if (u.length === 2) {
          const m = u[0][2] < u[1][2] ? u[0] : u[1];
          return m[2] = (u[0][2] + u[1][2]) * 0.5, new W(m);
        }
        return c.getGeometry();
      }
    }), r = I.getDefaultText(), a = new R({
      text: r,
      geometry: (c) => {
        const u = c.getGeometry().getCoordinates();
        if (u.length === 2) {
          const m = Math.max(u[0][2], u[1][2]);
          return new W([
            (u[0][0] + u[1][0]) * 0.5,
            (u[0][1] + u[1][1]) * 0.5,
            m
          ]);
        }
        return c.getGeometry();
      }
    }), l = I.getDefaultText(), d = new R({
      text: l,
      geometry: (c) => {
        const u = c.getGeometry().getCoordinates();
        return u.length === 2 ? new W([
          (u[0][0] + u[1][0]) * 0.5,
          (u[0][1] + u[1][1]) * 0.5,
          (u[0][2] + u[1][2]) * 0.5
        ]) : c.getGeometry();
      }
    });
    return (c) => {
      var u, m, v;
      return i.setText((u = U(c)) == null ? void 0 : u.height), r.setText((m = U(c)) == null ? void 0 : m.horizontal), l.setText((v = U(c)) == null ? void 0 : v.distance), [n, o, a, d];
    };
  }
}
function Ae(e) {
  const s = Ie.getStyleFunction(e), t = xe.getStyleFunction(e), n = $e.getStyleFunction(e), i = He.getStyleFunction(e), o = Ve.getStyleFunction(e), r = e ? Z() : Q.style;
  return (a) => {
    const l = a, d = l[Y] ? l[Y] : l;
    if (d[A]) {
      if (d[A].type === h.Distance2D)
        return s(l);
      if (d[A].type === h.Distance3D)
        return s(l);
      if (d[A].type === h.Area2D)
        return t(l);
      if (d[A].type === h.Area3D)
        return n(l);
      if (d[A].type === h.Height3D)
        return i(l);
      if (d[A].type === h.ObliqueHeight2D)
        return o(l);
    }
    return [r];
  };
}
class Rt extends I {
  constructor() {
    super(...arguments);
    w(this, "calcMeasurementResolve");
    w(this, "calcMeasurementTimeout");
  }
  // eslint-disable-next-line class-methods-use-this
  get type() {
    return h.Position2D;
  }
  // eslint-disable-next-line class-methods-use-this
  get geometryType() {
    return L.Point;
  }
  // eslint-disable-next-line class-methods-use-this
  get supportedMaps() {
    return [z.className, ue.className, J.className];
  }
  calcMeasurementResult(t) {
    return this.check(t) ? new Promise((n) => {
      var a;
      const i = this.app.maps.activeMap, o = ((a = t[Y]) == null ? void 0 : a.getGeometry()) ?? t.getGeometry(), r = X(o);
      if (i instanceof J)
        this.calcMeasurementResolve = n, this.calcMeasurementTimeout = setTimeout(async () => {
          this.calcMeasurementResolve = void 0, this.calcMeasurementTimeout = void 0;
          const { coords: l } = await De(
            i.currentImage,
            r[0],
            {
              dataProjection: se
            }
          ), d = x.transform(
            this.projection,
            se,
            l
          );
          this.values.value = {
            type: this.type,
            vertexPositions: [
              {
                id: "",
                name: void 0,
                x: +d[0].toFixed(this.crsDecimalPlaces),
                y: +d[1].toFixed(this.crsDecimalPlaces),
                z: +d[2].toFixed(this.decimalPlaces)
              }
            ]
          }, n(!0);
        }, 30);
      else {
        const l = x.transform(
          this.projection,
          N,
          r[0]
        );
        this.values.value = {
          type: this.type,
          vertexPositions: [
            {
              id: "",
              name: void 0,
              x: +l[0].toFixed(this.crsDecimalPlaces),
              y: +l[1].toFixed(this.crsDecimalPlaces),
              z: o.getLayout() === "XY" ? void 0 : +l[2].toFixed(this.decimalPlaces)
            }
          ]
        }, n(!0);
      }
    }) : Promise.resolve(!1);
  }
  createTemplateFeature() {
    const t = super.createTemplateFeature();
    return t.setGeometry(new W([])), t.set("olcs_altitudeMode", "clampToGround"), t;
  }
}
const ye = "select_interaction_id";
function Nt(e) {
  const s = new Je({
    projection: N.toJSON(),
    zIndex: Xe - 1,
    vectorProperties: {
      eyeOffset: [0, 0, -5]
    }
  });
  return Ze(s), s.activate().catch(() => {
  }), e.layers.add(s), s;
}
function pe(e, s, t) {
  switch (e) {
    case h.Position2D:
      return new Rt({ app: s, manager: t });
    case h.Position3D:
      return new jt({ app: s, manager: t });
    case h.Distance2D:
      return new Ie({ app: s, manager: t });
    case h.Distance3D:
      return new _t({ app: s, manager: t });
    case h.Area2D:
      return new xe({ app: s, manager: t });
    case h.Area3D:
      return new $e({ app: s, manager: t });
    case h.Height3D:
      return new He({ app: s, manager: t });
    default:
      return new Ve({ app: s, manager: t });
  }
}
function Oe(e, s, t) {
  const n = e.templateFeature.getProperties();
  delete n.geometry, t.setStyle(e.templateFeature.getStyle()), t[A] = e, Object.keys(n).length && t.setProperties(n), e.type === h.ObliqueHeight2D && (t[Qe] = !0, t[Se] = !0), s[t.getId()] = t.getGeometry().on("change", () => {
    e.calcMeasurementResult(t).then((i) => {
      i && t.changed();
    });
  });
}
function zt(e, s, t, n, i, o) {
  const r = [];
  return s.type === k.SELECT && r.push(
    s.featuresChanged.addEventListener(
      (a) => {
        if (t.value = a, a.length === 1) {
          const l = a[0];
          i.value = l[A], i.value.calcMeasurementResult(l);
        }
      }
    )
  ), s.type === k.CREATE && (Le[i.value.type], r.push(
    s.featureCreated.addEventListener((a) => {
      t.value = [a], Oe(
        i.value,
        o,
        a
      ), i.value.calcMeasurementResult(a);
    })
  )), () => {
    r.forEach((a) => a());
  };
}
function Bt(e, s) {
  if (s.type !== k.EDIT_GEOMETRY)
    return () => {
    };
  const t = (o) => {
    s.setFeature(o[0]);
  }, n = e.featuresChanged.addEventListener(t), i = e.stopped.addEventListener(
    () => s.stop()
  );
  return () => {
    n(), i();
  };
}
function Wt(e) {
  const s = H(), t = H(), n = H(), i = H();
  let o;
  const r = Nt(e), a = new qe({});
  a.style = Ae(!0), r.setStyle(Ae(!1));
  const l = H(r);
  let d = () => {
  }, c = () => {
  }, u = () => {
  }, m = () => {
  }, v = () => {
  };
  const b = {};
  let S;
  function ee() {
    var P;
    const D = () => r.removeFeaturesById(
      r.getFeatures().filter(
        (M) => {
          var V;
          return ((V = M[A]) == null ? void 0 : V.type) === h.ObliqueHeight2D;
        }
      ).map((M) => M.getId())
    );
    return (P = e.maps.mapActivated) == null ? void 0 : P.addEventListener(() => {
      D(), e.maps.activeMap instanceof J && (S == null || S(), S = e.maps.activeMap.imageChanged.addEventListener(() => {
        D();
      }));
    });
  }
  const de = ee();
  function j(D) {
    var P, M, V;
    m(), d(), ((P = n.value) == null ? void 0 : P.length) !== 0 && (n.value = []), (V = (M = s.value) == null ? void 0 : M.stop) == null || V.call(M), s.value = D, s.value ? (m = s.value.stopped.addEventListener(
      () => j()
    ), d = zt(
      e,
      s.value,
      n,
      l.value,
      i,
      b
    )) : (m = () => {
    }, d = () => {
    });
  }
  function B(D) {
    var P, M, V;
    if (v(), c(), (M = (P = t.value) == null ? void 0 : P.stop) == null || M.call(P), t.value = D, D) {
      const ae = D.type === k.EDIT_GEOMETRY ? me.SINGLE : me.MULTI;
      ((V = s.value) == null ? void 0 : V.type) !== k.SELECT ? j(
        Pe(
          e,
          l.value,
          ye,
          ae,
          a
        )
      ) : s.value.setMode(ae), v = t.value.stopped.addEventListener(
        () => B()
      ), c = Bt(
        s.value,
        t.value
      );
    } else
      v = () => {
      }, c = () => {
      };
  }
  const f = O(l, () => {
    j(), l.value || (l.value = r);
  }), F = l.value.source.on("removefeature", (D) => {
    const P = D.feature.getId(), M = b[P];
    M && (re(M), delete b[P]);
  });
  return {
    get category() {
      return o;
    },
    set category(D) {
      o = D;
    },
    currentSession: s,
    currentEditSession: t,
    currentFeatures: n,
    currentLayer: l,
    currentMeasurementMode: i,
    startCreateSession(D) {
      i.value = pe(
        D,
        e,
        this
      ), l.value.getFeatures().forEach((M) => {
        o != null && o.collection.hasKey(M.getId()) || l.value.removeFeaturesById([M.getId()]);
      }), u();
      const P = Ke(
        e,
        l.value,
        i.value.geometryType,
        i.value.createTemplateFeature().get("olcs_altitudeMode"),
        {
          hideSegmentLength: !0
        }
      );
      u = P.creationFinished.addEventListener(
        (M) => {
          if (M) {
            let V = !1;
            const ae = P.stopped.addEventListener(() => {
              ae(), V = !0;
            });
            setTimeout(() => {
              V || this.startSelectSession([M]);
            }, 0);
          }
        }
      ), j(P);
    },
    startSelectSession(D) {
      j(
        Pe(
          e,
          l.value,
          ye,
          void 0,
          a
        )
      ), D && s.value.setCurrentFeatures(
        D
      );
    },
    startEditSession(D) {
      var P;
      B(
        Ye(e, l.value, ye, {
          hideSegmentLength: !0
        })
      ), D ? (s.value.setCurrentFeatures(
        [D]
      ), D[A].calcMeasurementResult(D)) : t.value.setFeature(
        ((P = s.value) == null ? void 0 : P.firstFeature) || void 0
      );
    },
    addMeasurement(D) {
      const P = D == null ? void 0 : D.get(Ee);
      if (P) {
        const M = pe(
          P,
          e,
          this
        );
        Oe(M, b, D), o && o.addToCollection(D), M.calcMeasurementResult(D), D.changed();
      }
    },
    stop() {
      j(), B();
    },
    stopEditing() {
      var D;
      B(), ((D = s == null ? void 0 : s.value) == null ? void 0 : D.type) === k.SELECT && s.value.setMode(
        me.MULTI
      );
    },
    getDefaultLayer() {
      return r;
    },
    destroy() {
      j(), f(), re(F), e.layers.remove(r), r.destroy(), S == null || S(), de();
    }
  };
}
const je = {
  [h.Position3D]: "$vcs3dPoint",
  [h.Position2D]: "$vcs2dPoint",
  [h.Distance2D]: "$vcs2dDistance",
  [h.Area2D]: "$vcs2dArea",
  [h.Distance3D]: "$vcs3dDistance",
  [h.Area3D]: "$vcs3dArea",
  [h.Height3D]: "$vcs3dHeight",
  [h.ObliqueHeight2D]: "$vcs2dHeightOblique"
};
function Ut(e) {
  const s = (i) => ({
    name: i,
    title: `measurement.create.tooltip.${i}`,
    icon: je[i],
    geometryType: Le[i]
  }), t = {
    type: dt.SELECT,
    action: be({
      name: "creation",
      currentIndex: 0,
      active: !1,
      callback() {
        this.active ? e.stop() : e.startCreateSession(this.tools[this.currentIndex].name);
      },
      selected(i) {
        this.currentIndex = i, e.startCreateSession(this.tools[this.currentIndex].name);
      },
      tools: [
        s(h.Position2D),
        s(h.Position3D),
        s(h.Distance2D),
        s(h.Distance3D),
        s(h.Area2D),
        s(h.Area3D),
        s(h.ObliqueHeight2D),
        s(h.Height3D)
      ]
    })
  }, n = O(e.currentSession, () => {
    const i = e.currentSession.value;
    if ((i == null ? void 0 : i.type) === k.SELECT)
      t.action.active = !1;
    else if (t.action.active = !!i, t.action.active && (i == null ? void 0 : i.type) === k.CREATE) {
      const o = e.currentMeasurementMode.value.type, r = t.action.tools.findIndex(
        (a) => a.name === o
      );
      r >= 0 && t.action.currentIndex !== r && (t.action.currentIndex = r);
    }
  });
  return {
    toolbox: t,
    destroy: n
  };
}
function qt(e, s) {
  const { toolbox: t, destroy: n } = Ut(e), i = s.toolboxManager.add(t, _).id;
  function o() {
    t.action.tools.forEach((d) => {
      d.disabled = !0;
    });
    const a = t.action.tools.filter((d) => {
      var c;
      return (c = pe(
        d.name,
        s,
        e
      )) == null ? void 0 : c.supportedMaps.includes(s.maps.activeMap.className);
    });
    a.forEach((d) => {
      d.disabled = !1;
    });
    const { currentIndex: l } = t.action;
    a.includes(t.action.tools[l]) || (t.action.currentIndex = t.action.tools.findIndex(
      (d) => d.name === h.Distance2D
    )), e.currentFeatures.value && e.currentLayer.value.removeFeaturesById(
      e.currentLayer.value.getFeatures().filter(
        (d) => {
          var c, u;
          return !((c = e.category) != null && c.collection.hasKey(d.getId())) && ((u = e.currentSession.value) == null ? void 0 : u.type) === k.CREATE;
        }
      ).map((d) => d.getId())
    ), e.stop();
  }
  o();
  const r = s.maps.mapActivated.addEventListener(o);
  return () => {
    s.toolboxManager.remove(i), n(), r();
  };
}
const Kt = ot({
  name: "MeasurementWindow",
  components: {
    VcsDataTable: mt,
    VcsFormSection: ht,
    VcsLabel: yt,
    VcsActionButtonList: gt,
    VcsFormButton: vt,
    VRow: Lt,
    VCol: It,
    VSheet: xt,
    VImg: Vt
  },
  setup(e, { attrs: s }) {
    var j, B;
    const t = s["window-state"], n = t.id, i = Ce("app"), o = (j = i.maps.activeMap) == null ? void 0 : j.className, r = Ce("manager"), { values: a } = r.currentMeasurementMode.value, l = H(), d = H(!1), c = H(!1), u = H(!1), m = H(!1), v = lt([
      {
        name: "editAction",
        icon: "$vcsEditVertices",
        title: "measurement.edit",
        active: ((B = r.currentEditSession.value) == null ? void 0 : B.type) === k.EDIT_GEOMETRY,
        disabled: !m.value || c.value || !u.value,
        callback() {
          this.active ? r.stopEditing() : r.startEditSession(l.value);
        }
      }
    ]);
    O(
      () => {
        var f;
        return (f = r.currentEditSession.value) == null ? void 0 : f.type;
      },
      () => {
        var f;
        v.value[0].active = ((f = r.currentEditSession.value) == null ? void 0 : f.type) === k.EDIT_GEOMETRY;
      }
    ), O([m, c, u], () => {
      v.value[0].disabled = !m.value || c.value || !u.value;
    });
    const b = Te(() => {
      const f = [
        { title: "", value: "name" },
        { title: "X", value: "x" },
        { title: "Y", value: "y" }
      ], { type: F } = a.value;
      return (F === h.Position3D || F === h.Area3D || F === h.Distance3D) && f.push({ title: "Z", value: "z" }), f;
    });
    let S = () => {
    };
    function ee() {
      var F;
      S();
      const f = r.currentFeatures.value;
      if (f.length > 1)
        t.headerTitle = `(${f.length}) Features`;
      else if (((F = r.currentSession.value) == null ? void 0 : F.type) === k.CREATE)
        t.headerTitle = "measurement.header.title";
      else if (f.length) {
        const D = f[0].on(
          "propertychange",
          ({ key: P }) => {
            P === "title" && (t.headerTitle = f[0].get(P));
          }
        );
        S = () => {
          re(D);
        }, t.headerTitle = f[0].get("title") ? f[0].get("title") : "measurement.header.title";
      }
      r.currentMeasurementMode.value && (t.headerIcon = je[r.currentMeasurementMode.value.type]);
    }
    const de = Te(() => {
      const f = i.vuetify.theme.current.value.dark ? "dark" : "light";
      return pt(
        i,
        _,
        `plugin-assets/sketch_${f}.png`
      );
    });
    return O(
      r.currentFeatures,
      () => {
        var f, F, D, P, M;
        ee(), r.currentFeatures.value.length > 0 && (l.value = r.currentFeatures.value[0], d.value = !!((F = r.category) != null && F.collection.hasKey(
          (f = l.value) == null ? void 0 : f.getId()
        )), u.value = !((D = l.value) != null && D[Se]), m.value = // prettier-ignore
        (M = (P = l.value) == null ? void 0 : P[A]) == null ? void 0 : M.supportedMaps.includes(i.maps.activeMap.className));
      },
      { immediate: !0 }
    ), O(
      r.currentSession,
      () => {
        var f;
        c.value = ((f = r.currentSession.value) == null ? void 0 : f.type) === k.CREATE;
      },
      { immediate: !0 }
    ), O(
      a,
      () => {
        const f = a.value.vertexPositions;
        f && f.forEach((F) => {
          F.name || (F.name = `${i.vueI18n.t("measurement.value.point")} ${F.id}`);
        });
      },
      { immediate: !0 }
    ), ct(() => {
      var f, F;
      S(), d.value || (F = (f = r.currentSession.value) == null ? void 0 : f.clearSelection) == null || F.call(f);
    }), {
      MeasurementType: h,
      activeMapClassName: o,
      values: a,
      headers: b,
      targetFeature: l,
      isPersistent: d,
      isInCreation: c,
      isMapSupported: m,
      isEditable: u,
      editActions: v,
      sketchIcon: de,
      createNewMeasurement() {
        r.startCreateSession(a.value.type), i.windowManager.remove(n);
      },
      addToCategory() {
        l.value && (r.category.addToCollection(l.value), r.currentFeatures.value = [l.value], d.value = !0);
      },
      getCopyAction(f) {
        return {
          name: "copyAction",
          icon: "mdi-content-copy",
          callback() {
            if (navigator.clipboard)
              navigator.clipboard.writeText(f).catch(() => {
              });
            else {
              const F = document.createElement("textarea");
              F.innerHTML = f, document.body.appendChild(F), F.select(), document.execCommand("copy"), document.body.removeChild(F);
            }
          }
        };
      },
      required: [
        (f) => !!f || "Input may not be null",
        (f) => f.length > 0 || "Input must have a length"
      ]
    };
  }
}), Yt = (e, s) => {
  const t = e.__vccOpts || e;
  for (const [n, i] of s)
    t[n] = i;
  return t;
}, Jt = { key: 1 }, Xt = { key: 2 }, Zt = { key: 3 }, Qt = { key: 4 }, es = { key: 5 }, ts = { class: "d-flex w-full justify-space-between px-2 pt-2 pb-1" };
function ss(e, s, t, n, i, o) {
  const r = G("VcsDataTable"), a = G("VcsLabel"), l = G("v-col"), d = G("VcsActionButtonList"), c = G("v-row"), u = G("v-img"), m = G("VcsFormSection"), v = G("VcsFormButton"), b = G("v-sheet");
  return e.values ? ($(), q(b, { key: 0 }, {
    default: g(() => [
      y(m, {
        heading: `measurement.create.${e.values.type}`,
        "header-actions": e.editActions
      }, {
        default: g(() => [
          E("point measurement block"),
          e.values.type === e.MeasurementType.Position3D || e.values.type === e.MeasurementType.Position2D ? ($(), q(r, {
            key: 0,
            items: e.values.vertexPositions,
            "item-key": "id",
            headers: e.headers,
            "show-searchbar": !1
          }, null, 8, ["items", "headers"])) : E("v-if", !0),
          E("distance measurement block"),
          e.values.type === e.MeasurementType.Distance2D || e.values.type === e.MeasurementType.Distance3D ? ($(), te("div", Jt, [
            y(c, {
              "no-gutters": "",
              class: "py-0 px-1"
            }, {
              default: g(() => [
                y(l, null, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.$t("measurement.value.distance")),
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
                y(l, { class: "d-flex justify-end" }, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.values.distance),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    y(d, {
                      class: "px-1",
                      actions: [e.getCopyAction(e.values.distance)]
                    }, null, 8, ["actions"])
                  ]),
                  _: 1
                  /* STABLE */
                })
              ]),
              _: 1
              /* STABLE */
            })
          ])) : E("v-if", !0),
          E("area measurement block"),
          e.values.type === e.MeasurementType.Area2D || e.values.type === e.MeasurementType.Area3D ? ($(), te("div", Xt, [
            y(c, {
              "no-gutters": "",
              class: "py-0 px-1"
            }, {
              default: g(() => [
                y(l, null, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.$t("measurement.value.area")),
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
                y(l, { class: "d-flex justify-end" }, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.values.area),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    y(d, {
                      class: "px-1",
                      actions: [e.getCopyAction(e.values.area)]
                    }, null, 8, ["actions"])
                  ]),
                  _: 1
                  /* STABLE */
                })
              ]),
              _: 1
              /* STABLE */
            }),
            y(c, {
              "no-gutters": "",
              class: "py-0 px-1"
            }, {
              default: g(() => [
                y(l, null, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.$t("measurement.value.circumference")),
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
                y(l, { class: "d-flex justify-end" }, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.values.circumference),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    y(d, {
                      class: "px-1",
                      actions: [e.getCopyAction(e.values.circumference)]
                    }, null, 8, ["actions"])
                  ]),
                  _: 1
                  /* STABLE */
                })
              ]),
              _: 1
              /* STABLE */
            })
          ])) : E("v-if", !0),
          E("2D height measurement block"),
          e.values.type === e.MeasurementType.ObliqueHeight2D ? ($(), te("div", Zt, [
            y(c, {
              "no-gutters": "",
              class: "py-0 px-1"
            }, {
              default: g(() => [
                y(l, null, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.$t("measurement.value.height")),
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
                y(l, { class: "d-flex justify-end" }, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.values.height),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    y(d, {
                      class: "px-1",
                      actions: [e.getCopyAction(e.values.height)]
                    }, null, 8, ["actions"])
                  ]),
                  _: 1
                  /* STABLE */
                })
              ]),
              _: 1
              /* STABLE */
            })
          ])) : E("v-if", !0),
          E("oblique measurement hint"),
          e.activeMapClassName === "ObliqueMap" ? ($(), te("div", Qt, [
            e.values.type === e.MeasurementType.Distance2D ? ($(), q(c, {
              key: 0,
              "no-gutters": "",
              class: "py-2 px-2"
            }, {
              default: g(() => [
                C(
                  T(e.$t("measurement.hint.oblique.distance")),
                  1
                  /* TEXT */
                )
              ]),
              _: 1
              /* STABLE */
            })) : E("v-if", !0),
            e.values.type === e.MeasurementType.ObliqueHeight2D ? ($(), q(c, {
              key: 1,
              "no-gutters": "",
              class: "py-2 px-2"
            }, {
              default: g(() => [
                C(
                  T(e.$t("measurement.hint.oblique.height")),
                  1
                  /* TEXT */
                )
              ]),
              _: 1
              /* STABLE */
            })) : E("v-if", !0)
          ])) : E("v-if", !0),
          E("3D height measurement block"),
          e.values.type === e.MeasurementType.Height3D ? ($(), te("div", es, [
            y(c, {
              "no-gutters": "",
              class: "py-0 px-1"
            }, {
              default: g(() => [
                y(l, null, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.$t("measurement.value.height")) + " [h] ",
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
                y(l, { class: "d-flex justify-end" }, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.values.height),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    y(d, {
                      class: "px-1",
                      actions: [e.getCopyAction(e.values.height)]
                    }, null, 8, ["actions"])
                  ]),
                  _: 1
                  /* STABLE */
                })
              ]),
              _: 1
              /* STABLE */
            }),
            y(c, {
              "no-gutters": "",
              class: "py-0 px-1"
            }, {
              default: g(() => [
                y(l, null, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.$t("measurement.value.horizontalDistance")) + " [dh] ",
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
                y(l, { class: "d-flex justify-end" }, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.values.horizontal),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    y(d, {
                      class: "px-1",
                      actions: [e.getCopyAction(e.values.horizontal)]
                    }, null, 8, ["actions"])
                  ]),
                  _: 1
                  /* STABLE */
                })
              ]),
              _: 1
              /* STABLE */
            }),
            y(c, {
              "no-gutters": "",
              class: "py-0 px-1"
            }, {
              default: g(() => [
                y(l, null, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.$t("measurement.value.distance")) + " [d] ",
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
                y(l, { class: "d-flex justify-end" }, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.values.distance),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    y(d, {
                      class: "px-1",
                      actions: [e.getCopyAction(e.values.distance)]
                    }, null, 8, ["actions"])
                  ]),
                  _: 1
                  /* STABLE */
                })
              ]),
              _: 1
              /* STABLE */
            }),
            y(c, {
              "no-gutters": "",
              class: "py-0 px-1"
            }, {
              default: g(() => [
                y(l, null, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.$t("measurement.value.alpha")) + " [α] ",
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
                y(l, { class: "d-flex justify-end" }, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.values.alpha),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    y(d, {
                      class: "px-1",
                      actions: [e.getCopyAction(e.values.alpha)]
                    }, null, 8, ["actions"])
                  ]),
                  _: 1
                  /* STABLE */
                })
              ]),
              _: 1
              /* STABLE */
            }),
            y(c, {
              "no-gutters": "",
              class: "py-0 px-1"
            }, {
              default: g(() => [
                y(l, null, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.$t("measurement.value.beta")) + " [β] ",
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
                y(l, { class: "d-flex justify-end" }, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.values.beta),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    y(d, {
                      class: "px-1",
                      actions: [e.getCopyAction(e.values.beta)]
                    }, null, 8, ["actions"])
                  ]),
                  _: 1
                  /* STABLE */
                })
              ]),
              _: 1
              /* STABLE */
            }),
            e.sketchIcon ? ($(), q(m, {
              key: 0,
              expandable: !0,
              heading: "Sketch"
            }, {
              default: g(() => [
                y(u, {
                  src: e.sketchIcon,
                  alt: "plugin-icon"
                }, null, 8, ["src"])
              ]),
              _: 1
              /* STABLE */
            })) : E("v-if", !0),
            y(c, {
              "no-gutters": "",
              class: "py-0 px-1"
            }, {
              default: g(() => [
                y(l, null, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.$t("measurement.value.heightPoint")),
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
                y(l, { class: "d-flex justify-end" }, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.values.heightAltitude),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    y(d, {
                      class: "px-1",
                      actions: [e.getCopyAction(e.values.heightAltitude)]
                    }, null, 8, ["actions"])
                  ]),
                  _: 1
                  /* STABLE */
                })
              ]),
              _: 1
              /* STABLE */
            }),
            y(c, {
              "no-gutters": "",
              class: "py-0 px-1"
            }, {
              default: g(() => [
                y(l, null, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.$t("measurement.value.groundPoint")),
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
                y(l, { class: "d-flex justify-end" }, {
                  default: g(() => [
                    y(a, null, {
                      default: g(() => [
                        C(
                          T(e.values.groundAltitude),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    y(d, {
                      class: "px-1",
                      actions: [e.getCopyAction(e.values.groundAltitude)]
                    }, null, 8, ["actions"])
                  ]),
                  _: 1
                  /* STABLE */
                })
              ]),
              _: 1
              /* STABLE */
            })
          ])) : E("v-if", !0)
        ]),
        _: 1
        /* STABLE */
      }, 8, ["heading", "header-actions"]),
      e.values.type === e.MeasurementType.Distance2D || e.values.type === e.MeasurementType.Distance3D ? ($(), q(m, {
        key: 0,
        heading: "measurement.value.points"
      }, {
        default: g(() => [
          y(r, {
            items: e.values.vertexPositions,
            "item-key": "id",
            headers: e.headers,
            "show-searchbar": !1
          }, null, 8, ["items", "headers"])
        ]),
        _: 1
        /* STABLE */
      })) : E("v-if", !0),
      ut("div", ts, [
        y(v, {
          onClick: e.addToCategory,
          icon: "$vcsComponentsPlus",
          disabled: e.isPersistent || e.isInCreation || !e.isEditable,
          tooltip: e.$t("measurement.create.tooltip.addToWorkspace")
        }, null, 8, ["onClick", "disabled", "tooltip"]),
        y(v, {
          onClick: e.createNewMeasurement,
          variant: "filled",
          disabled: !e.isMapSupported
        }, {
          default: g(() => [
            C(
              T(e.$t("measurement.create.new")),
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
  })) : E("v-if", !0);
}
const ns = /* @__PURE__ */ Yt(Kt, [["render", ss], ["__scopeId", "data-v-e233f721"]]);
function rs(e) {
  return {
    name: "measurement.category.hideSelected",
    icon: "$vcsCheckboxChecked",
    callback() {
      var t, n, i;
      const s = e.getDefaultLayer();
      if (e.currentLayer.value === s && ((t = e.currentFeatures.value) == null ? void 0 : t.length) > 0 && ((i = (n = e.currentSession.value) == null ? void 0 : n.currentFeatures) != null && i.length)) {
        const o = e.currentFeatures.value.map((r) => r.getId());
        e.currentLayer.value.featureVisibility.hideObjects(o);
      }
    }
  };
}
function _e(e, s, t = !0) {
  const n = {
    name: "measurement.category.removeSelected",
    icon: t ? "$vcsTrashCan" : void 0,
    callback() {
      var o;
      s ? e.currentLayer.value.removeFeaturesById(
        s.selection.value.map((r) => r.name)
      ) : ((o = e.currentFeatures.value) == null ? void 0 : o.length) > 0 && e.currentLayer.value.removeFeaturesById(
        e.currentFeatures.value.map((r) => r.getId())
      );
    }
  };
  let i = () => {
  };
  return s && (i = O(
    s.selection,
    (o) => {
      n.disabled = o.length === 0;
    },
    { immediate: !0 }
  )), {
    action: n,
    destroy: i
  };
}
function as(e, s, t) {
  const n = et(
    {
      features: e,
      vcsMeta: s.getVcsMeta(t)
    },
    t
  );
  ft(n, "measurement.json");
}
function is(e, s) {
  const t = {
    writeStyle: !0,
    embedIcons: !0,
    prettyPrint: !0,
    writeId: !0
  }, n = e.currentLayer.value.getFeaturesById(
    s.selection.value.map((i) => i.name)
  );
  as(n, e.currentLayer.value, t);
}
function os(e, s, t) {
  const n = "tempMeasurementWindowId", i = {
    component: ns,
    provides: {
      app: s,
      manager: e
    },
    state: {
      headerTitle: "measurement.header.title",
      headerIcon: "",
      styles: { height: "auto" },
      infoUrlCallback: s.getHelpUrlCallback("tools/measurementTool.html")
    }
  }, o = Dt(
    s,
    t,
    { editor: () => ({ ...i }) }
  ), { action: r, destroy: a } = bt(
    t.selection,
    () => is(e, t),
    _
  ), { action: l, destroy: d } = St(
    async (m) => {
      const v = e.currentLayer.value.getSource().on("addfeature", ({ feature: b }) => {
        e.addMeasurement(b);
      });
      return await Pt(m, s, e.currentLayer.value), re(v), !0;
    },
    s.windowManager,
    _,
    "category-manager"
  );
  o.addActions([l, r]);
  const c = O(e.currentFeatures, () => {
    s.windowManager.has(n) && s.windowManager.remove(n);
    const m = t.selection.value.map(
      (S) => S.name
    ), v = e.currentFeatures.value.map(
      (S) => S.getId()
    );
    if (m.every((S) => v.includes(S)) && v.every(
      (S) => m.includes(S.toString())
    ))
      return;
    const b = t.items.value.filter(
      (S) => v.includes(S.name)
    );
    v.length === 1 && b.length === 0 && e.currentLayer.value.getFeatureById(v[0]) ? s.windowManager.add(
      {
        ...i,
        id: n,
        parentId: "category-manager",
        slot: Mt.DYNAMIC_CHILD
      },
      _
    ) : t.selection.value = b, v.length !== 0 && e.currentLayer.value.getFeatures().forEach((S) => {
      !t.items.value.find((ee) => S.getId() === ee.name) && !e.currentFeatures.value.includes(S) && e.currentLayer.value.removeFeaturesById([S.getId()]);
    });
  }), u = O(t.selection, () => {
    var m, v, b;
    t.selection.value.length !== 0 ? (((m = e.currentSession.value) == null ? void 0 : m.type) !== k.SELECT && e.startSelectSession([]), e.currentSession.value.setCurrentFeatures(
      e.currentLayer.value.getFeaturesById(
        t.selection.value.map((S) => S.name)
      )
    )) : ((b = (v = e.currentSession.value) == null ? void 0 : v.clearSelection) == null || b.call(v), e.stopEditing());
  });
  return {
    destroy: () => {
      s.windowManager.remove(n), c(), u(), d(), a();
    }
  };
}
function ls(e) {
  var l, d;
  const { currentSession: s, currentEditSession: t, currentLayer: n, currentFeatures: i } = e, o = e.getDefaultLayer();
  function r(c) {
    var u, m;
    if (!(c.target && c.target.tagName === "INPUT"))
      switch (c.code) {
        case "Escape":
          t.value ? t.value.stop() : s.value.currentFeatures.length && s.value.clearSelection();
          break;
        case "Delete":
          if (n.value === o && ((m = (u = s.value) == null ? void 0 : u.currentFeatures) != null && m.length)) {
            const v = s.value.currentFeatures.map((b) => b.getId());
            s.value.clearSelection(), n.value.removeFeaturesById(v);
          }
          break;
      }
  }
  function a(c) {
    if (!(c != null && c.target && c.target.tagName === "INPUT"))
      switch (c.code) {
        case "Escape":
          n.value.removeFeaturesById([
            i.value[0].getId()
          ]), s.value.finish();
          break;
        case "Enter":
          s.value.finish();
          break;
      }
  }
  return ((l = s.value) == null ? void 0 : l.type) === k.CREATE ? (window.addEventListener("keydown", a), () => {
    window.removeEventListener("keydown", a);
  }) : ((d = s.value) == null ? void 0 : d.type) === k.SELECT ? (window.addEventListener("keydown", r), () => {
    window.removeEventListener("keydown", r);
  }) : () => {
  };
}
function cs(e) {
  let s = () => {
  };
  const t = O(e.currentSession, (n) => {
    s(), n ? s = ls(e) : s = () => {
    };
  });
  return () => {
    s(), t();
  };
}
function us(e, s, t) {
  e.contextMenuManager.addEventHandler((n) => {
    var o, r, a, l, d;
    const i = [];
    if (n.feature && n.feature[tt] === s.currentLayer.value.name) {
      const c = n.feature;
      let u = s.currentFeatures.value;
      const m = ((o = s.currentSession.value) == null ? void 0 : o.type) === k.CREATE;
      !m && ((r = s.currentSession.value) == null ? void 0 : r.type) !== k.SELECT ? (setTimeout(() => {
        s.startSelectSession([c]);
      }, 0), u = [c]) : ((a = s.currentSession.value) == null ? void 0 : a.type) === k.SELECT && !u.some(
        (S) => S.getId() === c.getId()
      ) && (setTimeout(() => {
        s.currentSession.value.setCurrentFeatures([n.feature]);
      }, 0), u = [c]), u.length === 1 && (u[0][Se] || i.push({
        id: "measurement-edit",
        name: "measurement.edit",
        icon: "$vcsEditVertices",
        disabled: m || !Ot(u[0], n.map),
        callback() {
          s.startEditSession(u[0]);
        }
      }));
      const v = rs(s), b = _e(
        s,
        void 0
      ).action;
      v.disabled = m, b.disabled = m, i.push(v, b);
    } else
      (d = (l = s.currentSession.value) == null ? void 0 : l.clearSelection) == null || d.call(l);
    return i;
  }, t);
}
function ds(e, s, t) {
  let n, i = 0;
  const o = new Set(
    s.getFeatures().filter((r) => {
      var a;
      return ((a = r[A]) == null ? void 0 : a.type) === t;
    }).map((r) => r.get("title"))
  );
  do
    i += 1, o.has(`${t}-${i}`) || (n = `${t}-${i}`);
  while (!n);
  e.set("title", n);
}
class fe extends st {
  constructor(t) {
    super(t);
    w(this, "_layer");
    w(this, "_layerListeners");
    this._layer = null, this._layerListeners = () => {
    };
  }
  static get className() {
    return "SimpleMeasurementCategory";
  }
  addToCollection(t) {
    if (!this.collection.hasKey(t.getId())) {
      if (!t.get("title")) {
        const { type: n } = t[A];
        ds(t, this._layer, n);
      }
      this.collection.add({
        id: t.getId().toString(),
        name: t.getProperty("title"),
        feature: t
      });
    }
  }
  setCurrentLayer(t) {
    this._layerListeners(), this._layer = t;
    const n = t.getSource();
    [...this.collection].forEach((o) => {
      var r;
      (r = this._layer) != null && r.getFeatureById(o.name) || this._itemAdded(o);
    });
    const i = [
      n.on("removefeature", ({ feature: o }) => {
        const r = this.collection.getByKey(o == null ? void 0 : o.getId());
        r && this.collection.remove(r);
      })
    ];
    this._layerListeners = () => {
      re(i);
    };
  }
  mergeOptions(t) {
    super.mergeOptions(t);
  }
  _itemAdded(t) {
    var n;
    if (!((n = this._layer) != null && n.getFeatureById(t.name))) {
      let { feature: i } = t;
      if (!(i instanceof Ft)) {
        const o = Me(i);
        i = Array.isArray(o) ? o[0] : o;
      }
      i.setId(t.name), this._layer.addFeatures([i]);
    }
  }
  _itemRemoved(t) {
    var n;
    (n = this._layer) != null && n.getFeatureById(t.name) && this._layer.removeFeaturesById([t.name]);
  }
  // eslint-disable-next-line class-methods-use-this, @typescript-eslint/require-await
  _deserializeItem(t) {
    const { features: n } = Me(t.feature);
    return n[0] && (t.feature = n[0]), Promise.resolve(t);
  }
  // eslint-disable-next-line class-methods-use-this
  _serializeItem(t) {
    return {
      id: t.id,
      name: t.name,
      feature: nt(t.feature)
    };
  }
  destroy() {
    this._layerListeners = () => {
    }, this._layer = null, super.destroy();
  }
}
function ms(e, s, t, n, i) {
  const o = t.feature.getId();
  i.title = t.feature.get("title") ?? "Object";
  const r = s.getDefaultLayer();
  let a = !!r.featureVisibility.hiddenObjects[t.name];
  const l = be({
    name: "hideAction",
    icon: a ? "$vcsCheckbox" : "$vcsCheckboxChecked",
    callback() {
      a ? (r.featureVisibility.showObjects([t.name]), a = !1, this.icon = "$vcsCheckboxChecked") : (r.featureVisibility.hideObjects([t.name]), a = !0, this.icon = "$vcsCheckbox");
    }
  }), d = r.featureVisibility.changed.addEventListener(
    (c) => {
      (c.action === ce.HIDE || c.action === ce.SHOW) && c.ids.some((u) => u === i.name) && (a = !!r.featureVisibility.hiddenObjects[i.name], l.icon = a ? "$vcsCheckbox" : "$vcsCheckboxChecked");
    }
  );
  i.selectionChanged = (c) => {
    c && a && l.callback();
  }, i.titleChanged = (c) => {
    i.title = c, t.feature.set("title", c);
  }, i.actions.push(
    l,
    {
      name: "measurement.category.zoomTo",
      async callback() {
        var u, m, v;
        const c = (m = (u = t.feature.getGeometry()) == null ? void 0 : u.getExtent) == null ? void 0 : m.call(u);
        if (c && !wt(c)) {
          const b = rt.createViewpointFromExtent(
            new at({
              coordinates: c,
              projection: N.toJSON()
            })
          );
          b && (b.animate = !0, await ((v = e.maps.activeMap) == null ? void 0 : v.gotoViewpoint(b)));
        }
      }
    },
    {
      name: "measurement.category.remove",
      callback() {
        if (s.currentFeatures.value.includes(t.feature)) {
          const c = s.currentFeatures.value.filter(
            (u) => u.getId() !== o
          );
          s.currentFeatures.value = c;
        }
        r.removeFeaturesById([o]);
      }
    }
  ), i.destroy = () => {
    d();
  };
}
async function hs(e, s) {
  const t = e.currentLayer.value, { collectionComponent: n, category: i } = await s.categoryManager.requestCategory(
    {
      type: fe.className,
      name: "Simple Measurement",
      title: "measurement.category.title",
      featureProperty: "feature"
    },
    _,
    {
      selectable: !0,
      overflowCount: 3,
      renamable: !0
    }
  );
  e.category = i, e.category.setCurrentLayer(t);
  const o = be({
    name: "hideAllAction",
    icon: "$vcsCheckboxChecked",
    callback() {
      var c, u;
      const d = Object.keys(
        t.featureVisibility.hiddenObjects
      );
      n.items.value.every(
        (m) => !d.includes(m.name)
      ) ? (t.featureVisibility.hideObjects(
        t.getFeatures().map((m) => m.getId())
      ), e.currentFeatures.value && ((u = (c = e.currentSession.value) == null ? void 0 : c.clearSelection) == null || u.call(c)), this.icon = "$vcsCheckbox") : (t.featureVisibility.clearHiddenObjects(), this.icon = "$vcsCheckboxChecked");
    }
  }), r = t.featureVisibility.changed.addEventListener(
    (d) => {
      if (d.action === ce.HIDE || d.action === ce.SHOW) {
        const c = Object.keys(
          t.featureVisibility.hiddenObjects
        );
        n.items.value.every(
          (u) => c.includes(u.name)
        ) ? o.icon = "$vcsCheckbox" : n.items.value.every(
          (u) => !c.includes(u.name)
        ) ? o.icon = "$vcsCheckboxChecked" : o.icon = "$vcsCheckboxIndeterminate";
      }
    }
  ), { action: a, destroy: l } = _e(e, n, !1);
  return s.categoryManager.addActions([o, a], _, [
    n.id
  ]), s.categoryManager.addMappingFunction(
    () => !0,
    ms.bind(null, s, e),
    _,
    [i.name]
  ), {
    categoryUiItem: n,
    destroy() {
      s.categoryManager.removeOwner(_), l(), r();
    }
  };
}
function Ss(e) {
  let s = () => {
  };
  return {
    get name() {
      return _;
    },
    get version() {
      return $t;
    },
    get mapVersion() {
      return Ht;
    },
    get config() {
      return e;
    },
    async initialize(t) {
      const n = Wt(t);
      t.categoryClassRegistry.registerClass(
        this[it],
        fe.className,
        fe
      );
      const { categoryUiItem: i, destroy: o } = await hs(n, t), r = [
        t.moduleAdded.addEventListener(() => {
          var l;
          (l = n.currentMeasurementMode.value) == null || l.setProjection(
            ge()
          );
        }),
        t.moduleRemoved.addEventListener(() => {
          var l;
          (l = n.currentMeasurementMode.value) == null || l.setProjection(
            ge()
          );
        })
      ], a = t.maps.mapActivated.addEventListener(
        () => {
          const l = qt(n, t), { destroy: d } = os(
            n,
            t,
            i
          ), c = cs(n);
          us(t, n, this.name), s = () => {
            r.forEach((u) => u()), l(), d(), o(), c(), n.destroy();
          }, a();
        }
      );
    },
    i18n: {
      en: {
        measurement: {
          header: {
            title: "Temporary measurement"
          },
          create: {
            new: "New",
            [h.Position2D]: "2D-Point",
            [h.Position3D]: "3D-Point",
            [h.Distance2D]: "2D-Distance",
            [h.Distance3D]: "3D-Distance",
            [h.Area2D]: "2D-Area",
            [h.Area3D]: "3D-Area",
            [h.ObliqueHeight2D]: "2D-Height",
            [h.Height3D]: "3D-Height",
            tooltip: {
              addToWorkspace: "Add to My Workspace",
              [h.Position2D]: "Measure 2D-Point",
              [h.Position3D]: "Measure 3D-Point",
              [h.Distance2D]: "Measure 2D-Distance",
              [h.Distance3D]: "Measure 3D-Distance",
              [h.Area2D]: "Measure 2D-Area",
              [h.Area3D]: "Measure 3D-Area",
              [h.ObliqueHeight2D]: "Measure 2D-Height",
              [h.Height3D]: "Measure 3D-Height"
            }
          },
          value: {
            point: "Point",
            points: "Measurement Points",
            distance: "Distance",
            area: "Area",
            circumference: "Circumference",
            height: "Height",
            groundPoint: "Ground Point",
            heightPoint: "Height Point",
            horizontalDistance: "Horizontal Distance",
            beta: "Beta",
            alpha: "Alpha"
          },
          edit: "Edit measurement",
          select: "Select measurements",
          category: {
            title: "Measurements",
            selectAll: "Select all",
            hideSelected: "Hide measurements",
            hideAll: "Hide all",
            showAll: "Show all",
            zoomTo: "Zoom to",
            rename: "Rename",
            edit: "Edit",
            remove: "Remove",
            removeSelected: "Remove selection",
            exportSelected: "Export selection",
            import: "Import"
          },
          hint: {
            oblique: {
              distance: "Please notice that measurements only provide correct results if measured on the ground.",
              height: "Please notice that measurements only provide correct results if the start point is on the ground. Since the measurement depends on the local image coordinate system, it cannot be edited nor added to My Workspace."
            }
          }
        }
      },
      de: {
        measurement: {
          header: {
            title: "Temporäre Messung"
          },
          create: {
            new: "Neu",
            [h.Position2D]: "2D-Punkt",
            [h.Position3D]: "3D-Punkt",
            [h.Distance2D]: "2D-Distanz",
            [h.Distance3D]: "3D-Distanz",
            [h.Area2D]: "2D-Fläche",
            [h.Area3D]: "3D-Fläche",
            [h.ObliqueHeight2D]: "2D-Höhe",
            [h.Height3D]: "3D-Höhe",
            tooltip: {
              addToWorkspace: "In Mein Arbeitsbereich hinzufügen",
              [h.Position2D]: "2D-Punkt messen",
              [h.Position3D]: "3D-Punkt messen",
              [h.Distance2D]: "2D-Distanz messen",
              [h.Distance3D]: "3D-Distanz messen",
              [h.Area2D]: "2D-Fläche messen",
              [h.Area3D]: "3D-Fläche messen",
              [h.ObliqueHeight2D]: "2D-Höhe messen",
              [h.Height3D]: "3D-Höhe messen"
            }
          },
          value: {
            point: "Punkt",
            points: "Messpunkte",
            distance: "Distanz",
            area: "Fläche",
            circumference: "Umfang",
            height: "Höhe",
            groundPoint: "Bodenpunkt",
            heightPoint: "Höhenpunkt",
            horizontalDistance: "Horizontale Distanz",
            beta: "Beta",
            alpha: "Alpha"
          },
          edit: "Messung editieren",
          select: "Messungen",
          category: {
            title: "Messungen",
            selectAll: "Alle selektieren",
            hideSelected: "Selektierte Messungen ausblenden",
            hideAll: "Alle ausblenden",
            showAll: "Alle einblenden",
            zoomTo: "Hin zoomen",
            rename: "Umbenennen",
            edit: "Editieren",
            remove: "Entfernen",
            removeSelected: "Selektion löschen",
            exportSelected: "Selektion exportieren",
            import: "Importieren"
          },
          hint: {
            oblique: {
              distance: "Bitte beachten Sie, dass Messungen nur dann korrekte Ergebnisse liefern, wenn sie auf dem Boden gemessen werden.",
              height: "Bitte beachten Sie, dass Messungen nur korrekte Ergebnisse liefern, wenn der Startpunkt der Messung auf einen Bodenpunkt gesetzt wird. Da die Messung vom lokalen Bildkoordinatensystem abhängt, kann sie weder bearbeitet noch zu meinem Arbeitsbereich hinzugefügt werden."
            }
          }
        }
      }
    },
    destroy() {
      s();
    }
  };
}
export {
  Ss as default
};
