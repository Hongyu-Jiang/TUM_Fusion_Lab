var Kd = Object.defineProperty;
var Qd = (i, t, e) => t in i ? Kd(i, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : i[t] = e;
var h = (i, t, e) => Qd(i, typeof t != "symbol" ? t + "" : t, e);
import { ol$proj$getTransform as $e, ol$proj$get as ef, ol$proj$equivalent as tf, ol$proj$proj4$register as th, ol$sphere$getDistance as bc, ol$geom$Circle as bt, ol$geom$GeometryCollection as Yi, ol$style$Style as K, ol$style$Fill as et, ol$style$Stroke as Be, ol$style$Text as on, ol$style$Icon as ni, ol$style$Circle as Vi, ol$style$RegularShape as Us, ol$has$DEVICE_PIXEL_RATIO as sf, ol$style$Image as Pc, ol$Feature as ue, ol$extent$containsCoordinate as Qn, ol$Map as rf, ol$interaction$defaults as nf, ol$Observable$unByKey as le, ol$View as ul, ol$easing$inAndOut as af, ol$extent$containsXY as Lc, ol$extent$boundingExtent as Ir, ol$layer$Vector as Ic, ol$geom$SimpleGeometry as of, ol$geom$Point as Ve, ol$geom$LineString as xt, ol$geom$Polygon as ht, ol$geom$MultiPoint as dl, ol$geom$MultiLineString as Fa, ol$geom$MultiPolygon as ks, ol$sphere$offset as Vn, ol$geom$Polygon$fromCircle as Tc, ol$geom$Polygon$circular as lf, ol$colorlike$asColorLike as hf, ol$ImageState as Pn, Feature as Fe, ol$extent$getBottomLeft as fl, ol$extent$getBottomRight as Ac, ol$extent$getTopRight as Dc, ol$extent$getTopLeft as Ga, ol$proj$transform as as, ol$source$Vector as Tr, ol$tilegrid$createXYZ as Nc, ol$TileState as Rc, ol$proj$Projection as cf, ol$tilegrid$TileGrid as Fc, ol$source$TileImage as uf, ol$layer$Tile as Ws, ol$extent$buffer as Gc, ol$extent$getCenter as cs, ol$geom$Polygon$fromExtent as kc, ol$proj$transformExtent as ih, ol$format$GeoJSON as zc, ol$extent$getWidth as ko, ol$source$TileWMS as df, ol$source$ImageWMS as ff, ol$format$GML2 as zo, ol$format$WFS as Ho, ol$format$GML3 as Bo, ol$extent$createEmpty as zs, ol$structs$LRUCache as gf, ol$extent$createOrUpdateFromCoordinate as mf, ol$render$canvas$Immediate as pf, ol$geom$flat$transform$transform2D as yf, ol$extent$intersects as Hc, ol$geom$SimpleGeometry$transformGeom2D as _f, ol$transform$scale as vf, ol$transform$create as Sf, ol$transform$compose as wf, ol$extent$extend as Ar, ol$source$OSM as Cf, ol$layer$Image as Bc, ol$source$ImageStatic as Mf, ol$source$TileDebug as xf, ol$source$XYZ as Ef, ol$source$VectorTile as Of, ol$layer$VectorTile as bf, ol$tilegrid$WMTS as Pf, ol$source$WMTS as Lf, ol$format$MVT as If, ol$coordinate$equals as Tf, ol$interaction$DragPan as Af, ol$extent$isEmpty as Vo, ol$geom$LinearRing as Df } from "./ol-6a6c7746.js";
import { Cartesian3 as _, Math as b, Cartographic as ee, Cesium3DTileStyle as ea, Cesium3DTileColorBlendMode as jn, Color as U, TrustedServers as fi, VerticalOrigin as Lt, Cesium3DTileFeature as Xi, Cesium3DTilePointFeature as Zi, Entity as Ji, Material as At, Cartesian2 as H, Matrix3 as Q, Quaternion as ta, Primitive as St, GeometryInstance as Ze, FrustumGeometry as Nf, ColorGeometryInstanceAttribute as Dr, PerInstanceColorAppearance as Hs, FrustumOutlineGeometry as Rf, destroyObject as Ff, EasingFunction as Gf, ConditionsExpression as kf, Expression as zf, HeightReference as Y, ClassificationType as os, NearFarScalar as wr, SplitDirection as we, sampleTerrainMostDetailed as Ys, PolygonOutlineGeometry as Hf, GroundPolylineGeometry as gl, PolylineGeometry as ls, PolygonHierarchy as jo, PolygonGeometry as Bf, CircleOutlineGeometry as Vf, CircleGeometry as jf, HeadingPitchRoll as us, Matrix4 as G, Transforms as ji, Model as ml, MaterialAppearance as ia, ModelAnimationLoop as $f, CylinderOutlineGeometry as qf, CylinderGeometry as Vc, EllipsoidOutlineGeometry as Uf, EllipsoidGeometry as jc, SphereOutlineGeometry as Wf, SphereGeometry as Yf, BoxOutlineGeometry as Xf, BoxGeometry as pl, LabelStyle as eo, HorizontalOrigin as to, WallGeometry as Zf, WallOutlineGeometry as Jf, ArcType as sa, CatmullRomSpline as $c, ClassificationPrimitive as ka, SceneTransforms as Kf, ShadowMode as za, GroundPrimitive as qc, PolylineMaterialAppearance as ra, GroundPolylinePrimitive as Uc, PrimitiveCollection as $t, BillboardCollection as Qf, LabelCollection as eg, Billboard as Wc, Resource as tg, CesiumTerrainProvider as sh, Cartesian4 as rh, sampleTerrain as ig, Ellipsoid as $o, Clock as sg, DataSourceClock as rg, JulianDate as Yc, KeyboardEventModifier as io, ScreenSpaceEventType as Ni, CesiumWidget as ng, DataSourceDisplay as nh, DataSourceCollection as ah, RequestScheduler as ag, ScreenSpaceEventHandler as og, Ray as Xc, Camera as Zc, ImageryLayer as vs, CustomDataSource as Jc, BoundingSphere as Kc, Intersect as $n, BillboardVisualizer as lg, LabelVisualizer as hg, PointVisualizer as cg, WebMercatorTilingScheme as yl, GeographicTilingScheme as Qc, Rectangle as Et, Cesium3DTileset as na, Composite3DTileContent as ug, ConstantProperty as eu, HeadingPitchRange as dg, BoundingSphereState as oh, OpenStreetMapImageryProvider as fg, SingleTileImageryProvider as gg, TileMapServiceImageryProvider as mg, Event as qo, WebMapServiceImageryProvider as pg, WebMapTileServiceImageryProvider as yg, TileBoundingRegion as _g, QuadtreeTileProvider as vg, QuadtreeTileLoadState as Ln, Visibility as sr, EntityCollection as Sg, CzmlDataSource as wg, QuadtreePrimitive as Cg, Plane as oe, ClippingPlaneCollection as Nr, ClippingPlane as Rr, Globe as Mg, LinearSpline as xg, QuaternionSpline as Eg, IntersectionTests as Og, Matrix2 as lh, CoplanarPolygonGeometry as bg } from "./cesium-b8474efa.js";
const Ss = Symbol("isMatcher"), Pg = Symbol("Integer"), Lg = Symbol("NonEmptyString"), _l = /* @__PURE__ */ new Map();
[
  [String, "string"],
  [Number, "number"],
  [Boolean, "boolean"],
  [Function, "function"],
  [void 0, "undefined"],
  [Symbol, "symbol"]
].forEach(([i, t]) => {
  _l.set(i, t);
});
function Ig(i) {
  return i == null ? void 0 : i[Ss];
}
function Fr(i) {
  if (!i || String(i) !== "[object Object]")
    return !1;
  const t = Object.getPrototypeOf(i);
  if (!t)
    return !0;
  const s = {}.hasOwnProperty.call(t, "constructor") && t.constructor;
  return typeof s == "function" && String(s) === String(Object);
}
function Ye(i, t) {
  if (i === null)
    return "null";
  if (typeof i > "u")
    return "undefined";
  if (t)
    return typeof i;
  let e;
  if (Array.isArray(i))
    e = `[${i.map((r) => Ye(r, t)).join(",")}]`;
  else
    try {
      e = JSON.stringify(i);
    } catch {
      e = typeof i;
    }
  return e = e || typeof i, e.length > 20 ? `${e.substring(0, 20)}...` : e;
}
function Tg(i, t) {
  return typeof t == "string" || typeof t == "number" || typeof t == "boolean" || typeof t == "symbol" ? i === t ? !1 : `Expected ${Ye(i)} to equal ${t.toString()}` : null;
}
function Ag(i, t, e) {
  if (Array.isArray(t)) {
    if (t.length !== 1)
      throw new Error("Array patterns may only have one type");
    if (Array.isArray(i)) {
      let s = !1;
      return i.findIndex((n) => (s = e(n, t[0]), s)) > -1 ? `${String(s)} in ${Ye(i)}` : !1;
    }
    return `Expected ${Ye(i)} to be an Array`;
  }
  return null;
}
function Uo(i, t, e, s) {
  const r = s ? `${s}.` : "";
  if (!Fr(i))
    return `Expected ${Ye(i)} to be a plain Object`;
  let a = !1;
  const o = Object.keys(t).find((l) => {
    const c = i[l];
    return Fr(t[l]) ? a = Uo(c, t[l], e, r + l) : a = e(c, t[l]), a;
  });
  return o ? `${String(a)} in object.${r}${o}` : !1;
}
function Dg(i, t) {
  if (t === Number)
    return Number.isFinite(i) ? !1 : `expected ${Ye(i)} to be a number, excluding NaN`;
  if (t === Pg)
    return Number.isInteger(i) ? !1 : `expected ${Ye(i)} to be an integer number`;
  if (t === Lg)
    return typeof i == "string" && i.length > 0 ? !1 : `expected ${Ye(i)} to be a non-empty string`;
  const e = _l.get(t);
  return e ? typeof i === e ? !1 : `expected ${Ye(i)} to be a ${String(e)}` : null;
}
function Ha(i) {
  if (i === null)
    return "null";
  const t = _l.get(i);
  if (t)
    return t;
  const e = i == null ? void 0 : i.className;
  if (e)
    return e;
  let s = String(i);
  const r = s.match(/function (.*)\(/);
  if (r && r.length > 1) {
    const n = i == null ? void 0 : i.name;
    return n || r[1].substring(0, 20);
  }
  if (Fr(i)) {
    const n = {};
    Object.keys(i).forEach((a) => {
      n[a] = Ha(i[a]);
    });
    try {
      s = `Object of ${JSON.stringify(n)}`;
    } catch {
      s = "Object";
    }
  }
  return s;
}
function Ng(i, t) {
  let e = !1;
  return Fr(i) ? Object.keys(i).find((n) => (t[n] || (e = `Found additional key ${n}`), e)) ? `${String(e)} in ${Ye(i)}` : !1 : `Expected ${Ye(i)} to be a plain Object`;
}
function Xs(i, t) {
  const e = (s, r) => {
    if (Ig(r))
      return r(s);
    if (r == null)
      return s === r ? !1 : `Expected ${Ye(s)} to be ${String(r)}`;
    const n = Dg(s, r);
    if (n !== null)
      return n;
    const a = Tg(s, r);
    if (a !== null)
      return a;
    if (Array.isArray(r))
      return Ag(s, r, e);
    if (r === Object)
      return Uo(s, {}, e);
    if (r instanceof Function)
      return s instanceof r ? !1 : `Expected ${Ye(s, !0)} to be of Type ${Ha(r)}`;
    if (typeof r == "object") {
      const o = Uo(s, r, e);
      return o || !1;
    }
    throw new Error(`Cannot handle pattern ${String(r)}`);
  };
  return e(i, t);
}
function ws(i, t) {
  return !Xs(i, t);
}
let Rg = Error;
function S(i, t) {
  const e = Xs(i, t);
  if (e)
    throw new Rg(`Match failed: ${e}`);
}
function ie(i) {
  const t = (e) => {
    if (e == null)
      return !1;
    const s = Xs(e, i);
    return s && `${s} or undefined or null`;
  };
  return t[Ss] = !0, t;
}
function tu(i) {
  const t = (e) => {
    if (e === void 0)
      return !1;
    const s = Xs(e, i);
    return s && `${s} or undefined`;
  };
  return t[Ss] = !0, t;
}
function je(...i) {
  const t = (e) => i.every((r) => Xs(e, r)) ? `Expected ${Ye(e)} to be a ${i.map((r) => Ha(r)).join(" or ")}` : !1;
  return t[Ss] = !0, t;
}
function Fg(i) {
  S(i, Object);
  const t = (e) => {
    const s = Xs(e, i);
    return s || Ng(e, i);
  };
  return t[Ss] = !0, t;
}
function hh(i) {
  const t = (e) => Fr(e) ? Object.values(e).every((r) => ws(r, i)) ? !1 : `Not all values of ${Ye(e)} are of type ${Ha(i)}` : `Expected ${Ye(e)} to be a plain Object`;
  return t[Ss] = !0, t;
}
function aa(i) {
  S(i, Object);
  const t = Object.values(i), e = (s) => t.includes(s) ? !1 : `expected ${Ye(s)} to be of enum: ${t.join(", ")}`;
  return e[Ss] = !0, e;
}
function Gg(i) {
  i("EPSG:4326", "+title=WGS 84 (long/lat) +proj=longlat +ellps=WGS84 +datum=WGS84 +units=degrees"), i("EPSG:4269", "+title=NAD83 (long/lat) +proj=longlat +a=6378137.0 +b=6356752.31414036 +ellps=GRS80 +datum=NAD83 +units=degrees"), i("EPSG:3857", "+title=WGS 84 / Pseudo-Mercator +proj=merc +a=6378137 +b=6378137 +lat_ts=0.0 +lon_0=0.0 +x_0=0.0 +y_0=0 +k=1.0 +units=m +nadgrids=@null +no_defs"), i.WGS84 = i["EPSG:4326"], i["EPSG:3785"] = i["EPSG:3857"], i.GOOGLE = i["EPSG:3857"], i["EPSG:900913"] = i["EPSG:3857"], i["EPSG:102113"] = i["EPSG:3857"];
}
var ds = 1, fs = 2, Fs = 3, kg = 4, Wo = 5, ch = 6378137, zg = 6356752314e-3, uh = 0.0066943799901413165, Cr = 484813681109536e-20, O = Math.PI / 2, Hg = 0.16666666666666666, Bg = 0.04722222222222222, Vg = 0.022156084656084655, T = 1e-10, Ue = 0.017453292519943295, ii = 57.29577951308232, se = Math.PI / 4, Gr = Math.PI * 2, xe = 3.14159265359, Pt = {};
Pt.greenwich = 0;
Pt.lisbon = -9.131906111111;
Pt.paris = 2.337229166667;
Pt.bogota = -74.080916666667;
Pt.madrid = -3.687938888889;
Pt.rome = 12.452333333333;
Pt.bern = 7.439583333333;
Pt.jakarta = 106.807719444444;
Pt.ferro = -17.666666666667;
Pt.brussels = 4.367975;
Pt.stockholm = 18.058277777778;
Pt.athens = 23.7163375;
Pt.oslo = 10.722916666667;
const jg = {
  ft: { to_meter: 0.3048 },
  "us-ft": { to_meter: 1200 / 3937 }
};
var dh = /[\s_\-\/\(\)]/g;
function $i(i, t) {
  if (i[t])
    return i[t];
  for (var e = Object.keys(i), s = t.toLowerCase().replace(dh, ""), r = -1, n, a; ++r < e.length; )
    if (n = e[r], a = n.toLowerCase().replace(dh, ""), a === s)
      return i[n];
}
function Yo(i) {
  var t = {}, e = i.split("+").map(function(o) {
    return o.trim();
  }).filter(function(o) {
    return o;
  }).reduce(function(o, l) {
    var c = l.split("=");
    return c.push(!0), o[c[0].toLowerCase()] = c[1], o;
  }, {}), s, r, n, a = {
    proj: "projName",
    datum: "datumCode",
    rf: function(o) {
      t.rf = parseFloat(o);
    },
    lat_0: function(o) {
      t.lat0 = o * Ue;
    },
    lat_1: function(o) {
      t.lat1 = o * Ue;
    },
    lat_2: function(o) {
      t.lat2 = o * Ue;
    },
    lat_ts: function(o) {
      t.lat_ts = o * Ue;
    },
    lon_0: function(o) {
      t.long0 = o * Ue;
    },
    lon_1: function(o) {
      t.long1 = o * Ue;
    },
    lon_2: function(o) {
      t.long2 = o * Ue;
    },
    alpha: function(o) {
      t.alpha = parseFloat(o) * Ue;
    },
    gamma: function(o) {
      t.rectified_grid_angle = parseFloat(o);
    },
    lonc: function(o) {
      t.longc = o * Ue;
    },
    x_0: function(o) {
      t.x0 = parseFloat(o);
    },
    y_0: function(o) {
      t.y0 = parseFloat(o);
    },
    k_0: function(o) {
      t.k0 = parseFloat(o);
    },
    k: function(o) {
      t.k0 = parseFloat(o);
    },
    a: function(o) {
      t.a = parseFloat(o);
    },
    b: function(o) {
      t.b = parseFloat(o);
    },
    r: function(o) {
      t.a = t.b = parseFloat(o);
    },
    r_a: function() {
      t.R_A = !0;
    },
    zone: function(o) {
      t.zone = parseInt(o, 10);
    },
    south: function() {
      t.utmSouth = !0;
    },
    towgs84: function(o) {
      t.datum_params = o.split(",").map(function(l) {
        return parseFloat(l);
      });
    },
    to_meter: function(o) {
      t.to_meter = parseFloat(o);
    },
    units: function(o) {
      t.units = o;
      var l = $i(jg, o);
      l && (t.to_meter = l.to_meter);
    },
    from_greenwich: function(o) {
      t.from_greenwich = o * Ue;
    },
    pm: function(o) {
      var l = $i(Pt, o);
      t.from_greenwich = (l || parseFloat(o)) * Ue;
    },
    nadgrids: function(o) {
      o === "@null" ? t.datumCode = "none" : t.nadgrids = o;
    },
    axis: function(o) {
      var l = "ewnsud";
      o.length === 3 && l.indexOf(o.substr(0, 1)) !== -1 && l.indexOf(o.substr(1, 1)) !== -1 && l.indexOf(o.substr(2, 1)) !== -1 && (t.axis = o);
    },
    approx: function() {
      t.approx = !0;
    }
  };
  for (s in e)
    r = e[s], s in a ? (n = a[s], typeof n == "function" ? n(r) : t[n] = r) : t[s] = r;
  return typeof t.datumCode == "string" && t.datumCode !== "WGS84" && (t.datumCode = t.datumCode.toLowerCase()), t;
}
var kr = 1, iu = 2, su = 3, oa = 4, ru = 5, vl = -1, $g = /\s/, qg = /[A-Za-z]/, Ug = /[A-Za-z84_]/, Ba = /[,\]]/, nu = /[\d\.E\-\+]/;
function Ti(i) {
  if (typeof i != "string")
    throw new Error("not a string");
  this.text = i.trim(), this.level = 0, this.place = 0, this.root = null, this.stack = [], this.currentObject = null, this.state = kr;
}
Ti.prototype.readCharicter = function() {
  var i = this.text[this.place++];
  if (this.state !== oa)
    for (; $g.test(i); ) {
      if (this.place >= this.text.length)
        return;
      i = this.text[this.place++];
    }
  switch (this.state) {
    case kr:
      return this.neutral(i);
    case iu:
      return this.keyword(i);
    case oa:
      return this.quoted(i);
    case ru:
      return this.afterquote(i);
    case su:
      return this.number(i);
    case vl:
      return;
  }
};
Ti.prototype.afterquote = function(i) {
  if (i === '"') {
    this.word += '"', this.state = oa;
    return;
  }
  if (Ba.test(i)) {
    this.word = this.word.trim(), this.afterItem(i);
    return;
  }
  throw new Error(`havn't handled "` + i + '" in afterquote yet, index ' + this.place);
};
Ti.prototype.afterItem = function(i) {
  if (i === ",") {
    this.word !== null && this.currentObject.push(this.word), this.word = null, this.state = kr;
    return;
  }
  if (i === "]") {
    this.level--, this.word !== null && (this.currentObject.push(this.word), this.word = null), this.state = kr, this.currentObject = this.stack.pop(), this.currentObject || (this.state = vl);
    return;
  }
};
Ti.prototype.number = function(i) {
  if (nu.test(i)) {
    this.word += i;
    return;
  }
  if (Ba.test(i)) {
    this.word = parseFloat(this.word), this.afterItem(i);
    return;
  }
  throw new Error(`havn't handled "` + i + '" in number yet, index ' + this.place);
};
Ti.prototype.quoted = function(i) {
  if (i === '"') {
    this.state = ru;
    return;
  }
  this.word += i;
};
Ti.prototype.keyword = function(i) {
  if (Ug.test(i)) {
    this.word += i;
    return;
  }
  if (i === "[") {
    var t = [];
    t.push(this.word), this.level++, this.root === null ? this.root = t : this.currentObject.push(t), this.stack.push(this.currentObject), this.currentObject = t, this.state = kr;
    return;
  }
  if (Ba.test(i)) {
    this.afterItem(i);
    return;
  }
  throw new Error(`havn't handled "` + i + '" in keyword yet, index ' + this.place);
};
Ti.prototype.neutral = function(i) {
  if (qg.test(i)) {
    this.word = i, this.state = iu;
    return;
  }
  if (i === '"') {
    this.word = "", this.state = oa;
    return;
  }
  if (nu.test(i)) {
    this.word = i, this.state = su;
    return;
  }
  if (Ba.test(i)) {
    this.afterItem(i);
    return;
  }
  throw new Error(`havn't handled "` + i + '" in neutral yet, index ' + this.place);
};
Ti.prototype.output = function() {
  for (; this.place < this.text.length; )
    this.readCharicter();
  if (this.state === vl)
    return this.root;
  throw new Error('unable to parse string "' + this.text + '". State is ' + this.state);
};
function Wg(i) {
  var t = new Ti(i);
  return t.output();
}
function fh(i, t, e) {
  Array.isArray(t) && (e.unshift(t), t = null);
  var s = t ? {} : i, r = e.reduce(function(n, a) {
    return As(a, n), n;
  }, s);
  t && (i[t] = r);
}
function As(i, t) {
  if (!Array.isArray(i)) {
    t[i] = !0;
    return;
  }
  var e = i.shift();
  if (e === "PARAMETER" && (e = i.shift()), i.length === 1) {
    if (Array.isArray(i[0])) {
      t[e] = {}, As(i[0], t[e]);
      return;
    }
    t[e] = i[0];
    return;
  }
  if (!i.length) {
    t[e] = !0;
    return;
  }
  if (e === "TOWGS84") {
    t[e] = i;
    return;
  }
  if (e === "AXIS") {
    e in t || (t[e] = []), t[e].push(i);
    return;
  }
  Array.isArray(e) || (t[e] = {});
  var s;
  switch (e) {
    case "UNIT":
    case "PRIMEM":
    case "VERT_DATUM":
      t[e] = {
        name: i[0].toLowerCase(),
        convert: i[1]
      }, i.length === 3 && As(i[2], t[e]);
      return;
    case "SPHEROID":
    case "ELLIPSOID":
      t[e] = {
        name: i[0],
        a: i[1],
        rf: i[2]
      }, i.length === 4 && As(i[3], t[e]);
      return;
    case "PROJECTEDCRS":
    case "PROJCRS":
    case "GEOGCS":
    case "GEOCCS":
    case "PROJCS":
    case "LOCAL_CS":
    case "GEODCRS":
    case "GEODETICCRS":
    case "GEODETICDATUM":
    case "EDATUM":
    case "ENGINEERINGDATUM":
    case "VERT_CS":
    case "VERTCRS":
    case "VERTICALCRS":
    case "COMPD_CS":
    case "COMPOUNDCRS":
    case "ENGINEERINGCRS":
    case "ENGCRS":
    case "FITTED_CS":
    case "LOCAL_DATUM":
    case "DATUM":
      i[0] = ["name", i[0]], fh(t, e, i);
      return;
    default:
      for (s = -1; ++s < i.length; )
        if (!Array.isArray(i[s]))
          return As(i, t[e]);
      return fh(t, e, i);
  }
}
var Yg = 0.017453292519943295;
function Xg(i, t) {
  var e = t[0], s = t[1];
  !(e in i) && s in i && (i[e] = i[s], t.length === 3 && (i[e] = t[2](i[e])));
}
function Yt(i) {
  return i * Yg;
}
function Zg(i) {
  if (i.type === "GEOGCS" ? i.projName = "longlat" : i.type === "LOCAL_CS" ? (i.projName = "identity", i.local = !0) : typeof i.PROJECTION == "object" ? i.projName = Object.keys(i.PROJECTION)[0] : i.projName = i.PROJECTION, i.AXIS) {
    for (var t = "", e = 0, s = i.AXIS.length; e < s; ++e) {
      var r = [i.AXIS[e][0].toLowerCase(), i.AXIS[e][1].toLowerCase()];
      r[0].indexOf("north") !== -1 || (r[0] === "y" || r[0] === "lat") && r[1] === "north" ? t += "n" : r[0].indexOf("south") !== -1 || (r[0] === "y" || r[0] === "lat") && r[1] === "south" ? t += "s" : r[0].indexOf("east") !== -1 || (r[0] === "x" || r[0] === "lon") && r[1] === "east" ? t += "e" : (r[0].indexOf("west") !== -1 || (r[0] === "x" || r[0] === "lon") && r[1] === "west") && (t += "w");
    }
    t.length === 2 && (t += "u"), t.length === 3 && (i.axis = t);
  }
  i.UNIT && (i.units = i.UNIT.name.toLowerCase(), i.units === "metre" && (i.units = "meter"), i.UNIT.convert && (i.type === "GEOGCS" ? i.DATUM && i.DATUM.SPHEROID && (i.to_meter = i.UNIT.convert * i.DATUM.SPHEROID.a) : i.to_meter = i.UNIT.convert));
  var n = i.GEOGCS;
  i.type === "GEOGCS" && (n = i), n && (n.DATUM ? i.datumCode = n.DATUM.name.toLowerCase() : i.datumCode = n.name.toLowerCase(), i.datumCode.slice(0, 2) === "d_" && (i.datumCode = i.datumCode.slice(2)), (i.datumCode === "new_zealand_geodetic_datum_1949" || i.datumCode === "new_zealand_1949") && (i.datumCode = "nzgd49"), (i.datumCode === "wgs_1984" || i.datumCode === "world_geodetic_system_1984") && (i.PROJECTION === "Mercator_Auxiliary_Sphere" && (i.sphere = !0), i.datumCode = "wgs84"), i.datumCode.slice(-6) === "_ferro" && (i.datumCode = i.datumCode.slice(0, -6)), i.datumCode.slice(-8) === "_jakarta" && (i.datumCode = i.datumCode.slice(0, -8)), ~i.datumCode.indexOf("belge") && (i.datumCode = "rnb72"), n.DATUM && n.DATUM.SPHEROID && (i.ellps = n.DATUM.SPHEROID.name.replace("_19", "").replace(/[Cc]larke\_18/, "clrk"), i.ellps.toLowerCase().slice(0, 13) === "international" && (i.ellps = "intl"), i.a = n.DATUM.SPHEROID.a, i.rf = parseFloat(n.DATUM.SPHEROID.rf, 10)), n.DATUM && n.DATUM.TOWGS84 && (i.datum_params = n.DATUM.TOWGS84), ~i.datumCode.indexOf("osgb_1936") && (i.datumCode = "osgb36"), ~i.datumCode.indexOf("osni_1952") && (i.datumCode = "osni52"), (~i.datumCode.indexOf("tm65") || ~i.datumCode.indexOf("geodetic_datum_of_1965")) && (i.datumCode = "ire65"), i.datumCode === "ch1903+" && (i.datumCode = "ch1903"), ~i.datumCode.indexOf("israel") && (i.datumCode = "isr93")), i.b && !isFinite(i.b) && (i.b = i.a);
  function a(c) {
    var d = i.to_meter || 1;
    return c * d;
  }
  var o = function(c) {
    return Xg(i, c);
  }, l = [
    ["standard_parallel_1", "Standard_Parallel_1"],
    ["standard_parallel_1", "Latitude of 1st standard parallel"],
    ["standard_parallel_2", "Standard_Parallel_2"],
    ["standard_parallel_2", "Latitude of 2nd standard parallel"],
    ["false_easting", "False_Easting"],
    ["false_easting", "False easting"],
    ["false-easting", "Easting at false origin"],
    ["false_northing", "False_Northing"],
    ["false_northing", "False northing"],
    ["false_northing", "Northing at false origin"],
    ["central_meridian", "Central_Meridian"],
    ["central_meridian", "Longitude of natural origin"],
    ["central_meridian", "Longitude of false origin"],
    ["latitude_of_origin", "Latitude_Of_Origin"],
    ["latitude_of_origin", "Central_Parallel"],
    ["latitude_of_origin", "Latitude of natural origin"],
    ["latitude_of_origin", "Latitude of false origin"],
    ["scale_factor", "Scale_Factor"],
    ["k0", "scale_factor"],
    ["latitude_of_center", "Latitude_Of_Center"],
    ["latitude_of_center", "Latitude_of_center"],
    ["lat0", "latitude_of_center", Yt],
    ["longitude_of_center", "Longitude_Of_Center"],
    ["longitude_of_center", "Longitude_of_center"],
    ["longc", "longitude_of_center", Yt],
    ["x0", "false_easting", a],
    ["y0", "false_northing", a],
    ["long0", "central_meridian", Yt],
    ["lat0", "latitude_of_origin", Yt],
    ["lat0", "standard_parallel_1", Yt],
    ["lat1", "standard_parallel_1", Yt],
    ["lat2", "standard_parallel_2", Yt],
    ["azimuth", "Azimuth"],
    ["alpha", "azimuth", Yt],
    ["srsCode", "name"]
  ];
  l.forEach(o), !i.long0 && i.longc && (i.projName === "Albers_Conic_Equal_Area" || i.projName === "Lambert_Azimuthal_Equal_Area") && (i.long0 = i.longc), !i.lat_ts && i.lat1 && (i.projName === "Stereographic_South_Pole" || i.projName === "Polar Stereographic (variant B)") ? (i.lat0 = Yt(i.lat1 > 0 ? 90 : -90), i.lat_ts = i.lat1) : !i.lat_ts && i.lat0 && i.projName === "Polar_Stereographic" && (i.lat_ts = i.lat0, i.lat0 = Yt(i.lat0 > 0 ? 90 : -90));
}
function au(i) {
  var t = Wg(i), e = t.shift(), s = t.shift();
  t.unshift(["name", s]), t.unshift(["type", e]);
  var r = {};
  return As(t, r), Zg(r), r;
}
function nt(i) {
  var t = this;
  if (arguments.length === 2) {
    var e = arguments[1];
    typeof e == "string" ? e.charAt(0) === "+" ? nt[i] = Yo(arguments[1]) : nt[i] = au(arguments[1]) : nt[i] = e;
  } else if (arguments.length === 1) {
    if (Array.isArray(i))
      return i.map(function(s) {
        Array.isArray(s) ? nt.apply(t, s) : nt(s);
      });
    if (typeof i == "string") {
      if (i in nt)
        return nt[i];
    } else "EPSG" in i ? nt["EPSG:" + i.EPSG] = i : "ESRI" in i ? nt["ESRI:" + i.ESRI] = i : "IAU2000" in i ? nt["IAU2000:" + i.IAU2000] = i : console.log(i);
    return;
  }
}
Gg(nt);
function Jg(i) {
  return typeof i == "string";
}
function Kg(i) {
  return i in nt;
}
var Qg = ["PROJECTEDCRS", "PROJCRS", "GEOGCS", "GEOCCS", "PROJCS", "LOCAL_CS", "GEODCRS", "GEODETICCRS", "GEODETICDATUM", "ENGCRS", "ENGINEERINGCRS"];
function em(i) {
  return Qg.some(function(t) {
    return i.indexOf(t) > -1;
  });
}
var tm = ["3857", "900913", "3785", "102113"];
function im(i) {
  var t = $i(i, "authority");
  if (t) {
    var e = $i(t, "epsg");
    return e && tm.indexOf(e) > -1;
  }
}
function sm(i) {
  var t = $i(i, "extension");
  if (t)
    return $i(t, "proj4");
}
function rm(i) {
  return i[0] === "+";
}
function nm(i) {
  if (Jg(i)) {
    if (Kg(i))
      return nt[i];
    if (em(i)) {
      var t = au(i);
      if (im(t))
        return nt["EPSG:3857"];
      var e = sm(t);
      return e ? Yo(e) : t;
    }
    if (rm(i))
      return Yo(i);
  } else
    return i;
}
function gh(i, t) {
  i = i || {};
  var e, s;
  if (!t)
    return i;
  for (s in t)
    e = t[s], e !== void 0 && (i[s] = e);
  return i;
}
function ai(i, t, e) {
  var s = i * t;
  return e / Math.sqrt(1 - s * s);
}
function ln(i) {
  return i < 0 ? -1 : 1;
}
function A(i) {
  return Math.abs(i) <= xe ? i : i - ln(i) * Gr;
}
function Vt(i, t, e) {
  var s = i * e, r = 0.5 * i;
  return s = Math.pow((1 - s) / (1 + s), r), Math.tan(0.5 * (O - t)) / s;
}
function zr(i, t) {
  for (var e = 0.5 * i, s, r, n = O - 2 * Math.atan(t), a = 0; a <= 15; a++)
    if (s = i * Math.sin(n), r = O - 2 * Math.atan(t * Math.pow((1 - s) / (1 + s), e)) - n, n += r, Math.abs(r) <= 1e-10)
      return n;
  return -9999;
}
function am() {
  var i = this.b / this.a;
  this.es = 1 - i * i, "x0" in this || (this.x0 = 0), "y0" in this || (this.y0 = 0), this.e = Math.sqrt(this.es), this.lat_ts ? this.sphere ? this.k0 = Math.cos(this.lat_ts) : this.k0 = ai(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) : this.k0 || (this.k ? this.k0 = this.k : this.k0 = 1);
}
function om(i) {
  var t = i.x, e = i.y;
  if (e * ii > 90 && e * ii < -90 && t * ii > 180 && t * ii < -180)
    return null;
  var s, r;
  if (Math.abs(Math.abs(e) - O) <= T)
    return null;
  if (this.sphere)
    s = this.x0 + this.a * this.k0 * A(t - this.long0), r = this.y0 + this.a * this.k0 * Math.log(Math.tan(se + 0.5 * e));
  else {
    var n = Math.sin(e), a = Vt(this.e, e, n);
    s = this.x0 + this.a * this.k0 * A(t - this.long0), r = this.y0 - this.a * this.k0 * Math.log(a);
  }
  return i.x = s, i.y = r, i;
}
function lm(i) {
  var t = i.x - this.x0, e = i.y - this.y0, s, r;
  if (this.sphere)
    r = O - 2 * Math.atan(Math.exp(-e / (this.a * this.k0)));
  else {
    var n = Math.exp(-e / (this.a * this.k0));
    if (r = zr(this.e, n), r === -9999)
      return null;
  }
  return s = A(this.long0 + t / (this.a * this.k0)), i.x = s, i.y = r, i;
}
var hm = ["Mercator", "Popular Visualisation Pseudo Mercator", "Mercator_1SP", "Mercator_Auxiliary_Sphere", "merc"];
const cm = {
  init: am,
  forward: om,
  inverse: lm,
  names: hm
};
function um() {
}
function mh(i) {
  return i;
}
var dm = ["longlat", "identity"];
const fm = {
  init: um,
  forward: mh,
  inverse: mh,
  names: dm
};
var gm = [cm, fm], qn = {}, la = [];
function ou(i, t) {
  var e = la.length;
  return i.names ? (la[e] = i, i.names.forEach(function(s) {
    qn[s.toLowerCase()] = e;
  }), this) : (console.log(t), !0);
}
function mm(i) {
  if (!i)
    return !1;
  var t = i.toLowerCase();
  if (typeof qn[t] < "u" && la[qn[t]])
    return la[qn[t]];
}
function pm() {
  gm.forEach(ou);
}
const ym = {
  start: pm,
  add: ou,
  get: mm
};
var q = {};
q.MERIT = {
  a: 6378137,
  rf: 298.257,
  ellipseName: "MERIT 1983"
};
q.SGS85 = {
  a: 6378136,
  rf: 298.257,
  ellipseName: "Soviet Geodetic System 85"
};
q.GRS80 = {
  a: 6378137,
  rf: 298.257222101,
  ellipseName: "GRS 1980(IUGG, 1980)"
};
q.IAU76 = {
  a: 6378140,
  rf: 298.257,
  ellipseName: "IAU 1976"
};
q.airy = {
  a: 6377563396e-3,
  b: 635625691e-2,
  ellipseName: "Airy 1830"
};
q.APL4 = {
  a: 6378137,
  rf: 298.25,
  ellipseName: "Appl. Physics. 1965"
};
q.NWL9D = {
  a: 6378145,
  rf: 298.25,
  ellipseName: "Naval Weapons Lab., 1965"
};
q.mod_airy = {
  a: 6377340189e-3,
  b: 6356034446e-3,
  ellipseName: "Modified Airy"
};
q.andrae = {
  a: 637710443e-2,
  rf: 300,
  ellipseName: "Andrae 1876 (Den., Iclnd.)"
};
q.aust_SA = {
  a: 6378160,
  rf: 298.25,
  ellipseName: "Australian Natl & S. Amer. 1969"
};
q.GRS67 = {
  a: 6378160,
  rf: 298.247167427,
  ellipseName: "GRS 67(IUGG 1967)"
};
q.bessel = {
  a: 6377397155e-3,
  rf: 299.1528128,
  ellipseName: "Bessel 1841"
};
q.bess_nam = {
  a: 6377483865e-3,
  rf: 299.1528128,
  ellipseName: "Bessel 1841 (Namibia)"
};
q.clrk66 = {
  a: 63782064e-1,
  b: 63565838e-1,
  ellipseName: "Clarke 1866"
};
q.clrk80 = {
  a: 6378249145e-3,
  rf: 293.4663,
  ellipseName: "Clarke 1880 mod."
};
q.clrk80ign = {
  a: 63782492e-1,
  b: 6356515,
  rf: 293.4660213,
  ellipseName: "Clarke 1880 (IGN)"
};
q.clrk58 = {
  a: 6378293645208759e-9,
  rf: 294.2606763692654,
  ellipseName: "Clarke 1858"
};
q.CPM = {
  a: 63757387e-1,
  rf: 334.29,
  ellipseName: "Comm. des Poids et Mesures 1799"
};
q.delmbr = {
  a: 6376428,
  rf: 311.5,
  ellipseName: "Delambre 1810 (Belgium)"
};
q.engelis = {
  a: 637813605e-2,
  rf: 298.2566,
  ellipseName: "Engelis 1985"
};
q.evrst30 = {
  a: 6377276345e-3,
  rf: 300.8017,
  ellipseName: "Everest 1830"
};
q.evrst48 = {
  a: 6377304063e-3,
  rf: 300.8017,
  ellipseName: "Everest 1948"
};
q.evrst56 = {
  a: 6377301243e-3,
  rf: 300.8017,
  ellipseName: "Everest 1956"
};
q.evrst69 = {
  a: 6377295664e-3,
  rf: 300.8017,
  ellipseName: "Everest 1969"
};
q.evrstSS = {
  a: 6377298556e-3,
  rf: 300.8017,
  ellipseName: "Everest (Sabah & Sarawak)"
};
q.fschr60 = {
  a: 6378166,
  rf: 298.3,
  ellipseName: "Fischer (Mercury Datum) 1960"
};
q.fschr60m = {
  a: 6378155,
  rf: 298.3,
  ellipseName: "Fischer 1960"
};
q.fschr68 = {
  a: 6378150,
  rf: 298.3,
  ellipseName: "Fischer 1968"
};
q.helmert = {
  a: 6378200,
  rf: 298.3,
  ellipseName: "Helmert 1906"
};
q.hough = {
  a: 6378270,
  rf: 297,
  ellipseName: "Hough"
};
q.intl = {
  a: 6378388,
  rf: 297,
  ellipseName: "International 1909 (Hayford)"
};
q.kaula = {
  a: 6378163,
  rf: 298.24,
  ellipseName: "Kaula 1961"
};
q.lerch = {
  a: 6378139,
  rf: 298.257,
  ellipseName: "Lerch 1979"
};
q.mprts = {
  a: 6397300,
  rf: 191,
  ellipseName: "Maupertius 1738"
};
q.new_intl = {
  a: 63781575e-1,
  b: 63567722e-1,
  ellipseName: "New International 1967"
};
q.plessis = {
  a: 6376523,
  rf: 6355863,
  ellipseName: "Plessis 1817 (France)"
};
q.krass = {
  a: 6378245,
  rf: 298.3,
  ellipseName: "Krassovsky, 1942"
};
q.SEasia = {
  a: 6378155,
  b: 63567733205e-4,
  ellipseName: "Southeast Asia"
};
q.walbeck = {
  a: 6376896,
  b: 63558348467e-4,
  ellipseName: "Walbeck"
};
q.WGS60 = {
  a: 6378165,
  rf: 298.3,
  ellipseName: "WGS 60"
};
q.WGS66 = {
  a: 6378145,
  rf: 298.25,
  ellipseName: "WGS 66"
};
q.WGS7 = {
  a: 6378135,
  rf: 298.26,
  ellipseName: "WGS 72"
};
var _m = q.WGS84 = {
  a: 6378137,
  rf: 298.257223563,
  ellipseName: "WGS 84"
};
q.sphere = {
  a: 6370997,
  b: 6370997,
  ellipseName: "Normal Sphere (r=6370997)"
};
function vm(i, t, e, s) {
  var r = i * i, n = t * t, a = (r - n) / r, o = 0;
  s ? (i *= 1 - a * (Hg + a * (Bg + a * Vg)), r = i * i, a = 0) : o = Math.sqrt(a);
  var l = (r - n) / n;
  return {
    es: a,
    e: o,
    ep2: l
  };
}
function Sm(i, t, e, s, r) {
  if (!i) {
    var n = $i(q, s);
    n || (n = _m), i = n.a, t = n.b, e = n.rf;
  }
  return e && !t && (t = (1 - 1 / e) * i), (e === 0 || Math.abs(i - t) < T) && (r = !0, t = i), {
    a: i,
    b: t,
    rf: e,
    sphere: r
  };
}
var Ge = {};
Ge.wgs84 = {
  towgs84: "0,0,0",
  ellipse: "WGS84",
  datumName: "WGS84"
};
Ge.ch1903 = {
  towgs84: "674.374,15.056,405.346",
  ellipse: "bessel",
  datumName: "swiss"
};
Ge.ggrs87 = {
  towgs84: "-199.87,74.79,246.62",
  ellipse: "GRS80",
  datumName: "Greek_Geodetic_Reference_System_1987"
};
Ge.nad83 = {
  towgs84: "0,0,0",
  ellipse: "GRS80",
  datumName: "North_American_Datum_1983"
};
Ge.nad27 = {
  nadgrids: "@conus,@alaska,@ntv2_0.gsb,@ntv1_can.dat",
  ellipse: "clrk66",
  datumName: "North_American_Datum_1927"
};
Ge.potsdam = {
  towgs84: "598.1,73.7,418.2,0.202,0.045,-2.455,6.7",
  ellipse: "bessel",
  datumName: "Potsdam Rauenberg 1950 DHDN"
};
Ge.carthage = {
  towgs84: "-263.0,6.0,431.0",
  ellipse: "clark80",
  datumName: "Carthage 1934 Tunisia"
};
Ge.hermannskogel = {
  towgs84: "577.326,90.129,463.919,5.137,1.474,5.297,2.4232",
  ellipse: "bessel",
  datumName: "Hermannskogel"
};
Ge.militargeographische_institut = {
  towgs84: "577.326,90.129,463.919,5.137,1.474,5.297,2.4232",
  ellipse: "bessel",
  datumName: "Militar-Geographische Institut"
};
Ge.osni52 = {
  towgs84: "482.530,-130.596,564.557,-1.042,-0.214,-0.631,8.15",
  ellipse: "airy",
  datumName: "Irish National"
};
Ge.ire65 = {
  towgs84: "482.530,-130.596,564.557,-1.042,-0.214,-0.631,8.15",
  ellipse: "mod_airy",
  datumName: "Ireland 1965"
};
Ge.rassadiran = {
  towgs84: "-133.63,-157.5,-158.62",
  ellipse: "intl",
  datumName: "Rassadiran"
};
Ge.nzgd49 = {
  towgs84: "59.47,-5.04,187.44,0.47,-0.1,1.024,-4.5993",
  ellipse: "intl",
  datumName: "New Zealand Geodetic Datum 1949"
};
Ge.osgb36 = {
  towgs84: "446.448,-125.157,542.060,0.1502,0.2470,0.8421,-20.4894",
  ellipse: "airy",
  datumName: "Airy 1830"
};
Ge.s_jtsk = {
  towgs84: "589,76,480",
  ellipse: "bessel",
  datumName: "S-JTSK (Ferro)"
};
Ge.beduaram = {
  towgs84: "-106,-87,188",
  ellipse: "clrk80",
  datumName: "Beduaram"
};
Ge.gunung_segara = {
  towgs84: "-403,684,41",
  ellipse: "bessel",
  datumName: "Gunung Segara Jakarta"
};
Ge.rnb72 = {
  towgs84: "106.869,-52.2978,103.724,-0.33657,0.456955,-1.84218,1",
  ellipse: "intl",
  datumName: "Reseau National Belge 1972"
};
function wm(i, t, e, s, r, n, a) {
  var o = {};
  return i === void 0 || i === "none" ? o.datum_type = Wo : o.datum_type = kg, t && (o.datum_params = t.map(parseFloat), (o.datum_params[0] !== 0 || o.datum_params[1] !== 0 || o.datum_params[2] !== 0) && (o.datum_type = ds), o.datum_params.length > 3 && (o.datum_params[3] !== 0 || o.datum_params[4] !== 0 || o.datum_params[5] !== 0 || o.datum_params[6] !== 0) && (o.datum_type = fs, o.datum_params[3] *= Cr, o.datum_params[4] *= Cr, o.datum_params[5] *= Cr, o.datum_params[6] = o.datum_params[6] / 1e6 + 1)), a && (o.datum_type = Fs, o.grids = a), o.a = e, o.b = s, o.es = r, o.ep2 = n, o;
}
var lu = {};
function Cm(i, t) {
  var e = new DataView(t), s = Em(e), r = Om(e, s), n = bm(e, r, s), a = { header: r, subgrids: n };
  return lu[i] = a, a;
}
function Mm(i) {
  if (i === void 0)
    return null;
  var t = i.split(",");
  return t.map(xm);
}
function xm(i) {
  if (i.length === 0)
    return null;
  var t = i[0] === "@";
  return t && (i = i.slice(1)), i === "null" ? { name: "null", mandatory: !t, grid: null, isNull: !0 } : {
    name: i,
    mandatory: !t,
    grid: lu[i] || null,
    isNull: !1
  };
}
function Ds(i) {
  return i / 3600 * Math.PI / 180;
}
function Em(i) {
  var t = i.getInt32(8, !1);
  return t === 11 ? !1 : (t = i.getInt32(8, !0), t !== 11 && console.warn("Failed to detect nadgrid endian-ness, defaulting to little-endian"), !0);
}
function Om(i, t) {
  return {
    nFields: i.getInt32(8, t),
    nSubgridFields: i.getInt32(24, t),
    nSubgrids: i.getInt32(40, t),
    shiftType: Xo(i, 56, 64).trim(),
    fromSemiMajorAxis: i.getFloat64(120, t),
    fromSemiMinorAxis: i.getFloat64(136, t),
    toSemiMajorAxis: i.getFloat64(152, t),
    toSemiMinorAxis: i.getFloat64(168, t)
  };
}
function Xo(i, t, e) {
  return String.fromCharCode.apply(null, new Uint8Array(i.buffer.slice(t, e)));
}
function bm(i, t, e) {
  for (var s = 176, r = [], n = 0; n < t.nSubgrids; n++) {
    var a = Lm(i, s, e), o = Im(i, s, a, e), l = Math.round(
      1 + (a.upperLongitude - a.lowerLongitude) / a.longitudeInterval
    ), c = Math.round(
      1 + (a.upperLatitude - a.lowerLatitude) / a.latitudeInterval
    );
    r.push({
      ll: [Ds(a.lowerLongitude), Ds(a.lowerLatitude)],
      del: [Ds(a.longitudeInterval), Ds(a.latitudeInterval)],
      lim: [l, c],
      count: a.gridNodeCount,
      cvs: Pm(o)
    }), s += 176 + a.gridNodeCount * 16;
  }
  return r;
}
function Pm(i) {
  return i.map(function(t) {
    return [Ds(t.longitudeShift), Ds(t.latitudeShift)];
  });
}
function Lm(i, t, e) {
  return {
    name: Xo(i, t + 8, t + 16).trim(),
    parent: Xo(i, t + 24, t + 24 + 8).trim(),
    lowerLatitude: i.getFloat64(t + 72, e),
    upperLatitude: i.getFloat64(t + 88, e),
    lowerLongitude: i.getFloat64(t + 104, e),
    upperLongitude: i.getFloat64(t + 120, e),
    latitudeInterval: i.getFloat64(t + 136, e),
    longitudeInterval: i.getFloat64(t + 152, e),
    gridNodeCount: i.getInt32(t + 168, e)
  };
}
function Im(i, t, e, s) {
  for (var r = t + 176, n = 16, a = [], o = 0; o < e.gridNodeCount; o++) {
    var l = {
      latitudeShift: i.getFloat32(r + o * n, s),
      longitudeShift: i.getFloat32(r + o * n + 4, s),
      latitudeAccuracy: i.getFloat32(r + o * n + 8, s),
      longitudeAccuracy: i.getFloat32(r + o * n + 12, s)
    };
    a.push(l);
  }
  return a;
}
function si(i, t) {
  if (!(this instanceof si))
    return new si(i);
  t = t || function(c) {
    if (c)
      throw c;
  };
  var e = nm(i);
  if (typeof e != "object") {
    t("Could not parse to valid json: " + i);
    return;
  }
  var s = si.projections.get(e.projName);
  if (!s) {
    t("Could not get projection name from: " + i);
    return;
  }
  if (e.datumCode && e.datumCode !== "none") {
    var r = $i(Ge, e.datumCode);
    r && (e.datum_params = e.datum_params || (r.towgs84 ? r.towgs84.split(",") : null), e.ellps = r.ellipse, e.datumName = r.datumName ? r.datumName : e.datumCode);
  }
  e.k0 = e.k0 || 1, e.axis = e.axis || "enu", e.ellps = e.ellps || "wgs84", e.lat1 = e.lat1 || e.lat0;
  var n = Sm(e.a, e.b, e.rf, e.ellps, e.sphere), a = vm(n.a, n.b, n.rf, e.R_A), o = Mm(e.nadgrids), l = e.datum || wm(
    e.datumCode,
    e.datum_params,
    n.a,
    n.b,
    a.es,
    a.ep2,
    o
  );
  gh(this, e), gh(this, s), this.a = n.a, this.b = n.b, this.rf = n.rf, this.sphere = n.sphere, this.es = a.es, this.e = a.e, this.ep2 = a.ep2, this.datum = l, this.init(), t(null, this);
}
si.projections = ym;
si.projections.start();
function Tm(i, t) {
  return i.datum_type !== t.datum_type || i.a !== t.a || Math.abs(i.es - t.es) > 5e-11 ? !1 : i.datum_type === ds ? i.datum_params[0] === t.datum_params[0] && i.datum_params[1] === t.datum_params[1] && i.datum_params[2] === t.datum_params[2] : i.datum_type === fs ? i.datum_params[0] === t.datum_params[0] && i.datum_params[1] === t.datum_params[1] && i.datum_params[2] === t.datum_params[2] && i.datum_params[3] === t.datum_params[3] && i.datum_params[4] === t.datum_params[4] && i.datum_params[5] === t.datum_params[5] && i.datum_params[6] === t.datum_params[6] : !0;
}
function hu(i, t, e) {
  var s = i.x, r = i.y, n = i.z ? i.z : 0, a, o, l, c;
  if (r < -O && r > -1.001 * O)
    r = -O;
  else if (r > O && r < 1.001 * O)
    r = O;
  else {
    if (r < -O)
      return { x: -1 / 0, y: -1 / 0, z: i.z };
    if (r > O)
      return { x: 1 / 0, y: 1 / 0, z: i.z };
  }
  return s > Math.PI && (s -= 2 * Math.PI), o = Math.sin(r), c = Math.cos(r), l = o * o, a = e / Math.sqrt(1 - t * l), {
    x: (a + n) * c * Math.cos(s),
    y: (a + n) * c * Math.sin(s),
    z: (a * (1 - t) + n) * o
  };
}
function cu(i, t, e, s) {
  var r = 1e-12, n = r * r, a = 30, o, l, c, d, u, f, g, m, p, y, v, w, C, x = i.x, E = i.y, I = i.z ? i.z : 0, R, D, X;
  if (o = Math.sqrt(x * x + E * E), l = Math.sqrt(x * x + E * E + I * I), o / e < r) {
    if (R = 0, l / e < r)
      return D = O, X = -s, {
        x: i.x,
        y: i.y,
        z: i.z
      };
  } else
    R = Math.atan2(E, x);
  c = I / l, d = o / l, u = 1 / Math.sqrt(1 - t * (2 - t) * d * d), m = d * (1 - t) * u, p = c * u, C = 0;
  do
    C++, g = e / Math.sqrt(1 - t * p * p), X = o * m + I * p - g * (1 - t * p * p), f = t * g / (g + X), u = 1 / Math.sqrt(1 - f * (2 - f) * d * d), y = d * (1 - f) * u, v = c * u, w = v * m - y * p, m = y, p = v;
  while (w * w > n && C < a);
  return D = Math.atan(v / Math.abs(y)), {
    x: R,
    y: D,
    z: X
  };
}
function Am(i, t, e) {
  if (t === ds)
    return {
      x: i.x + e[0],
      y: i.y + e[1],
      z: i.z + e[2]
    };
  if (t === fs) {
    var s = e[0], r = e[1], n = e[2], a = e[3], o = e[4], l = e[5], c = e[6];
    return {
      x: c * (i.x - l * i.y + o * i.z) + s,
      y: c * (l * i.x + i.y - a * i.z) + r,
      z: c * (-o * i.x + a * i.y + i.z) + n
    };
  }
}
function Dm(i, t, e) {
  if (t === ds)
    return {
      x: i.x - e[0],
      y: i.y - e[1],
      z: i.z - e[2]
    };
  if (t === fs) {
    var s = e[0], r = e[1], n = e[2], a = e[3], o = e[4], l = e[5], c = e[6], d = (i.x - s) / c, u = (i.y - r) / c, f = (i.z - n) / c;
    return {
      x: d + l * u - o * f,
      y: -l * d + u + a * f,
      z: o * d - a * u + f
    };
  }
}
function In(i) {
  return i === ds || i === fs;
}
function Nm(i, t, e) {
  if (Tm(i, t) || i.datum_type === Wo || t.datum_type === Wo)
    return e;
  var s = i.a, r = i.es;
  if (i.datum_type === Fs) {
    var n = ph(i, !1, e);
    if (n !== 0)
      return;
    s = ch, r = uh;
  }
  var a = t.a, o = t.b, l = t.es;
  if (t.datum_type === Fs && (a = ch, o = zg, l = uh), r === l && s === a && !In(i.datum_type) && !In(t.datum_type))
    return e;
  if (e = hu(e, r, s), In(i.datum_type) && (e = Am(e, i.datum_type, i.datum_params)), In(t.datum_type) && (e = Dm(e, t.datum_type, t.datum_params)), e = cu(e, l, a, o), t.datum_type === Fs) {
    var c = ph(t, !0, e);
    if (c !== 0)
      return;
  }
  return e;
}
function ph(i, t, e) {
  if (i.grids === null || i.grids.length === 0)
    return console.log("Grid shift grids not found"), -1;
  var s = { x: -e.x, y: e.y }, r = { x: Number.NaN, y: Number.NaN }, n = [];
  e:
    for (var a = 0; a < i.grids.length; a++) {
      var o = i.grids[a];
      if (n.push(o.name), o.isNull) {
        r = s;
        break;
      }
      if (o.mandatory, o.grid === null) {
        if (o.mandatory)
          return console.log("Unable to find mandatory grid '" + o.name + "'"), -1;
        continue;
      }
      for (var l = o.grid.subgrids, c = 0, d = l.length; c < d; c++) {
        var u = l[c], f = (Math.abs(u.del[1]) + Math.abs(u.del[0])) / 1e4, g = u.ll[0] - f, m = u.ll[1] - f, p = u.ll[0] + (u.lim[0] - 1) * u.del[0] + f, y = u.ll[1] + (u.lim[1] - 1) * u.del[1] + f;
        if (!(m > s.y || g > s.x || y < s.y || p < s.x) && (r = Rm(s, t, u), !isNaN(r.x)))
          break e;
      }
    }
  return isNaN(r.x) ? (console.log("Failed to find a grid shift table for location '" + -s.x * ii + " " + s.y * ii + " tried: '" + n + "'"), -1) : (e.x = -r.x, e.y = r.y, 0);
}
function Rm(i, t, e) {
  var s = { x: Number.NaN, y: Number.NaN };
  if (isNaN(i.x))
    return s;
  var r = { x: i.x, y: i.y };
  r.x -= e.ll[0], r.y -= e.ll[1], r.x = A(r.x - Math.PI) + Math.PI;
  var n = yh(r, e);
  if (t) {
    if (isNaN(n.x))
      return s;
    n.x = r.x - n.x, n.y = r.y - n.y;
    var a = 9, o = 1e-12, l, c;
    do {
      if (c = yh(n, e), isNaN(c.x)) {
        console.log("Inverse grid shift iteration failed, presumably at grid edge.  Using first approximation.");
        break;
      }
      l = { x: r.x - (c.x + n.x), y: r.y - (c.y + n.y) }, n.x += l.x, n.y += l.y;
    } while (a-- && Math.abs(l.x) > o && Math.abs(l.y) > o);
    if (a < 0)
      return console.log("Inverse grid shift iterator failed to converge."), s;
    s.x = A(n.x + e.ll[0]), s.y = n.y + e.ll[1];
  } else
    isNaN(n.x) || (s.x = i.x + n.x, s.y = i.y + n.y);
  return s;
}
function yh(i, t) {
  var e = { x: i.x / t.del[0], y: i.y / t.del[1] }, s = { x: Math.floor(e.x), y: Math.floor(e.y) }, r = { x: e.x - 1 * s.x, y: e.y - 1 * s.y }, n = { x: Number.NaN, y: Number.NaN }, a;
  if (s.x < 0 || s.x >= t.lim[0] || s.y < 0 || s.y >= t.lim[1])
    return n;
  a = s.y * t.lim[0] + s.x;
  var o = { x: t.cvs[a][0], y: t.cvs[a][1] };
  a++;
  var l = { x: t.cvs[a][0], y: t.cvs[a][1] };
  a += t.lim[0];
  var c = { x: t.cvs[a][0], y: t.cvs[a][1] };
  a--;
  var d = { x: t.cvs[a][0], y: t.cvs[a][1] }, u = r.x * r.y, f = r.x * (1 - r.y), g = (1 - r.x) * (1 - r.y), m = (1 - r.x) * r.y;
  return n.x = g * o.x + f * l.x + m * d.x + u * c.x, n.y = g * o.y + f * l.y + m * d.y + u * c.y, n;
}
function _h(i, t, e) {
  var s = e.x, r = e.y, n = e.z || 0, a, o, l, c = {};
  for (l = 0; l < 3; l++)
    if (!(t && l === 2 && e.z === void 0))
      switch (l === 0 ? (a = s, "ew".indexOf(i.axis[l]) !== -1 ? o = "x" : o = "y") : l === 1 ? (a = r, "ns".indexOf(i.axis[l]) !== -1 ? o = "y" : o = "x") : (a = n, o = "z"), i.axis[l]) {
        case "e":
          c[o] = a;
          break;
        case "w":
          c[o] = -a;
          break;
        case "n":
          c[o] = a;
          break;
        case "s":
          c[o] = -a;
          break;
        case "u":
          e[o] !== void 0 && (c.z = a);
          break;
        case "d":
          e[o] !== void 0 && (c.z = -a);
          break;
        default:
          return null;
      }
  return c;
}
function uu(i) {
  var t = {
    x: i[0],
    y: i[1]
  };
  return i.length > 2 && (t.z = i[2]), i.length > 3 && (t.m = i[3]), t;
}
function Fm(i) {
  vh(i.x), vh(i.y);
}
function vh(i) {
  if (typeof Number.isFinite == "function") {
    if (Number.isFinite(i))
      return;
    throw new TypeError("coordinates must be finite numbers");
  }
  if (typeof i != "number" || i !== i || !isFinite(i))
    throw new TypeError("coordinates must be finite numbers");
}
function Gm(i, t) {
  return (i.datum.datum_type === ds || i.datum.datum_type === fs || i.datum.datum_type === Fs) && t.datumCode !== "WGS84" || (t.datum.datum_type === ds || t.datum.datum_type === fs || t.datum.datum_type === Fs) && i.datumCode !== "WGS84";
}
function ha(i, t, e, s) {
  var r;
  Array.isArray(e) ? e = uu(e) : e = {
    x: e.x,
    y: e.y,
    z: e.z,
    m: e.m
  };
  var n = e.z !== void 0;
  if (Fm(e), i.datum && t.datum && Gm(i, t) && (r = new si("WGS84"), e = ha(i, r, e, s), i = r), s && i.axis !== "enu" && (e = _h(i, !1, e)), i.projName === "longlat")
    e = {
      x: e.x * Ue,
      y: e.y * Ue,
      z: e.z || 0
    };
  else if (i.to_meter && (e = {
    x: e.x * i.to_meter,
    y: e.y * i.to_meter,
    z: e.z || 0
  }), e = i.inverse(e), !e)
    return;
  if (i.from_greenwich && (e.x += i.from_greenwich), e = Nm(i.datum, t.datum, e), !!e)
    return t.from_greenwich && (e = {
      x: e.x - t.from_greenwich,
      y: e.y,
      z: e.z || 0
    }), t.projName === "longlat" ? e = {
      x: e.x * ii,
      y: e.y * ii,
      z: e.z || 0
    } : (e = t.forward(e), t.to_meter && (e = {
      x: e.x / t.to_meter,
      y: e.y / t.to_meter,
      z: e.z || 0
    })), s && t.axis !== "enu" ? _h(t, !0, e) : (e && !n && delete e.z, e);
}
var Sh = si("WGS84");
function so(i, t, e, s) {
  var r, n, a;
  return Array.isArray(e) ? (r = ha(i, t, e, s) || { x: NaN, y: NaN }, e.length > 2 ? typeof i.name < "u" && i.name === "geocent" || typeof t.name < "u" && t.name === "geocent" ? typeof r.z == "number" ? [r.x, r.y, r.z].concat(e.slice(3)) : [r.x, r.y, e[2]].concat(e.slice(3)) : [r.x, r.y].concat(e.slice(2)) : [r.x, r.y]) : (n = ha(i, t, e, s), a = Object.keys(e), a.length === 2 || a.forEach(function(o) {
    if (typeof i.name < "u" && i.name === "geocent" || typeof t.name < "u" && t.name === "geocent") {
      if (o === "x" || o === "y" || o === "z")
        return;
    } else if (o === "x" || o === "y")
      return;
    n[o] = e[o];
  }), n);
}
function wh(i) {
  return i instanceof si ? i : i.oProj ? i.oProj : si(i);
}
function Re(i, t, e) {
  i = wh(i);
  var s = !1, r;
  return typeof t > "u" ? (t = i, i = Sh, s = !0) : (typeof t.x < "u" || Array.isArray(t)) && (e = t, t = i, i = Sh, s = !0), t = wh(t), e ? so(i, t, e) : (r = {
    forward: function(n, a) {
      return so(i, t, n, a);
    },
    inverse: function(n, a) {
      return so(t, i, n, a);
    }
  }, s && (r.oProj = t), r);
}
var Ch = 6, du = "AJSAJS", fu = "AFAFAF", Ns = 65, ft = 73, Rt = 79, ur = 86, dr = 90;
const km = {
  forward: gu,
  inverse: zm,
  toPoint: mu
};
function gu(i, t) {
  return t = t || 5, Vm(Hm({
    lat: i[1],
    lon: i[0]
  }), t);
}
function zm(i) {
  var t = Sl(yu(i.toUpperCase()));
  return t.lat && t.lon ? [t.lon, t.lat, t.lon, t.lat] : [t.left, t.bottom, t.right, t.top];
}
function mu(i) {
  var t = Sl(yu(i.toUpperCase()));
  return t.lat && t.lon ? [t.lon, t.lat] : [(t.left + t.right) / 2, (t.top + t.bottom) / 2];
}
function ro(i) {
  return i * (Math.PI / 180);
}
function Mh(i) {
  return 180 * (i / Math.PI);
}
function Hm(i) {
  var t = i.lat, e = i.lon, s = 6378137, r = 669438e-8, n = 0.9996, a, o, l, c, d, u, f, g = ro(t), m = ro(e), p, y;
  y = Math.floor((e + 180) / 6) + 1, e === 180 && (y = 60), t >= 56 && t < 64 && e >= 3 && e < 12 && (y = 32), t >= 72 && t < 84 && (e >= 0 && e < 9 ? y = 31 : e >= 9 && e < 21 ? y = 33 : e >= 21 && e < 33 ? y = 35 : e >= 33 && e < 42 && (y = 37)), a = (y - 1) * 6 - 180 + 3, p = ro(a), o = r / (1 - r), l = s / Math.sqrt(1 - r * Math.sin(g) * Math.sin(g)), c = Math.tan(g) * Math.tan(g), d = o * Math.cos(g) * Math.cos(g), u = Math.cos(g) * (m - p), f = s * ((1 - r / 4 - 3 * r * r / 64 - 5 * r * r * r / 256) * g - (3 * r / 8 + 3 * r * r / 32 + 45 * r * r * r / 1024) * Math.sin(2 * g) + (15 * r * r / 256 + 45 * r * r * r / 1024) * Math.sin(4 * g) - 35 * r * r * r / 3072 * Math.sin(6 * g));
  var v = n * l * (u + (1 - c + d) * u * u * u / 6 + (5 - 18 * c + c * c + 72 * d - 58 * o) * u * u * u * u * u / 120) + 5e5, w = n * (f + l * Math.tan(g) * (u * u / 2 + (5 - c + 9 * d + 4 * d * d) * u * u * u * u / 24 + (61 - 58 * c + c * c + 600 * d - 330 * o) * u * u * u * u * u * u / 720));
  return t < 0 && (w += 1e7), {
    northing: Math.round(w),
    easting: Math.round(v),
    zoneNumber: y,
    zoneLetter: Bm(t)
  };
}
function Sl(i) {
  var t = i.northing, e = i.easting, s = i.zoneLetter, r = i.zoneNumber;
  if (r < 0 || r > 60)
    return null;
  var n = 0.9996, a = 6378137, o = 669438e-8, l, c = (1 - Math.sqrt(1 - o)) / (1 + Math.sqrt(1 - o)), d, u, f, g, m, p, y, v, w, C = e - 5e5, x = t;
  s < "N" && (x -= 1e7), y = (r - 1) * 6 - 180 + 3, l = o / (1 - o), p = x / n, v = p / (a * (1 - o / 4 - 3 * o * o / 64 - 5 * o * o * o / 256)), w = v + (3 * c / 2 - 27 * c * c * c / 32) * Math.sin(2 * v) + (21 * c * c / 16 - 55 * c * c * c * c / 32) * Math.sin(4 * v) + 151 * c * c * c / 96 * Math.sin(6 * v), d = a / Math.sqrt(1 - o * Math.sin(w) * Math.sin(w)), u = Math.tan(w) * Math.tan(w), f = l * Math.cos(w) * Math.cos(w), g = a * (1 - o) / Math.pow(1 - o * Math.sin(w) * Math.sin(w), 1.5), m = C / (d * n);
  var E = w - d * Math.tan(w) / g * (m * m / 2 - (5 + 3 * u + 10 * f - 4 * f * f - 9 * l) * m * m * m * m / 24 + (61 + 90 * u + 298 * f + 45 * u * u - 252 * l - 3 * f * f) * m * m * m * m * m * m / 720);
  E = Mh(E);
  var I = (m - (1 + 2 * u + f) * m * m * m / 6 + (5 - 2 * f + 28 * u - 3 * f * f + 8 * l + 24 * u * u) * m * m * m * m * m / 120) / Math.cos(w);
  I = y + Mh(I);
  var R;
  if (i.accuracy) {
    var D = Sl({
      northing: i.northing + i.accuracy,
      easting: i.easting + i.accuracy,
      zoneLetter: i.zoneLetter,
      zoneNumber: i.zoneNumber
    });
    R = {
      top: D.lat,
      right: D.lon,
      bottom: E,
      left: I
    };
  } else
    R = {
      lat: E,
      lon: I
    };
  return R;
}
function Bm(i) {
  var t = "Z";
  return 84 >= i && i >= 72 ? t = "X" : 72 > i && i >= 64 ? t = "W" : 64 > i && i >= 56 ? t = "V" : 56 > i && i >= 48 ? t = "U" : 48 > i && i >= 40 ? t = "T" : 40 > i && i >= 32 ? t = "S" : 32 > i && i >= 24 ? t = "R" : 24 > i && i >= 16 ? t = "Q" : 16 > i && i >= 8 ? t = "P" : 8 > i && i >= 0 ? t = "N" : 0 > i && i >= -8 ? t = "M" : -8 > i && i >= -16 ? t = "L" : -16 > i && i >= -24 ? t = "K" : -24 > i && i >= -32 ? t = "J" : -32 > i && i >= -40 ? t = "H" : -40 > i && i >= -48 ? t = "G" : -48 > i && i >= -56 ? t = "F" : -56 > i && i >= -64 ? t = "E" : -64 > i && i >= -72 ? t = "D" : -72 > i && i >= -80 && (t = "C"), t;
}
function Vm(i, t) {
  var e = "00000" + i.easting, s = "00000" + i.northing;
  return i.zoneNumber + i.zoneLetter + jm(i.easting, i.northing, i.zoneNumber) + e.substr(e.length - 5, t) + s.substr(s.length - 5, t);
}
function jm(i, t, e) {
  var s = pu(e), r = Math.floor(i / 1e5), n = Math.floor(t / 1e5) % 20;
  return $m(r, n, s);
}
function pu(i) {
  var t = i % Ch;
  return t === 0 && (t = Ch), t;
}
function $m(i, t, e) {
  var s = e - 1, r = du.charCodeAt(s), n = fu.charCodeAt(s), a = r + i - 1, o = n + t, l = !1;
  a > dr && (a = a - dr + Ns - 1, l = !0), (a === ft || r < ft && a > ft || (a > ft || r < ft) && l) && a++, (a === Rt || r < Rt && a > Rt || (a > Rt || r < Rt) && l) && (a++, a === ft && a++), a > dr && (a = a - dr + Ns - 1), o > ur ? (o = o - ur + Ns - 1, l = !0) : l = !1, (o === ft || n < ft && o > ft || (o > ft || n < ft) && l) && o++, (o === Rt || n < Rt && o > Rt || (o > Rt || n < Rt) && l) && (o++, o === ft && o++), o > ur && (o = o - ur + Ns - 1);
  var c = String.fromCharCode(a) + String.fromCharCode(o);
  return c;
}
function yu(i) {
  if (i && i.length === 0)
    throw "MGRSPoint coverting from nothing";
  for (var t = i.length, e = null, s = "", r, n = 0; !/[A-Z]/.test(r = i.charAt(n)); ) {
    if (n >= 2)
      throw "MGRSPoint bad conversion from: " + i;
    s += r, n++;
  }
  var a = parseInt(s, 10);
  if (n === 0 || n + 3 > t)
    throw "MGRSPoint bad conversion from: " + i;
  var o = i.charAt(n++);
  if (o <= "A" || o === "B" || o === "Y" || o >= "Z" || o === "I" || o === "O")
    throw "MGRSPoint zone letter " + o + " not handled: " + i;
  e = i.substring(n, n += 2);
  for (var l = pu(a), c = qm(e.charAt(0), l), d = Um(e.charAt(1), l); d < Wm(o); )
    d += 2e6;
  var u = t - n;
  if (u % 2 !== 0)
    throw `MGRSPoint has to have an even number 
of digits after the zone letter and two 100km letters - front 
half for easting meters, second half for 
northing meters` + i;
  var f = u / 2, g = 0, m = 0, p, y, v, w, C;
  return f > 0 && (p = 1e5 / Math.pow(10, f), y = i.substring(n, n + f), g = parseFloat(y) * p, v = i.substring(n + f), m = parseFloat(v) * p), w = g + c, C = m + d, {
    easting: w,
    northing: C,
    zoneLetter: o,
    zoneNumber: a,
    accuracy: p
  };
}
function qm(i, t) {
  for (var e = du.charCodeAt(t - 1), s = 1e5, r = !1; e !== i.charCodeAt(0); ) {
    if (e++, e === ft && e++, e === Rt && e++, e > dr) {
      if (r)
        throw "Bad character: " + i;
      e = Ns, r = !0;
    }
    s += 1e5;
  }
  return s;
}
function Um(i, t) {
  if (i > "V")
    throw "MGRSPoint given invalid Northing " + i;
  for (var e = fu.charCodeAt(t - 1), s = 0, r = !1; e !== i.charCodeAt(0); ) {
    if (e++, e === ft && e++, e === Rt && e++, e > ur) {
      if (r)
        throw "Bad character: " + i;
      e = Ns, r = !0;
    }
    s += 1e5;
  }
  return s;
}
function Wm(i) {
  var t;
  switch (i) {
    case "C":
      t = 11e5;
      break;
    case "D":
      t = 2e6;
      break;
    case "E":
      t = 28e5;
      break;
    case "F":
      t = 37e5;
      break;
    case "G":
      t = 46e5;
      break;
    case "H":
      t = 55e5;
      break;
    case "J":
      t = 64e5;
      break;
    case "K":
      t = 73e5;
      break;
    case "L":
      t = 82e5;
      break;
    case "M":
      t = 91e5;
      break;
    case "N":
      t = 0;
      break;
    case "P":
      t = 8e5;
      break;
    case "Q":
      t = 17e5;
      break;
    case "R":
      t = 26e5;
      break;
    case "S":
      t = 35e5;
      break;
    case "T":
      t = 44e5;
      break;
    case "U":
      t = 53e5;
      break;
    case "V":
      t = 62e5;
      break;
    case "W":
      t = 7e6;
      break;
    case "X":
      t = 79e5;
      break;
    default:
      t = -1;
  }
  if (t >= 0)
    return t;
  throw "Invalid zone letter: " + i;
}
function Bs(i, t, e) {
  if (!(this instanceof Bs))
    return new Bs(i, t, e);
  if (Array.isArray(i))
    this.x = i[0], this.y = i[1], this.z = i[2] || 0;
  else if (typeof i == "object")
    this.x = i.x, this.y = i.y, this.z = i.z || 0;
  else if (typeof i == "string" && typeof t > "u") {
    var s = i.split(",");
    this.x = parseFloat(s[0], 10), this.y = parseFloat(s[1], 10), this.z = parseFloat(s[2], 10) || 0;
  } else
    this.x = i, this.y = t, this.z = e || 0;
  console.warn("proj4.Point will be removed in version 3, use proj4.toPoint");
}
Bs.fromMGRS = function(i) {
  return new Bs(mu(i));
};
Bs.prototype.toMGRS = function(i) {
  return gu([this.x, this.y], i);
};
var Ym = 1, Xm = 0.25, xh = 0.046875, Eh = 0.01953125, Oh = 0.01068115234375, Zm = 0.75, Jm = 0.46875, Km = 0.013020833333333334, Qm = 0.007120768229166667, ep = 0.3645833333333333, tp = 0.005696614583333333, ip = 0.3076171875;
function wl(i) {
  var t = [];
  t[0] = Ym - i * (Xm + i * (xh + i * (Eh + i * Oh))), t[1] = i * (Zm - i * (xh + i * (Eh + i * Oh)));
  var e = i * i;
  return t[2] = e * (Jm - i * (Km + i * Qm)), e *= i, t[3] = e * (ep - i * tp), t[4] = e * i * ip, t;
}
function Zs(i, t, e, s) {
  return e *= t, t *= t, s[0] * i - e * (s[1] + t * (s[2] + t * (s[3] + t * s[4])));
}
var sp = 20;
function Cl(i, t, e) {
  for (var s = 1 / (1 - t), r = i, n = sp; n; --n) {
    var a = Math.sin(r), o = 1 - t * a * a;
    if (o = (Zs(r, a, Math.cos(r), e) - i) * (o * Math.sqrt(o)) * s, r -= o, Math.abs(o) < T)
      return r;
  }
  return r;
}
function rp() {
  this.x0 = this.x0 !== void 0 ? this.x0 : 0, this.y0 = this.y0 !== void 0 ? this.y0 : 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0, this.lat0 = this.lat0 !== void 0 ? this.lat0 : 0, this.es && (this.en = wl(this.es), this.ml0 = Zs(this.lat0, Math.sin(this.lat0), Math.cos(this.lat0), this.en));
}
function np(i) {
  var t = i.x, e = i.y, s = A(t - this.long0), r, n, a, o = Math.sin(e), l = Math.cos(e);
  if (this.es) {
    var d = l * s, u = Math.pow(d, 2), f = this.ep2 * Math.pow(l, 2), g = Math.pow(f, 2), m = Math.abs(l) > T ? Math.tan(e) : 0, p = Math.pow(m, 2), y = Math.pow(p, 2);
    r = 1 - this.es * Math.pow(o, 2), d = d / Math.sqrt(r);
    var v = Zs(e, o, l, this.en);
    n = this.a * (this.k0 * d * (1 + u / 6 * (1 - p + f + u / 20 * (5 - 18 * p + y + 14 * f - 58 * p * f + u / 42 * (61 + 179 * y - y * p - 479 * p))))) + this.x0, a = this.a * (this.k0 * (v - this.ml0 + o * s * d / 2 * (1 + u / 12 * (5 - p + 9 * f + 4 * g + u / 30 * (61 + y - 58 * p + 270 * f - 330 * p * f + u / 56 * (1385 + 543 * y - y * p - 3111 * p)))))) + this.y0;
  } else {
    var c = l * Math.sin(s);
    if (Math.abs(Math.abs(c) - 1) < T)
      return 93;
    if (n = 0.5 * this.a * this.k0 * Math.log((1 + c) / (1 - c)) + this.x0, a = l * Math.cos(s) / Math.sqrt(1 - Math.pow(c, 2)), c = Math.abs(a), c >= 1) {
      if (c - 1 > T)
        return 93;
      a = 0;
    } else
      a = Math.acos(a);
    e < 0 && (a = -a), a = this.a * this.k0 * (a - this.lat0) + this.y0;
  }
  return i.x = n, i.y = a, i;
}
function ap(i) {
  var t, e, s, r, n = (i.x - this.x0) * (1 / this.a), a = (i.y - this.y0) * (1 / this.a);
  if (this.es)
    if (t = this.ml0 + a / this.k0, e = Cl(t, this.es, this.en), Math.abs(e) < O) {
      var u = Math.sin(e), f = Math.cos(e), g = Math.abs(f) > T ? Math.tan(e) : 0, m = this.ep2 * Math.pow(f, 2), p = Math.pow(m, 2), y = Math.pow(g, 2), v = Math.pow(y, 2);
      t = 1 - this.es * Math.pow(u, 2);
      var w = n * Math.sqrt(t) / this.k0, C = Math.pow(w, 2);
      t = t * g, s = e - t * C / (1 - this.es) * 0.5 * (1 - C / 12 * (5 + 3 * y - 9 * m * y + m - 4 * p - C / 30 * (61 + 90 * y - 252 * m * y + 45 * v + 46 * m - C / 56 * (1385 + 3633 * y + 4095 * v + 1574 * v * y)))), r = A(this.long0 + w * (1 - C / 6 * (1 + 2 * y + m - C / 20 * (5 + 28 * y + 24 * v + 8 * m * y + 6 * m - C / 42 * (61 + 662 * y + 1320 * v + 720 * v * y)))) / f);
    } else
      s = O * ln(a), r = 0;
  else {
    var o = Math.exp(n / this.k0), l = 0.5 * (o - 1 / o), c = this.lat0 + a / this.k0, d = Math.cos(c);
    t = Math.sqrt((1 - Math.pow(d, 2)) / (1 + Math.pow(l, 2))), s = Math.asin(t), a < 0 && (s = -s), l === 0 && d === 0 ? r = 0 : r = A(Math.atan2(l, d) + this.long0);
  }
  return i.x = r, i.y = s, i;
}
var op = ["Fast_Transverse_Mercator", "Fast Transverse Mercator"];
const Un = {
  init: rp,
  forward: np,
  inverse: ap,
  names: op
};
function _u(i) {
  var t = Math.exp(i);
  return t = (t - 1 / t) / 2, t;
}
function pt(i, t) {
  i = Math.abs(i), t = Math.abs(t);
  var e = Math.max(i, t), s = Math.min(i, t) / (e || 1);
  return e * Math.sqrt(1 + Math.pow(s, 2));
}
function lp(i) {
  var t = 1 + i, e = t - 1;
  return e === 0 ? i : i * Math.log(t) / e;
}
function hp(i) {
  var t = Math.abs(i);
  return t = lp(t * (1 + t / (pt(1, t) + 1))), i < 0 ? -t : t;
}
function Ml(i, t) {
  for (var e = 2 * Math.cos(2 * t), s = i.length - 1, r = i[s], n = 0, a; --s >= 0; )
    a = -n + e * r + i[s], n = r, r = a;
  return t + a * Math.sin(2 * t);
}
function cp(i, t) {
  for (var e = 2 * Math.cos(t), s = i.length - 1, r = i[s], n = 0, a; --s >= 0; )
    a = -n + e * r + i[s], n = r, r = a;
  return Math.sin(t) * a;
}
function up(i) {
  var t = Math.exp(i);
  return t = (t + 1 / t) / 2, t;
}
function vu(i, t, e) {
  for (var s = Math.sin(t), r = Math.cos(t), n = _u(e), a = up(e), o = 2 * r * a, l = -2 * s * n, c = i.length - 1, d = i[c], u = 0, f = 0, g = 0, m, p; --c >= 0; )
    m = f, p = u, f = d, u = g, d = -m + o * f - l * u + i[c], g = -p + l * f + o * u;
  return o = s * a, l = r * n, [o * d - l * g, o * g + l * d];
}
function dp() {
  if (!this.approx && (isNaN(this.es) || this.es <= 0))
    throw new Error('Incorrect elliptical usage. Try using the +approx option in the proj string, or PROJECTION["Fast_Transverse_Mercator"] in the WKT.');
  this.approx && (Un.init.apply(this), this.forward = Un.forward, this.inverse = Un.inverse), this.x0 = this.x0 !== void 0 ? this.x0 : 0, this.y0 = this.y0 !== void 0 ? this.y0 : 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0, this.lat0 = this.lat0 !== void 0 ? this.lat0 : 0, this.cgb = [], this.cbg = [], this.utg = [], this.gtu = [];
  var i = this.es / (1 + Math.sqrt(1 - this.es)), t = i / (2 - i), e = t;
  this.cgb[0] = t * (2 + t * (-2 / 3 + t * (-2 + t * (116 / 45 + t * (26 / 45 + t * (-2854 / 675)))))), this.cbg[0] = t * (-2 + t * (2 / 3 + t * (4 / 3 + t * (-82 / 45 + t * (32 / 45 + t * (4642 / 4725)))))), e = e * t, this.cgb[1] = e * (7 / 3 + t * (-8 / 5 + t * (-227 / 45 + t * (2704 / 315 + t * (2323 / 945))))), this.cbg[1] = e * (5 / 3 + t * (-16 / 15 + t * (-13 / 9 + t * (904 / 315 + t * (-1522 / 945))))), e = e * t, this.cgb[2] = e * (56 / 15 + t * (-136 / 35 + t * (-1262 / 105 + t * (73814 / 2835)))), this.cbg[2] = e * (-26 / 15 + t * (34 / 21 + t * (8 / 5 + t * (-12686 / 2835)))), e = e * t, this.cgb[3] = e * (4279 / 630 + t * (-332 / 35 + t * (-399572 / 14175))), this.cbg[3] = e * (1237 / 630 + t * (-12 / 5 + t * (-24832 / 14175))), e = e * t, this.cgb[4] = e * (4174 / 315 + t * (-144838 / 6237)), this.cbg[4] = e * (-734 / 315 + t * (109598 / 31185)), e = e * t, this.cgb[5] = e * (601676 / 22275), this.cbg[5] = e * (444337 / 155925), e = Math.pow(t, 2), this.Qn = this.k0 / (1 + t) * (1 + e * (1 / 4 + e * (1 / 64 + e / 256))), this.utg[0] = t * (-0.5 + t * (2 / 3 + t * (-37 / 96 + t * (1 / 360 + t * (81 / 512 + t * (-96199 / 604800)))))), this.gtu[0] = t * (0.5 + t * (-2 / 3 + t * (5 / 16 + t * (41 / 180 + t * (-127 / 288 + t * (7891 / 37800)))))), this.utg[1] = e * (-1 / 48 + t * (-1 / 15 + t * (437 / 1440 + t * (-46 / 105 + t * (1118711 / 3870720))))), this.gtu[1] = e * (13 / 48 + t * (-3 / 5 + t * (557 / 1440 + t * (281 / 630 + t * (-1983433 / 1935360))))), e = e * t, this.utg[2] = e * (-17 / 480 + t * (37 / 840 + t * (209 / 4480 + t * (-5569 / 90720)))), this.gtu[2] = e * (61 / 240 + t * (-103 / 140 + t * (15061 / 26880 + t * (167603 / 181440)))), e = e * t, this.utg[3] = e * (-4397 / 161280 + t * (11 / 504 + t * (830251 / 7257600))), this.gtu[3] = e * (49561 / 161280 + t * (-179 / 168 + t * (6601661 / 7257600))), e = e * t, this.utg[4] = e * (-4583 / 161280 + t * (108847 / 3991680)), this.gtu[4] = e * (34729 / 80640 + t * (-3418889 / 1995840)), e = e * t, this.utg[5] = e * (-20648693 / 638668800), this.gtu[5] = e * (212378941 / 319334400);
  var s = Ml(this.cbg, this.lat0);
  this.Zb = -this.Qn * (s + cp(this.gtu, 2 * s));
}
function fp(i) {
  var t = A(i.x - this.long0), e = i.y;
  e = Ml(this.cbg, e);
  var s = Math.sin(e), r = Math.cos(e), n = Math.sin(t), a = Math.cos(t);
  e = Math.atan2(s, a * r), t = Math.atan2(n * r, pt(s, r * a)), t = hp(Math.tan(t));
  var o = vu(this.gtu, 2 * e, 2 * t);
  e = e + o[0], t = t + o[1];
  var l, c;
  return Math.abs(t) <= 2.623395162778 ? (l = this.a * (this.Qn * t) + this.x0, c = this.a * (this.Qn * e + this.Zb) + this.y0) : (l = 1 / 0, c = 1 / 0), i.x = l, i.y = c, i;
}
function gp(i) {
  var t = (i.x - this.x0) * (1 / this.a), e = (i.y - this.y0) * (1 / this.a);
  e = (e - this.Zb) / this.Qn, t = t / this.Qn;
  var s, r;
  if (Math.abs(t) <= 2.623395162778) {
    var n = vu(this.utg, 2 * e, 2 * t);
    e = e + n[0], t = t + n[1], t = Math.atan(_u(t));
    var a = Math.sin(e), o = Math.cos(e), l = Math.sin(t), c = Math.cos(t);
    e = Math.atan2(a * c, pt(l, c * o)), t = Math.atan2(l, c * o), s = A(t + this.long0), r = Ml(this.cgb, e);
  } else
    s = 1 / 0, r = 1 / 0;
  return i.x = s, i.y = r, i;
}
var mp = ["Extended_Transverse_Mercator", "Extended Transverse Mercator", "etmerc", "Transverse_Mercator", "Transverse Mercator", "Gauss Kruger", "Gauss_Kruger", "tmerc"];
const Wn = {
  init: dp,
  forward: fp,
  inverse: gp,
  names: mp
};
function pp(i, t) {
  if (i === void 0) {
    if (i = Math.floor((A(t) + Math.PI) * 30 / Math.PI) + 1, i < 0)
      return 0;
    if (i > 60)
      return 60;
  }
  return i;
}
var yp = "etmerc";
function _p() {
  var i = pp(this.zone, this.long0);
  if (i === void 0)
    throw new Error("unknown utm zone");
  this.lat0 = 0, this.long0 = (6 * Math.abs(i) - 183) * Ue, this.x0 = 5e5, this.y0 = this.utmSouth ? 1e7 : 0, this.k0 = 0.9996, Wn.init.apply(this), this.forward = Wn.forward, this.inverse = Wn.inverse;
}
var vp = ["Universal Transverse Mercator System", "utm"];
const Sp = {
  init: _p,
  names: vp,
  dependsOn: yp
};
function xl(i, t) {
  return Math.pow((1 - i) / (1 + i), t);
}
var wp = 20;
function Cp() {
  var i = Math.sin(this.lat0), t = Math.cos(this.lat0);
  t *= t, this.rc = Math.sqrt(1 - this.es) / (1 - this.es * i * i), this.C = Math.sqrt(1 + this.es * t * t / (1 - this.es)), this.phic0 = Math.asin(i / this.C), this.ratexp = 0.5 * this.C * this.e, this.K = Math.tan(0.5 * this.phic0 + se) / (Math.pow(Math.tan(0.5 * this.lat0 + se), this.C) * xl(this.e * i, this.ratexp));
}
function Mp(i) {
  var t = i.x, e = i.y;
  return i.y = 2 * Math.atan(this.K * Math.pow(Math.tan(0.5 * e + se), this.C) * xl(this.e * Math.sin(e), this.ratexp)) - O, i.x = this.C * t, i;
}
function xp(i) {
  for (var t = 1e-14, e = i.x / this.C, s = i.y, r = Math.pow(Math.tan(0.5 * s + se) / this.K, 1 / this.C), n = wp; n > 0 && (s = 2 * Math.atan(r * xl(this.e * Math.sin(i.y), -0.5 * this.e)) - O, !(Math.abs(s - i.y) < t)); --n)
    i.y = s;
  return n ? (i.x = e, i.y = s, i) : null;
}
var Ep = ["gauss"];
const El = {
  init: Cp,
  forward: Mp,
  inverse: xp,
  names: Ep
};
function Op() {
  El.init.apply(this), this.rc && (this.sinc0 = Math.sin(this.phic0), this.cosc0 = Math.cos(this.phic0), this.R2 = 2 * this.rc, this.title || (this.title = "Oblique Stereographic Alternative"));
}
function bp(i) {
  var t, e, s, r;
  return i.x = A(i.x - this.long0), El.forward.apply(this, [i]), t = Math.sin(i.y), e = Math.cos(i.y), s = Math.cos(i.x), r = this.k0 * this.R2 / (1 + this.sinc0 * t + this.cosc0 * e * s), i.x = r * e * Math.sin(i.x), i.y = r * (this.cosc0 * t - this.sinc0 * e * s), i.x = this.a * i.x + this.x0, i.y = this.a * i.y + this.y0, i;
}
function Pp(i) {
  var t, e, s, r, n;
  if (i.x = (i.x - this.x0) / this.a, i.y = (i.y - this.y0) / this.a, i.x /= this.k0, i.y /= this.k0, n = pt(i.x, i.y)) {
    var a = 2 * Math.atan2(n, this.R2);
    t = Math.sin(a), e = Math.cos(a), r = Math.asin(e * this.sinc0 + i.y * t * this.cosc0 / n), s = Math.atan2(i.x * t, n * this.cosc0 * e - i.y * this.sinc0 * t);
  } else
    r = this.phic0, s = 0;
  return i.x = s, i.y = r, El.inverse.apply(this, [i]), i.x = A(i.x + this.long0), i;
}
var Lp = ["Stereographic_North_Pole", "Oblique_Stereographic", "sterea", "Oblique Stereographic Alternative", "Double_Stereographic"];
const Ip = {
  init: Op,
  forward: bp,
  inverse: Pp,
  names: Lp
};
function Tp(i, t, e) {
  return t *= e, Math.tan(0.5 * (O + i)) * Math.pow((1 - t) / (1 + t), 0.5 * e);
}
function Ap() {
  this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.coslat0 = Math.cos(this.lat0), this.sinlat0 = Math.sin(this.lat0), this.sphere ? this.k0 === 1 && !isNaN(this.lat_ts) && Math.abs(this.coslat0) <= T && (this.k0 = 0.5 * (1 + ln(this.lat0) * Math.sin(this.lat_ts))) : (Math.abs(this.coslat0) <= T && (this.lat0 > 0 ? this.con = 1 : this.con = -1), this.cons = Math.sqrt(Math.pow(1 + this.e, 1 + this.e) * Math.pow(1 - this.e, 1 - this.e)), this.k0 === 1 && !isNaN(this.lat_ts) && Math.abs(this.coslat0) <= T && Math.abs(Math.cos(this.lat_ts)) > T && (this.k0 = 0.5 * this.cons * ai(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) / Vt(this.e, this.con * this.lat_ts, this.con * Math.sin(this.lat_ts))), this.ms1 = ai(this.e, this.sinlat0, this.coslat0), this.X0 = 2 * Math.atan(this.ssfn_(this.lat0, this.sinlat0, this.e)) - O, this.cosX0 = Math.cos(this.X0), this.sinX0 = Math.sin(this.X0));
}
function Dp(i) {
  var t = i.x, e = i.y, s = Math.sin(e), r = Math.cos(e), n, a, o, l, c, d, u = A(t - this.long0);
  return Math.abs(Math.abs(t - this.long0) - Math.PI) <= T && Math.abs(e + this.lat0) <= T ? (i.x = NaN, i.y = NaN, i) : this.sphere ? (n = 2 * this.k0 / (1 + this.sinlat0 * s + this.coslat0 * r * Math.cos(u)), i.x = this.a * n * r * Math.sin(u) + this.x0, i.y = this.a * n * (this.coslat0 * s - this.sinlat0 * r * Math.cos(u)) + this.y0, i) : (a = 2 * Math.atan(this.ssfn_(e, s, this.e)) - O, l = Math.cos(a), o = Math.sin(a), Math.abs(this.coslat0) <= T ? (c = Vt(this.e, e * this.con, this.con * s), d = 2 * this.a * this.k0 * c / this.cons, i.x = this.x0 + d * Math.sin(t - this.long0), i.y = this.y0 - this.con * d * Math.cos(t - this.long0), i) : (Math.abs(this.sinlat0) < T ? (n = 2 * this.a * this.k0 / (1 + l * Math.cos(u)), i.y = n * o) : (n = 2 * this.a * this.k0 * this.ms1 / (this.cosX0 * (1 + this.sinX0 * o + this.cosX0 * l * Math.cos(u))), i.y = n * (this.cosX0 * o - this.sinX0 * l * Math.cos(u)) + this.y0), i.x = n * l * Math.sin(u) + this.x0, i));
}
function Np(i) {
  i.x -= this.x0, i.y -= this.y0;
  var t, e, s, r, n, a = Math.sqrt(i.x * i.x + i.y * i.y);
  if (this.sphere) {
    var o = 2 * Math.atan(a / (2 * this.a * this.k0));
    return t = this.long0, e = this.lat0, a <= T ? (i.x = t, i.y = e, i) : (e = Math.asin(Math.cos(o) * this.sinlat0 + i.y * Math.sin(o) * this.coslat0 / a), Math.abs(this.coslat0) < T ? this.lat0 > 0 ? t = A(this.long0 + Math.atan2(i.x, -1 * i.y)) : t = A(this.long0 + Math.atan2(i.x, i.y)) : t = A(this.long0 + Math.atan2(i.x * Math.sin(o), a * this.coslat0 * Math.cos(o) - i.y * this.sinlat0 * Math.sin(o))), i.x = t, i.y = e, i);
  } else if (Math.abs(this.coslat0) <= T) {
    if (a <= T)
      return e = this.lat0, t = this.long0, i.x = t, i.y = e, i;
    i.x *= this.con, i.y *= this.con, s = a * this.cons / (2 * this.a * this.k0), e = this.con * zr(this.e, s), t = this.con * A(this.con * this.long0 + Math.atan2(i.x, -1 * i.y));
  } else
    r = 2 * Math.atan(a * this.cosX0 / (2 * this.a * this.k0 * this.ms1)), t = this.long0, a <= T ? n = this.X0 : (n = Math.asin(Math.cos(r) * this.sinX0 + i.y * Math.sin(r) * this.cosX0 / a), t = A(this.long0 + Math.atan2(i.x * Math.sin(r), a * this.cosX0 * Math.cos(r) - i.y * this.sinX0 * Math.sin(r)))), e = -1 * zr(this.e, Math.tan(0.5 * (O + n)));
  return i.x = t, i.y = e, i;
}
var Rp = ["stere", "Stereographic_South_Pole", "Polar Stereographic (variant B)", "Polar_Stereographic"];
const Fp = {
  init: Ap,
  forward: Dp,
  inverse: Np,
  names: Rp,
  ssfn_: Tp
};
function Gp() {
  var i = this.lat0;
  this.lambda0 = this.long0;
  var t = Math.sin(i), e = this.a, s = this.rf, r = 1 / s, n = 2 * r - Math.pow(r, 2), a = this.e = Math.sqrt(n);
  this.R = this.k0 * e * Math.sqrt(1 - n) / (1 - n * Math.pow(t, 2)), this.alpha = Math.sqrt(1 + n / (1 - n) * Math.pow(Math.cos(i), 4)), this.b0 = Math.asin(t / this.alpha);
  var o = Math.log(Math.tan(Math.PI / 4 + this.b0 / 2)), l = Math.log(Math.tan(Math.PI / 4 + i / 2)), c = Math.log((1 + a * t) / (1 - a * t));
  this.K = o - this.alpha * l + this.alpha * a / 2 * c;
}
function kp(i) {
  var t = Math.log(Math.tan(Math.PI / 4 - i.y / 2)), e = this.e / 2 * Math.log((1 + this.e * Math.sin(i.y)) / (1 - this.e * Math.sin(i.y))), s = -this.alpha * (t + e) + this.K, r = 2 * (Math.atan(Math.exp(s)) - Math.PI / 4), n = this.alpha * (i.x - this.lambda0), a = Math.atan(Math.sin(n) / (Math.sin(this.b0) * Math.tan(r) + Math.cos(this.b0) * Math.cos(n))), o = Math.asin(Math.cos(this.b0) * Math.sin(r) - Math.sin(this.b0) * Math.cos(r) * Math.cos(n));
  return i.y = this.R / 2 * Math.log((1 + Math.sin(o)) / (1 - Math.sin(o))) + this.y0, i.x = this.R * a + this.x0, i;
}
function zp(i) {
  for (var t = i.x - this.x0, e = i.y - this.y0, s = t / this.R, r = 2 * (Math.atan(Math.exp(e / this.R)) - Math.PI / 4), n = Math.asin(Math.cos(this.b0) * Math.sin(r) + Math.sin(this.b0) * Math.cos(r) * Math.cos(s)), a = Math.atan(Math.sin(s) / (Math.cos(this.b0) * Math.cos(s) - Math.sin(this.b0) * Math.tan(r))), o = this.lambda0 + a / this.alpha, l = 0, c = n, d = -1e3, u = 0; Math.abs(c - d) > 1e-7; ) {
    if (++u > 20)
      return;
    l = 1 / this.alpha * (Math.log(Math.tan(Math.PI / 4 + n / 2)) - this.K) + this.e * Math.log(Math.tan(Math.PI / 4 + Math.asin(this.e * Math.sin(c)) / 2)), d = c, c = 2 * Math.atan(Math.exp(l)) - Math.PI / 2;
  }
  return i.x = o, i.y = c, i;
}
var Hp = ["somerc"];
const Bp = {
  init: Gp,
  forward: kp,
  inverse: zp,
  names: Hp
};
var Ls = 1e-7;
function Vp(i) {
  var t = ["Hotine_Oblique_Mercator", "Hotine_Oblique_Mercator_Azimuth_Natural_Origin"], e = typeof i.PROJECTION == "object" ? Object.keys(i.PROJECTION)[0] : i.PROJECTION;
  return "no_uoff" in i || "no_off" in i || t.indexOf(e) !== -1;
}
function jp() {
  var i, t, e, s, r, n, a, o, l, c, d = 0, u, f = 0, g = 0, m = 0, p = 0, y = 0, v = 0;
  this.no_off = Vp(this), this.no_rot = "no_rot" in this;
  var w = !1;
  "alpha" in this && (w = !0);
  var C = !1;
  if ("rectified_grid_angle" in this && (C = !0), w && (v = this.alpha), C && (d = this.rectified_grid_angle * Ue), w || C)
    f = this.longc;
  else if (g = this.long1, p = this.lat1, m = this.long2, y = this.lat2, Math.abs(p - y) <= Ls || (i = Math.abs(p)) <= Ls || Math.abs(i - O) <= Ls || Math.abs(Math.abs(this.lat0) - O) <= Ls || Math.abs(Math.abs(y) - O) <= Ls)
    throw new Error();
  var x = 1 - this.es;
  t = Math.sqrt(x), Math.abs(this.lat0) > T ? (o = Math.sin(this.lat0), e = Math.cos(this.lat0), i = 1 - this.es * o * o, this.B = e * e, this.B = Math.sqrt(1 + this.es * this.B * this.B / x), this.A = this.B * this.k0 * t / i, s = this.B * t / (e * Math.sqrt(i)), r = s * s - 1, r <= 0 ? r = 0 : (r = Math.sqrt(r), this.lat0 < 0 && (r = -r)), this.E = r += s, this.E *= Math.pow(Vt(this.e, this.lat0, o), this.B)) : (this.B = 1 / t, this.A = this.k0, this.E = s = r = 1), w || C ? (w ? (u = Math.asin(Math.sin(v) / s), C || (d = v)) : (u = d, v = Math.asin(s * Math.sin(u))), this.lam0 = f - Math.asin(0.5 * (r - 1 / r) * Math.tan(u)) / this.B) : (n = Math.pow(Vt(this.e, p, Math.sin(p)), this.B), a = Math.pow(Vt(this.e, y, Math.sin(y)), this.B), r = this.E / n, l = (a - n) / (a + n), c = this.E * this.E, c = (c - a * n) / (c + a * n), i = g - m, i < -Math.pi ? m -= Gr : i > Math.pi && (m += Gr), this.lam0 = A(0.5 * (g + m) - Math.atan(c * Math.tan(0.5 * this.B * (g - m)) / l) / this.B), u = Math.atan(2 * Math.sin(this.B * A(g - this.lam0)) / (r - 1 / r)), d = v = Math.asin(s * Math.sin(u))), this.singam = Math.sin(u), this.cosgam = Math.cos(u), this.sinrot = Math.sin(d), this.cosrot = Math.cos(d), this.rB = 1 / this.B, this.ArB = this.A * this.rB, this.BrA = 1 / this.ArB, this.A * this.B, this.no_off ? this.u_0 = 0 : (this.u_0 = Math.abs(this.ArB * Math.atan(Math.sqrt(s * s - 1) / Math.cos(v))), this.lat0 < 0 && (this.u_0 = -this.u_0)), r = 0.5 * u, this.v_pole_n = this.ArB * Math.log(Math.tan(se - r)), this.v_pole_s = this.ArB * Math.log(Math.tan(se + r));
}
function $p(i) {
  var t = {}, e, s, r, n, a, o, l, c;
  if (i.x = i.x - this.lam0, Math.abs(Math.abs(i.y) - O) > T) {
    if (a = this.E / Math.pow(Vt(this.e, i.y, Math.sin(i.y)), this.B), o = 1 / a, e = 0.5 * (a - o), s = 0.5 * (a + o), n = Math.sin(this.B * i.x), r = (e * this.singam - n * this.cosgam) / s, Math.abs(Math.abs(r) - 1) < T)
      throw new Error();
    c = 0.5 * this.ArB * Math.log((1 - r) / (1 + r)), o = Math.cos(this.B * i.x), Math.abs(o) < Ls ? l = this.A * i.x : l = this.ArB * Math.atan2(e * this.cosgam + n * this.singam, o);
  } else
    c = i.y > 0 ? this.v_pole_n : this.v_pole_s, l = this.ArB * i.y;
  return this.no_rot ? (t.x = l, t.y = c) : (l -= this.u_0, t.x = c * this.cosrot + l * this.sinrot, t.y = l * this.cosrot - c * this.sinrot), t.x = this.a * t.x + this.x0, t.y = this.a * t.y + this.y0, t;
}
function qp(i) {
  var t, e, s, r, n, a, o, l = {};
  if (i.x = (i.x - this.x0) * (1 / this.a), i.y = (i.y - this.y0) * (1 / this.a), this.no_rot ? (e = i.y, t = i.x) : (e = i.x * this.cosrot - i.y * this.sinrot, t = i.y * this.cosrot + i.x * this.sinrot + this.u_0), s = Math.exp(-this.BrA * e), r = 0.5 * (s - 1 / s), n = 0.5 * (s + 1 / s), a = Math.sin(this.BrA * t), o = (a * this.cosgam + r * this.singam) / n, Math.abs(Math.abs(o) - 1) < T)
    l.x = 0, l.y = o < 0 ? -O : O;
  else {
    if (l.y = this.E / Math.sqrt((1 + o) / (1 - o)), l.y = zr(this.e, Math.pow(l.y, 1 / this.B)), l.y === 1 / 0)
      throw new Error();
    l.x = -this.rB * Math.atan2(r * this.cosgam - a * this.singam, Math.cos(this.BrA * t));
  }
  return l.x += this.lam0, l;
}
var Up = ["Hotine_Oblique_Mercator", "Hotine Oblique Mercator", "Hotine_Oblique_Mercator_Azimuth_Natural_Origin", "Hotine_Oblique_Mercator_Two_Point_Natural_Origin", "Hotine_Oblique_Mercator_Azimuth_Center", "Oblique_Mercator", "omerc"];
const Wp = {
  init: jp,
  forward: $p,
  inverse: qp,
  names: Up
};
function Yp() {
  if (this.lat2 || (this.lat2 = this.lat1), this.k0 || (this.k0 = 1), this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, !(Math.abs(this.lat1 + this.lat2) < T)) {
    var i = this.b / this.a;
    this.e = Math.sqrt(1 - i * i);
    var t = Math.sin(this.lat1), e = Math.cos(this.lat1), s = ai(this.e, t, e), r = Vt(this.e, this.lat1, t), n = Math.sin(this.lat2), a = Math.cos(this.lat2), o = ai(this.e, n, a), l = Vt(this.e, this.lat2, n), c = Vt(this.e, this.lat0, Math.sin(this.lat0));
    Math.abs(this.lat1 - this.lat2) > T ? this.ns = Math.log(s / o) / Math.log(r / l) : this.ns = t, isNaN(this.ns) && (this.ns = t), this.f0 = s / (this.ns * Math.pow(r, this.ns)), this.rh = this.a * this.f0 * Math.pow(c, this.ns), this.title || (this.title = "Lambert Conformal Conic");
  }
}
function Xp(i) {
  var t = i.x, e = i.y;
  Math.abs(2 * Math.abs(e) - Math.PI) <= T && (e = ln(e) * (O - 2 * T));
  var s = Math.abs(Math.abs(e) - O), r, n;
  if (s > T)
    r = Vt(this.e, e, Math.sin(e)), n = this.a * this.f0 * Math.pow(r, this.ns);
  else {
    if (s = e * this.ns, s <= 0)
      return null;
    n = 0;
  }
  var a = this.ns * A(t - this.long0);
  return i.x = this.k0 * (n * Math.sin(a)) + this.x0, i.y = this.k0 * (this.rh - n * Math.cos(a)) + this.y0, i;
}
function Zp(i) {
  var t, e, s, r, n, a = (i.x - this.x0) / this.k0, o = this.rh - (i.y - this.y0) / this.k0;
  this.ns > 0 ? (t = Math.sqrt(a * a + o * o), e = 1) : (t = -Math.sqrt(a * a + o * o), e = -1);
  var l = 0;
  if (t !== 0 && (l = Math.atan2(e * a, e * o)), t !== 0 || this.ns > 0) {
    if (e = 1 / this.ns, s = Math.pow(t / (this.a * this.f0), e), r = zr(this.e, s), r === -9999)
      return null;
  } else
    r = -O;
  return n = A(l / this.ns + this.long0), i.x = n, i.y = r, i;
}
var Jp = [
  "Lambert Tangential Conformal Conic Projection",
  "Lambert_Conformal_Conic",
  "Lambert_Conformal_Conic_1SP",
  "Lambert_Conformal_Conic_2SP",
  "lcc",
  "Lambert Conic Conformal (1SP)",
  "Lambert Conic Conformal (2SP)"
];
const Kp = {
  init: Yp,
  forward: Xp,
  inverse: Zp,
  names: Jp
};
function Qp() {
  this.a = 6377397155e-3, this.es = 0.006674372230614, this.e = Math.sqrt(this.es), this.lat0 || (this.lat0 = 0.863937979737193), this.long0 || (this.long0 = 0.7417649320975901 - 0.308341501185665), this.k0 || (this.k0 = 0.9999), this.s45 = 0.785398163397448, this.s90 = 2 * this.s45, this.fi0 = this.lat0, this.e2 = this.es, this.e = Math.sqrt(this.e2), this.alfa = Math.sqrt(1 + this.e2 * Math.pow(Math.cos(this.fi0), 4) / (1 - this.e2)), this.uq = 1.04216856380474, this.u0 = Math.asin(Math.sin(this.fi0) / this.alfa), this.g = Math.pow((1 + this.e * Math.sin(this.fi0)) / (1 - this.e * Math.sin(this.fi0)), this.alfa * this.e / 2), this.k = Math.tan(this.u0 / 2 + this.s45) / Math.pow(Math.tan(this.fi0 / 2 + this.s45), this.alfa) * this.g, this.k1 = this.k0, this.n0 = this.a * Math.sqrt(1 - this.e2) / (1 - this.e2 * Math.pow(Math.sin(this.fi0), 2)), this.s0 = 1.37008346281555, this.n = Math.sin(this.s0), this.ro0 = this.k1 * this.n0 / Math.tan(this.s0), this.ad = this.s90 - this.uq;
}
function ey(i) {
  var t, e, s, r, n, a, o, l = i.x, c = i.y, d = A(l - this.long0);
  return t = Math.pow((1 + this.e * Math.sin(c)) / (1 - this.e * Math.sin(c)), this.alfa * this.e / 2), e = 2 * (Math.atan(this.k * Math.pow(Math.tan(c / 2 + this.s45), this.alfa) / t) - this.s45), s = -d * this.alfa, r = Math.asin(Math.cos(this.ad) * Math.sin(e) + Math.sin(this.ad) * Math.cos(e) * Math.cos(s)), n = Math.asin(Math.cos(e) * Math.sin(s) / Math.cos(r)), a = this.n * n, o = this.ro0 * Math.pow(Math.tan(this.s0 / 2 + this.s45), this.n) / Math.pow(Math.tan(r / 2 + this.s45), this.n), i.y = o * Math.cos(a) / 1, i.x = o * Math.sin(a) / 1, this.czech || (i.y *= -1, i.x *= -1), i;
}
function ty(i) {
  var t, e, s, r, n, a, o, l, c = i.x;
  i.x = i.y, i.y = c, this.czech || (i.y *= -1, i.x *= -1), a = Math.sqrt(i.x * i.x + i.y * i.y), n = Math.atan2(i.y, i.x), r = n / Math.sin(this.s0), s = 2 * (Math.atan(Math.pow(this.ro0 / a, 1 / this.n) * Math.tan(this.s0 / 2 + this.s45)) - this.s45), t = Math.asin(Math.cos(this.ad) * Math.sin(s) - Math.sin(this.ad) * Math.cos(s) * Math.cos(r)), e = Math.asin(Math.cos(s) * Math.sin(r) / Math.cos(t)), i.x = this.long0 - e / this.alfa, o = t, l = 0;
  var d = 0;
  do
    i.y = 2 * (Math.atan(Math.pow(this.k, -1 / this.alfa) * Math.pow(Math.tan(t / 2 + this.s45), 1 / this.alfa) * Math.pow((1 + this.e * Math.sin(o)) / (1 - this.e * Math.sin(o)), this.e / 2)) - this.s45), Math.abs(o - i.y) < 1e-10 && (l = 1), o = i.y, d += 1;
  while (l === 0 && d < 15);
  return d >= 15 ? null : i;
}
var iy = ["Krovak", "krovak"];
const sy = {
  init: Qp,
  forward: ey,
  inverse: ty,
  names: iy
};
function lt(i, t, e, s, r) {
  return i * r - t * Math.sin(2 * r) + e * Math.sin(4 * r) - s * Math.sin(6 * r);
}
function hn(i) {
  return 1 - 0.25 * i * (1 + i / 16 * (3 + 1.25 * i));
}
function cn(i) {
  return 0.375 * i * (1 + 0.25 * i * (1 + 0.46875 * i));
}
function un(i) {
  return 0.05859375 * i * i * (1 + 0.75 * i);
}
function dn(i) {
  return i * i * i * (35 / 3072);
}
function Vs(i, t, e) {
  var s = t * e;
  return i / Math.sqrt(1 - s * s);
}
function Ki(i) {
  return Math.abs(i) < O ? i : i - ln(i) * Math.PI;
}
function ca(i, t, e, s, r) {
  var n, a;
  n = i / t;
  for (var o = 0; o < 15; o++)
    if (a = (i - (t * n - e * Math.sin(2 * n) + s * Math.sin(4 * n) - r * Math.sin(6 * n))) / (t - 2 * e * Math.cos(2 * n) + 4 * s * Math.cos(4 * n) - 6 * r * Math.cos(6 * n)), n += a, Math.abs(a) <= 1e-10)
      return n;
  return NaN;
}
function ry() {
  this.sphere || (this.e0 = hn(this.es), this.e1 = cn(this.es), this.e2 = un(this.es), this.e3 = dn(this.es), this.ml0 = this.a * lt(this.e0, this.e1, this.e2, this.e3, this.lat0));
}
function ny(i) {
  var t, e, s = i.x, r = i.y;
  if (s = A(s - this.long0), this.sphere)
    t = this.a * Math.asin(Math.cos(r) * Math.sin(s)), e = this.a * (Math.atan2(Math.tan(r), Math.cos(s)) - this.lat0);
  else {
    var n = Math.sin(r), a = Math.cos(r), o = Vs(this.a, this.e, n), l = Math.tan(r) * Math.tan(r), c = s * Math.cos(r), d = c * c, u = this.es * a * a / (1 - this.es), f = this.a * lt(this.e0, this.e1, this.e2, this.e3, r);
    t = o * c * (1 - d * l * (1 / 6 - (8 - l + 8 * u) * d / 120)), e = f - this.ml0 + o * n / a * d * (0.5 + (5 - l + 6 * u) * d / 24);
  }
  return i.x = t + this.x0, i.y = e + this.y0, i;
}
function ay(i) {
  i.x -= this.x0, i.y -= this.y0;
  var t = i.x / this.a, e = i.y / this.a, s, r;
  if (this.sphere) {
    var n = e + this.lat0;
    s = Math.asin(Math.sin(n) * Math.cos(t)), r = Math.atan2(Math.tan(t), Math.cos(n));
  } else {
    var a = this.ml0 / this.a + e, o = ca(a, this.e0, this.e1, this.e2, this.e3);
    if (Math.abs(Math.abs(o) - O) <= T)
      return i.x = this.long0, i.y = O, e < 0 && (i.y *= -1), i;
    var l = Vs(this.a, this.e, Math.sin(o)), c = l * l * l / this.a / this.a * (1 - this.es), d = Math.pow(Math.tan(o), 2), u = t * this.a / l, f = u * u;
    s = o - l * Math.tan(o) / c * u * u * (0.5 - (1 + 3 * d) * u * u / 24), r = u * (1 - f * (d / 3 + (1 + 3 * d) * d * f / 15)) / Math.cos(o);
  }
  return i.x = A(r + this.long0), i.y = Ki(s), i;
}
var oy = ["Cassini", "Cassini_Soldner", "cass"];
const ly = {
  init: ry,
  forward: ny,
  inverse: ay,
  names: oy
};
function zi(i, t) {
  var e;
  return i > 1e-7 ? (e = i * t, (1 - i * i) * (t / (1 - e * e) - 0.5 / i * Math.log((1 - e) / (1 + e)))) : 2 * t;
}
var hy = 1, cy = 2, uy = 3, dy = 4;
function fy() {
  var i = Math.abs(this.lat0);
  if (Math.abs(i - O) < T ? this.mode = this.lat0 < 0 ? this.S_POLE : this.N_POLE : Math.abs(i) < T ? this.mode = this.EQUIT : this.mode = this.OBLIQ, this.es > 0) {
    var t;
    switch (this.qp = zi(this.e, 1), this.mmf = 0.5 / (1 - this.es), this.apa = Cy(this.es), this.mode) {
      case this.N_POLE:
        this.dd = 1;
        break;
      case this.S_POLE:
        this.dd = 1;
        break;
      case this.EQUIT:
        this.rq = Math.sqrt(0.5 * this.qp), this.dd = 1 / this.rq, this.xmf = 1, this.ymf = 0.5 * this.qp;
        break;
      case this.OBLIQ:
        this.rq = Math.sqrt(0.5 * this.qp), t = Math.sin(this.lat0), this.sinb1 = zi(this.e, t) / this.qp, this.cosb1 = Math.sqrt(1 - this.sinb1 * this.sinb1), this.dd = Math.cos(this.lat0) / (Math.sqrt(1 - this.es * t * t) * this.rq * this.cosb1), this.ymf = (this.xmf = this.rq) / this.dd, this.xmf *= this.dd;
        break;
    }
  } else
    this.mode === this.OBLIQ && (this.sinph0 = Math.sin(this.lat0), this.cosph0 = Math.cos(this.lat0));
}
function gy(i) {
  var t, e, s, r, n, a, o, l, c, d, u = i.x, f = i.y;
  if (u = A(u - this.long0), this.sphere) {
    if (n = Math.sin(f), d = Math.cos(f), s = Math.cos(u), this.mode === this.OBLIQ || this.mode === this.EQUIT) {
      if (e = this.mode === this.EQUIT ? 1 + d * s : 1 + this.sinph0 * n + this.cosph0 * d * s, e <= T)
        return null;
      e = Math.sqrt(2 / e), t = e * d * Math.sin(u), e *= this.mode === this.EQUIT ? n : this.cosph0 * n - this.sinph0 * d * s;
    } else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
      if (this.mode === this.N_POLE && (s = -s), Math.abs(f + this.lat0) < T)
        return null;
      e = se - f * 0.5, e = 2 * (this.mode === this.S_POLE ? Math.cos(e) : Math.sin(e)), t = e * Math.sin(u), e *= s;
    }
  } else {
    switch (o = 0, l = 0, c = 0, s = Math.cos(u), r = Math.sin(u), n = Math.sin(f), a = zi(this.e, n), (this.mode === this.OBLIQ || this.mode === this.EQUIT) && (o = a / this.qp, l = Math.sqrt(1 - o * o)), this.mode) {
      case this.OBLIQ:
        c = 1 + this.sinb1 * o + this.cosb1 * l * s;
        break;
      case this.EQUIT:
        c = 1 + l * s;
        break;
      case this.N_POLE:
        c = O + f, a = this.qp - a;
        break;
      case this.S_POLE:
        c = f - O, a = this.qp + a;
        break;
    }
    if (Math.abs(c) < T)
      return null;
    switch (this.mode) {
      case this.OBLIQ:
      case this.EQUIT:
        c = Math.sqrt(2 / c), this.mode === this.OBLIQ ? e = this.ymf * c * (this.cosb1 * o - this.sinb1 * l * s) : e = (c = Math.sqrt(2 / (1 + l * s))) * o * this.ymf, t = this.xmf * c * l * r;
        break;
      case this.N_POLE:
      case this.S_POLE:
        a >= 0 ? (t = (c = Math.sqrt(a)) * r, e = s * (this.mode === this.S_POLE ? c : -c)) : t = e = 0;
        break;
    }
  }
  return i.x = this.a * t + this.x0, i.y = this.a * e + this.y0, i;
}
function my(i) {
  i.x -= this.x0, i.y -= this.y0;
  var t = i.x / this.a, e = i.y / this.a, s, r, n, a, o, l, c;
  if (this.sphere) {
    var d = 0, u, f = 0;
    if (u = Math.sqrt(t * t + e * e), r = u * 0.5, r > 1)
      return null;
    switch (r = 2 * Math.asin(r), (this.mode === this.OBLIQ || this.mode === this.EQUIT) && (f = Math.sin(r), d = Math.cos(r)), this.mode) {
      case this.EQUIT:
        r = Math.abs(u) <= T ? 0 : Math.asin(e * f / u), t *= f, e = d * u;
        break;
      case this.OBLIQ:
        r = Math.abs(u) <= T ? this.lat0 : Math.asin(d * this.sinph0 + e * f * this.cosph0 / u), t *= f * this.cosph0, e = (d - Math.sin(r) * this.sinph0) * u;
        break;
      case this.N_POLE:
        e = -e, r = O - r;
        break;
      case this.S_POLE:
        r -= O;
        break;
    }
    s = e === 0 && (this.mode === this.EQUIT || this.mode === this.OBLIQ) ? 0 : Math.atan2(t, e);
  } else {
    if (c = 0, this.mode === this.OBLIQ || this.mode === this.EQUIT) {
      if (t /= this.dd, e *= this.dd, l = Math.sqrt(t * t + e * e), l < T)
        return i.x = this.long0, i.y = this.lat0, i;
      a = 2 * Math.asin(0.5 * l / this.rq), n = Math.cos(a), t *= a = Math.sin(a), this.mode === this.OBLIQ ? (c = n * this.sinb1 + e * a * this.cosb1 / l, o = this.qp * c, e = l * this.cosb1 * n - e * this.sinb1 * a) : (c = e * a / l, o = this.qp * c, e = l * n);
    } else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
      if (this.mode === this.N_POLE && (e = -e), o = t * t + e * e, !o)
        return i.x = this.long0, i.y = this.lat0, i;
      c = 1 - o / this.qp, this.mode === this.S_POLE && (c = -c);
    }
    s = Math.atan2(t, e), r = My(Math.asin(c), this.apa);
  }
  return i.x = A(this.long0 + s), i.y = r, i;
}
var py = 0.3333333333333333, yy = 0.17222222222222222, _y = 0.10257936507936508, vy = 0.06388888888888888, Sy = 0.0664021164021164, wy = 0.016415012942191543;
function Cy(i) {
  var t, e = [];
  return e[0] = i * py, t = i * i, e[0] += t * yy, e[1] = t * vy, t *= i, e[0] += t * _y, e[1] += t * Sy, e[2] = t * wy, e;
}
function My(i, t) {
  var e = i + i;
  return i + t[0] * Math.sin(e) + t[1] * Math.sin(e + e) + t[2] * Math.sin(e + e + e);
}
var xy = ["Lambert Azimuthal Equal Area", "Lambert_Azimuthal_Equal_Area", "laea"];
const Ey = {
  init: fy,
  forward: gy,
  inverse: my,
  names: xy,
  S_POLE: hy,
  N_POLE: cy,
  EQUIT: uy,
  OBLIQ: dy
};
function qi(i) {
  return Math.abs(i) > 1 && (i = i > 1 ? 1 : -1), Math.asin(i);
}
function Oy() {
  Math.abs(this.lat1 + this.lat2) < T || (this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e3 = Math.sqrt(this.es), this.sin_po = Math.sin(this.lat1), this.cos_po = Math.cos(this.lat1), this.t1 = this.sin_po, this.con = this.sin_po, this.ms1 = ai(this.e3, this.sin_po, this.cos_po), this.qs1 = zi(this.e3, this.sin_po), this.sin_po = Math.sin(this.lat2), this.cos_po = Math.cos(this.lat2), this.t2 = this.sin_po, this.ms2 = ai(this.e3, this.sin_po, this.cos_po), this.qs2 = zi(this.e3, this.sin_po), this.sin_po = Math.sin(this.lat0), this.cos_po = Math.cos(this.lat0), this.t3 = this.sin_po, this.qs0 = zi(this.e3, this.sin_po), Math.abs(this.lat1 - this.lat2) > T ? this.ns0 = (this.ms1 * this.ms1 - this.ms2 * this.ms2) / (this.qs2 - this.qs1) : this.ns0 = this.con, this.c = this.ms1 * this.ms1 + this.ns0 * this.qs1, this.rh = this.a * Math.sqrt(this.c - this.ns0 * this.qs0) / this.ns0);
}
function by(i) {
  var t = i.x, e = i.y;
  this.sin_phi = Math.sin(e), this.cos_phi = Math.cos(e);
  var s = zi(this.e3, this.sin_phi), r = this.a * Math.sqrt(this.c - this.ns0 * s) / this.ns0, n = this.ns0 * A(t - this.long0), a = r * Math.sin(n) + this.x0, o = this.rh - r * Math.cos(n) + this.y0;
  return i.x = a, i.y = o, i;
}
function Py(i) {
  var t, e, s, r, n, a;
  return i.x -= this.x0, i.y = this.rh - i.y + this.y0, this.ns0 >= 0 ? (t = Math.sqrt(i.x * i.x + i.y * i.y), s = 1) : (t = -Math.sqrt(i.x * i.x + i.y * i.y), s = -1), r = 0, t !== 0 && (r = Math.atan2(s * i.x, s * i.y)), s = t * this.ns0 / this.a, this.sphere ? a = Math.asin((this.c - s * s) / (2 * this.ns0)) : (e = (this.c - s * s) / this.ns0, a = this.phi1z(this.e3, e)), n = A(r / this.ns0 + this.long0), i.x = n, i.y = a, i;
}
function Ly(i, t) {
  var e, s, r, n, a, o = qi(0.5 * t);
  if (i < T)
    return o;
  for (var l = i * i, c = 1; c <= 25; c++)
    if (e = Math.sin(o), s = Math.cos(o), r = i * e, n = 1 - r * r, a = 0.5 * n * n / s * (t / (1 - l) - e / n + 0.5 / i * Math.log((1 - r) / (1 + r))), o = o + a, Math.abs(a) <= 1e-7)
      return o;
  return null;
}
var Iy = ["Albers_Conic_Equal_Area", "Albers", "aea"];
const Ty = {
  init: Oy,
  forward: by,
  inverse: Py,
  names: Iy,
  phi1z: Ly
};
function Ay() {
  this.sin_p14 = Math.sin(this.lat0), this.cos_p14 = Math.cos(this.lat0), this.infinity_dist = 1e3 * this.a, this.rc = 1;
}
function Dy(i) {
  var t, e, s, r, n, a, o, l, c = i.x, d = i.y;
  return s = A(c - this.long0), t = Math.sin(d), e = Math.cos(d), r = Math.cos(s), a = this.sin_p14 * t + this.cos_p14 * e * r, n = 1, a > 0 || Math.abs(a) <= T ? (o = this.x0 + this.a * n * e * Math.sin(s) / a, l = this.y0 + this.a * n * (this.cos_p14 * t - this.sin_p14 * e * r) / a) : (o = this.x0 + this.infinity_dist * e * Math.sin(s), l = this.y0 + this.infinity_dist * (this.cos_p14 * t - this.sin_p14 * e * r)), i.x = o, i.y = l, i;
}
function Ny(i) {
  var t, e, s, r, n, a;
  return i.x = (i.x - this.x0) / this.a, i.y = (i.y - this.y0) / this.a, i.x /= this.k0, i.y /= this.k0, (t = Math.sqrt(i.x * i.x + i.y * i.y)) ? (r = Math.atan2(t, this.rc), e = Math.sin(r), s = Math.cos(r), a = qi(s * this.sin_p14 + i.y * e * this.cos_p14 / t), n = Math.atan2(i.x * e, t * this.cos_p14 * s - i.y * this.sin_p14 * e), n = A(this.long0 + n)) : (a = this.phic0, n = 0), i.x = n, i.y = a, i;
}
var Ry = ["gnom"];
const Fy = {
  init: Ay,
  forward: Dy,
  inverse: Ny,
  names: Ry
};
function Gy(i, t) {
  var e = 1 - (1 - i * i) / (2 * i) * Math.log((1 - i) / (1 + i));
  if (Math.abs(Math.abs(t) - e) < 1e-6)
    return t < 0 ? -1 * O : O;
  for (var s = Math.asin(0.5 * t), r, n, a, o, l = 0; l < 30; l++)
    if (n = Math.sin(s), a = Math.cos(s), o = i * n, r = Math.pow(1 - o * o, 2) / (2 * a) * (t / (1 - i * i) - n / (1 - o * o) + 0.5 / i * Math.log((1 - o) / (1 + o))), s += r, Math.abs(r) <= 1e-10)
      return s;
  return NaN;
}
function ky() {
  this.sphere || (this.k0 = ai(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)));
}
function zy(i) {
  var t = i.x, e = i.y, s, r, n = A(t - this.long0);
  if (this.sphere)
    s = this.x0 + this.a * n * Math.cos(this.lat_ts), r = this.y0 + this.a * Math.sin(e) / Math.cos(this.lat_ts);
  else {
    var a = zi(this.e, Math.sin(e));
    s = this.x0 + this.a * this.k0 * n, r = this.y0 + this.a * a * 0.5 / this.k0;
  }
  return i.x = s, i.y = r, i;
}
function Hy(i) {
  i.x -= this.x0, i.y -= this.y0;
  var t, e;
  return this.sphere ? (t = A(this.long0 + i.x / this.a / Math.cos(this.lat_ts)), e = Math.asin(i.y / this.a * Math.cos(this.lat_ts))) : (e = Gy(this.e, 2 * i.y * this.k0 / this.a), t = A(this.long0 + i.x / (this.a * this.k0))), i.x = t, i.y = e, i;
}
var By = ["cea"];
const Vy = {
  init: ky,
  forward: zy,
  inverse: Hy,
  names: By
};
function jy() {
  this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.lat_ts = this.lat_ts || 0, this.title = this.title || "Equidistant Cylindrical (Plate Carre)", this.rc = Math.cos(this.lat_ts);
}
function $y(i) {
  var t = i.x, e = i.y, s = A(t - this.long0), r = Ki(e - this.lat0);
  return i.x = this.x0 + this.a * s * this.rc, i.y = this.y0 + this.a * r, i;
}
function qy(i) {
  var t = i.x, e = i.y;
  return i.x = A(this.long0 + (t - this.x0) / (this.a * this.rc)), i.y = Ki(this.lat0 + (e - this.y0) / this.a), i;
}
var Uy = ["Equirectangular", "Equidistant_Cylindrical", "eqc"];
const Wy = {
  init: jy,
  forward: $y,
  inverse: qy,
  names: Uy
};
var bh = 20;
function Yy() {
  this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e = Math.sqrt(this.es), this.e0 = hn(this.es), this.e1 = cn(this.es), this.e2 = un(this.es), this.e3 = dn(this.es), this.ml0 = this.a * lt(this.e0, this.e1, this.e2, this.e3, this.lat0);
}
function Xy(i) {
  var t = i.x, e = i.y, s, r, n, a = A(t - this.long0);
  if (n = a * Math.sin(e), this.sphere)
    Math.abs(e) <= T ? (s = this.a * a, r = -1 * this.a * this.lat0) : (s = this.a * Math.sin(n) / Math.tan(e), r = this.a * (Ki(e - this.lat0) + (1 - Math.cos(n)) / Math.tan(e)));
  else if (Math.abs(e) <= T)
    s = this.a * a, r = -1 * this.ml0;
  else {
    var o = Vs(this.a, this.e, Math.sin(e)) / Math.tan(e);
    s = o * Math.sin(n), r = this.a * lt(this.e0, this.e1, this.e2, this.e3, e) - this.ml0 + o * (1 - Math.cos(n));
  }
  return i.x = s + this.x0, i.y = r + this.y0, i;
}
function Zy(i) {
  var t, e, s, r, n, a, o, l, c;
  if (s = i.x - this.x0, r = i.y - this.y0, this.sphere)
    if (Math.abs(r + this.a * this.lat0) <= T)
      t = A(s / this.a + this.long0), e = 0;
    else {
      a = this.lat0 + r / this.a, o = s * s / this.a / this.a + a * a, l = a;
      var d;
      for (n = bh; n; --n)
        if (d = Math.tan(l), c = -1 * (a * (l * d + 1) - l - 0.5 * (l * l + o) * d) / ((l - a) / d - 1), l += c, Math.abs(c) <= T) {
          e = l;
          break;
        }
      t = A(this.long0 + Math.asin(s * Math.tan(l) / this.a) / Math.sin(e));
    }
  else if (Math.abs(r + this.ml0) <= T)
    e = 0, t = A(this.long0 + s / this.a);
  else {
    a = (this.ml0 + r) / this.a, o = s * s / this.a / this.a + a * a, l = a;
    var u, f, g, m, p;
    for (n = bh; n; --n)
      if (p = this.e * Math.sin(l), u = Math.sqrt(1 - p * p) * Math.tan(l), f = this.a * lt(this.e0, this.e1, this.e2, this.e3, l), g = this.e0 - 2 * this.e1 * Math.cos(2 * l) + 4 * this.e2 * Math.cos(4 * l) - 6 * this.e3 * Math.cos(6 * l), m = f / this.a, c = (a * (u * m + 1) - m - 0.5 * u * (m * m + o)) / (this.es * Math.sin(2 * l) * (m * m + o - 2 * a * m) / (4 * u) + (a - m) * (u * g - 2 / Math.sin(2 * l)) - g), l -= c, Math.abs(c) <= T) {
        e = l;
        break;
      }
    u = Math.sqrt(1 - this.es * Math.pow(Math.sin(e), 2)) * Math.tan(e), t = A(this.long0 + Math.asin(s * u / this.a) / Math.sin(e));
  }
  return i.x = t, i.y = e, i;
}
var Jy = ["Polyconic", "poly"];
const Ky = {
  init: Yy,
  forward: Xy,
  inverse: Zy,
  names: Jy
};
function Qy() {
  this.A = [], this.A[1] = 0.6399175073, this.A[2] = -0.1358797613, this.A[3] = 0.063294409, this.A[4] = -0.02526853, this.A[5] = 0.0117879, this.A[6] = -55161e-7, this.A[7] = 26906e-7, this.A[8] = -1333e-6, this.A[9] = 67e-5, this.A[10] = -34e-5, this.B_re = [], this.B_im = [], this.B_re[1] = 0.7557853228, this.B_im[1] = 0, this.B_re[2] = 0.249204646, this.B_im[2] = 3371507e-9, this.B_re[3] = -1541739e-9, this.B_im[3] = 0.04105856, this.B_re[4] = -0.10162907, this.B_im[4] = 0.01727609, this.B_re[5] = -0.26623489, this.B_im[5] = -0.36249218, this.B_re[6] = -0.6870983, this.B_im[6] = -1.1651967, this.C_re = [], this.C_im = [], this.C_re[1] = 1.3231270439, this.C_im[1] = 0, this.C_re[2] = -0.577245789, this.C_im[2] = -7809598e-9, this.C_re[3] = 0.508307513, this.C_im[3] = -0.112208952, this.C_re[4] = -0.15094762, this.C_im[4] = 0.18200602, this.C_re[5] = 1.01418179, this.C_im[5] = 1.64497696, this.C_re[6] = 1.9660549, this.C_im[6] = 2.5127645, this.D = [], this.D[1] = 1.5627014243, this.D[2] = 0.5185406398, this.D[3] = -0.03333098, this.D[4] = -0.1052906, this.D[5] = -0.0368594, this.D[6] = 7317e-6, this.D[7] = 0.0122, this.D[8] = 394e-5, this.D[9] = -13e-4;
}
function e_(i) {
  var t, e = i.x, s = i.y, r = s - this.lat0, n = e - this.long0, a = r / Cr * 1e-5, o = n, l = 1, c = 0;
  for (t = 1; t <= 10; t++)
    l = l * a, c = c + this.A[t] * l;
  var d = c, u = o, f = 1, g = 0, m, p, y = 0, v = 0;
  for (t = 1; t <= 6; t++)
    m = f * d - g * u, p = g * d + f * u, f = m, g = p, y = y + this.B_re[t] * f - this.B_im[t] * g, v = v + this.B_im[t] * f + this.B_re[t] * g;
  return i.x = v * this.a + this.x0, i.y = y * this.a + this.y0, i;
}
function t_(i) {
  var t, e = i.x, s = i.y, r = e - this.x0, n = s - this.y0, a = n / this.a, o = r / this.a, l = 1, c = 0, d, u, f = 0, g = 0;
  for (t = 1; t <= 6; t++)
    d = l * a - c * o, u = c * a + l * o, l = d, c = u, f = f + this.C_re[t] * l - this.C_im[t] * c, g = g + this.C_im[t] * l + this.C_re[t] * c;
  for (var m = 0; m < this.iterations; m++) {
    var p = f, y = g, v, w, C = a, x = o;
    for (t = 2; t <= 6; t++)
      v = p * f - y * g, w = y * f + p * g, p = v, y = w, C = C + (t - 1) * (this.B_re[t] * p - this.B_im[t] * y), x = x + (t - 1) * (this.B_im[t] * p + this.B_re[t] * y);
    p = 1, y = 0;
    var E = this.B_re[1], I = this.B_im[1];
    for (t = 2; t <= 6; t++)
      v = p * f - y * g, w = y * f + p * g, p = v, y = w, E = E + t * (this.B_re[t] * p - this.B_im[t] * y), I = I + t * (this.B_im[t] * p + this.B_re[t] * y);
    var R = E * E + I * I;
    f = (C * E + x * I) / R, g = (x * E - C * I) / R;
  }
  var D = f, X = g, te = 1, j = 0;
  for (t = 1; t <= 9; t++)
    te = te * D, j = j + this.D[t] * te;
  var N = this.lat0 + j * Cr * 1e5, rt = this.long0 + X;
  return i.x = rt, i.y = N, i;
}
var i_ = ["New_Zealand_Map_Grid", "nzmg"];
const s_ = {
  init: Qy,
  forward: e_,
  inverse: t_,
  names: i_
};
function r_() {
}
function n_(i) {
  var t = i.x, e = i.y, s = A(t - this.long0), r = this.x0 + this.a * s, n = this.y0 + this.a * Math.log(Math.tan(Math.PI / 4 + e / 2.5)) * 1.25;
  return i.x = r, i.y = n, i;
}
function a_(i) {
  i.x -= this.x0, i.y -= this.y0;
  var t = A(this.long0 + i.x / this.a), e = 2.5 * (Math.atan(Math.exp(0.8 * i.y / this.a)) - Math.PI / 4);
  return i.x = t, i.y = e, i;
}
var o_ = ["Miller_Cylindrical", "mill"];
const l_ = {
  init: r_,
  forward: n_,
  inverse: a_,
  names: o_
};
var h_ = 20;
function c_() {
  this.sphere ? (this.n = 1, this.m = 0, this.es = 0, this.C_y = Math.sqrt((this.m + 1) / this.n), this.C_x = this.C_y / (this.m + 1)) : this.en = wl(this.es);
}
function u_(i) {
  var t, e, s = i.x, r = i.y;
  if (s = A(s - this.long0), this.sphere) {
    if (!this.m)
      r = this.n !== 1 ? Math.asin(this.n * Math.sin(r)) : r;
    else
      for (var n = this.n * Math.sin(r), a = h_; a; --a) {
        var o = (this.m * r + Math.sin(r) - n) / (this.m + Math.cos(r));
        if (r -= o, Math.abs(o) < T)
          break;
      }
    t = this.a * this.C_x * s * (this.m + Math.cos(r)), e = this.a * this.C_y * r;
  } else {
    var l = Math.sin(r), c = Math.cos(r);
    e = this.a * Zs(r, l, c, this.en), t = this.a * s * c / Math.sqrt(1 - this.es * l * l);
  }
  return i.x = t, i.y = e, i;
}
function d_(i) {
  var t, e, s, r;
  return i.x -= this.x0, s = i.x / this.a, i.y -= this.y0, t = i.y / this.a, this.sphere ? (t /= this.C_y, s = s / (this.C_x * (this.m + Math.cos(t))), this.m ? t = qi((this.m * t + Math.sin(t)) / this.n) : this.n !== 1 && (t = qi(Math.sin(t) / this.n)), s = A(s + this.long0), t = Ki(t)) : (t = Cl(i.y / this.a, this.es, this.en), r = Math.abs(t), r < O ? (r = Math.sin(t), e = this.long0 + i.x * Math.sqrt(1 - this.es * r * r) / (this.a * Math.cos(t)), s = A(e)) : r - T < O && (s = this.long0)), i.x = s, i.y = t, i;
}
var f_ = ["Sinusoidal", "sinu"];
const g_ = {
  init: c_,
  forward: u_,
  inverse: d_,
  names: f_
};
function m_() {
}
function p_(i) {
  for (var t = i.x, e = i.y, s = A(t - this.long0), r = e, n = Math.PI * Math.sin(e); ; ) {
    var a = -(r + Math.sin(r) - n) / (1 + Math.cos(r));
    if (r += a, Math.abs(a) < T)
      break;
  }
  r /= 2, Math.PI / 2 - Math.abs(e) < T && (s = 0);
  var o = 0.900316316158 * this.a * s * Math.cos(r) + this.x0, l = 1.4142135623731 * this.a * Math.sin(r) + this.y0;
  return i.x = o, i.y = l, i;
}
function y_(i) {
  var t, e;
  i.x -= this.x0, i.y -= this.y0, e = i.y / (1.4142135623731 * this.a), Math.abs(e) > 0.999999999999 && (e = 0.999999999999), t = Math.asin(e);
  var s = A(this.long0 + i.x / (0.900316316158 * this.a * Math.cos(t)));
  s < -Math.PI && (s = -Math.PI), s > Math.PI && (s = Math.PI), e = (2 * t + Math.sin(2 * t)) / Math.PI, Math.abs(e) > 1 && (e = 1);
  var r = Math.asin(e);
  return i.x = s, i.y = r, i;
}
var __ = ["Mollweide", "moll"];
const v_ = {
  init: m_,
  forward: p_,
  inverse: y_,
  names: __
};
function S_() {
  Math.abs(this.lat1 + this.lat2) < T || (this.lat2 = this.lat2 || this.lat1, this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e = Math.sqrt(this.es), this.e0 = hn(this.es), this.e1 = cn(this.es), this.e2 = un(this.es), this.e3 = dn(this.es), this.sinphi = Math.sin(this.lat1), this.cosphi = Math.cos(this.lat1), this.ms1 = ai(this.e, this.sinphi, this.cosphi), this.ml1 = lt(this.e0, this.e1, this.e2, this.e3, this.lat1), Math.abs(this.lat1 - this.lat2) < T ? this.ns = this.sinphi : (this.sinphi = Math.sin(this.lat2), this.cosphi = Math.cos(this.lat2), this.ms2 = ai(this.e, this.sinphi, this.cosphi), this.ml2 = lt(this.e0, this.e1, this.e2, this.e3, this.lat2), this.ns = (this.ms1 - this.ms2) / (this.ml2 - this.ml1)), this.g = this.ml1 + this.ms1 / this.ns, this.ml0 = lt(this.e0, this.e1, this.e2, this.e3, this.lat0), this.rh = this.a * (this.g - this.ml0));
}
function w_(i) {
  var t = i.x, e = i.y, s;
  if (this.sphere)
    s = this.a * (this.g - e);
  else {
    var r = lt(this.e0, this.e1, this.e2, this.e3, e);
    s = this.a * (this.g - r);
  }
  var n = this.ns * A(t - this.long0), a = this.x0 + s * Math.sin(n), o = this.y0 + this.rh - s * Math.cos(n);
  return i.x = a, i.y = o, i;
}
function C_(i) {
  i.x -= this.x0, i.y = this.rh - i.y + this.y0;
  var t, e, s, r;
  this.ns >= 0 ? (e = Math.sqrt(i.x * i.x + i.y * i.y), t = 1) : (e = -Math.sqrt(i.x * i.x + i.y * i.y), t = -1);
  var n = 0;
  if (e !== 0 && (n = Math.atan2(t * i.x, t * i.y)), this.sphere)
    return r = A(this.long0 + n / this.ns), s = Ki(this.g - e / this.a), i.x = r, i.y = s, i;
  var a = this.g - e / this.a;
  return s = ca(a, this.e0, this.e1, this.e2, this.e3), r = A(this.long0 + n / this.ns), i.x = r, i.y = s, i;
}
var M_ = ["Equidistant_Conic", "eqdc"];
const x_ = {
  init: S_,
  forward: w_,
  inverse: C_,
  names: M_
};
function E_() {
  this.R = this.a;
}
function O_(i) {
  var t = i.x, e = i.y, s = A(t - this.long0), r, n;
  Math.abs(e) <= T && (r = this.x0 + this.R * s, n = this.y0);
  var a = qi(2 * Math.abs(e / Math.PI));
  (Math.abs(s) <= T || Math.abs(Math.abs(e) - O) <= T) && (r = this.x0, e >= 0 ? n = this.y0 + Math.PI * this.R * Math.tan(0.5 * a) : n = this.y0 + Math.PI * this.R * -Math.tan(0.5 * a));
  var o = 0.5 * Math.abs(Math.PI / s - s / Math.PI), l = o * o, c = Math.sin(a), d = Math.cos(a), u = d / (c + d - 1), f = u * u, g = u * (2 / c - 1), m = g * g, p = Math.PI * this.R * (o * (u - m) + Math.sqrt(l * (u - m) * (u - m) - (m + l) * (f - m))) / (m + l);
  s < 0 && (p = -p), r = this.x0 + p;
  var y = l + u;
  return p = Math.PI * this.R * (g * y - o * Math.sqrt((m + l) * (l + 1) - y * y)) / (m + l), e >= 0 ? n = this.y0 + p : n = this.y0 - p, i.x = r, i.y = n, i;
}
function b_(i) {
  var t, e, s, r, n, a, o, l, c, d, u, f, g;
  return i.x -= this.x0, i.y -= this.y0, u = Math.PI * this.R, s = i.x / u, r = i.y / u, n = s * s + r * r, a = -Math.abs(r) * (1 + n), o = a - 2 * r * r + s * s, l = -2 * a + 1 + 2 * r * r + n * n, g = r * r / l + (2 * o * o * o / l / l / l - 9 * a * o / l / l) / 27, c = (a - o * o / 3 / l) / l, d = 2 * Math.sqrt(-c / 3), u = 3 * g / c / d, Math.abs(u) > 1 && (u >= 0 ? u = 1 : u = -1), f = Math.acos(u) / 3, i.y >= 0 ? e = (-d * Math.cos(f + Math.PI / 3) - o / 3 / l) * Math.PI : e = -(-d * Math.cos(f + Math.PI / 3) - o / 3 / l) * Math.PI, Math.abs(s) < T ? t = this.long0 : t = A(this.long0 + Math.PI * (n - 1 + Math.sqrt(1 + 2 * (s * s - r * r) + n * n)) / 2 / s), i.x = t, i.y = e, i;
}
var P_ = ["Van_der_Grinten_I", "VanDerGrinten", "vandg"];
const L_ = {
  init: E_,
  forward: O_,
  inverse: b_,
  names: P_
};
function I_() {
  this.sin_p12 = Math.sin(this.lat0), this.cos_p12 = Math.cos(this.lat0);
}
function T_(i) {
  var t = i.x, e = i.y, s = Math.sin(i.y), r = Math.cos(i.y), n = A(t - this.long0), a, o, l, c, d, u, f, g, m, p, y, v, w, C, x, E, I, R, D, X, te, j, N;
  return this.sphere ? Math.abs(this.sin_p12 - 1) <= T ? (i.x = this.x0 + this.a * (O - e) * Math.sin(n), i.y = this.y0 - this.a * (O - e) * Math.cos(n), i) : Math.abs(this.sin_p12 + 1) <= T ? (i.x = this.x0 + this.a * (O + e) * Math.sin(n), i.y = this.y0 + this.a * (O + e) * Math.cos(n), i) : (R = this.sin_p12 * s + this.cos_p12 * r * Math.cos(n), E = Math.acos(R), I = E ? E / Math.sin(E) : 1, i.x = this.x0 + this.a * I * r * Math.sin(n), i.y = this.y0 + this.a * I * (this.cos_p12 * s - this.sin_p12 * r * Math.cos(n)), i) : (a = hn(this.es), o = cn(this.es), l = un(this.es), c = dn(this.es), Math.abs(this.sin_p12 - 1) <= T ? (d = this.a * lt(a, o, l, c, O), u = this.a * lt(a, o, l, c, e), i.x = this.x0 + (d - u) * Math.sin(n), i.y = this.y0 - (d - u) * Math.cos(n), i) : Math.abs(this.sin_p12 + 1) <= T ? (d = this.a * lt(a, o, l, c, O), u = this.a * lt(a, o, l, c, e), i.x = this.x0 + (d + u) * Math.sin(n), i.y = this.y0 + (d + u) * Math.cos(n), i) : (f = s / r, g = Vs(this.a, this.e, this.sin_p12), m = Vs(this.a, this.e, s), p = Math.atan((1 - this.es) * f + this.es * g * this.sin_p12 / (m * r)), y = Math.atan2(Math.sin(n), this.cos_p12 * Math.tan(p) - this.sin_p12 * Math.cos(n)), y === 0 ? D = Math.asin(this.cos_p12 * Math.sin(p) - this.sin_p12 * Math.cos(p)) : Math.abs(Math.abs(y) - Math.PI) <= T ? D = -Math.asin(this.cos_p12 * Math.sin(p) - this.sin_p12 * Math.cos(p)) : D = Math.asin(Math.sin(n) * Math.cos(p) / Math.sin(y)), v = this.e * this.sin_p12 / Math.sqrt(1 - this.es), w = this.e * this.cos_p12 * Math.cos(y) / Math.sqrt(1 - this.es), C = v * w, x = w * w, X = D * D, te = X * D, j = te * D, N = j * D, E = g * D * (1 - X * x * (1 - x) / 6 + te / 8 * C * (1 - 2 * x) + j / 120 * (x * (4 - 7 * x) - 3 * v * v * (1 - 7 * x)) - N / 48 * C), i.x = this.x0 + E * Math.sin(y), i.y = this.y0 + E * Math.cos(y), i));
}
function A_(i) {
  i.x -= this.x0, i.y -= this.y0;
  var t, e, s, r, n, a, o, l, c, d, u, f, g, m, p, y, v, w, C, x, E, I, R, D;
  return this.sphere ? (t = Math.sqrt(i.x * i.x + i.y * i.y), t > 2 * O * this.a ? void 0 : (e = t / this.a, s = Math.sin(e), r = Math.cos(e), n = this.long0, Math.abs(t) <= T ? a = this.lat0 : (a = qi(r * this.sin_p12 + i.y * s * this.cos_p12 / t), o = Math.abs(this.lat0) - O, Math.abs(o) <= T ? this.lat0 >= 0 ? n = A(this.long0 + Math.atan2(i.x, -i.y)) : n = A(this.long0 - Math.atan2(-i.x, i.y)) : n = A(this.long0 + Math.atan2(i.x * s, t * this.cos_p12 * r - i.y * this.sin_p12 * s))), i.x = n, i.y = a, i)) : (l = hn(this.es), c = cn(this.es), d = un(this.es), u = dn(this.es), Math.abs(this.sin_p12 - 1) <= T ? (f = this.a * lt(l, c, d, u, O), t = Math.sqrt(i.x * i.x + i.y * i.y), g = f - t, a = ca(g / this.a, l, c, d, u), n = A(this.long0 + Math.atan2(i.x, -1 * i.y)), i.x = n, i.y = a, i) : Math.abs(this.sin_p12 + 1) <= T ? (f = this.a * lt(l, c, d, u, O), t = Math.sqrt(i.x * i.x + i.y * i.y), g = t - f, a = ca(g / this.a, l, c, d, u), n = A(this.long0 + Math.atan2(i.x, i.y)), i.x = n, i.y = a, i) : (t = Math.sqrt(i.x * i.x + i.y * i.y), y = Math.atan2(i.x, i.y), m = Vs(this.a, this.e, this.sin_p12), v = Math.cos(y), w = this.e * this.cos_p12 * v, C = -w * w / (1 - this.es), x = 3 * this.es * (1 - C) * this.sin_p12 * this.cos_p12 * v / (1 - this.es), E = t / m, I = E - C * (1 + C) * Math.pow(E, 3) / 6 - x * (1 + 3 * C) * Math.pow(E, 4) / 24, R = 1 - C * I * I / 2 - E * I * I * I / 6, p = Math.asin(this.sin_p12 * Math.cos(I) + this.cos_p12 * Math.sin(I) * v), n = A(this.long0 + Math.asin(Math.sin(y) * Math.sin(I) / Math.cos(p))), D = Math.sin(p), a = Math.atan2((D - this.es * R * this.sin_p12) * Math.tan(p), D * (1 - this.es)), i.x = n, i.y = a, i));
}
var D_ = ["Azimuthal_Equidistant", "aeqd"];
const N_ = {
  init: I_,
  forward: T_,
  inverse: A_,
  names: D_
};
function R_() {
  this.sin_p14 = Math.sin(this.lat0), this.cos_p14 = Math.cos(this.lat0);
}
function F_(i) {
  var t, e, s, r, n, a, o, l, c = i.x, d = i.y;
  return s = A(c - this.long0), t = Math.sin(d), e = Math.cos(d), r = Math.cos(s), a = this.sin_p14 * t + this.cos_p14 * e * r, n = 1, (a > 0 || Math.abs(a) <= T) && (o = this.a * n * e * Math.sin(s), l = this.y0 + this.a * n * (this.cos_p14 * t - this.sin_p14 * e * r)), i.x = o, i.y = l, i;
}
function G_(i) {
  var t, e, s, r, n, a, o;
  return i.x -= this.x0, i.y -= this.y0, t = Math.sqrt(i.x * i.x + i.y * i.y), e = qi(t / this.a), s = Math.sin(e), r = Math.cos(e), a = this.long0, Math.abs(t) <= T ? (o = this.lat0, i.x = a, i.y = o, i) : (o = qi(r * this.sin_p14 + i.y * s * this.cos_p14 / t), n = Math.abs(this.lat0) - O, Math.abs(n) <= T ? (this.lat0 >= 0 ? a = A(this.long0 + Math.atan2(i.x, -i.y)) : a = A(this.long0 - Math.atan2(-i.x, i.y)), i.x = a, i.y = o, i) : (a = A(this.long0 + Math.atan2(i.x * s, t * this.cos_p14 * r - i.y * this.sin_p14 * s)), i.x = a, i.y = o, i));
}
var k_ = ["ortho"];
const z_ = {
  init: R_,
  forward: F_,
  inverse: G_,
  names: k_
};
var ye = {
  FRONT: 1,
  RIGHT: 2,
  BACK: 3,
  LEFT: 4,
  TOP: 5,
  BOTTOM: 6
}, re = {
  AREA_0: 1,
  AREA_1: 2,
  AREA_2: 3,
  AREA_3: 4
};
function H_() {
  this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.lat_ts = this.lat_ts || 0, this.title = this.title || "Quadrilateralized Spherical Cube", this.lat0 >= O - se / 2 ? this.face = ye.TOP : this.lat0 <= -(O - se / 2) ? this.face = ye.BOTTOM : Math.abs(this.long0) <= se ? this.face = ye.FRONT : Math.abs(this.long0) <= O + se ? this.face = this.long0 > 0 ? ye.RIGHT : ye.LEFT : this.face = ye.BACK, this.es !== 0 && (this.one_minus_f = 1 - (this.a - this.b) / this.a, this.one_minus_f_squared = this.one_minus_f * this.one_minus_f);
}
function B_(i) {
  var t = { x: 0, y: 0 }, e, s, r, n, a, o, l = { value: 0 };
  if (i.x -= this.long0, this.es !== 0 ? e = Math.atan(this.one_minus_f_squared * Math.tan(i.y)) : e = i.y, s = i.x, this.face === ye.TOP)
    n = O - e, s >= se && s <= O + se ? (l.value = re.AREA_0, r = s - O) : s > O + se || s <= -(O + se) ? (l.value = re.AREA_1, r = s > 0 ? s - xe : s + xe) : s > -(O + se) && s <= -se ? (l.value = re.AREA_2, r = s + O) : (l.value = re.AREA_3, r = s);
  else if (this.face === ye.BOTTOM)
    n = O + e, s >= se && s <= O + se ? (l.value = re.AREA_0, r = -s + O) : s < se && s >= -se ? (l.value = re.AREA_1, r = -s) : s < -se && s >= -(O + se) ? (l.value = re.AREA_2, r = -s - O) : (l.value = re.AREA_3, r = s > 0 ? -s + xe : -s - xe);
  else {
    var c, d, u, f, g, m, p;
    this.face === ye.RIGHT ? s = Gs(s, +O) : this.face === ye.BACK ? s = Gs(s, +xe) : this.face === ye.LEFT && (s = Gs(s, -O)), f = Math.sin(e), g = Math.cos(e), m = Math.sin(s), p = Math.cos(s), c = g * p, d = g * m, u = f, this.face === ye.FRONT ? (n = Math.acos(c), r = Tn(n, u, d, l)) : this.face === ye.RIGHT ? (n = Math.acos(d), r = Tn(n, u, -c, l)) : this.face === ye.BACK ? (n = Math.acos(-c), r = Tn(n, u, -d, l)) : this.face === ye.LEFT ? (n = Math.acos(-d), r = Tn(n, u, c, l)) : (n = r = 0, l.value = re.AREA_0);
  }
  return o = Math.atan(12 / xe * (r + Math.acos(Math.sin(r) * Math.cos(se)) - O)), a = Math.sqrt((1 - Math.cos(n)) / (Math.cos(o) * Math.cos(o)) / (1 - Math.cos(Math.atan(1 / Math.cos(r))))), l.value === re.AREA_1 ? o += O : l.value === re.AREA_2 ? o += xe : l.value === re.AREA_3 && (o += 1.5 * xe), t.x = a * Math.cos(o), t.y = a * Math.sin(o), t.x = t.x * this.a + this.x0, t.y = t.y * this.a + this.y0, i.x = t.x, i.y = t.y, i;
}
function V_(i) {
  var t = { lam: 0, phi: 0 }, e, s, r, n, a, o, l, c, d, u = { value: 0 };
  if (i.x = (i.x - this.x0) / this.a, i.y = (i.y - this.y0) / this.a, s = Math.atan(Math.sqrt(i.x * i.x + i.y * i.y)), e = Math.atan2(i.y, i.x), i.x >= 0 && i.x >= Math.abs(i.y) ? u.value = re.AREA_0 : i.y >= 0 && i.y >= Math.abs(i.x) ? (u.value = re.AREA_1, e -= O) : i.x < 0 && -i.x >= Math.abs(i.y) ? (u.value = re.AREA_2, e = e < 0 ? e + xe : e - xe) : (u.value = re.AREA_3, e += O), d = xe / 12 * Math.tan(e), a = Math.sin(d) / (Math.cos(d) - 1 / Math.sqrt(2)), o = Math.atan(a), r = Math.cos(e), n = Math.tan(s), l = 1 - r * r * n * n * (1 - Math.cos(Math.atan(1 / Math.cos(o)))), l < -1 ? l = -1 : l > 1 && (l = 1), this.face === ye.TOP)
    c = Math.acos(l), t.phi = O - c, u.value === re.AREA_0 ? t.lam = o + O : u.value === re.AREA_1 ? t.lam = o < 0 ? o + xe : o - xe : u.value === re.AREA_2 ? t.lam = o - O : t.lam = o;
  else if (this.face === ye.BOTTOM)
    c = Math.acos(l), t.phi = c - O, u.value === re.AREA_0 ? t.lam = -o + O : u.value === re.AREA_1 ? t.lam = -o : u.value === re.AREA_2 ? t.lam = -o - O : t.lam = o < 0 ? -o - xe : -o + xe;
  else {
    var f, g, m;
    f = l, d = f * f, d >= 1 ? m = 0 : m = Math.sqrt(1 - d) * Math.sin(o), d += m * m, d >= 1 ? g = 0 : g = Math.sqrt(1 - d), u.value === re.AREA_1 ? (d = g, g = -m, m = d) : u.value === re.AREA_2 ? (g = -g, m = -m) : u.value === re.AREA_3 && (d = g, g = m, m = -d), this.face === ye.RIGHT ? (d = f, f = -g, g = d) : this.face === ye.BACK ? (f = -f, g = -g) : this.face === ye.LEFT && (d = f, f = g, g = -d), t.phi = Math.acos(-m) - O, t.lam = Math.atan2(g, f), this.face === ye.RIGHT ? t.lam = Gs(t.lam, -O) : this.face === ye.BACK ? t.lam = Gs(t.lam, -xe) : this.face === ye.LEFT && (t.lam = Gs(t.lam, +O));
  }
  if (this.es !== 0) {
    var p, y, v;
    p = t.phi < 0 ? 1 : 0, y = Math.tan(t.phi), v = this.b / Math.sqrt(y * y + this.one_minus_f_squared), t.phi = Math.atan(Math.sqrt(this.a * this.a - v * v) / (this.one_minus_f * v)), p && (t.phi = -t.phi);
  }
  return t.lam += this.long0, i.x = t.lam, i.y = t.phi, i;
}
function Tn(i, t, e, s) {
  var r;
  return i < T ? (s.value = re.AREA_0, r = 0) : (r = Math.atan2(t, e), Math.abs(r) <= se ? s.value = re.AREA_0 : r > se && r <= O + se ? (s.value = re.AREA_1, r -= O) : r > O + se || r <= -(O + se) ? (s.value = re.AREA_2, r = r >= 0 ? r - xe : r + xe) : (s.value = re.AREA_3, r += O)), r;
}
function Gs(i, t) {
  var e = i + t;
  return e < -xe ? e += Gr : e > +xe && (e -= Gr), e;
}
var j_ = ["Quadrilateralized Spherical Cube", "Quadrilateralized_Spherical_Cube", "qsc"];
const $_ = {
  init: H_,
  forward: B_,
  inverse: V_,
  names: j_
};
var Zo = [
  [1, 22199e-21, -715515e-10, 31103e-10],
  [0.9986, -482243e-9, -24897e-9, -13309e-10],
  [0.9954, -83103e-8, -448605e-10, -986701e-12],
  [0.99, -135364e-8, -59661e-9, 36777e-10],
  [0.9822, -167442e-8, -449547e-11, -572411e-11],
  [0.973, -214868e-8, -903571e-10, 18736e-12],
  [0.96, -305085e-8, -900761e-10, 164917e-11],
  [0.9427, -382792e-8, -653386e-10, -26154e-10],
  [0.9216, -467746e-8, -10457e-8, 481243e-11],
  [0.8962, -536223e-8, -323831e-10, -543432e-11],
  [0.8679, -609363e-8, -113898e-9, 332484e-11],
  [0.835, -698325e-8, -640253e-10, 934959e-12],
  [0.7986, -755338e-8, -500009e-10, 935324e-12],
  [0.7597, -798324e-8, -35971e-9, -227626e-11],
  [0.7186, -851367e-8, -701149e-10, -86303e-10],
  [0.6732, -986209e-8, -199569e-9, 191974e-10],
  [0.6213, -0.010418, 883923e-10, 624051e-11],
  [0.5722, -906601e-8, 182e-6, 624051e-11],
  [0.5322, -677797e-8, 275608e-9, 624051e-11]
], fr = [
  [-520417e-23, 0.0124, 121431e-23, -845284e-16],
  [0.062, 0.0124, -126793e-14, 422642e-15],
  [0.124, 0.0124, 507171e-14, -160604e-14],
  [0.186, 0.0123999, -190189e-13, 600152e-14],
  [0.248, 0.0124002, 710039e-13, -224e-10],
  [0.31, 0.0123992, -264997e-12, 835986e-13],
  [0.372, 0.0124029, 988983e-12, -311994e-12],
  [0.434, 0.0123893, -369093e-11, -435621e-12],
  [0.4958, 0.0123198, -102252e-10, -345523e-12],
  [0.5571, 0.0121916, -154081e-10, -582288e-12],
  [0.6176, 0.0119938, -241424e-10, -525327e-12],
  [0.6769, 0.011713, -320223e-10, -516405e-12],
  [0.7346, 0.0113541, -397684e-10, -609052e-12],
  [0.7903, 0.0109107, -489042e-10, -104739e-11],
  [0.8435, 0.0103431, -64615e-9, -140374e-14],
  [0.8936, 969686e-8, -64636e-9, -8547e-9],
  [0.9394, 840947e-8, -192841e-9, -42106e-10],
  [0.9761, 616527e-8, -256e-6, -42106e-10],
  [1, 328947e-8, -319159e-9, -42106e-10]
], Su = 0.8487, wu = 1.3523, Cu = ii / 5, q_ = 1 / Cu, Rs = 18, ua = function(i, t) {
  return i[0] + t * (i[1] + t * (i[2] + t * i[3]));
}, U_ = function(i, t) {
  return i[1] + t * (2 * i[2] + t * 3 * i[3]);
};
function W_(i, t, e, s) {
  for (var r = t; s; --s) {
    var n = i(r);
    if (r -= n, Math.abs(n) < e)
      break;
  }
  return r;
}
function Y_() {
  this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.long0 = this.long0 || 0, this.es = 0, this.title = this.title || "Robinson";
}
function X_(i) {
  var t = A(i.x - this.long0), e = Math.abs(i.y), s = Math.floor(e * Cu);
  s < 0 ? s = 0 : s >= Rs && (s = Rs - 1), e = ii * (e - q_ * s);
  var r = {
    x: ua(Zo[s], e) * t,
    y: ua(fr[s], e)
  };
  return i.y < 0 && (r.y = -r.y), r.x = r.x * this.a * Su + this.x0, r.y = r.y * this.a * wu + this.y0, r;
}
function Z_(i) {
  var t = {
    x: (i.x - this.x0) / (this.a * Su),
    y: Math.abs(i.y - this.y0) / (this.a * wu)
  };
  if (t.y >= 1)
    t.x /= Zo[Rs][0], t.y = i.y < 0 ? -O : O;
  else {
    var e = Math.floor(t.y * Rs);
    for (e < 0 ? e = 0 : e >= Rs && (e = Rs - 1); ; )
      if (fr[e][0] > t.y)
        --e;
      else if (fr[e + 1][0] <= t.y)
        ++e;
      else
        break;
    var s = fr[e], r = 5 * (t.y - s[0]) / (fr[e + 1][0] - s[0]);
    r = W_(function(n) {
      return (ua(s, n) - t.y) / U_(s, n);
    }, r, T, 100), t.x /= ua(Zo[e], r), t.y = (5 * e + r) * Ue, i.y < 0 && (t.y = -t.y);
  }
  return t.x = A(t.x + this.long0), t;
}
var J_ = ["Robinson", "robin"];
const K_ = {
  init: Y_,
  forward: X_,
  inverse: Z_,
  names: J_
};
function Q_() {
  this.name = "geocent";
}
function e0(i) {
  var t = hu(i, this.es, this.a);
  return t;
}
function t0(i) {
  var t = cu(i, this.es, this.a, this.b);
  return t;
}
var i0 = ["Geocentric", "geocentric", "geocent", "Geocent"];
const s0 = {
  init: Q_,
  forward: e0,
  inverse: t0,
  names: i0
};
var Qe = {
  N_POLE: 0,
  S_POLE: 1,
  EQUIT: 2,
  OBLIQ: 3
}, rr = {
  h: { def: 1e5, num: !0 },
  // default is Karman line, no default in PROJ.7
  azi: { def: 0, num: !0, degrees: !0 },
  // default is North
  tilt: { def: 0, num: !0, degrees: !0 },
  // default is Nadir
  long0: { def: 0, num: !0 },
  // default is Greenwich, conversion to rad is automatic
  lat0: { def: 0, num: !0 }
  // default is Equator, conversion to rad is automatic
};
function r0() {
  if (Object.keys(rr).forEach((function(e) {
    if (typeof this[e] > "u")
      this[e] = rr[e].def;
    else {
      if (rr[e].num && isNaN(this[e]))
        throw new Error("Invalid parameter value, must be numeric " + e + " = " + this[e]);
      rr[e].num && (this[e] = parseFloat(this[e]));
    }
    rr[e].degrees && (this[e] = this[e] * Ue);
  }).bind(this)), Math.abs(Math.abs(this.lat0) - O) < T ? this.mode = this.lat0 < 0 ? Qe.S_POLE : Qe.N_POLE : Math.abs(this.lat0) < T ? this.mode = Qe.EQUIT : (this.mode = Qe.OBLIQ, this.sinph0 = Math.sin(this.lat0), this.cosph0 = Math.cos(this.lat0)), this.pn1 = this.h / this.a, this.pn1 <= 0 || this.pn1 > 1e10)
    throw new Error("Invalid height");
  this.p = 1 + this.pn1, this.rp = 1 / this.p, this.h1 = 1 / this.pn1, this.pfact = (this.p + 1) * this.h1, this.es = 0;
  var i = this.tilt, t = this.azi;
  this.cg = Math.cos(t), this.sg = Math.sin(t), this.cw = Math.cos(i), this.sw = Math.sin(i);
}
function n0(i) {
  i.x -= this.long0;
  var t = Math.sin(i.y), e = Math.cos(i.y), s = Math.cos(i.x), r, n;
  switch (this.mode) {
    case Qe.OBLIQ:
      n = this.sinph0 * t + this.cosph0 * e * s;
      break;
    case Qe.EQUIT:
      n = e * s;
      break;
    case Qe.S_POLE:
      n = -t;
      break;
    case Qe.N_POLE:
      n = t;
      break;
  }
  switch (n = this.pn1 / (this.p - n), r = n * e * Math.sin(i.x), this.mode) {
    case Qe.OBLIQ:
      n *= this.cosph0 * t - this.sinph0 * e * s;
      break;
    case Qe.EQUIT:
      n *= t;
      break;
    case Qe.N_POLE:
      n *= -(e * s);
      break;
    case Qe.S_POLE:
      n *= e * s;
      break;
  }
  var a, o;
  return a = n * this.cg + r * this.sg, o = 1 / (a * this.sw * this.h1 + this.cw), r = (r * this.cg - n * this.sg) * this.cw * o, n = a * o, i.x = r * this.a, i.y = n * this.a, i;
}
function a0(i) {
  i.x /= this.a, i.y /= this.a;
  var t = { x: i.x, y: i.y }, e, s, r;
  r = 1 / (this.pn1 - i.y * this.sw), e = this.pn1 * i.x * r, s = this.pn1 * i.y * this.cw * r, i.x = e * this.cg + s * this.sg, i.y = s * this.cg - e * this.sg;
  var n = pt(i.x, i.y);
  if (Math.abs(n) < T)
    t.x = 0, t.y = i.y;
  else {
    var a, o;
    switch (o = 1 - n * n * this.pfact, o = (this.p - Math.sqrt(o)) / (this.pn1 / n + n / this.pn1), a = Math.sqrt(1 - o * o), this.mode) {
      case Qe.OBLIQ:
        t.y = Math.asin(a * this.sinph0 + i.y * o * this.cosph0 / n), i.y = (a - this.sinph0 * Math.sin(t.y)) * n, i.x *= o * this.cosph0;
        break;
      case Qe.EQUIT:
        t.y = Math.asin(i.y * o / n), i.y = a * n, i.x *= o;
        break;
      case Qe.N_POLE:
        t.y = Math.asin(a), i.y = -i.y;
        break;
      case Qe.S_POLE:
        t.y = -Math.asin(a);
        break;
    }
    t.x = Math.atan2(i.x, i.y);
  }
  return i.x = t.x + this.long0, i.y = t.y, i;
}
var o0 = ["Tilted_Perspective", "tpers"];
const l0 = {
  init: r0,
  forward: n0,
  inverse: a0,
  names: o0
};
function h0() {
  if (this.flip_axis = this.sweep === "x" ? 1 : 0, this.h = Number(this.h), this.radius_g_1 = this.h / this.a, this.radius_g_1 <= 0 || this.radius_g_1 > 1e10)
    throw new Error();
  if (this.radius_g = 1 + this.radius_g_1, this.C = this.radius_g * this.radius_g - 1, this.es !== 0) {
    var i = 1 - this.es, t = 1 / i;
    this.radius_p = Math.sqrt(i), this.radius_p2 = i, this.radius_p_inv2 = t, this.shape = "ellipse";
  } else
    this.radius_p = 1, this.radius_p2 = 1, this.radius_p_inv2 = 1, this.shape = "sphere";
  this.title || (this.title = "Geostationary Satellite View");
}
function c0(i) {
  var t = i.x, e = i.y, s, r, n, a;
  if (t = t - this.long0, this.shape === "ellipse") {
    e = Math.atan(this.radius_p2 * Math.tan(e));
    var o = this.radius_p / pt(this.radius_p * Math.cos(e), Math.sin(e));
    if (r = o * Math.cos(t) * Math.cos(e), n = o * Math.sin(t) * Math.cos(e), a = o * Math.sin(e), (this.radius_g - r) * r - n * n - a * a * this.radius_p_inv2 < 0)
      return i.x = Number.NaN, i.y = Number.NaN, i;
    s = this.radius_g - r, this.flip_axis ? (i.x = this.radius_g_1 * Math.atan(n / pt(a, s)), i.y = this.radius_g_1 * Math.atan(a / s)) : (i.x = this.radius_g_1 * Math.atan(n / s), i.y = this.radius_g_1 * Math.atan(a / pt(n, s)));
  } else this.shape === "sphere" && (s = Math.cos(e), r = Math.cos(t) * s, n = Math.sin(t) * s, a = Math.sin(e), s = this.radius_g - r, this.flip_axis ? (i.x = this.radius_g_1 * Math.atan(n / pt(a, s)), i.y = this.radius_g_1 * Math.atan(a / s)) : (i.x = this.radius_g_1 * Math.atan(n / s), i.y = this.radius_g_1 * Math.atan(a / pt(n, s))));
  return i.x = i.x * this.a, i.y = i.y * this.a, i;
}
function u0(i) {
  var t = -1, e = 0, s = 0, r, n, a, o;
  if (i.x = i.x / this.a, i.y = i.y / this.a, this.shape === "ellipse") {
    this.flip_axis ? (s = Math.tan(i.y / this.radius_g_1), e = Math.tan(i.x / this.radius_g_1) * pt(1, s)) : (e = Math.tan(i.x / this.radius_g_1), s = Math.tan(i.y / this.radius_g_1) * pt(1, e));
    var l = s / this.radius_p;
    if (r = e * e + l * l + t * t, n = 2 * this.radius_g * t, a = n * n - 4 * r * this.C, a < 0)
      return i.x = Number.NaN, i.y = Number.NaN, i;
    o = (-n - Math.sqrt(a)) / (2 * r), t = this.radius_g + o * t, e *= o, s *= o, i.x = Math.atan2(e, t), i.y = Math.atan(s * Math.cos(i.x) / t), i.y = Math.atan(this.radius_p_inv2 * Math.tan(i.y));
  } else if (this.shape === "sphere") {
    if (this.flip_axis ? (s = Math.tan(i.y / this.radius_g_1), e = Math.tan(i.x / this.radius_g_1) * Math.sqrt(1 + s * s)) : (e = Math.tan(i.x / this.radius_g_1), s = Math.tan(i.y / this.radius_g_1) * Math.sqrt(1 + e * e)), r = e * e + s * s + t * t, n = 2 * this.radius_g * t, a = n * n - 4 * r * this.C, a < 0)
      return i.x = Number.NaN, i.y = Number.NaN, i;
    o = (-n - Math.sqrt(a)) / (2 * r), t = this.radius_g + o * t, e *= o, s *= o, i.x = Math.atan2(e, t), i.y = Math.atan(s * Math.cos(i.x) / t);
  }
  return i.x = i.x + this.long0, i;
}
var d0 = ["Geostationary Satellite View", "Geostationary_Satellite", "geos"];
const f0 = {
  init: h0,
  forward: c0,
  inverse: u0,
  names: d0
};
var Mr = 1.340264, xr = -0.081106, Er = 893e-6, Or = 3796e-6, da = Math.sqrt(3) / 2;
function g0() {
  this.es = 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0;
}
function m0(i) {
  var t = A(i.x - this.long0), e = i.y, s = Math.asin(da * Math.sin(e)), r = s * s, n = r * r * r;
  return i.x = t * Math.cos(s) / (da * (Mr + 3 * xr * r + n * (7 * Er + 9 * Or * r))), i.y = s * (Mr + xr * r + n * (Er + Or * r)), i.x = this.a * i.x + this.x0, i.y = this.a * i.y + this.y0, i;
}
function p0(i) {
  i.x = (i.x - this.x0) / this.a, i.y = (i.y - this.y0) / this.a;
  var t = 1e-9, e = 12, s = i.y, r, n, a, o, l, c;
  for (c = 0; c < e && (r = s * s, n = r * r * r, a = s * (Mr + xr * r + n * (Er + Or * r)) - i.y, o = Mr + 3 * xr * r + n * (7 * Er + 9 * Or * r), s -= l = a / o, !(Math.abs(l) < t)); ++c)
    ;
  return r = s * s, n = r * r * r, i.x = da * i.x * (Mr + 3 * xr * r + n * (7 * Er + 9 * Or * r)) / Math.cos(s), i.y = Math.asin(Math.sin(s) / da), i.x = A(i.x + this.long0), i;
}
var y0 = ["eqearth", "Equal Earth", "Equal_Earth"];
const _0 = {
  init: g0,
  forward: m0,
  inverse: p0,
  names: y0
};
var Hr = 1e-10;
function v0() {
  var i;
  if (this.phi1 = this.lat1, Math.abs(this.phi1) < Hr)
    throw new Error();
  this.es ? (this.en = wl(this.es), this.m1 = Zs(
    this.phi1,
    this.am1 = Math.sin(this.phi1),
    i = Math.cos(this.phi1),
    this.en
  ), this.am1 = i / (Math.sqrt(1 - this.es * this.am1 * this.am1) * this.am1), this.inverse = w0, this.forward = S0) : (Math.abs(this.phi1) + Hr >= O ? this.cphi1 = 0 : this.cphi1 = 1 / Math.tan(this.phi1), this.inverse = M0, this.forward = C0);
}
function S0(i) {
  var t = A(i.x - (this.long0 || 0)), e = i.y, s, r, n;
  return s = this.am1 + this.m1 - Zs(e, r = Math.sin(e), n = Math.cos(e), this.en), r = n * t / (s * Math.sqrt(1 - this.es * r * r)), i.x = s * Math.sin(r), i.y = this.am1 - s * Math.cos(r), i.x = this.a * i.x + (this.x0 || 0), i.y = this.a * i.y + (this.y0 || 0), i;
}
function w0(i) {
  i.x = (i.x - (this.x0 || 0)) / this.a, i.y = (i.y - (this.y0 || 0)) / this.a;
  var t, e, s, r;
  if (e = pt(i.x, i.y = this.am1 - i.y), r = Cl(this.am1 + this.m1 - e, this.es, this.en), (t = Math.abs(r)) < O)
    t = Math.sin(r), s = e * Math.atan2(i.x, i.y) * Math.sqrt(1 - this.es * t * t) / Math.cos(r);
  else if (Math.abs(t - O) <= Hr)
    s = 0;
  else
    throw new Error();
  return i.x = A(s + (this.long0 || 0)), i.y = Ki(r), i;
}
function C0(i) {
  var t = A(i.x - (this.long0 || 0)), e = i.y, s, r;
  return r = this.cphi1 + this.phi1 - e, Math.abs(r) > Hr ? (i.x = r * Math.sin(s = t * Math.cos(e) / r), i.y = this.cphi1 - r * Math.cos(s)) : i.x = i.y = 0, i.x = this.a * i.x + (this.x0 || 0), i.y = this.a * i.y + (this.y0 || 0), i;
}
function M0(i) {
  i.x = (i.x - (this.x0 || 0)) / this.a, i.y = (i.y - (this.y0 || 0)) / this.a;
  var t, e, s = pt(i.x, i.y = this.cphi1 - i.y);
  if (e = this.cphi1 + this.phi1 - s, Math.abs(e) > O)
    throw new Error();
  return Math.abs(Math.abs(e) - O) <= Hr ? t = 0 : t = s * Math.atan2(i.x, i.y) / Math.cos(e), i.x = A(t + (this.long0 || 0)), i.y = Ki(e), i;
}
var x0 = ["bonne", "Bonne (Werner lat_1=90)"];
const E0 = {
  init: v0,
  names: x0
};
function O0(i) {
  i.Proj.projections.add(Un), i.Proj.projections.add(Wn), i.Proj.projections.add(Sp), i.Proj.projections.add(Ip), i.Proj.projections.add(Fp), i.Proj.projections.add(Bp), i.Proj.projections.add(Wp), i.Proj.projections.add(Kp), i.Proj.projections.add(sy), i.Proj.projections.add(ly), i.Proj.projections.add(Ey), i.Proj.projections.add(Ty), i.Proj.projections.add(Fy), i.Proj.projections.add(Vy), i.Proj.projections.add(Wy), i.Proj.projections.add(Ky), i.Proj.projections.add(s_), i.Proj.projections.add(l_), i.Proj.projections.add(g_), i.Proj.projections.add(v_), i.Proj.projections.add(x_), i.Proj.projections.add(L_), i.Proj.projections.add(N_), i.Proj.projections.add(z_), i.Proj.projections.add($_), i.Proj.projections.add(K_), i.Proj.projections.add(s0), i.Proj.projections.add(l0), i.Proj.projections.add(f0), i.Proj.projections.add(_0), i.Proj.projections.add(E0);
}
Re.defaultDatum = "WGS84";
Re.Proj = si;
Re.WGS84 = new Re.Proj("WGS84");
Re.Point = Bs;
Re.toPoint = uu;
Re.defs = nt;
Re.nadgrid = Cm;
Re.transform = ha;
Re.mgrs = km;
Re.version = "__VERSION__";
O0(Re);
const fa = $e("EPSG:4326", "EPSG:3857"), Ol = $e("EPSG:3857", "EPSG:4326");
let bl = {
  epsg: "EPSG:4326"
};
function Pl(i, t = "EPSG:") {
  if (i) {
    const e = new RegExp(`^(?:${t})?(\\d+)`, "i"), s = `${i}`.match(e);
    if (s && s[1])
      return t ? `${t}${s[1]}` : s[1];
  }
  return "";
}
function Mu(i) {
  let t = null;
  if (i.epsg)
    try {
      t = Re(Pl(i.epsg));
    } catch {
      t = null;
    }
  if (i.proj4)
    try {
      t = Re(i.proj4);
    } catch {
      t = null;
    }
  return t != null;
}
function xu(i) {
  const t = {
    prefix: i.prefix
  };
  return i.epsg && (t.epsg = Pl(i.epsg, i.prefix), t.epsg && (i.proj4 && (t.proj4 = i.proj4, Re.defs(t.epsg, i.proj4), th(Re)), i.alias && Array.isArray(i.alias) && (t.alias = i.alias, t.alias.forEach((e) => {
    Re.defs(e, Re.defs(t.epsg)), th(Re);
  })))), t;
}
function b0(i) {
  if (S(i, {
    epsg: je(String, Number),
    proj4: ie(String)
  }), !Mu(i))
    throw new Error("Cannot set invalid projection options as default options");
  bl = xu(i);
}
class z {
  constructor(t = { epsg: "" }) {
    h(this, "_proj4");
    h(this, "_epsg");
    h(this, "_alias");
    h(this, "_prefix");
    const e = xu(t);
    this._proj4 = e.proj4, this._epsg = String(e.epsg), this.proj || (this._epsg = z.parseEPSGCode(bl.epsg)), this._alias = e.alias, this._prefix = e.prefix;
  }
  static get className() {
    return "Projection";
  }
  get epsg() {
    return this._epsg;
  }
  get proj4() {
    return this._proj4;
  }
  get proj() {
    return ef(this.epsg);
  }
  equals(t) {
    return tf(this.proj, t.proj);
  }
  static transform(t, e, s) {
    const r = $e(e.proj, t.proj), n = [0, 0];
    return r([s[0], s[1]], n, 2), s.length > 2 && n.push(s[2]), n;
  }
  transformTo(t, e) {
    return z.transform(t, this, e);
  }
  static transformCoordinates(t, e, s) {
    const r = [];
    for (let n = 0; n < s.length; n++)
      r.push(z.transform(t, e, s[n]));
    return r;
  }
  /**
   * returns a function to transform coordinates from source to dest
   */
  static getTransformer(t, e) {
    return $e(e.proj, t.proj);
  }
  transformFrom(t, e) {
    return z.transform(this, t, e);
  }
  /**
   * Returns the object literal representation of this object
   */
  toJSON() {
    const t = {
      type: z.className,
      epsg: this.epsg
    };
    return this.proj4 && (t.proj4 = this.proj4), Array.isArray(this._alias) && this._alias.length > 0 && (t.alias = this._alias.slice()), this._prefix && (t.prefix = this._prefix), t;
  }
  /**
   * Fast transform from Web-Mercator to WGS84
   * @param  inPlace - whether to transform in place
   */
  static mercatorToWgs84(t, e) {
    return Ol(t, e ? t : void 0, t.length);
  }
  /**
   * Fast transform from WGS84 to Web-Mercator
   * @param  inPlace - whether to transform in place
   */
  static wgs84ToMercator(t, e) {
    return fa(t, e ? t : void 0, t.length);
  }
  /**
   * validates projection options, combination of epsg code and proj4
   */
  static validateOptions(t) {
    return Mu(t);
  }
  /**
   * parses an epsg code returns empty string if no code has been found
   * for example:
   * parseEPSGCode('epsg:4326') ==> '4326'
   * parseEPSGCode('epsg:4326', 'EPSG:') ==> 'EPSG:4326'
   * parseEPSGCode('asdasd', 'EPSG:') ==> ''
   */
  static parseEPSGCode(t, e = "EPSG:") {
    return Pl(t, e);
  }
}
function P0() {
  return new z(bl);
}
const de = new z({ epsg: 4326 }), W = new z({ epsg: 3857 });
function P1(i, t, e) {
  const r = b.toRadians(e), n = b.toRadians(i[1]), a = b.toRadians(i[0]), o = Math.asin(Math.sin(n) * Math.cos(t / 6371e3) + Math.cos(n) * Math.sin(t / 6371e3) * Math.cos(r)), l = a + Math.atan2(Math.sin(r) * Math.sin(t / 6371e3) * Math.cos(n), Math.cos(t / 6371e3) - Math.sin(n) * Math.sin(o));
  return [
    parseFloat(b.toDegrees(l).toFixed(5)),
    parseFloat(b.toDegrees(o).toFixed(5))
  ];
}
function L1(i, t) {
  const e = b.toRadians(i[0]), s = b.toRadians(i[1]), r = b.toRadians(t[0]), n = b.toRadians(t[1]), a = Math.sin(r - e) * Math.cos(n), o = Math.cos(s) * Math.sin(n) - Math.sin(s) * Math.cos(n) * Math.cos(r - e);
  let l = b.toDegrees(Math.atan2(a, o));
  return l = (l + 360) % 360, l;
}
function bi(i, t) {
  let e = Math.atan2(t[0] - i[0], t[1] - i[1]);
  return e = e < 0 ? e + b.TWO_PI : e, e;
}
function oi(i, t) {
  const e = i[0] - t[0], s = i[1] - t[1];
  return e ** 2 + s ** 2;
}
function Pi(i, t) {
  return Math.sqrt(oi(i, t));
}
function Eu(i, t) {
  const e = _.fromElements(i[0], i[1], i[2]), s = _.fromElements(t[0], t[1], t[2]);
  return _.distance(e, s);
}
function Ou(i, t) {
  const e = _.fromElements(i[0], i[1], i[2]), s = _.fromElements(t[0], t[1], t[2]);
  return _.distanceSquared(e, s);
}
function Yn(i, t) {
  return (i % t + t) % t;
}
function ss(i) {
  return [
    b.toDegrees(i.longitude),
    b.toDegrees(i.latitude),
    i.height
  ];
}
function bu(i, t) {
  return ee.fromDegrees(i[0], i[1], i[2], t);
}
function wt(i, t) {
  const e = z.mercatorToWgs84(i);
  return _.fromDegrees(e[0], e[1], e[2], void 0, t ?? new _());
}
function fn(i, t) {
  const e = z.mercatorToWgs84(i);
  return bu(e, t);
}
function I1(i) {
  const t = ee.fromCartesian(i), e = ss(t);
  return z.wgs84ToMercator(e);
}
function Va(i, t) {
  const e = i.length, s = new Array(e);
  for (let r = 0; r < e; r++)
    s[r] = i[r] + (t[r] - i[r]) / 2;
  return s;
}
function L0(i, t) {
  let e;
  i[2] > t[2] ? (e = i.slice(), e[2] = t[2]) : (e = t.slice(), e[2] = i[2]);
  const s = wt(i), r = wt(t), n = wt(e);
  _.subtract(r, s, r), _.subtract(n, s, n), _.normalize(r, r), _.normalize(n, n);
  let a;
  return i[2] > t[2] ? a = b.toDegrees(Math.acos(_.dot(r, n))) - 90 : a = b.toDegrees(Math.acos(_.dot(r, n))), a;
}
function no(i, t) {
  return i[0] * t[1] - i[1] * t[0];
}
function I0(i, t) {
  const e = [i[1][0] - i[0][0], i[1][1] - i[0][1]], s = [t[1][0] - t[0][0], t[1][1] - t[0][1]];
  if (b.equalsEpsilon(no(e, s), 0, b.EPSILON8))
    return;
  const r = [t[0][0] - i[0][0], t[0][1] - i[0][1]], n = no(s, r) / no(s, e);
  return [i[0][0] + n * e[0], i[0][1] + n * e[1]];
}
function T0(i, t) {
  return bc(z.mercatorToWgs84(i), z.mercatorToWgs84(t));
}
let ao = new _(), oo = new _();
function A0(i, t) {
  return ao = wt(i, ao), oo = wt(t, oo), _.distance(ao, oo);
}
bt.prototype.getCoordinates = function() {
  return [this.getCenter(), this.getLastCoordinate()];
};
bt.prototype.setCoordinates = function(t, e) {
  S(t, [[Number]]), S(t.length, 2);
  const s = e || this.getLayout(), r = /XYM?/.test(s) ? Pi : Eu;
  this.setCenterAndRadius(t[0], r(t[0], t[1]), e);
};
Yi.prototype.getCoordinates = function() {
  return this.getGeometriesArray().map((t) => t.getCoordinates());
};
Yi.prototype.setCoordinates = function(t, e) {
  S(t, Array), S(t.length, this.getGeometries().length), this.setGeometries(this.getGeometries().map((s, r) => (s.setCoordinates(t[r], e), s)));
};
const Ph = {
  XY: 1,
  XYM: 2,
  XYZ: 3,
  XYZM: 4
}, D0 = {
  XY: 2,
  XYM: 3,
  XYZ: 3,
  XYZM: 4
};
function N0(i, t) {
  if (!t)
    return i;
  if (t === "XYM" && i !== "XYM" || i === "XYM" && t !== "XYM")
    return "XY";
  const e = Ph[i], s = Ph[t];
  return e < s ? i : t;
}
Yi.prototype.getLayout = function() {
  let t;
  return this.getGeometriesArrayRecursive().forEach((e) => {
    t = N0(e.getLayout(), t);
  }), t ?? "XY";
};
Yi.prototype.getStride = function() {
  const t = this.getLayout();
  return D0[t];
};
Yi.prototype.getFlatCoordinates = function() {
  const t = this.getStride(), e = [];
  return this.getGeometriesArrayRecursive().forEach((s) => {
    const r = s.getStride(), n = s.getFlatCoordinates();
    if (r === t)
      e.push(n);
    else if (r > t) {
      const a = n.length, o = Math.round(a / r), l = new Array(o * t);
      for (let c = 0; c < a; c += r)
        for (let d = 0; d < t; d++) {
          const u = Math.round(c / r * t);
          l[u + d] = n[c + d];
        }
      e.push(l);
    }
  }), [].concat(...e);
};
var R0 = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Pu(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var F0 = function i(t, e) {
  if (t === e) return !0;
  if (t && e && typeof t == "object" && typeof e == "object") {
    if (t.constructor !== e.constructor) return !1;
    var s, r, n;
    if (Array.isArray(t)) {
      if (s = t.length, s != e.length) return !1;
      for (r = s; r-- !== 0; )
        if (!i(t[r], e[r])) return !1;
      return !0;
    }
    if (t.constructor === RegExp) return t.source === e.source && t.flags === e.flags;
    if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === e.valueOf();
    if (t.toString !== Object.prototype.toString) return t.toString() === e.toString();
    if (n = Object.keys(t), s = n.length, s !== Object.keys(e).length) return !1;
    for (r = s; r-- !== 0; )
      if (!Object.prototype.hasOwnProperty.call(e, n[r])) return !1;
    for (r = s; r-- !== 0; ) {
      var a = n[r];
      if (!i(t[a], e[a])) return !1;
    }
    return !0;
  }
  return t !== t && e !== e;
};
const Ke = /* @__PURE__ */ Pu(F0);
function ne(i, t) {
  if (i != null) {
    const e = Number.parseInt(String(i), 10);
    if (e != null && !Number.isNaN(e))
      return e;
  }
  return t;
}
function k(i, t) {
  if (i != null) {
    const e = Number.parseFloat(String(i));
    if (e != null && !Number.isNaN(e))
      return e;
  }
  return t;
}
function ga(i, t, e, s) {
  const r = k(i, t);
  return r < e ? e : r > s ? s : r;
}
function ce(i, t) {
  return i == null ? !!t : typeof i == "boolean" ? i : i === 1 ? !0 : i === 0 ? !1 : typeof i == "string" && (i.toLowerCase() === "true" || i.toLowerCase() === "1") ? !0 : typeof i == "string" && (i.toLowerCase() === "false" || i.toLowerCase() === "0") ? !1 : !!t;
}
function ja(i, t, e) {
  if (i != null) {
    const s = Object.values(t).find((r) => r == i);
    if (s != null)
      return s;
  }
  return e;
}
function Ri(i, t, e) {
  if (i != null) {
    const s = Object.keys(t).find((r) => r == i);
    if (s != null)
      return t[s];
  }
  return e;
}
function G0(i, t, e) {
  return typeof i == "string" && t.includes(i) ? i : e;
}
var qe = [];
for (var lo = 0; lo < 256; ++lo)
  qe.push((lo + 256).toString(16).slice(1));
function k0(i, t = 0) {
  return (qe[i[t + 0]] + qe[i[t + 1]] + qe[i[t + 2]] + qe[i[t + 3]] + "-" + qe[i[t + 4]] + qe[i[t + 5]] + "-" + qe[i[t + 6]] + qe[i[t + 7]] + "-" + qe[i[t + 8]] + qe[i[t + 9]] + "-" + qe[i[t + 10]] + qe[i[t + 11]] + qe[i[t + 12]] + qe[i[t + 13]] + qe[i[t + 14]] + qe[i[t + 15]]).toLowerCase();
}
var An, z0 = new Uint8Array(16);
function H0() {
  if (!An && (An = typeof crypto < "u" && crypto.getRandomValues && crypto.getRandomValues.bind(crypto), !An))
    throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
  return An(z0);
}
var B0 = typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto);
const Lh = {
  randomUUID: B0
};
function Xe(i, t, e) {
  if (Lh.randomUUID && !t && !i)
    return Lh.randomUUID();
  i = i || {};
  var s = i.random || (i.rng || H0)();
  return s[6] = s[6] & 15 | 64, s[8] = s[8] & 63 | 128, k0(s);
}
const Ee = {
  OFF: 1,
  ERROR: 2,
  WARN: 4,
  INFO: 8,
  DEBUG: 16
}, vi = {
  ERROR: 0,
  WARN: 0,
  INFO: 0,
  DEBUG: 0
};
vi.ERROR = Ee.ERROR | Ee.WARN | Ee.INFO | Ee.DEBUG;
vi.WARN = Ee.WARN | Ee.INFO | Ee.DEBUG;
vi.INFO = Ee.INFO | Ee.DEBUG;
vi.DEBUG = Ee.DEBUG;
const nr = {
  useTimestamp: !1,
  logLevel: Ee.INFO
}, gn = /* @__PURE__ */ new Map();
gn.set(Ee.ERROR, "error");
gn.set(Ee.WARN, "warn");
gn.set(Ee.INFO, "info");
gn.set(Ee.DEBUG, "log");
class Lu {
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
  error(t, ...e) {
    nr.logLevel & vi.ERROR && this._log(String(t), Ee.ERROR, e);
  }
  /**
   * Logs a warning message
   * @param {string} msg The message to log.
   * @param {...any} optArgs
   */
  warning(t, ...e) {
    nr.logLevel & vi.WARN && this._log(String(t), Ee.WARN, e);
  }
  /**
   * Deprecate a function. deprecations are stored on the logger
   * @param {string} functionName
   * @param {string=} alternativeFunctionName
   */
  deprecate(t, e) {
    const s = String(t), r = e ? String(e) : null;
    if (!this.deprecations.has(s)) {
      this.deprecations.set(s, r || null);
      let n = `${s} has been deprecated and will be removed`;
      r && (n = `${n}. ${r}`), this.warning(n);
    }
  }
  /**
   * Logs an info message
   * @param {string} msg The message to log.
   * @param {...any} optArgs
   */
  info(t, ...e) {
    nr.logLevel & vi.INFO && this._log(String(t), Ee.INFO, e);
  }
  /**
   * Logs a debug message
   * @param {string} msg The message to log.
   * @param {...any} optArgs
   */
  debug(t, ...e) {
    nr.logLevel & vi.DEBUG && this._log(String(t), Ee.DEBUG, e);
  }
  /**
   * Alias for debug
   * @param {string} msg The message to log.
   * @param {...any} optArgs
   */
  log(t, ...e) {
    nr.logLevel & vi.DEBUG && this._log(String(t), Ee.DEBUG, e);
  }
  /**
   * Logs a message
   * @param {string} msg The message to log.
   * @param {LOG_LEVEL} level
   * @param {Array} optArgs
   * @private
   */
  _log(t, e, s) {
    let r = t;
    this.className && (r = `[${this.className}] ${r}`), console[gn.get(e)](r, ...s), e & Ee.ERROR && (console.group(), console.trace(), console.groupEnd());
  }
}
const Jo = /* @__PURE__ */ new Map();
let ho;
function V0() {
  return ho || (ho = new Lu()), ho;
}
function j0(i) {
  const t = new Lu(i);
  return Jo.set(i, t), t;
}
function he(i) {
  return i ? Jo.has(i) ? Jo.get(i) : j0(i) : V0();
}
const Je = Symbol("moduleId");
var xc;
xc = Je;
class Ut {
  constructor(t) {
    /**
     * unique Name
     */
    h(this, "name");
    h(this, "properties");
    h(this, "isDestroyed");
    h(this, xc);
    this.name = t.name || Xe(), this.properties = t.properties || {}, this.isDestroyed = !1;
  }
  static get className() {
    return "VcsObject";
  }
  get className() {
    return this.constructor.className;
  }
  getLogger() {
    return he(this.className);
  }
  toJSON() {
    const t = {
      type: this.className,
      name: this.name
    };
    return Object.keys(this.properties).length > 0 && (t.properties = JSON.parse(JSON.stringify(this.properties))), t;
  }
  destroy() {
    this.isDestroyed = !0, this.properties = {};
  }
}
class L {
  constructor() {
    h(this, "_listeners", /* @__PURE__ */ new Set());
  }
  /**
   * The number of listeners
   */
  get numberOfListeners() {
    return this._listeners.size;
  }
  /**
   * Adds an event listener. An event listener can only be added once.
   * A listener added multiple times will only be called once.
   * @param  listener
   * @returns  - remove callback. call this function to remove the listener
   */
  addEventListener(t) {
    return this._listeners.add(t), () => {
      this.removeEventListener(t);
    };
  }
  /**
   * Removes the provided listener
   * @param  listener
   * @returns  - whether a listener was removed
   */
  removeEventListener(t) {
    return this._listeners.has(t) ? (this._listeners.delete(t), !0) : !1;
  }
  /**
   * Raise the event, calling all listeners, if a listener is removed in between calling listeners, the listener is not
   * called.
   * @param event
   */
  raiseEvent(t) {
    [...this._listeners].forEach((e) => {
      this._listeners.has(e) && e(t);
    });
  }
  async awaitRaisedEvent(t) {
    const e = [];
    [...this._listeners].forEach((s) => {
      this._listeners.has(s) && e.push(s(t));
    }), await Promise.all(e);
  }
  /**
   * clears all listeners
   */
  destroy() {
    this._listeners.clear();
  }
}
function $0() {
  return he("OverrideClassRegistry");
}
class pi {
  constructor(t) {
    h(this, "_coreClassRegistry");
    h(this, "_classMap", /* @__PURE__ */ new Map());
    h(this, "_classShadows", /* @__PURE__ */ new Map());
    /**
     * Called if a class was replaced. Is passed the className
     */
    h(this, "replaced", new L());
    /**
     * Called if a class was removed. Is passed the className
     */
    h(this, "removed", new L());
    this._coreClassRegistry = t;
  }
  getClassNames() {
    return [
      .../* @__PURE__ */ new Set([
        ...this._classMap.keys(),
        ...this._coreClassRegistry.getClassNames()
      ])
    ];
  }
  /**
   * Register a class for a given module by name. If the class already exists, it will be replaced and replaced called with the classeName.
   */
  registerClass(t, e, s) {
    S(t, String), S(e, String), S(s, Function);
    const r = {
      moduleId: t,
      ctor: s
    }, n = this.hasClass(e);
    this._classMap.has(e) && (this._classShadows.has(e) || this._classShadows.set(e, []), this._classShadows.get(e).push(this._classMap.get(e))), this._classMap.set(e, r), n && this.replaced.raiseEvent(e);
  }
  /**
   * Unregister a previously registered class. You can only unregister classes added to this registry, not the underlying core registry.
   * If when registering this class you have replaced class, it will be re-instated and replaced called.
   * If there is no previously registered class, it will be removed and removed will be called.
   */
  unregisterClass(t, e) {
    if (S(t, String), S(e, String), this._classShadows.has(e)) {
      const s = this._classShadows.get(e), r = s.filter((n) => n.moduleId !== t);
      r.length === 0 ? this._classShadows.delete(e) : r.length !== s.length && this._classShadows.set(e, r);
    }
    this._classMap.has(e) && this._classMap.get(e).moduleId === t && (this._classMap.delete(e), this._classShadows.has(e) ? (this._classMap.set(e, this._classShadows.get(e).pop()), this._classShadows.get(e).length === 0 && this._classShadows.delete(e), this.replaced.raiseEvent(e)) : this._coreClassRegistry.hasClass(e) ? this.replaced.raiseEvent(e) : this.removed.raiseEvent(e));
  }
  /**
   * Gets the constructor for a registered class or undefined, if no such class was registerd
   */
  getClass(t) {
    return S(t, String), this._classMap.has(t) ? this._classMap.get(t).ctor : this._coreClassRegistry.getClass(t);
  }
  hasClass(t) {
    return S(t, String), this._classMap.has(t) || this._coreClassRegistry.hasClass(t);
  }
  /**
   * Create an object of the given className. The constructor is passed args.
   */
  create(t, ...e) {
    S(t, String);
    const s = this.getClass(t);
    if (!s) {
      $0().error(`could not find constructor ${t}`);
      return;
    }
    return new s(...e);
  }
  /**
   * A convenience API to pass in a serialized VcsObject directly. It calls create using options.type as the className.
   * Will throw an error if options.type is not a string or options is not an Object.
   * Passes options and args to the constructor in that order.
   */
  createFromTypeOptions(t, ...e) {
    return S(t, { type: String }), this.create(t.type, t, ...e);
  }
  /**
   * Removes all classes registered from within a certain module. Will re-instate classes overwritten by the module
   * and call the appropriate events, outlined in unregisterClass.
   */
  removeModule(t) {
    S(t, String), this._classMap.forEach((e, s) => {
      this.unregisterClass(t, s);
    });
  }
  /**
   * Destroys the override class registry
   */
  destroy() {
    this._coreClassRegistry = void 0, this._classMap.clear(), this._classShadows.clear(), this.replaced.destroy(), this.removed.destroy();
  }
}
function gr() {
  return he("ClassRegistry");
}
class Qi {
  constructor() {
    h(this, "_classMap");
    this._classMap = /* @__PURE__ */ new Map();
  }
  getClassNames() {
    return [...this._classMap.keys()];
  }
  /**
   * Register a class by its class name.
   * @param  className
   * @param  ctor
   */
  registerClass(t, e) {
    if (S(t, String), S(e, Function), this._classMap.has(t))
      throw new Error("a constructor with this className has already been registered");
    this._classMap.set(t, e);
  }
  /**
   * Gets the constructor for a registered class or undefined, if no such class was registerd
   */
  getClass(t) {
    if (S(t, String), this._classMap.has(t))
      return this._classMap.get(t);
  }
  hasClass(t) {
    return S(t, String), this._classMap.has(t);
  }
  create(t, ...e) {
    S(t, String);
    const s = this.getClass(t);
    if (!s) {
      gr().error(`could not find constructor ${t}`);
      return;
    }
    return new s(...e);
  }
  createFromTypeOptions(t, ...e) {
    return S(t, { type: String }), this.create(t.type, t, ...e);
  }
}
const ke = new Qi(), Js = new Qi(), Ll = new Qi(), Ks = new Qi(), mn = new Qi(), Iu = new Qi();
function ei(i, t, ...e) {
  if (!ws(i, je(Qi, pi)))
    return gr().error(`ObjectCreation failed: no class registry provided for ${String(t.type)}`), null;
  if (!(t != null && t.type))
    return gr().warning("ObjectCreation failed: could not find type in options"), null;
  let s;
  try {
    s = i.createFromTypeOptions(t, ...e);
  } catch (r) {
    gr().warning(`Error: ${String(r)}`);
  }
  return s || (gr().warning("ObjectCreation failed: could not create new Object"), null);
}
class li extends Ut {
  /**
   * @param  options
   */
  constructor(e) {
    super(e);
    h(this, "supportedLayers", []);
    /**
     * The 3D representation of this style
     */
    h(this, "cesiumStyle", new ea({ show: !0 }));
    /**
     * Fired on style updates
     */
    h(this, "styleChanged", new L());
    h(this, "colorBlendMode");
    // eslint-disable-next-line class-methods-use-this
    h(this, "_style", () => {
    });
    this.colorBlendMode = ja(e.colorBlendMode, jn, jn.HIGHLIGHT);
  }
  static get className() {
    return "StyleItem";
  }
  /**
   * The 2D representation of this style
   */
  get style() {
    return this._style;
  }
  set style(e) {
    this._style = e;
  }
  /**
   * @param  className
   * @todo redundant, remove
   */
  isSupported(e) {
    return this.supportedLayers.length === 0 || this.supportedLayers.indexOf(e) > -1;
  }
  toJSON() {
    const e = super.toJSON();
    return this.colorBlendMode !== jn.HIGHLIGHT && (e.colorBlendMode = this.colorBlendMode), e;
  }
  /**
   * Clones this style. Does not pass the name property.
   * @param {StyleItem=} _result
   * @returns {StyleItem}
   */
  clone(e) {
    return this;
  }
  /**
   * @param  styleItem
   */
  assign(e) {
    return this.properties = JSON.parse(JSON.stringify(e.properties)), this;
  }
  /**
   * Tests if two styleItems are equivalent. Does not match the name property (e.g. identifier)
   * @param  styleItem
   */
  equals(e) {
    if (this !== e) {
      const s = this.toJSON();
      delete s.name;
      const r = e.toJSON();
      return delete r.name, Ke(s, r);
    }
    return !0;
  }
  _styleChanged() {
    this.styleChanged.raiseEvent();
  }
  destroy() {
    this.cesiumStyle = new ea(), this.styleChanged.destroy(), super.destroy();
  }
}
mn.registerClass(li.className, li);
function gi(i) {
  const { location: t } = window, e = new URL(i, `${t.protocol}//${t.host}${t.pathname}`);
  return e.host ? e.protocol === t.protocol && e.host === t.host : !0;
}
function Il() {
  return he("StyleHelpers");
}
var ma;
(function(i) {
  i[i.NWSE = 1] = "NWSE", i[i.SWNE = 2] = "SWNE", i[i.DIAGONALCROSS = 3] = "DIAGONALCROSS", i[i.NS = 4] = "NS", i[i.WE = 5] = "WE", i[i.CROSS = 6] = "CROSS";
})(ma || (ma = {}));
function q0(i, t) {
  let e = i.substring(1);
  return e.length === 3 && (e = e.replace(/([\w\d])/g, "$1$1")), [
    parseInt(e.substring(0, 2), 16),
    parseInt(e.substring(2, 4), 16),
    parseInt(e.substring(4, 6), 16),
    t ?? 1
  ];
}
function Fi(i) {
  const t = i.toBytes();
  return t[3] /= 255, t;
}
function U0(i, t) {
  return U.fromBytes(i[0], i[1], i[2], (i[3] || 1) * 255, t);
}
function We(i, t) {
  if (Array.isArray(i))
    return i.length === 3 && i.push(1), i;
  if (typeof i == "string") {
    if (/^#/.test(i))
      return q0(i);
    if (/^rgba?\((\d+(,\s?)?){3}((0|1)(\.\d+)?)?\)/.test(i)) {
      const e = i.replace(/^rgba?\(([\s\S]+?)\)/, "$1").replace(/\s/, "").split(",").map((s) => Number(s));
      return e.length === 3 && e.push(1), e;
    }
  }
  if (i instanceof CanvasPattern)
    return [255, 255, 255, 0.4];
  if (t)
    return t;
  throw new Error(`Cannot parse color ${String(i)}`);
}
function ri(i, t) {
  const e = We(i, t);
  return U.fromBytes(e[0], e[1], e[2], e[3] * 255);
}
function mt(i) {
  return `rgba(${We(i).join(",")})`;
}
function W0(i, t) {
  const e = sf, s = t || document.createElement("canvas");
  (!t || !s.width) && (s.width = (i.pattern.size || 10) * e, s.height = (i.pattern.size || 10) * e);
  const r = s.getContext("2d");
  if (!r)
    return null;
  const n = s.width;
  r.fillStyle = mt(i.color), r.fillRect(0, 0, n, n);
  function a(o, l) {
    r.strokeStyle = mt(i.pattern.color), r.lineWidth = i.pattern.width, r.lineCap = "square", r.beginPath(), r.moveTo(o[0], o[1]), r.lineTo(l[0], l[1]), r.stroke();
  }
  switch (i.pattern.type) {
    case 1:
      a([n / 2, n], [n, n / 2]), a([0, n / 2], [n / 2, 0]);
      break;
    case 2:
      a([n / 2, n], [0, n / 2]), a([n, n / 2], [n / 2, 0]);
      break;
    case 3:
      a([n / 2, n], [n, n / 2]), a([0, n / 2], [n / 2, 0]), a([n / 2, n], [0, n / 2]), a([n, n / 2], [n / 2, 0]);
      break;
    case 4:
      a([n / 2, 0], [n / 2, n]);
      break;
    case 5:
      a([0, n / 2], [n, n / 2]);
      break;
    case 6:
      a([n / 2, 0], [n / 2, n]), a([0, n / 2], [n, n / 2]);
      break;
    default:
      return null;
  }
  return r.createPattern(s, "repeat");
}
function Ih(i) {
  function t(e) {
    const s = e.toString(16);
    return s.length === 1 ? `0${s}` : s;
  }
  return i.slice(0, 3).reduce((e, s) => `${e}${t(s)}`, "#");
}
function T1(i) {
  return /^#[0-9a-f]{6}$/.test(i);
}
function A1(i) {
  if (typeof i != "string")
    return i;
  let t = null, e = null, s = "normal", r = "normal", n = "normal", a = "normal";
  if (i.split(/\s+/).forEach((o) => {
    switch (o) {
      case "normal":
        break;
      case "italic":
      case "oblique":
        s = o;
        break;
      case "small-caps":
        n = o;
        break;
      case "bold":
      case "bolder":
      case "lighter":
      case "100":
      case "200":
      case "300":
      case "400":
      case "500":
      case "600":
      case "700":
      case "800":
      case "900":
        r = o;
        break;
      default:
        if (!e) {
          const l = o.split("/");
          e = l[0], l.length > 1 && (a = l[1]);
          break;
        }
        t ? t = `${t} ${o}` : t = o;
        break;
    }
  }), !(t && e))
    throw new Error(`Failed to parse font: ${i}`);
  return {
    fontStyle: s,
    fontVariant: n,
    fontWeight: r,
    fontSize: e,
    lineHeight: a,
    fontFamily: t
  };
}
function Y0(i) {
  const t = [
    "fontStyle",
    "fontVariant",
    "fontWeight",
    "fontSize",
    "fontFamily"
  ];
  let e = null;
  return Object.entries(i).filter((s) => s[1] !== "normal" && s[0] !== "lineWeight").sort((s, r) => {
    const n = t.indexOf(s[0]), a = t.indexOf(r[0]);
    return n < a ? -1 : n > a ? 1 : 0;
  }).forEach((s) => {
    e ? e = `${e} ${s[1]}` : e = s[1];
  }), e || "";
}
function D1(i, t, e, s) {
  const r = s || [0, 0], n = i.getImageData(r[0], r[1], e[0], e[1]), { data: a } = n, [o, l, c] = t, d = a.length;
  for (let u = 0; u < d; u += 4)
    a[u] = o, a[u + 1] = l, a[u + 2] = c;
  i.putImageData(n, r[0], r[1]);
}
function pa(i) {
  let t = i.getColor();
  try {
    t = We(t).slice();
  } catch (e) {
    Il().warning(e.message);
  }
  return { color: t };
}
function Tu(i) {
  return new et(i);
}
function Tl(i) {
  return new Be(i);
}
function Br(i) {
  let t = i.getColor();
  if (t)
    try {
      t = We(t).slice();
    } catch (r) {
      Il().warning(r.message);
    }
  const e = {
    color: t
  };
  i.getWidth() != null && (e.width = i.getWidth());
  const s = i.getLineDash();
  return s && (e.lineDash = s), e;
}
function Au(i) {
  return {
    font: i.getFont(),
    fill: i.getFill() ? pa(i.getFill()) : void 0,
    stroke: i.getStroke() ? Br(i.getStroke()) : void 0,
    textBaseline: i.getTextBaseline(),
    offsetY: i.getOffsetY(),
    offsetX: i.getOffsetX(),
    text: i.getText()
  };
}
function Du(i) {
  const t = { ...i };
  return t.fill && !(t.fill instanceof et) && (t.fill = new et(t.fill)), t.stroke && !(t.stroke instanceof Be) && (t.stroke = new Be(t.stroke)), t.font && typeof t.font != "string" && (t.font = Y0(t.font)), new on(t);
}
function Nu(i) {
  if (i instanceof ni) {
    const t = {
      scale: i.getScale()
    };
    try {
      const e = i.getColor() ? We(i.getColor()) : void 0;
      e && (t.color = e);
    } catch (e) {
      Il().warning(e.message);
    }
    if (i.getSrc() && (t.src = i.getSrc()), i.getOpacity() != null && (t.opacity = i.getOpacity()), i.getAnchor() && i.getSize()) {
      const e = i.getAnchor()[0] / i.getSize()[0], s = i.getAnchor()[1] / i.getSize()[1];
      t.anchor = [e, s];
    }
    return t;
  } else if (i instanceof Vi) {
    const t = {
      scale: i.getScale()
    };
    return i.getFill() && (t.fill = pa(i.getFill())), i.getRadius() != null && (t.radius = i.getRadius()), i.getStroke() && (t.stroke = Br(i.getStroke())), t;
  } else if (i instanceof Us) {
    const t = {
      scale: i.getScale()
    };
    return i.getFill() && (t.fill = pa(i.getFill())), i.getPoints() && (t.points = i.getPoints()), i.getAngle() && (t.angle = i.getAngle()), i.getRotation() && (t.rotation = i.getRotation()), i.getRadius() != null && (t.radius = i.getRadius()), i.getRadius2() != null && (t.radius2 = i.getRadius2()), i.getStroke() && (t.stroke = Br(i.getStroke())), t;
  }
  throw new Error("no Subclass of ImageStyle found");
}
function X0(i) {
  if (i.radius) {
    const t = i.fill ? Tu(i.fill) : void 0, e = i.stroke ? Tl(i.stroke) : void 0;
    return i.points ? new Us({
      fill: t,
      stroke: e,
      points: i.points,
      radius: i.radius,
      radius2: i.radius2,
      scale: i.scale,
      angle: i.angle,
      rotation: i.rotation
    }) : new Vi({
      fill: t,
      stroke: e,
      radius: i.radius,
      scale: i.scale
    });
  } else {
    const t = {
      src: i.src,
      scale: i.scale,
      opacity: i.opacity,
      color: i.color,
      anchor: i.anchor
    };
    return i.src && (fi.contains(i.src) ? t.crossOrigin = "use-credentials" : gi(i.src) || (t.crossOrigin = "anonymous")), new ni(t);
  }
}
function N1(i) {
  return new K({
    stroke: i.stroke ? Tl(i.stroke) : void 0,
    fill: i.fill ? Tu(i.fill) : void 0,
    image: i.image ? X0(i.image) : void 0,
    text: i.text ? Du(i.text) : void 0
  });
}
function R1(i) {
  return {
    fill: i.getFill() ? pa(i.getFill()) : void 0,
    stroke: i.getStroke() ? Br(i.getStroke()) : void 0,
    image: i.getImage() ? Nu(i.getImage()) : void 0,
    text: i.getText() ? Au(i.getText()) : void 0
  };
}
function F1(i) {
  const t = {
    font: i.getFont(),
    textShadow: void 0,
    color: void 0
  };
  if (i.getStroke()) {
    let e = i.getStroke().getWidth();
    e = e > 1 ? 1 : e;
    const s = Ih(We(i.getStroke().getColor()));
    t.textShadow = `-${e}px ${e}px 0 ${s},${e}px ${e}px 0 ${s},${e}px -${e}px 0 ${s},-${e}px -${e}px 0 ${s}`;
  }
  return i.getFill() && (t.color = Ih(We(i.getFill().getColor()))), t;
}
const Z0 = new K({}), G1 = [0, 0, 0, 0], Xn = [255, 255, 255, 1], ya = [0, 0, 0, 1];
function Ru() {
  return {
    image: {
      fill: {
        color: [255, 255, 255, 0.4]
      },
      stroke: {
        color: ya,
        width: 1
      },
      radius: 5
    },
    stroke: {
      color: [51, 153, 204, 1],
      width: 1.25
    },
    fill: {
      color: [255, 255, 255, 0.4]
    },
    text: {
      font: "bold 18px sans-serif",
      textBaseline: "bottom",
      offsetY: -15,
      offsetX: 0
    }
  };
}
var Ec;
const J0 = {
  olcs_color: mt(Xn),
  olcs_scale: "1.0",
  olcs_outlineWidth: "0.0",
  olcs_outlineColor: mt(ya),
  olcs_pointSize: "8.0",
  olcs_image: String(null),
  olcs_font: `'${(Ec = Ru().text) == null ? void 0 : Ec.font}'`,
  olcs_fontColor: mt(ya),
  olcs_fontOutlineWidth: "1.0",
  olcs_fontOutlineColor: mt(Xn),
  olcs_labelText: String(null),
  olcs_anchorLineColor: mt(Xn)
};
function zt(i, t) {
  const e = `Boolean(\${${i}})===true`, s = t ? `color(\${${i}})` : `\${${i}}`;
  return [
    [e, s],
    ["true", J0[i]]
  ];
}
const k1 = (
  // eslint-disable-next-line no-template-curly-in-string
  "${attributes} !== undefined && ${attributes} !== null && ${attributes.olcs_extrudedHeight} !== undefined && ${attributes.olcs_extrudedHeight}!==null"
);
function Fu(i) {
  return i.fill && !(i.fill instanceof et) && (i.fill = new et(i.fill)), i.stroke && !(i.stroke instanceof Be) && (i.stroke = new Be(i.stroke)), i.points ? new Us(i) : new Vi(i);
}
class K0 {
  constructor() {
    h(this, "shapes", []);
  }
  addImage(t) {
    const s = Fu({ ...t }).getImage(1);
    t.src = s.toDataURL(), this.shapes.push(t);
  }
}
const Q0 = new K0(), Th = {
  fill: new et({ color: [255, 255, 255, 1] }),
  stroke: new Be({ color: [0, 0, 0, 1], width: 1 }),
  radius: 16
};
[
  null,
  { points: 3 },
  { points: 3, angle: Math.PI },
  { points: 4, angle: Math.PI / 4 },
  { points: 6 }
].forEach((i) => {
  const t = i ? Object.assign(i, Th) : Th;
  Q0.addImage(t);
});
class pn extends et {
  static fromFill(t) {
    return new pn({ color: t.getColor() });
  }
  toFill(t) {
    const e = t ?? new et();
    return e.setColor(this.getColor()), e;
  }
}
var _a;
(function(i) {
  i[i.POLYGON = 1] = "POLYGON", i[i.POLYLINE = 2] = "POLYLINE", i[i.POINT = 3] = "POINT";
})(_a || (_a = {}));
const yt = Symbol("VcsVectorStyleItem");
class ge extends li {
  constructor(e) {
    super(e);
    h(this, "exclude");
    h(this, "_fillOptions");
    h(this, "_fill");
    h(this, "_stroke");
    h(this, "_text");
    h(this, "_label");
    h(this, "_cesiumColor");
    h(this, "_image");
    if (this.validateOptions(e), this.exclude = {
      fill: e.fill === !1,
      stroke: e.stroke === !1,
      image: e.image === !1
    }, this._fillOptions = null, this._fill = void 0, this._stroke = e.stroke ? Tl(e.stroke) : void 0, this._text = void 0, e.text && (this._text = Du(e.text)), this._label = e.label, this.label = this._label, this._cesiumColor = new U(), this._image = void 0, e.image)
      if (e.image.radius)
        this._image = Fu({ ...e.image });
      else {
        const s = { ...e.image };
        s.src && (fi.contains(s.src) ? s.crossOrigin = "use-credentials" : gi(s.src) || (s.crossOrigin = "anonymous")), this._image = new ni(s);
      }
    this._style = new K({
      image: this._image,
      stroke: this._stroke,
      text: this._text
    }), e.fill ? (this._fillOptions = structuredClone(e.fill), this._setFill()) : this.updateCesiumStyle();
  }
  static get className() {
    return "VectorStyleItem";
  }
  validateOptions(e) {
    var n, a;
    const s = (o) => {
      try {
        o.color = We(o.color), S(o.color, [Number]), S(o.color.length, je(3, 4));
      } catch (l) {
        this.getLogger().error(l.message), o.color = [255, 255, 255, 0.4];
      }
    }, r = (o) => {
      s(o), o.width || (this.getLogger().error("missing width for stroke, setting to 1.5"), o.width = 1.5);
    };
    e.fill && (s(e.fill), e.fill.pattern && (r(e.fill.pattern), e.fill.pattern.type && Object.values(ma).includes(e.fill.pattern.type) || (this.getLogger().error(`Cannot find pattern ${e.fill.pattern.type}`), e.fill.pattern.type = ma.NWSE))), e.stroke && r(e.stroke), e.image && (e.image.icon ? e.image = e.image.icon : e.image.circle && (e.image = e.image.circle), e.image.src || e.image.radius || (this.getLogger().error("missing source or label in style, setting default circle"), e.image = {
      fill: {
        color: "rgba(255,255,255,0.4)"
      },
      stroke: {
        color: "#3399CC",
        width: 1
      },
      radius: 5
    }), e.image.radius && (e.image.radius = Number(e.image.radius), Number.isFinite(e.image.radius) || (this.getLogger().error("radius must be a number"), e.image.radius = 5), (n = e.image.fill) != null && n.color && s(e.image.fill), (a = e.image.stroke) != null && a.color && r(e.image.stroke)));
  }
  /**
   * the current fill color, not the pattern
   */
  get fillColor() {
    return this._fillOptions ? this._fillOptions.color : void 0;
  }
  set fillColor(e) {
    this.exclude.fill = !1, this._style instanceof K ? e ? (this._fillOptions ? this._fillOptions.color = We(e) : this._fillOptions = { color: We(e) }, this._setFill()) : (this._fillOptions = null, this._fill = void 0, this._style.setFill(this._fill), this.updateCesiumStyleColor(!0)) : this.getLogger().info("trying to set fill on a style function");
  }
  /**
   * the current fill color as a cesium color
   */
  get cesiumFillColor() {
    const e = this.fillColor ? this.fillColor.slice() : null;
    return e ? U0(e, this._cesiumColor) : U.RED.clone(this._cesiumColor);
  }
  get pattern() {
    return this._fillOptions && this._fillOptions.pattern ? this._fillOptions.pattern : void 0;
  }
  set pattern(e) {
    if (!this._fillOptions) {
      this.getLogger().error("Missing fill color");
      return;
    }
    e ? (S(e, ie(Fg({
      color: je(String, [Number]),
      width: Number,
      type: Number,
      size: ie(Number)
    }))), this._fillOptions.pattern = e) : this._fillOptions.pattern = void 0, this._setFill();
  }
  get stroke() {
    return this._stroke;
  }
  set stroke(e) {
    this.exclude.stroke = !1, this._style instanceof K ? (S(e, ie(Be)), this._style.setStroke(e), this._stroke = e, this.updateCesiumStyleColor(!0)) : this.getLogger().info("trying to set stroke on a style function");
  }
  get label() {
    return this._label;
  }
  set label(e) {
    S(e, ie(String)), e ? this._label = e : this._label = void 0, this._text && this._text.setText(e);
  }
  get text() {
    return this._text;
  }
  set text(e) {
    var s, r;
    this._style instanceof K ? (S(e, ie(on)), this._text = e, (r = (s = this._text) == null ? void 0 : s.setText) == null || r.call(s, this._label), this._style.setText(this._text)) : this.getLogger().info("trying to set text on a style function");
  }
  get image() {
    return this._image;
  }
  set image(e) {
    this.exclude.image = !1, this._style instanceof K ? (S(e, ie(Pc)), this._image = e, this._style.setImage(this._image), this.updateCesiumStyle()) : this.getLogger().info("trying to set text on a style function");
  }
  get style() {
    return this._style;
  }
  set style(e) {
    S(e, ie(je(K, Function))), e instanceof K ? (this._stroke = e.getStroke() ?? void 0, this._fill = e.getFill() ?? void 0, this._text = e.getText() ?? void 0, this._image = e.getImage() ?? void 0) : (this._stroke = void 0, this._fill = void 0, this._text = void 0, this._image = void 0), this._style = e, this._fill && this._fill.getColor() && (this._fillOptions = {
      color: We(this._fill.getColor())
    }), this._text && this._text.setText(this._label), this.updateCesiumStyle();
  }
  _setFill() {
    var e, s, r, n;
    if (this._style instanceof K) {
      const a = (e = this._fillOptions) != null && e.pattern ? W0(this._fillOptions) : (s = this._fillOptions) == null ? void 0 : s.color;
      if (!a)
        return;
      this._fill ? this._fill.setColor(a) : (this._fill = ((r = this._fillOptions) == null ? void 0 : r.type) === "modelFill" ? new pn({ color: a }) : new et({ color: a }), this._style.setFill(this._fill)), (n = this._fillOptions) != null && n.pattern && (this._fill.fallBackColor = this._fillOptions.color), this.updateCesiumStyle();
    }
  }
  updateCesiumStyle() {
    this.updateCesiumStyleColor(!0), this.updateCesiumStyleImage(!0), this.updateCesiumStyleText(!0), this._styleChanged();
  }
  updateCesiumStyleColor(e) {
    const s = zt("olcs_color", !0);
    this.stroke && this.stroke.getColor() && s.splice(1, 0, [
      `\${olcs_geometryType}===${_a.POLYLINE}`,
      mt(this.stroke.getColor())
    ]), this._image instanceof Vi && this._image.getFill() && s.splice(1, 0, [
      `\${olcs_geometryType}===${_a.POINT}`,
      mt(this._image.getFill().getColor())
    ]), this.fillColor && s.splice(-1, 1, ["true", mt(this.fillColor)]), this.cesiumStyle.color = { conditions: s }, e || this._styleChanged();
  }
  updateCesiumStyleImage(e) {
    var l;
    const s = zt("olcs_scale"), r = zt("olcs_outlineWidth"), n = zt("olcs_outlineColor", !0), a = zt("olcs_pointSize"), o = zt("olcs_image");
    if (this._image)
      if (this._image.getScale() != null && s.splice(1, 1, [
        "true",
        `${String(this._image.getScale())}`
      ]), this._image instanceof Vi) {
        const c = this._image.getStroke();
        let d = this._image.getRadius() * 2;
        if (c) {
          (l = this._image.getStroke()) != null && l.getColor() && n.splice(1, 1, [
            "true",
            mt(this._image.getStroke().getColor())
          ]);
          const u = this._image.getStroke().getWidth();
          r.splice(1, 1, ["true", `${u}`]), d -= u;
        }
        a.splice(1, 1, ["true", `${d}`]);
      } else if (this._image instanceof Us) {
        const c = this._image.getImage(1).toDataURL();
        o.splice(1, 1, ["true", `"${c}"`]);
      } else this._image instanceof ni && o.splice(1, 1, [
        "true",
        `"${String(this._image.getSrc())}"`
      ]);
    this.cesiumStyle.scale = { conditions: s }, this.cesiumStyle.pointOutlineWidth = {
      // @ts-ignore
      conditions: r
    }, this.cesiumStyle.pointOutlineColor = {
      // @ts-ignore
      conditions: n
    }, this.cesiumStyle.pointSize = { conditions: a }, this.cesiumStyle.image = { conditions: o }, this.cesiumStyle.verticalOrigin = "1", this.cesiumStyle.horizontalOrigin = "0", e || this._styleChanged();
  }
  updateCesiumStyleText(e) {
    var c, d;
    const s = zt("olcs_font"), r = zt("olcs_labelText"), n = zt("olcs_fontColor", !0), a = zt("olcs_fontOutlineWidth"), o = zt("olcs_fontOutlineColor", !0);
    this._text && (this._text.getFont() && s.splice(1, 1, [
      "true",
      `'${String(this._text.getFont())}'`
    ]), this._text.getText() && r.splice(1, 1, [
      "true",
      `'${String(this._text.getText())}'`
    ]), (c = this._text.getFill()) != null && c.getColor() && n.splice(1, 1, [
      "true",
      mt(this._text.getFill().getColor())
    ]), (d = this._text.getStroke()) != null && d.getColor() && (o.splice(1, 1, [
      "true",
      mt(this._text.getStroke().getColor())
    ]), a.splice(1, 1, [
      "true",
      `${this._text.getStroke().getWidth() || 1.25}`
    ]))), this.cesiumStyle.font = { conditions: s }, this.cesiumStyle.labelText = { conditions: r }, this.cesiumStyle.labelColor = { conditions: n }, this.cesiumStyle.labelOutlineWidth = {
      // @ts-ignore
      conditions: a
    }, this.cesiumStyle.labelOutlineColor = {
      // @ts-ignore
      conditions: o
    }, this.cesiumStyle.labelStyle = "Boolean(${olcs_fontOutlineWidth}) === true ? 2 : 0", this.cesiumStyle.labelHorizontalOrigin = "0";
    let l = Lt.CENTER;
    if (this._text)
      switch (this._text.getTextBaseline()) {
        case "top":
          l = Lt.TOP;
          break;
        case "middle":
          l = Lt.CENTER;
          break;
        case "bottom":
          l = Lt.BOTTOM;
          break;
        case "alphabetic":
          l = Lt.TOP;
          break;
        case "hanging":
          l = Lt.BOTTOM;
          break;
      }
    this.cesiumStyle.labelVerticalOrigin = l, e || this._styleChanged();
  }
  clone(e) {
    if (e)
      return e.style = this._style instanceof K ? this._style.clone() : this._style, this._fillOptions && this._fillOptions.color && (e.fillColor = this._fillOptions.color.slice(), this._fillOptions.pattern && (e.pattern = { ...this._fillOptions.pattern })), Object.keys(this.exclude).forEach((r) => {
        this.exclude[r] && e.unset(r);
      }), e;
    const s = this.toJSON();
    return delete s.name, new ge(s);
  }
  assign(e) {
    return super.assign(e), e.fillColor && (this.fillColor = e.fillColor.slice()), e.pattern ? this.pattern = { ...e.pattern } : this.pattern = void 0, e.stroke && (this.stroke = e.stroke.clone()), e.image && (this.image = e.image.clone()), e.text && (this.text = e.text.clone()), e.label && (this.label = e.label), Object.keys(e.exclude).forEach((s) => {
      e.exclude[s] && this.unset(s);
    }), this;
  }
  toJSON() {
    const e = super.toJSON();
    this._fillOptions ? (e.fill = {
      color: We(this._fillOptions.color).slice()
    }, this._fillOptions.pattern && (e.fill.pattern = { ...this._fillOptions.pattern })) : this.exclude.fill && (e.fill = !1), this._stroke ? e.stroke = Br(this._stroke) : this.exclude.stroke && (e.stroke = !1), this._text && (e.text = Au(this._text)), this._label && (e.label = this._label);
    const s = this._image ? Nu(this._image) : void 0;
    return s ? e.image = s : this.exclude.image && (e.image = !1), e;
  }
  getOptionsForFeature(e) {
    var l, c;
    const s = (l = e.getGeometry()) == null ? void 0 : l.getType(), r = !!e.get("olcs_extrudedHeight"), n = /* @__PURE__ */ new Set();
    s === "Point" || s === "MultiPoint" ? (((c = e[yt]) == null ? void 0 : c.label) != null && (n.add("text"), n.add("label")), n.add("image"), r && n.add("stroke")) : s === "LineString" || s === "MultiLineString" ? (n.add("stroke"), r && n.add("fill")) : s === "Polygon" || s === "MultiPolygon" || s === "Circle" ? (n.add("stroke"), n.add("fill")) : s === "GeometryCollection" && (n.add("stroke"), n.add("fill"), n.add("image"), n.add("text"));
    const a = this.toJSON(), o = {};
    return n.forEach((d) => {
      o[d] = a[d];
    }), o;
  }
  /**
   * Exclude a section from this style. Excluded section are not returned and cannot be assigned via .assign.
   * Setting the section over a property will remove it from the excluded sections.
   * @param  section - one of fill, stroke, image
   */
  unset(e) {
    S(e, je(...Object.keys(this.exclude))), e === "fill" ? this.fillColor = void 0 : this[e] = void 0, this.exclude[e] = !0;
  }
  destroy() {
    this._image = void 0, this._stroke = void 0, this._fill = void 0, this._label = void 0, this._text = void 0, this._style = () => {
    }, super.destroy();
  }
}
const gs = new ge(Ru());
mn.registerClass(ge.className, ge);
function ev(i) {
  var e;
  const t = i.toBytes();
  return t[3] /= 255, new ge({
    fill: { color: t },
    stroke: {
      color: t,
      width: (e = gs.stroke) == null ? void 0 : e.getWidth()
    }
  });
}
const Mi = Symbol("originalStyle"), Ie = Symbol("highlighted"), Ct = Symbol("hidden"), Mt = Symbol("globalHidden");
var fe;
(function(i) {
  i[i.HIGHLIGHT = 1] = "HIGHLIGHT", i[i.UNHIGHLIGHT = 2] = "UNHIGHLIGHT", i[i.HIDE = 3] = "HIDE", i[i.SHOW = 4] = "SHOW";
})(fe || (fe = {}));
function yn(i) {
  return i && i.content && !i.content.isDestroyed() && !i.content.batchTable.isDestroyed();
}
function Vr(i) {
  (i instanceof Xi || i instanceof Zi) && yn(i) || i instanceof Ji ? i.show = !1 : i instanceof ue && i.changed();
}
function va(i) {
  Reflect.has(i, Mi) || ((i instanceof Xi || i instanceof Zi) && yn(i) ? i[Mi] = i.color.clone() : i instanceof ue && (i[Mi] = i.getStyle()));
}
function Gu(i) {
  if (!(i[Mt] || i[Ct] || i[Ie])) {
    const t = i[Mi];
    t && (i instanceof Xi || i instanceof Zi) && yn(i) ? i.color = t : i instanceof ue && i.changed(), delete i[Mi];
  }
}
function jr(i) {
  if (!(i[Mt] || i[Ct])) {
    const t = i[Ie];
    (i instanceof Xi || i instanceof Zi) && yn(i) && t ? i.color = t.cesiumFillColor : i instanceof ue && i.changed();
  }
}
function Al(i) {
  delete i[Mi], va(i), i[Ct] || i[Mt] ? Vr(i) : i[Ie] && jr(i);
}
function tv(i) {
  delete i[Ie], Gu(i);
}
function ku(i, t) {
  delete i[t], i[Ct] || i[Mt] || (((i instanceof Xi || i instanceof Zi) && yn(i) || i instanceof Ji) && (i.show = !0), i[Ie] ? jr(i) : Gu(i));
}
function iv(i, t) {
  function e({ action: n, ids: a }) {
    if (n === fe.HIGHLIGHT) {
      const o = {};
      a.forEach((l) => {
        o[l] = i.highlightedObjects[l].style;
      }), t.highlight(o);
    } else n === fe.UNHIGHLIGHT ? t.unHighlight(a) : n === fe.HIDE ? t.hideObjects(a) : n === fe.SHOW && t.showObjects(a);
  }
  const s = Object.keys(i.highlightedObjects);
  s.length > 0 && e({ action: fe.HIGHLIGHT, ids: s });
  const r = Object.keys(i.hiddenObjects);
  return r.length > 0 && e({ action: fe.HIDE, ids: r }), i.changed.addEventListener(e);
}
class $a {
  constructor() {
    h(this, "hiddenObjects", {});
    h(this, "highlightedObjects", {});
    h(this, "lastUpdated", Date.now());
    /**
     * An event raised when the hidden or highlighted ids change. Is called with
     * {@link FeatureVisibilityEvent} as its only argument
     */
    h(this, "changed", new L());
  }
  /**
   * highlights a number of features by ID (import("@vcmap-cesium/engine").Cesium3DTileFeature|ol/Feature) with the given color.
   */
  highlight(t) {
    const e = [];
    Object.entries(t).forEach(([s, r]) => {
      var a;
      let n;
      if (r instanceof U)
        n = ev(r);
      else if (r instanceof K) {
        n = new ge({});
        const o = (a = r.getText()) == null ? void 0 : a.getText();
        o && !Array.isArray(o) && (n.label = String(o)), n.style = r;
      } else ws(r, Function) ? (n = new ge({}), n.style = r) : n = r;
      this.highlightedObjects[s] ? this.highlightedObjects[s].style !== n && (this.highlightedObjects[s].style = n, this.highlightedObjects[s].features.forEach((o, l) => {
        l[Ie] = n, jr(l);
      })) : (this.highlightedObjects[s] = {
        style: n,
        features: /* @__PURE__ */ new Set()
      }, e.push(s));
    }), e.length > 0 && (this.lastUpdated = Date.now(), this.changed.raiseEvent({
      action: fe.HIGHLIGHT,
      ids: e
    }));
  }
  /**
   * unhighlights a number of features given by the ID (import("@vcmap-cesium/engine").Cesium3DTileFeature|import("ol").Feature<import("ol/geom/Geometry").default>)
   * @param  toUnHighlight Array with IDS to unhighlight
   */
  unHighlight(t) {
    const e = [];
    t.forEach((s) => {
      this.highlightedObjects[s] && (this.highlightedObjects[s].features.forEach((r) => {
        tv(r);
      }), delete this.highlightedObjects[s], e.push(s));
    }), e.length > 0 && this.changed.raiseEvent({
      action: fe.UNHIGHLIGHT,
      ids: e
    });
  }
  /**
   * clears all highlighted objects
   */
  clearHighlighting() {
    this.unHighlight(Object.keys(this.highlightedObjects));
  }
  hasHighlightFeature(t, e) {
    return this.highlightedObjects[t] && this.highlightedObjects[t].features.has(e);
  }
  addHighlightFeature(t, e) {
    this.highlightedObjects[t] && (va(e), this.highlightedObjects[t].features.add(e), e[Ie] = this.highlightedObjects[t].style, jr(e));
  }
  /**
   * hides a number of objects
   * @param  toHide A list of Object Ids which will be hidden
   */
  hideObjects(t) {
    const e = [];
    t.forEach((s) => {
      this.hiddenObjects[s] || (this.hiddenObjects[s] = /* @__PURE__ */ new Set(), e.push(String(s)));
    }), e.length > 0 && (this.lastUpdated = Date.now(), this.changed.raiseEvent({
      action: fe.HIDE,
      ids: e
    }));
  }
  /**
   * unHides a number of objects
   * @param  unHide A list of Object Ids which will be unHidden
   */
  showObjects(t) {
    const e = [];
    t.forEach((s) => {
      this.hiddenObjects[s] && (this.hiddenObjects[s].forEach((r) => {
        ku(r, Ct);
      }), delete this.hiddenObjects[s], e.push(String(s)));
    }), e.length > 0 && this.changed.raiseEvent({
      action: fe.SHOW,
      ids: e
    });
  }
  /**
   * clears all the hidden objects
   */
  clearHiddenObjects() {
    this.showObjects(Object.keys(this.hiddenObjects));
  }
  hasHiddenFeature(t, e) {
    return this.hiddenObjects[t] && this.hiddenObjects[t].has(e);
  }
  addHiddenFeature(t, e) {
    this.hiddenObjects[t] && (va(e), this.hiddenObjects[t].add(e), e[Ct] = !0, Vr(e));
  }
  /**
   * Clears all caches and removes cesium events.
   */
  destroy() {
    Object.values(this.hiddenObjects).forEach((t) => {
      t.clear();
    }), this.hiddenObjects = {}, Object.values(this.highlightedObjects).forEach(({ features: t }) => {
      t.clear();
    }), this.highlightedObjects = {}, this.changed.destroy();
  }
}
ue.prototype.getProperty = function(t) {
  var e;
  if (t === "attributes") {
    const s = this.getProperties();
    return this.getGeometryName() && delete s[this.getGeometryName()], s;
  } else if (t === "olcs_geometryType") {
    const s = (e = this.getGeometry()) == null ? void 0 : e.getType();
    return s === "Polygon" ? 1 : s === "LineString" ? 2 : s === "Point" ? 3 : s === "Circle" || s === "MultiPolygon" ? 1 : s === "MultiLineString" ? 2 : s === "MultiPoint" ? 3 : void 0;
  }
  return this.get(t);
};
ue.prototype.getAttributes = function() {
  const t = this.getProperties();
  return this.getGeometryName() && delete t[this.getGeometryName()], t;
};
ue.prototype.getPropertyInherited = function(t) {
  return this.getProperty(t);
};
const sv = ue.prototype.getStyleFunction;
ue.prototype.getStyleFunction = function() {
  return this[Ct] || this[Mt] ? () => [] : this[Ie] ? (t, e) => {
    var s, r, n;
    return typeof ((s = this[Ie]) == null ? void 0 : s.style) == "function" ? (r = this[Ie]) == null ? void 0 : r.style(t, e) : [(n = this[Ie]) == null ? void 0 : n.style];
  } : sv.bind(this)();
};
const rv = ue.prototype.getStyle;
ue.prototype.getStyle = function() {
  return this[Ct] || this[Mt] ? new K({}) : this[Ie] ? this[Ie].style : rv.bind(this)();
};
At._materialCache.addMaterial("Wallpaper", {
  fabric: {
    type: "Wallpaper",
    uniforms: {
      image: At.DefaultImageId,
      anchor: new H(0, 0)
    },
    components: {
      diffuse: "texture2D(image, fract((gl_FragCoord.xy - anchor.xy) / vec2(imageDimensions.xy))).rgb",
      alpha: "texture2D(image, fract((gl_FragCoord.xy - anchor.xy) / vec2(imageDimensions.xy))).a"
    }
  },
  translucent: !1
});
Xi.prototype.getId = function() {
  return this.getProperty("id") || `${this.content.url}${this._batchId}`;
};
function zu() {
  var i;
  if (((i = this.tileset.asset) == null ? void 0 : i.version) === "1.1") {
    const t = {};
    return this.getPropertyIds().forEach((e) => {
      t[e] = this.getProperty(e);
    }), t;
  }
  return this.getProperty("attributes");
}
Xi.prototype.getAttributes = zu;
Zi.prototype.getId = function() {
  return this.getProperty("id") || `${this.content.url}${this._batchId}`;
};
Zi.prototype.getAttributes = zu;
Ji.prototype.getId = function() {
  return this.id;
};
Ji.prototype.getProperty = function(t) {
  return this[t];
};
Ji.prototype.getAttributes = function() {
  return this.properties ?? {};
};
Ji.prototype.getPropertyInherited = function(t) {
  return this.getProperty(t);
};
const nv = new _(), av = new Q(), ov = new ta(), lv = new U(), hv = [1, 1e5];
class cv {
  constructor(t) {
    h(this, "_outlinePrimitives", []);
    h(this, "_planesPrimitives", []);
    h(this, "show", !0);
    h(this, "_camera");
    h(this, "_color");
    h(this, "allowPicking", !0);
    h(this, "id", {});
    this.show = typeof t.show > "u" ? !0 : t.show, this._camera = t.camera, this._color = t.color || U.YELLOW, this.allowPicking = typeof t.allowPicking > "u" ? !0 : t.allowPicking, this.id = t.id || {};
  }
  update(t) {
    if (!this.show)
      return;
    const e = this._planesPrimitives, s = this._outlinePrimitives;
    let r;
    if (e.length === 0) {
      const a = this._camera, l = a.frustum.clone(), c = hv;
      c[0] = this._camera.frustum.near, c[1] = this._camera.frustum.far;
      const d = a.positionWC, u = a.directionWC, f = a.upWC;
      let g = a.rightWC;
      g = _.negate(g, nv);
      const m = av;
      Q.setColumn(m, 0, g, m), Q.setColumn(m, 1, f, m), Q.setColumn(m, 2, u, m);
      const p = ta.fromRotationMatrix(m, ov);
      e.length = 1, s.length = 1, l.near = c[0], l.far = c[1], e[0] = new St({
        allowPicking: this.allowPicking,
        geometryInstances: new Ze({
          geometry: new Nf({
            origin: d,
            orientation: p,
            frustum: l,
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            _drawNearPlane: !0
          }),
          attributes: {
            color: Dr.fromColor(U.fromAlpha(this._color, 0.1, lv))
          },
          id: this.id,
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          pickPrimitive: this
        }),
        appearance: new Hs({
          translucent: !0,
          flat: !0
        }),
        asynchronous: !1
      }), s[0] = new St({
        allowPicking: this.allowPicking,
        geometryInstances: new Ze({
          geometry: new Rf({
            origin: d,
            orientation: p,
            frustum: l,
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            _drawNearPlane: !0
          }),
          attributes: {
            color: Dr.fromColor(this._color)
          },
          id: this.id,
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          pickPrimitive: this
        }),
        appearance: new Hs({
          translucent: !1,
          flat: !0
        }),
        asynchronous: !1
      });
    }
    const { length: n } = e;
    for (r = 0; r < n; ++r)
      s[r].update(t), e[r].update(t);
  }
  // eslint-disable-next-line class-methods-use-this
  isDestroyed() {
    return !1;
  }
  destroy() {
    const { length: t } = this._planesPrimitives;
    for (let e = 0; e < t; ++e)
      this._outlinePrimitives[e] = this._outlinePrimitives[e] && this._outlinePrimitives[e].destroy(), this._planesPrimitives[e] = this._planesPrimitives[e] && this._planesPrimitives[e].destroy();
    return Ff(this);
  }
}
function Ah(i) {
  return !i || !Array.isArray(i) || i.length !== 4 || !Number.isFinite(i[0]) || !Number.isFinite(i[1]) || !Number.isFinite(i[2]) || !Number.isFinite(i[3]) ? !1 : i[0] <= i[2] && i[1] <= i[3];
}
class be {
  constructor(t = {}) {
    h(this, "projection");
    h(this, "extent");
    this.projection = new z(t.projection), this.extent = t.coordinates || this.projection.proj.getExtent();
  }
  static get className() {
    return "Extent";
  }
  static get WGS_84_EXTENT() {
    return [-180, -90, 180, 90];
  }
  /**
   * validates extent options, checks for valid projection and the geometry of the given coordinates.
   * The Coordinate extent is also valid if its a point extent
   * @param  options
   */
  static validateOptions(t) {
    return z.validateOptions(t.projection || {}) && Ah(t.coordinates);
  }
  getCoordinatesInProjection(t, e) {
    if (t.epsg === this.projection.epsg)
      return e ? e.splice(0, 4, ...this.extent) : this.extent.slice();
    const s = z.getTransformer(t, this.projection), r = e || [];
    return s(this.extent, r, 2), r;
  }
  /**
   * only checks for null/nan numbers, does not check for spatial validity of the extent
   * @returns  true if extent is valid
   */
  isValid() {
    return Ah(this.extent);
  }
  toJSON() {
    return {
      coordinates: this.extent.slice(),
      projection: this.projection.toJSON(),
      type: be.className
    };
  }
  clone() {
    return new be(this.toJSON());
  }
  equals(t) {
    return this === t ? !0 : this.isValid() && t.isValid() && this.extent.every((e, s) => e === t.extent[s]) && this.projection.equals(t.projection);
  }
}
function Hu(i, t, e) {
  return i != null && t != null && Math.abs(i - t) <= e;
}
function co(i, t, e) {
  const s = i - t - Math.trunc((i - t) / 360) * 360;
  return Math.abs(s) <= e;
}
function Dh(i, t, e) {
  return i != null && t != null && i.every((s, r) => Hu(s, t[r], e));
}
class It extends Ut {
  /**
   * @param  options
   */
  constructor(e) {
    super(e);
    /**
     * position of the camera (optional) (cameraPosition needs  x, y, and height value)
     * either a cameraPosition or a groundPosition have to be provided
     */
    h(this, "cameraPosition");
    /**
     * groundPosition, point on the ground the camera looks at (optional)
     * either a cameraPosition or a groundPosition have to be provided
     */
    h(this, "groundPosition");
    /**
     * distance between target and camera position, only needed if a groundPosition is given
     * is used to move the cameraPosition backwards to get some distance from the ground
     */
    h(this, "distance");
    /**
     * heading, angle between 0 and 360 degree 0° = North, 90° = east ...
     */
    h(this, "heading");
    /**
     * pitch in degrees ranges -90 to 90
     */
    h(this, "pitch");
    /**
     * roll in degrees, ranges -90 to 90
     */
    h(this, "roll");
    /**
     * animate this viewpoint when setting it on a map
     */
    h(this, "animate");
    /**
     * An optional duration in seconds to override durations when animating this viewpoint
     */
    h(this, "duration");
    /**
     * The name of the easing function to use
     */
    h(this, "easingFunctionName");
    const s = It.getDefaultOptions();
    this.cameraPosition = null, Array.isArray(e.cameraPosition) && e.cameraPosition.length === 3 && (this.cameraPosition = e.cameraPosition.map((r) => Number(r))), this.groundPosition = null, Array.isArray(e.groundPosition) && (this.groundPosition = e.groundPosition.map((r) => Number(r))), this.distance = k(e.distance, this.cameraPosition ? this.cameraPosition[2] : s.distance), this.heading = k(e.heading, s.heading), this.pitch = k(e.pitch, s.pitch), this.roll = k(e.roll, s.roll), this.animate = ce(e.animate, s.animate), this.duration = k(e.duration), this.easingFunctionName = e.easingFunctionName;
  }
  static get className() {
    return "Viewpoint";
  }
  static getDefaultOptions() {
    return {
      cameraPosition: void 0,
      groundPosition: void 0,
      distance: 1e3,
      heading: 0,
      pitch: -90,
      roll: 0,
      animate: !1,
      duration: void 0,
      easingFunctionName: void 0
    };
  }
  get easingFunction() {
    return this.easingFunctionName ? Gf[this.easingFunctionName] : null;
  }
  /**
   * @returns  returns a options object. This object can be used to reconstruct a new viewpoint
   */
  toJSON() {
    return {
      ...super.toJSON(),
      distance: this.distance,
      cameraPosition: this.cameraPosition ? this.cameraPosition.slice() : void 0,
      groundPosition: this.groundPosition ? this.groundPosition.slice() : void 0,
      heading: this.heading,
      pitch: this.pitch,
      roll: this.roll,
      animate: this.animate,
      duration: this.duration,
      easingFunctionName: this.easingFunctionName
    };
  }
  /**
   * clones the viewpoint
   */
  clone() {
    return new It(this.toJSON());
  }
  /**
   * creates a String representation of this viewpoint
   */
  toString() {
    return `Viewpoint: [Ground:${String(this.groundPosition ? this.groundPosition : null)}][Camera:${String(this.cameraPosition ? this.cameraPosition : null)}][Distance:${String(this.distance)}][heading:${String(this.distance)}][pitch:${String(this.distance)}][roll:${String(this.distance)}]`;
  }
  /**
   * Creates a viewpoint based on an extent
   * @param  extent
   */
  static createViewpointFromExtent(e) {
    const s = e instanceof be ? e.getCoordinatesInProjection(de) : e;
    if (s && s.length === 4) {
      const r = s[0], n = s[1], a = s[2], o = s[3], l = [(a - r) / 2 + r, (o - n) / 2 + n];
      let c = 0;
      const d = Math.max(a - r, o - n);
      return d < 1e-3 ? c = 400 : c = d * 3e5, new It({
        name: "viewpointFromExtend",
        distance: c,
        groundPosition: l,
        heading: 360,
        pitch: -90,
        roll: 0,
        animate: !0
      });
    }
    return null;
  }
  /**
   * creates a new Viewpoint Object from url Paramter
   * @param  urlParameter
   */
  static parseURLparameter(e) {
    const { cameraPosition: s, groundPosition: r } = e;
    let n, a;
    if (s != null && (n = s.split(",").map((l) => Number(l))), r != null && (a = r.split(",").map((l) => Number(l))), e.epsg != null) {
      const { epsg: l, proj4: c } = e, d = new z({ epsg: l, proj4: c }), u = de;
      a && (a = z.transform(u, d, a)), n && (n = z.transform(u, d, n));
    }
    const o = {
      cameraPosition: n,
      groundPosition: a,
      distance: Number(e.distance),
      pitch: Number(e.pitch),
      heading: Number(e.heading),
      roll: Number(e.roll)
    };
    return new It(o);
  }
  /**
   * Checks if this Viewpoint is Valid
   */
  isValid() {
    const e = this.cameraPosition && Array.isArray(this.cameraPosition) && this.cameraPosition.length === 3 && this.cameraPosition.every((r) => Number.isFinite(r)) && Qn(be.WGS_84_EXTENT, this.cameraPosition);
    return !(!(this.groundPosition && Array.isArray(this.groundPosition) && this.groundPosition.length > 1 && this.groundPosition.length < 4 && this.groundPosition.every((r) => Number.isFinite(r)) && Qn(be.WGS_84_EXTENT, this.groundPosition)) && !e || !e && !Number.isFinite(this.distance) || !Number.isFinite(this.heading) || !Number.isFinite(this.pitch) || !Number.isFinite(this.roll));
  }
  /**
   * compares the provided Viewpoint with this viewpoint componentwise
   */
  equals(e, s = 0) {
    return e === this || e !== null && Hu(e.distance, this.distance, s) && co(e.heading, this.heading, s) && co(e.pitch, this.pitch, s) && co(e.roll, this.roll, s) && (Dh(e.cameraPosition, this.cameraPosition, s) || Dh(e.groundPosition, this.groundPosition, s));
  }
}
function uv() {
  return he("init");
}
function dv(i, t) {
  const e = ei(i.mapClassRegistry, t);
  return e && (e.layerCollection = i.layers), e;
}
function fv(i) {
  const t = new It(i);
  return t && t.isValid() ? t : (uv().warning(`Viewpoint ${String(i.name)} is not valid`), null);
}
function gv(i, t) {
  let e;
  t.style && (typeof t.style == "string" ? e = i.styles.getByKey(t.style) : e = ei(i.styleClassRegistry, t.style));
  let s;
  t.highlightStyle && (typeof t.highlightStyle == "string" ? s = i.styles.getByKey(t.highlightStyle) : s = ei(i.styleClassRegistry, t.highlightStyle));
  let r;
  t.tileProvider && (r = ei(i.tileProviderClassRegistry, t.tileProvider));
  let n;
  return t.featureProvider && (n = ei(i.featureProviderClassRegistry, t.featureProvider)), ei(i.layerClassRegistry, {
    ...t,
    style: e,
    highlightStyle: s,
    tileProvider: r,
    featureProvider: n
  });
}
function mv(i, t) {
  var s, r;
  const e = t.toJSON();
  return e.zIndex = t[i.layers.zIndexSymbol], (s = e == null ? void 0 : e.style) != null && s.name && i.styles.hasKey(e.style.name) && (e.style = e.style.name), (r = e == null ? void 0 : e.highlightStyle) != null && r.name && i.styles.hasKey(e.highlightStyle.name) && (e.highlightStyle = e.highlightStyle.name), e;
}
function pv(i, t, e) {
  return i.zIndex !== (t == null ? void 0 : t.zIndex) ? null : e;
}
function yi(i) {
  [...i].forEach((t) => {
    t.destroy && !t.isDestroyed && t.destroy();
  }), i.destroy();
}
class jt {
  /**
   * @param  [uniqueKey='name'] - a key to maintain uniquely within the collection. passing false disables uniqueness.
   */
  constructor(t) {
    h(this, "_array");
    h(this, "_uniqueKey");
    /**
     * Event raised if an item is added. Is passed the added item.
     */
    h(this, "added");
    /**
     * Event raised if an item is removed. Is passed the removed item.
     */
    h(this, "removed");
    this._array = [], this._uniqueKey = "name", typeof t == "string" || typeof t == "symbol" ? this._uniqueKey = t : t === !1 && (this._uniqueKey = void 0), this.added = new L(), this.removed = new L();
  }
  /**
   * Creates a Collection from an iterable, such as an Array.
   * @template  T
   * @param  iterable
   * @param  [uniqueKey='name'] - a key to maintain uniquely within the collection. passing false disables uniqueness.
   */
  static from(t, e) {
    const s = new jt(e);
    if (t)
      for (const r of t)
        s.add(r);
    return s;
  }
  *[Symbol.iterator]() {
    const t = this._array.length;
    for (let e = 0; e < t; e++)
      yield this._array[e];
  }
  /**
   * The key by which to check uniqueness against. undefined if no uniqueness constraint is set.
   */
  get uniqueKey() {
    return this._uniqueKey;
  }
  get size() {
    return this._array.length;
  }
  /**
   * Returns an item identified by the unique constraint key. Returns null, if there is no uniqueness constraint.
   * @param  value - the value to test against. does a shallow comparison, if the passed a non-atomic value
   */
  getByKey(t) {
    if (this._uniqueKey)
      return this._array.find((e) => e[this._uniqueKey] === t);
  }
  _checkUniqueness(t) {
    if (this._uniqueKey) {
      if (t == null || typeof t != "object")
        return !1;
      const e = t[this._uniqueKey];
      if (e == null || this.getByKey(e) != null)
        return !1;
    }
    return !0;
  }
  /**
   * Adds an item to the collection.
   * @param  item - the item to be inserted
   * @returns  the index at which the item was inserted
   */
  add(t) {
    return this._checkUniqueness(t) ? (this._array.push(t), this.added.raiseEvent(t), this._array.length - 1) : null;
  }
  /**
   * internal remove function, to remove an item from the collection, does not raise an event.
   * @param  item
   * @returns  returns the index of the removed item or -1 if the item has not been found.
   * @protected
   */
  _remove(t) {
    const e = this._array.indexOf(t);
    return e > -1 && this._array.splice(e, 1), e;
  }
  /**
   * Removes an item from the collection
   * @param  item
   */
  remove(t) {
    this._remove(t) > -1 && this.removed.raiseEvent(t);
  }
  /**
   * Equivalent to Array.prototype.includes
   * @param  item
   */
  has(t) {
    return this._array.includes(t);
  }
  /**
   * Returns true, if the key exists. Returns undefined, if there is no uniqueness constraint.
   * @param  value
   */
  hasKey(t) {
    if (this._uniqueKey)
      return this._array.some((e) => e[this._uniqueKey] === t);
  }
  /**
   * clears the array
   */
  clear() {
    this._array.forEach((t) => {
      this.removed.raiseEvent(t);
    }), this._array.splice(0);
  }
  /**
   * Destroys the collection, clearing the array and all its events
   */
  destroy() {
    this._array = [], this.added.destroy(), this.removed.destroy();
  }
}
function uo() {
  return he("OverrideCollection");
}
const Ko = Symbol("OverrideCollection");
function yv(i) {
  return i.toJSON ? i.toJSON() : structuredClone(i);
}
function _i(i, t, e, s, r, n) {
  S(i, jt);
  const a = i;
  if (a[Ko])
    throw new Error("Cannot transform collection, collection already is an OverrideCollection");
  a[Ko] = !0;
  const o = s || ((u) => u), l = e || yv, c = n || ((u, f, g) => g);
  a.shadowMap = /* @__PURE__ */ new Map(), a.replace = function(f) {
    const g = f[a.uniqueKey], m = a.getByKey(g);
    if ((m == null ? void 0 : m[Je]) === t()) {
      const p = a._remove(m);
      if (a.replaced.raiseEvent({ old: m, new: f }), a.add(f, p) >= 0)
        return f;
    }
    return null;
  }, a.override = function(f) {
    let g, m;
    const p = f[a.uniqueKey];
    if (a.hasKey(p)) {
      g = a.getByKey(p), m = a._remove(g), a.shadowMap.has(p) || a.shadowMap.set(p, []);
      const v = a.shadowMap.get(p), w = l(g);
      w[Je] = g[Je], v.push(w);
    }
    const y = g ? c(g, f, m) : null;
    return g && (a.replaced.raiseEvent({ old: g, new: f }), g.destroy && g.destroy()), a.add(f, y) >= 0 ? f : null;
  }, a.parseItems = async function(f, g) {
    Array.isArray(f) && (await Promise.all(f.map(async (p) => {
      const y = await o(p);
      return !y || r && !(y instanceof r) ? (uo().warning(`Could not load item ${// eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      String(p[a.uniqueKey])} of type ${String(p.type)}`), null) : (y[Je] = g, y);
    }))).filter((p) => p).forEach((p) => {
      a.override(p);
    });
  }, a.getSerializedByKey = function(f) {
    const g = a.getByKey(f);
    if (g)
      return l(g);
  }, a.removed.addEventListener(async (u) => {
    var g;
    const f = u[a.uniqueKey];
    if (a.shadowMap.has(f)) {
      const m = a.shadowMap.get(f).pop();
      if (m) {
        const p = await o(m);
        if (!p) {
          uo().error("failed to deserialize item");
          return;
        }
        p[Je] = m[Je];
        const y = c(
          p,
          u,
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          u[a.previousIndexSymbol]
        );
        a.add(p, y);
      }
      ((g = a.shadowMap.get(f)) == null ? void 0 : g.length) === 0 && a.shadowMap.delete(f);
    }
  }), a.added.addEventListener((u) => {
    u[Je] || (u[Je] = t());
  }), a.removeModule = function(f) {
    a.shadowMap.forEach((g, m) => {
      const p = g.filter((y) => y[Je] !== f);
      p.length === 0 ? a.shadowMap.delete(m) : p.length !== g.length && a.shadowMap.set(m, p);
    }), [...a].filter((g) => g[Je] === f).forEach((g) => {
      if (a.remove(g), g.destroy)
        try {
          g.destroy();
        } catch {
          uo().error(`Failed to destroy item ${g[a.uniqueKey]}`);
        }
    });
  }, a.replaced = new L(), a.serializeModule = function(f) {
    return [...a].map((g) => {
      if (g[Je] === f)
        return l(g);
      const m = g[a.uniqueKey];
      if (a.shadowMap.has(m)) {
        const y = a.shadowMap.get(m).find((v) => v[Je] === f);
        if (y) {
          const v = structuredClone(y);
          return delete v[Je], v;
        }
      }
      return null;
    }).filter((g) => g);
  };
  const d = a.destroy.bind(a);
  return a.destroy = function() {
    d(), a.shadowMap.clear(), a.replaced.destroy();
  }, a;
}
var Qo;
(function(i) {
  i[i.INACTIVE = 1] = "INACTIVE", i[i.ACTIVE = 2] = "ACTIVE", i[i.LOADING = 4] = "LOADING";
})(Qo || (Qo = {}));
const ve = Qo;
class el {
  constructor() {
    h(this, "hiddenObjects", {});
    h(this, "_hiddenObjectFeatures", {});
    h(this, "lastUpdated", Date.now());
    /**
     * An event raised when the hidden ids change. Is called with
     * {@link FeatureVisibilityEvent} as its only argument
     */
    h(this, "changed", new L());
  }
  /**
   * Add a tick to the hide count, hidding the features if they are not already hidden
   */
  hideObjects(t) {
    S(t, [String]);
    const e = [];
    t.forEach((s) => {
      this.hiddenObjects[s] || (e.push(s), this.hiddenObjects[s] = 0), this.hiddenObjects[s] += 1;
    }), e.length > 0 && (this.lastUpdated = Date.now(), this.changed.raiseEvent({
      action: fe.HIDE,
      ids: e
    }));
  }
  /**
   * Subtract from the hide count for an Array of ids. If the array reaches 0, features with said UUID will be shown
   */
  showObjects(t) {
    S(t, [String]);
    const e = [];
    t.forEach((s) => {
      this.hiddenObjects[s] && (this.hiddenObjects[s] -= 1, this.hiddenObjects[s] === 0 && (this._hiddenObjectFeatures[s] && (this._hiddenObjectFeatures[s].forEach((r) => {
        ku(r, Mt);
      }), this._hiddenObjectFeatures[s].clear()), delete this.hiddenObjects[s], e.push(s)));
    }), e.length > 0 && this.changed.raiseEvent({
      action: fe.SHOW,
      ids: e
    });
  }
  addFeature(t, e) {
    this._hiddenObjectFeatures[t] || (this._hiddenObjectFeatures[t] = /* @__PURE__ */ new Set()), va(e), this._hiddenObjectFeatures[t].add(e), e[Mt] = !0, Vr(e);
  }
  hasFeature(t, e) {
    return this._hiddenObjectFeatures[t] ? this._hiddenObjectFeatures[t].has(e) : !1;
  }
  destroy() {
    this.hiddenObjects = {}, Object.values(this._hiddenObjectFeatures).forEach((t) => {
      t.clear();
    }), this._hiddenObjectFeatures = {}, this.changed.destroy();
  }
}
class st extends Ut {
  constructor(e) {
    super(e);
    h(this, "extent");
    h(this, "activeOnStartup");
    h(this, "_allowPicking");
    h(this, "_state");
    h(this, "_loadingPromise");
    h(this, "_initialized");
    /**
     * if provided, the layer will only be shown in the given MapNames.
     * An empty array will show the layer in all configured maps.
     * Changes require calling layer.redraw() to take effect.
     */
    h(this, "mapNames");
    /**
     * The class names of the supported maps.
     */
    h(this, "_supportedMaps");
    h(this, "_url");
    h(this, "_zIndex");
    /**
     * Called when the zIndex of this layer is changed. Is passed the new zIndex as its only argument.
     */
    h(this, "zIndexChanged");
    /**
     * array of object Ids which should be hidden within the context of the layers layerCollection, if this layer is active
     */
    h(this, "_hiddenObjectIds");
    h(this, "_globalHider");
    h(this, "_exclusiveGroups");
    /**
     * event raised if the exclusives group of the layer changes. is passed the array of exclusive groups as its only argument
     */
    h(this, "exclusiveGroupsChanged");
    h(this, "copyright");
    h(this, "_implementations");
    h(this, "_activeMaps");
    /**
     * Event raised, if the layers state changes. Is passed the LayerState as its only parameter
     */
    h(this, "stateChanged");
    /**
     * An optional feature provider to provider features based on click events.
     */
    h(this, "featureProvider");
    h(this, "_locale");
    h(this, "_headers");
    /**
     * Optional Id to synchronize with the vcPublisher Datasources. This can also be used to track a connection
     * to other sources of data.
     */
    h(this, "datasourceId");
    const s = st.getDefaultOptions();
    this.extent = e.extent ? new be(e.extent) : null, this.activeOnStartup = ce(e.activeOnStartup, s.activeOnStartup), this._allowPicking = ce(e.allowPicking, s.allowPicking), this._state = ve.INACTIVE, this._loadingPromise = null, this._initialized = !1, this.mapNames = e.mapNames ?? s.mapNames, this._supportedMaps = [], this._url = e.url, this._zIndex = ne(e.zIndex, s.zIndex), this.zIndexChanged = new L(), this._hiddenObjectIds = Array.isArray(e.hiddenObjectIds) ? e.hiddenObjectIds : s.hiddenObjectIds, this._globalHider = void 0, this._exclusiveGroups = Array.isArray(e.exclusiveGroups) ? e.exclusiveGroups.slice() : s.exclusiveGroups, this.exclusiveGroupsChanged = new L(), this.copyright = e.copyright || s.copyright, this._implementations = /* @__PURE__ */ new Map(), this._activeMaps = /* @__PURE__ */ new Set(), this.stateChanged = new L(), this.featureProvider = void 0, this._locale = "en", this.datasourceId = e.datasourceId || s.datasourceId, this._headers = structuredClone(e.headers);
  }
  static get className() {
    return "Layer";
  }
  static getDefaultOptions() {
    return {
      name: void 0,
      extent: void 0,
      activeOnStartup: !1,
      allowPicking: !0,
      exclusiveGroups: [],
      mapNames: [],
      url: void 0,
      hiddenObjectIds: [],
      copyright: void 0,
      datasourceId: void 0,
      headers: void 0,
      zIndex: 0
    };
  }
  /**
   * True if this layer has been initialized, typically after its first activation.
   */
  get initialized() {
    return this._initialized;
  }
  get active() {
    return this._state === ve.ACTIVE;
  }
  get loading() {
    return !!(this._state & ve.LOADING);
  }
  get state() {
    return this._state;
  }
  get allowPicking() {
    return this._allowPicking;
  }
  set allowPicking(e) {
    this._allowPicking = e;
  }
  /**
   * A layers url, should on be configured, else an empty string
   */
  get url() {
    return this._url ? typeof this._url == "string" ? this._url : this._url[this._locale] ? this._url[this._locale] : Object.values(this._url)[0] : "";
  }
  set url(e) {
    if (S(e, je(String, hh(String))), this._url !== e) {
      const s = this._url;
      this._url = e, this.reload().catch((r) => {
        this.getLogger().error("failed to reload after URL setting"), this.getLogger().error(String(r)), this._url = s;
      });
    }
  }
  get hiddenObjectIds() {
    return this._hiddenObjectIds;
  }
  set hiddenObjectIds(e) {
    S(e, [String]), this._globalHider && this.active && this._globalHider.hideObjects(e), this._hiddenObjectIds = e;
  }
  get globalHider() {
    return this._globalHider;
  }
  setGlobalHider(e) {
    S(e, ie(el)), e && this.active && e.hideObjects(this.hiddenObjectIds), this._globalHider = e;
  }
  /**
   * Indicates, that this layer is part of an exclusiveGroup
   */
  get exclusive() {
    return this._exclusiveGroups.length > 0;
  }
  /**
   * An array of arbitrary exclusive groups
   */
  get exclusiveGroups() {
    return this._exclusiveGroups.slice();
  }
  set exclusiveGroups(e) {
    S(e, [je(String, Symbol)]), (e.length !== this._exclusiveGroups.length || !e.every((s) => this._exclusiveGroups.includes(s))) && (this._exclusiveGroups = e.slice(), this.exclusiveGroupsChanged.raiseEvent(e));
  }
  get zIndex() {
    return this._zIndex;
  }
  set zIndex(e) {
    S(e, Number), this._zIndex !== e && (this._zIndex = e, this.zIndexChanged.raiseEvent(e));
  }
  /**
   * directly manipulating the headers Object will not trigger a reload. Reload the data via layer.reload() manually.
   */
  get headers() {
    return this._headers;
  }
  /**
   *
   * @param headers
   */
  set headers(e) {
    S(e, tu(hh(String))), Ke(this._headers, e) || (this._headers = structuredClone(e), this.reload());
  }
  /**
   * returns the currently set locale. Can be used to provide locale specific URLs.
   */
  get locale() {
    return this._locale;
  }
  /**
   * sets the locale and reloads the layer the if the URL is a locale aware Object.
   */
  set locale(e) {
    S(e, String), this._locale !== e && (this._locale = e, this._url && typeof this._url == "object" && this._url[this._locale] && this.reload().catch((s) => {
      this.getLogger().error("failed to reload after setting locale"), this.getLogger().error(String(s));
    }));
  }
  /**
   * creates an array of layer implementations for the given map.
   * @param  _map Map
   * @returns return the specific implementation
   */
  // eslint-disable-next-line class-methods-use-this,no-unused-vars
  createImplementationsForMap(e) {
    return [];
  }
  /**
   * creates or returns a cached array of layer implementations for the given map.
   * @param  map initialized Map
   * @returns  return the specific implementation
   */
  getImplementationsForMap(e) {
    return this._implementations.has(e) || (this.isSupported(e) ? this._implementations.set(e, this.createImplementationsForMap(e)) : this._implementations.set(e, [])), this._implementations.get(e);
  }
  /**
   * Returns all implementation of this layer for all maps
   */
  getImplementations() {
    return [...this._implementations.values()].flat();
  }
  getImplementationOptions() {
    return {
      name: this.name,
      url: this.url,
      headers: this.headers
    };
  }
  /**
   * Reloads all the data loaded and forces a redraw
   */
  reload() {
    return this.forceRedraw();
  }
  /**
   * destroys all current implementations and recreates the ones which have an active map.
   * called for instance when the URL for a layer changes
   */
  async forceRedraw() {
    const s = [...this._implementations.keys()].map((r) => (this.removedFromMap(r), r.active ? this.mapActivated(r) : Promise.resolve()));
    await Promise.all(s);
  }
  /**
   * returns the Extent of this layer
   */
  getExtent() {
    return this.extent;
  }
  /**
   * returns the Extent of this layer or null, if the layers extent was not defined or cannot be established
   */
  getZoomToExtent() {
    return this.extent && this.extent.isValid() ? this.extent : null;
  }
  /**
   * initializes the layer, can be used to defer loading
   */
  initialize() {
    return this._initialized = !0, Promise.resolve();
  }
  /**
     * is called from the map when the map is activated, and this layer is in the layerCollection of the map.
     * Will create an implementation if it does not exits and will forward the activation call to the implementation.
     * @param  map
  @link   */
  async mapActivated(e) {
    this.getLogger().debug(`Layer: ${this.name} mapActivated is called from Map: ${e.name}`), this._activeMaps.add(e), (this.active || this.loading && this.initialized) && await this._activateImplsForMap(e);
  }
  /**
   * is called from the map when the map is deactivated, and this layer is in the layerCollection of the map.
   * will forward deactivation call to the map specific implementation
   * @param  map
   */
  mapDeactivated(e) {
    this.getLogger().debug(`Layer: ${this.name} mapDeactivated is called from Map: ${e.name}`), this._activeMaps.delete(e), (this.active || this.loading) && this.getImplementationsForMap(e).forEach((s) => {
      s.deactivate();
    });
  }
  /**
   * is called when a layer is removed from the layer collection of a map or said map is destroyed.
   * destroys the associated implementation.
   * @param  map
   */
  removedFromMap(e) {
    this._activeMaps.delete(e), this.getImplementationsForMap(e).forEach((s) => {
      s.destroy();
    }), this._implementations.delete(e);
  }
  /**
   * checks if the currently active map supports this layer
   * @param  map
   */
  isSupported(e) {
    return e && this._supportedMaps.includes(e.className) && (this.mapNames.length === 0 || this.mapNames.indexOf(e.name) >= 0);
  }
  async _activateImplsForMap(e) {
    const s = this.getImplementationsForMap(e);
    try {
      await Promise.all(s.map((r) => r.activate()));
    } catch (r) {
      this.getLogger().error(`Layer ${this.name} could not activate impl for map ${e.name}`), this.getLogger().error(String(r)), this._implementations.set(e, []), s.forEach((n) => {
        n.destroy();
      });
    }
  }
  async _activate() {
    this._state = ve.LOADING;
    try {
      this.stateChanged.raiseEvent(ve.LOADING);
    } catch (e) {
      this.getLogger().debug(`Error on raising LayerState.LOADING event for layer ${this.name} : ${e.message}`);
    }
    if (await this.initialize(), this._state === ve.LOADING && (await Promise.all([...this._activeMaps].map((e) => this._activateImplsForMap(e))), this._state === ve.LOADING)) {
      this._globalHider && this._globalHider.hideObjects(this.hiddenObjectIds), this._state = ve.ACTIVE;
      try {
        this.stateChanged.raiseEvent(ve.ACTIVE);
      } catch (e) {
        this.getLogger().debug(`Error on raising LayerState.ACTIVE event for layer ${this.name} : ${e.message}`);
      }
      this._loadingPromise = null;
    }
  }
  /**
   * Activates this layer object, i.e. changes its internal view state
   * and updates the map. The returned promise resolves, once the layer & any _implementations are initialized
   * and all data is loaded.
   * Once the promise resolves, the layer can still be inactive, if deactivate was called while initializing the layer.
   */
  activate() {
    return this._loadingPromise ? this._loadingPromise : this._state === ve.INACTIVE ? (this._loadingPromise = this._activate().catch((e) => (this._state = ve.INACTIVE, Promise.reject(e))), this._loadingPromise) : Promise.resolve();
  }
  /**
   * Deactivates a layer, changing the internal view state
   */
  deactivate() {
    if (this._loadingPromise && (this._loadingPromise = null), this._state !== ve.INACTIVE) {
      this.getImplementations().forEach((e) => {
        (e.loading || e.active) && e.deactivate();
      }), this._globalHider && this._globalHider.showObjects(this.hiddenObjectIds), this._state = ve.INACTIVE;
      try {
        this.stateChanged.raiseEvent(ve.INACTIVE);
      } catch (e) {
        this.getLogger().debug(`Error on raising LayerState.INACTIVE event for layer ${this.name} : ${e.message}`);
      }
    }
  }
  toJSON() {
    const e = super.toJSON(), s = st.getDefaultOptions();
    return this.activeOnStartup !== s.activeOnStartup && (e.activeOnStartup = this.activeOnStartup), this.allowPicking !== s.allowPicking && (e.allowPicking = this.allowPicking), this.mapNames.length > 0 && (e.mapNames = this.mapNames.slice()), this.hiddenObjectIds.length > 0 && (e.hiddenObjectIds = this.hiddenObjectIds.slice()), this._url && (e.url = this._url), this.extent && this.extent.isValid() && (e.extent = this.extent.toJSON()), this._exclusiveGroups.length > 0 && (e.exclusiveGroups = this._exclusiveGroups.slice()), this.copyright !== s.copyright && (e.copyright = { ...this.copyright }), this.datasourceId !== s.datasourceId && (e.datasourceId = this.datasourceId), Ke(this._headers, s.headers) || (e.headers = structuredClone(this._headers)), this._zIndex !== s.zIndex && (e.zIndex = this._zIndex), e;
  }
  /**
   * disposes of this layer, removes instances from the current maps and the framework
   */
  destroy() {
    super.destroy(), this.featureProvider && this.featureProvider.destroy(), this._activeMaps.clear(), this.getImplementations().forEach((e) => {
      e.destroy();
    }), this._initialized = !1, this._implementations.clear(), this.stateChanged.destroy(), this.zIndexChanged.destroy(), this.exclusiveGroupsChanged.destroy();
  }
}
ke.registerClass(st.className, st);
const hi = Symbol("alreadyTransformedToMercator"), ze = Symbol("alreadyTransformedToImage"), kt = Symbol("obliqueGeometry"), _n = Symbol("doNotTransform"), $r = Symbol("OriginalFeature"), br = Symbol("ActuallyIsCircle"), pe = Symbol("createSync"), ts = new U(), _v = new on({
  font: "30px sans-serif",
  fill: new et({ color: Xn }),
  textAlign: "left",
  offsetY: -15
});
function Nh(i, t, e) {
  var r;
  let s;
  (r = e[t]) != null && r.conditions ? s = new kf(e[t], e.defines) : s = new zf(e[t], e.defines), i[t] = s;
}
class tt extends li {
  /**
   * @param  options
   */
  constructor(e) {
    super(e);
    h(this, "_styleOptions");
    h(this, "_circleCache", /* @__PURE__ */ new Map());
    h(this, "_iconCache", /* @__PURE__ */ new Map());
    const s = e.declarativeStyle || {};
    s.show = s.show != null ? s.show : !0, this.cesiumStyle = new ea(s), this._style = this._styleFunction.bind(this), s.strokeColor && Nh(this.cesiumStyle, "strokeColor", s), s.strokeWidth && Nh(this.cesiumStyle, "strokeWidth", s), this._styleOptions = s, this._circleCache = /* @__PURE__ */ new Map(), this._iconCache = /* @__PURE__ */ new Map();
  }
  static get className() {
    return "DeclarativeStyleItem";
  }
  get styleOptions() {
    return JSON.parse(JSON.stringify(this._styleOptions));
  }
  toJSON() {
    const e = super.toJSON();
    return e.declarativeStyle = Object.fromEntries(Object.entries(this.cesiumStyle.style).filter(([, s]) => s != null).map(([s, r]) => ws(r, Boolean) ? [s, String(r)] : [s, r])), e;
  }
  clone(e) {
    if (e)
      return e.assign(this);
    const s = this.toJSON();
    return delete s.name, new tt(s);
  }
  assign(e) {
    return super.assign(e), this._styleOptions = e.cesiumStyle.style, this.cesiumStyle = new ea(this._styleOptions), this;
  }
  _styleFunction(e) {
    var n;
    const s = e[$r] || e;
    if (!this.cesiumStyle.show.evaluate(s))
      return;
    const r = (n = s.getGeometry()) == null ? void 0 : n.getType();
    if (r === "Point")
      return this._stylePoint(s);
    if (r === "Polygon")
      return this._stylePolygon(s);
    if (r === "LineString")
      return this._styleLineString(s);
    if (r === "Circle")
      return this._stylePolygon(s);
    if (r === "MultiPoint")
      return this._stylePoint(s);
    if (r === "MultiPolygon")
      return this._stylePolygon(s);
    if (r === "MultiLineString")
      return this._styleLineString(s);
    this.getLogger().warning(`could not style geometry type: ${String(r)}`);
  }
  _stylePolygon(e) {
    const s = new K({}), r = this.cesiumStyle.color ? this.cesiumStyle.color.evaluate(e, ts) : U.WHITE;
    return r && s.setFill(new et({
      color: Fi(r)
    })), this._evaluateStroke(e, s), s;
  }
  _styleLineString(e) {
    const s = new K({}), r = !!e.get("olcs_extrudedHeight"), n = this.cesiumStyle.color ? this.cesiumStyle.color.evaluate(e, ts) : U.WHITE;
    if (n)
      if (r)
        s.setFill(new et({
          color: Fi(n)
        }));
      else {
        const a = this.cesiumStyle.strokeWidth ? this.cesiumStyle.strokeWidth.evaluate(e) : 1;
        s.setStroke(new Be({
          width: Number.isFinite(a) ? a : 1,
          color: Fi(n)
        }));
      }
    return r && this._evaluateStroke(e, s), s;
  }
  _stylePoint(e) {
    var r, n;
    const s = new K({});
    if (this.cesiumStyle.labelText) {
      const a = this.cesiumStyle.labelText.evaluate(e);
      if (a) {
        const o = _v.clone();
        if (o.setText(a.toString()), this.cesiumStyle.font) {
          const l = this.cesiumStyle.font.evaluate(e);
          l && o.setFont(l);
        }
        if (this.cesiumStyle.labelColor) {
          const l = this.cesiumStyle.labelColor.evaluateColor(e, ts);
          l && o.getFill().setColor(Fi(l));
        }
        if (this.cesiumStyle.labelOutlineColor) {
          const l = this.cesiumStyle.labelOutlineColor.evaluate(e, ts);
          if (l) {
            const c = this.cesiumStyle.labelOutlineWidth ? this.cesiumStyle.labelOutlineWidth.evaluate(e) : 1;
            o.setStroke(new Be({
              color: Fi(l),
              width: Number.isFinite(c) ? c : 1
            }));
          }
        }
        s.setText(o);
      }
    }
    if (this.cesiumStyle.image) {
      const a = this.cesiumStyle.image.evaluate(e);
      if (a) {
        const o = { src: a };
        fi.contains(a) ? o.crossOrigin = "use-credentials" : gi(a) || (o.crossOrigin = "anonymous");
        const l = `${a}${o.crossOrigin}`;
        this._iconCache.has(l) || this._iconCache.set(l, new ni(o)), s.setImage(this._iconCache.get(l));
      }
    } else {
      const a = ((r = this.cesiumStyle.color) == null ? void 0 : r.evaluate(e, ts)) ?? U.WHITE;
      let o = 4;
      this.cesiumStyle.pointSize && (o = (this.cesiumStyle.pointSize.evaluate(e) ?? 8) / 2);
      const l = ((n = this.cesiumStyle.pointOutlineWidth) == null ? void 0 : n.evaluate(e)) ?? 0;
      let c = U.BLACK;
      l && (this.cesiumStyle.pointOutlineColor && (c = this.cesiumStyle.pointOutlineColor.evaluateColor(e, ts)), o += l / 2);
      const d = `${o}${String(a)}${String(l)}${String(c)}`;
      if (!this._circleCache.has(d)) {
        const u = {
          radius: o,
          fill: new et({
            color: Fi(a)
          })
        };
        l && (u.stroke = new Be({
          color: Fi(c),
          width: l
        })), this._circleCache.set(d, new Vi(u));
      }
      s.setImage(this._circleCache.get(d));
    }
    if (this.cesiumStyle.scale && s.getImage()) {
      const a = this.cesiumStyle.scale.evaluate(e);
      a && Number.isFinite(a) && s.getImage().setScale(a);
    }
    return this._evaluateStroke(e, s), s;
  }
  _evaluateStroke(e, s) {
    if (this.cesiumStyle.strokeColor) {
      const r = this.cesiumStyle.strokeColor.evaluateColor(e, ts);
      if (r) {
        const n = this.cesiumStyle.strokeWidth ? this.cesiumStyle.strokeWidth.evaluate(e) : 1;
        s.setStroke(new Be({
          width: Number.isFinite(n) ? n : 1,
          color: Fi(r)
        }));
      }
    }
  }
  get show() {
    return this._styleOptions.show;
  }
  set show(e) {
    this._styleOptions.show = e, this.cesiumStyle.show = e, this._styleChanged();
  }
  get color() {
    return this._styleOptions.color;
  }
  set color(e) {
    this._styleOptions.color = e, this.cesiumStyle.color = e, this._styleChanged();
  }
  get strokeColor() {
    return this._styleOptions.strokeColor;
  }
  set strokeColor(e) {
    this._styleOptions.strokeColor = e, this.cesiumStyle.strokeColor = e, this._styleChanged();
  }
  get strokeWidth() {
    return this._styleOptions.strokeWidth;
  }
  set strokeWidth(e) {
    this._styleOptions.strokeWidth = e, this.cesiumStyle.strokeWidth = e, this._styleChanged();
  }
  get image() {
    return this._styleOptions.image;
  }
  set image(e) {
    this._styleOptions.image = e, this.cesiumStyle.image = e, this._styleChanged();
  }
  get labelText() {
    return this._styleOptions.labelText;
  }
  set labelText(e) {
    this._styleOptions.labelText = e, this.cesiumStyle.labelText = e, this._styleChanged();
  }
  get labelColor() {
    return this._styleOptions.labelColor;
  }
  set labelColor(e) {
    this._styleOptions.labelColor = e, this.cesiumStyle.labelColor = e, this._styleChanged();
  }
  get font() {
    return this._styleOptions.font;
  }
  set font(e) {
    this._styleOptions.font = e, this.cesiumStyle.font = e, this._styleChanged();
  }
  get pointSize() {
    return this._styleOptions.pointSize;
  }
  set pointSize(e) {
    this._styleOptions.pointSize = e, this.cesiumStyle.pointSize = e, this._styleChanged();
  }
  destroy() {
    this._circleCache.clear(), super.destroy();
  }
}
mn.registerClass(tt.className, tt);
const Bu = new tt({});
function vv() {
  return he("VectorProperties");
}
var Tt;
(function(i) {
  i.CYLINDER = "cylinder", i.SPHERE = "sphere", i.ELLIPSOID = "ellipsoid", i.BOX = "box";
})(Tt || (Tt = {}));
function rs(i, t) {
  return i.type === t;
}
const xi = "2.1", mr = {
  clampToGround: Y.CLAMP_TO_GROUND,
  clampTo3DTiles: Y.CLAMP_TO_3D_TILE,
  clampToTerrain: Y.CLAMP_TO_TERRAIN,
  absolute: Y.NONE,
  relativeToGround: Y.RELATIVE_TO_GROUND,
  relativeTo3DTiles: Y.RELATIVE_TO_3D_TILE,
  relativeToTerrain: Y.RELATIVE_TO_TERRAIN
}, pr = {
  both: os.BOTH,
  cesium3DTile: os.CESIUM_3D_TILE,
  terrain: os.TERRAIN
};
function fo(i, t) {
  if (Array.isArray(i)) {
    const e = i.map((s) => k(s)).filter((s) => s != null);
    if (e.length === 4)
      return new wr(e[0], e[1], e[2], e[3]);
  }
  return t;
}
function go(i, t) {
  if (Array.isArray(i)) {
    const e = i.map((s) => k(s)).filter((s) => s != null);
    if (e.length === 3)
      return new _(e[0], e[1], e[2]);
  }
  return t;
}
function Os(i, t) {
  if (Array.isArray(i))
    return i.map((e) => k(e)).filter((e) => e != null && e > 0);
  {
    const e = k(i);
    if (e && e > 0)
      return [e];
  }
  return t ? Array.isArray(t) ? t : [t] : [];
}
function ar(i) {
  for (const [t, e] of Object.entries(mr))
    if (e === i)
      return t;
  throw new Error(`Unknown altitude mode ${i}`);
}
function Dn(i) {
  for (const [t, e] of Object.entries(pr))
    if (e === i)
      return t;
}
function Nn(i) {
  return i ? wr.pack(i, []) : void 0;
}
function Rn(i) {
  return i ? _.pack(i, []) : void 0;
}
class Gt {
  /**
   * @param  options
   */
  constructor(t) {
    h(this, "_altitudeMode");
    h(this, "_allowPicking");
    h(this, "_classificationType");
    h(this, "_scaleByDistance");
    h(this, "_eyeOffset");
    h(this, "_heightAboveGround");
    h(this, "_skirt");
    h(this, "_groundLevel");
    h(this, "_extrudedHeight");
    h(this, "_storeysAboveGround");
    h(this, "_storeysBelowGround");
    h(this, "_storeyHeightsAboveGround");
    h(this, "_storeyHeightsBelowGround");
    h(this, "_modelUrl");
    h(this, "_modelScaleX");
    h(this, "_modelScaleY");
    h(this, "_modelScaleZ");
    h(this, "_modelHeading");
    h(this, "_modelPitch");
    h(this, "_modelRoll");
    h(this, "_baseUrl");
    h(this, "_modelOptions");
    h(this, "_modelAutoScale");
    h(this, "_primitiveOptions");
    /**
     * Event raised when properties change. is passed an array of keys for the changed properties.
     * @readonly
     */
    h(this, "propertyChanged");
    const e = Gt.getDefaultOptions();
    this._altitudeMode = Ri(t.altitudeMode, mr, Y.CLAMP_TO_GROUND), this._allowPicking = ce(t.allowPicking, e.allowPicking), this._classificationType = Ri(t.classificationType, pr), this._scaleByDistance = fo(t.scaleByDistance, void 0), this._eyeOffset = go(t.eyeOffset, void 0), this._heightAboveGround = k(t.heightAboveGround, e.heightAboveGround), this._skirt = k(t.skirt, e.skirt), this._groundLevel = k(t.groundLevel, e.groundLevel), this._extrudedHeight = k(t.extrudedHeight, e.extrudedHeight), this._storeysAboveGround = ne(t.storeysAboveGround, e.storeysAboveGround), this._storeysBelowGround = ne(t.storeysBelowGround, e.storeysBelowGround), this._storeyHeightsAboveGround = Os(t.storeyHeightsAboveGround, e.storeyHeightsAboveGround), this._storeyHeightsBelowGround = Os(t.storeyHeightsBelowGround, e.storeyHeightsBelowGround), this._modelUrl = t.modelUrl ?? e.modelUrl, this._modelScaleX = k(t.modelScaleX, e.modelScaleX), this._modelScaleY = k(t.modelScaleY, e.modelScaleY), this._modelScaleZ = k(t.modelScaleZ, e.modelScaleZ), this._modelHeading = k(t.modelHeading, e.modelHeading), this._modelPitch = k(t.modelPitch, e.modelPitch), this._modelRoll = k(t.modelRoll, e.modelRoll), this._baseUrl = t.baseUrl ?? e.baseUrl, this._modelOptions = t.modelOptions || e.modelOptions, this._modelAutoScale = ce(t.modelAutoScale, e.modelAutoScale), this._primitiveOptions = t.primitiveOptions || e.primitiveOptions, this.propertyChanged = new L();
  }
  /**
   * Returns the default options for VectorProperties
   */
  static getDefaultOptions() {
    return {
      altitudeMode: "clampToGround",
      allowPicking: !0,
      classificationType: void 0,
      scaleByDistance: void 0,
      eyeOffset: void 0,
      heightAboveGround: void 0,
      skirt: 0,
      groundLevel: void 0,
      extrudedHeight: 0,
      storeysAboveGround: 0,
      storeysBelowGround: 0,
      storeyHeightsAboveGround: [],
      storeyHeightsBelowGround: [],
      modelUrl: void 0,
      modelScaleX: 1,
      modelScaleY: 1,
      modelScaleZ: 1,
      modelHeading: 0,
      modelPitch: 0,
      modelRoll: 0,
      modelOptions: void 0,
      modelAutoScale: !1,
      baseUrl: void 0,
      primitiveOptions: void 0
    };
  }
  get altitudeMode() {
    return this._altitudeMode;
  }
  set altitudeMode(t) {
    t !== this._altitudeMode && (S(t, aa(Y)), this._altitudeMode = t, this.propertyChanged.raiseEvent(["altitudeMode"]));
  }
  getAltitudeMode(t) {
    return Ri(t.get("olcs_altitudeMode"), mr, this._altitudeMode);
  }
  get allowPicking() {
    return this._allowPicking;
  }
  set allowPicking(t) {
    t !== this._allowPicking && (S(t, Boolean), this._allowPicking = t, this.propertyChanged.raiseEvent(["allowPicking"]));
  }
  getAllowPicking(t) {
    const e = t.get("olcs_allowPicking");
    return ce(e, this._allowPicking);
  }
  get classificationType() {
    return this._classificationType;
  }
  set classificationType(t) {
    t !== this._classificationType && (S(t, ie(aa(os))), this._classificationType = t, this.propertyChanged.raiseEvent(["classificationType"]));
  }
  getClassificationType(t) {
    return Ri(t.get("olcs_classificationType"), pr, this.classificationType);
  }
  get scaleByDistance() {
    return this._scaleByDistance;
  }
  set scaleByDistance(t) {
    wr.equals(t, this._scaleByDistance) || (S(t, ie(wr)), this._scaleByDistance = t, this.propertyChanged.raiseEvent(["scaleByDistance"]));
  }
  getScaleByDistance(t) {
    return fo(t.get("olcs_scaleByDistance"), this.scaleByDistance);
  }
  get eyeOffset() {
    return this._eyeOffset;
  }
  set eyeOffset(t) {
    _.equals(this.eyeOffset, t) || (S(t, ie(_)), this._eyeOffset = t, this.propertyChanged.raiseEvent(["eyeOffset"]));
  }
  getEyeOffset(t) {
    const e = t.get("olcs_eyeOffset");
    if (!e) {
      const s = t.get("olcs_zCoordinateEyeOffset");
      if (s)
        return vv().deprecate("zCoordinateEyeOffset", "use eyeOffset and provide [0,0,value]"), new _(0, 0, k(s, 0));
    }
    return go(e, this.eyeOffset);
  }
  get heightAboveGround() {
    return this._heightAboveGround;
  }
  set heightAboveGround(t) {
    t !== this._heightAboveGround && (S(t, ie(Number)), this._heightAboveGround = t, this.propertyChanged.raiseEvent(["heightAboveGround"]));
  }
  getHeightAboveGround(t) {
    return k(t.get("olcs_heightAboveGround"), this.heightAboveGround);
  }
  get skirt() {
    return this._skirt;
  }
  set skirt(t) {
    t !== this._skirt && (S(t, Number), this._skirt = t, this.propertyChanged.raiseEvent(["skirt"]));
  }
  getSkirt(t) {
    return k(t.get("olcs_skirt"), this.skirt);
  }
  get groundLevel() {
    return this._groundLevel;
  }
  set groundLevel(t) {
    t !== this._groundLevel && (S(t, ie(Number)), this._groundLevel = t, this.propertyChanged.raiseEvent(["groundLevel"]));
  }
  getGroundLevel(t) {
    return k(t.get("olcs_groundLevel"), this.groundLevel);
  }
  get extrudedHeight() {
    return this._extrudedHeight;
  }
  set extrudedHeight(t) {
    t !== this._extrudedHeight && (S(t, Number), this._extrudedHeight = t, this.propertyChanged.raiseEvent(["extrudedHeight"]));
  }
  getExtrudedHeight(t) {
    return k(t.get("olcs_extrudedHeight"), this.extrudedHeight);
  }
  get storeysAboveGround() {
    return this._storeysAboveGround;
  }
  set storeysAboveGround(t) {
    t !== this._storeysAboveGround && (S(t, Number), this._storeysAboveGround = Math.trunc(t), this.propertyChanged.raiseEvent(["storeysAboveGround"]));
  }
  getStoreysAboveGround(t) {
    return ne(t.get("olcs_storeysAboveGround"), this.storeysAboveGround);
  }
  get storeysBelowGround() {
    return this._storeysBelowGround;
  }
  set storeysBelowGround(t) {
    t !== this._storeysBelowGround && (S(t, Number), this._storeysBelowGround = Math.trunc(t), this.propertyChanged.raiseEvent(["storeysBelowGround"]));
  }
  getStoreysBelowGround(t) {
    return ne(t.get("olcs_storeysBelowGround"), this.storeysBelowGround);
  }
  get storeyHeightsAboveGround() {
    return this._storeyHeightsAboveGround.slice();
  }
  set storeyHeightsAboveGround(t) {
    Ke(t, this._storeyHeightsAboveGround) || (S(t, [Number]), this._storeyHeightsAboveGround = t, this.propertyChanged.raiseEvent(["storeyHeightsAboveGround"]));
  }
  getStoreyHeightsAboveGround(t) {
    return Os(t.get("olcs_storeyHeightsAboveGround"), this.storeyHeightsAboveGround);
  }
  get storeyHeightsBelowGround() {
    return this._storeyHeightsBelowGround.slice();
  }
  set storeyHeightsBelowGround(t) {
    Ke(t, this._storeyHeightsBelowGround) || (S(t, [Number]), this._storeyHeightsBelowGround = t, this.propertyChanged.raiseEvent(["storeyHeightsBelowGround"]));
  }
  getStoreyHeightsBelowGround(t) {
    return Os(t.get("olcs_storeyHeightsBelowGround"), this.storeyHeightsBelowGround);
  }
  get modelUrl() {
    return this._modelUrl;
  }
  set modelUrl(t) {
    S(t, ie(String)), this._modelUrl !== t && (this._modelUrl = t, this.propertyChanged.raiseEvent(["modelUrl"]));
  }
  getModelUrl(t) {
    const e = t.get("olcs_modelUrl");
    return e !== void 0 ? e : this.modelUrl;
  }
  get modelScaleX() {
    return this._modelScaleX;
  }
  set modelScaleX(t) {
    S(t, Number), this._modelScaleX !== t && (this._modelScaleX = t, this.propertyChanged.raiseEvent(["modelScaleX"]));
  }
  getModelScaleX(t) {
    return k(t.get("olcs_modelScaleX"), this.modelScaleX);
  }
  get modelScaleY() {
    return this._modelScaleY;
  }
  set modelScaleY(t) {
    S(t, Number), this._modelScaleY !== t && (this._modelScaleY = t, this.propertyChanged.raiseEvent(["modelScaleY"]));
  }
  getModelScaleY(t) {
    return k(t.get("olcs_modelScaleY"), this.modelScaleY);
  }
  get modelScaleZ() {
    return this._modelScaleZ;
  }
  set modelScaleZ(t) {
    S(t, Number), this._modelScaleZ !== t && (this._modelScaleZ = t, this.propertyChanged.raiseEvent(["modelScaleZ"]));
  }
  getModelScaleZ(t) {
    return k(t.get("olcs_modelScaleZ"), this.modelScaleZ);
  }
  get modelHeading() {
    return this._modelHeading;
  }
  set modelHeading(t) {
    S(t, Number), this._modelHeading !== t && (this._modelHeading = t, this.propertyChanged.raiseEvent(["modelHeading"]));
  }
  getModelHeading(t) {
    return k(t.get("olcs_modelHeading"), this.modelHeading);
  }
  get modelPitch() {
    return this._modelPitch;
  }
  set modelPitch(t) {
    S(t, Number), this._modelPitch !== t && (this._modelPitch = t, this.propertyChanged.raiseEvent(["modelPitch"]));
  }
  getModelPitch(t) {
    return k(t.get("olcs_modelPitch"), this.modelPitch);
  }
  get modelRoll() {
    return this._modelRoll;
  }
  set modelRoll(t) {
    S(t, Number), this._modelRoll !== t && (this._modelRoll = t, this.propertyChanged.raiseEvent(["modelRoll"]));
  }
  getModelRoll(t) {
    return k(t.get("olcs_modelRoll"), this.modelRoll);
  }
  /**
   * Model options are merged with the model definition from model url, scale and orientation and accepts any option
   * passed to a Cesium.Model.
   */
  get modelOptions() {
    return this._modelOptions;
  }
  set modelOptions(t) {
    S(t, ie(Object)), this._modelOptions !== t && (this._modelOptions = t, this.propertyChanged.raiseEvent(["modelOptions"]));
  }
  /**
   * Get the features or the properties modelOptions.
   * @param  feature
   */
  getModelOptions(t) {
    const e = t.get("olcs_modelOptions");
    if (e)
      return e;
    if (this.modelOptions)
      return this.modelOptions;
  }
  get modelAutoScale() {
    return this._modelAutoScale;
  }
  set modelAutoScale(t) {
    S(t, ie(Boolean));
    const e = !!t;
    this._modelAutoScale !== e && (this._modelAutoScale = e, this.propertyChanged.raiseEvent(["modelAutoScale"]));
  }
  getModelAutoScale(t) {
    const e = t.get("olcs_modelAutoScale");
    return e !== void 0 ? e : this.modelAutoScale;
  }
  get baseUrl() {
    return this._baseUrl;
  }
  set baseUrl(t) {
    S(t, ie(String)), this._baseUrl !== t && (this._baseUrl = t, this.propertyChanged.raiseEvent(["baseUrl"]));
  }
  getBaseUrl(t) {
    const e = t.get("olcs_baseUrl");
    return e !== void 0 ? e : this.baseUrl;
  }
  get primitiveOptions() {
    return this._primitiveOptions;
  }
  set primitiveOptions(t) {
    S(t, ie(Object)), this._primitiveOptions !== t && (this._primitiveOptions = t, this.propertyChanged.raiseEvent(["primitiveOptions"]));
  }
  getPrimitiveOptions(t) {
    const e = t.get("olcs_primitiveOptions");
    return e !== void 0 ? e : this.primitiveOptions;
  }
  _getBaseOptions(t) {
    return {
      // 0 is not a valid scale value and will crash cesium
      scale: [
        this.getModelScaleX(t) || 1,
        this.getModelScaleY(t) || 1,
        this.getModelScaleZ(t) || 1
      ],
      heading: this.getModelHeading(t),
      pitch: this.getModelPitch(t),
      roll: this.getModelRoll(t),
      autoScale: this.getModelAutoScale(t)
    };
  }
  /**
   * Returns the primive definition of this feature
   * @param  feature
   */
  getPrimitive(t) {
    const e = this.getPrimitiveOptions(t);
    return e != null && e.geometryOptions ? {
      ...this._getBaseOptions(t),
      primitiveOptions: e
    } : null;
  }
  getModel(t) {
    let e = this.getModelUrl(t);
    if (!e)
      return null;
    const s = this.getBaseUrl(t);
    return s && (e = new URL(e, s).toString()), {
      ...this._getBaseOptions(t),
      url: e
    };
  }
  /**
   * Determines if a feature (in general with a point geometry) should be rendered as a geometry (billboard & label etc) or a model or a primitive
   * @param feature
   */
  renderAs(t) {
    var s;
    if (t.get("olcs_modelUrl"))
      return "model";
    const e = t.get("olcs_primitiveOptions");
    return e != null && e.geometryOptions ? "primitive" : this.modelUrl ? "model" : (s = this.primitiveOptions) != null && s.geometryOptions ? "primitive" : "geometry";
  }
  /**
   * resets values, either given, or default Value raises propertyChanged event once;
   * @param  vcsMeta
   */
  setVcsMeta(t) {
    const e = Gt.getDefaultOptions();
    t.altitudeMode || (t.altitudeMode = ar(this.altitudeMode)), Object.assign(e, t), this.setValues(e);
  }
  /**
   * sets given values only raises propertyChanged event if a value has been set;
   * @param  options
   */
  setValues(t) {
    const e = Gt.getDefaultOptions(), s = [];
    if ("altitudeMode" in t) {
      const r = Ri(e.altitudeMode, mr, void 0), n = Ri(t.altitudeMode, mr, r);
      this._altitudeMode !== n && (this._altitudeMode = n, s.push("altitudeMode"));
    }
    if ("allowPicking" in t) {
      const r = ce(t.allowPicking, e.allowPicking);
      this._allowPicking !== r && (this._allowPicking = r, s.push("allowPicking"));
    }
    if ("classificationType" in t) {
      const r = Ri(e.classificationType, pr, void 0), n = Ri(t.classificationType, pr, r);
      this._classificationType !== n && (this._classificationType = n, s.push("classificationType"));
    }
    if ("scaleByDistance" in t) {
      const r = fo(t.scaleByDistance, void 0);
      wr.equals(r, this._scaleByDistance) || (this._scaleByDistance = r, s.push("scaleByDistance"));
    }
    if ("eyeOffset" in t) {
      const r = go(t.eyeOffset, void 0);
      _.equals(r, this._eyeOffset) || (this._eyeOffset = r, s.push("eyeOffset"));
    }
    if ("heightAboveGround" in t) {
      const r = k(t.heightAboveGround, e.heightAboveGround);
      r !== this._heightAboveGround && (this._heightAboveGround = r, s.push("heightAboveGround"));
    }
    if ("skirt" in t) {
      const r = k(t.skirt, e.skirt);
      r !== this._skirt && (this._skirt = r, s.push("skirt"));
    }
    if ("groundLevel" in t) {
      const r = k(t.groundLevel, e.groundLevel);
      r !== this._groundLevel && (this._groundLevel = r, s.push("groundLevel"));
    }
    if ("extrudedHeight" in t) {
      const r = k(t.extrudedHeight, e.extrudedHeight);
      r !== this._extrudedHeight && (this._extrudedHeight = r, s.push("extrudedHeight"));
    }
    if ("storeysAboveGround" in t) {
      const r = ne(t.storeysAboveGround, e.storeysAboveGround);
      r !== this._storeysAboveGround && (this._storeysAboveGround = r, s.push("storeysAboveGround"));
    }
    if ("storeysBelowGround" in t) {
      const r = ne(t.storeysBelowGround, e.storeysBelowGround);
      r !== this._storeysBelowGround && (this._storeysBelowGround = r, s.push("storeysBelowGround"));
    }
    if ("storeyHeightsAboveGround" in t) {
      const r = Os(t.storeyHeightsAboveGround, e.storeyHeightsAboveGround);
      Ke(r, this._storeyHeightsAboveGround) || (this._storeyHeightsAboveGround = r, s.push("storeyHeightsAboveGround"));
    }
    if ("storeyHeightsBelowGround" in t) {
      const r = Os(t.storeyHeightsBelowGround, e.storeyHeightsBelowGround);
      Ke(r, this._storeyHeightsBelowGround) || (this._storeyHeightsBelowGround = r, s.push("storeyHeightsBelowGround"));
    }
    if ("modelUrl" in t && t.modelUrl !== this._modelUrl && (this._modelUrl = t.modelUrl ?? "", s.push("modelUrl")), "modelScaleX" in t) {
      const r = k(t.modelScaleX, e.modelScaleX);
      r !== this._modelScaleX && (this._modelScaleX = r, s.push("modelScaleX"));
    }
    if ("modelScaleY" in t) {
      const r = k(t.modelScaleY, e.modelScaleY);
      r !== this._modelScaleY && (this._modelScaleY = r, s.push("modelScaleY"));
    }
    if ("modelScaleZ" in t) {
      const r = k(t.modelScaleZ, e.modelScaleZ);
      r !== this._modelScaleZ && (this._modelScaleZ = r, s.push("modelScaleZ"));
    }
    if ("modelHeading" in t) {
      const r = k(t.modelHeading, e.modelHeading);
      r !== this._modelHeading && (this._modelHeading = r, s.push("modelHeading"));
    }
    if ("modelPitch" in t) {
      const r = k(t.modelPitch, e.modelPitch);
      r !== this._modelPitch && (this._modelPitch = r, s.push("modelPitch"));
    }
    if ("modelRoll" in t) {
      const r = k(t.modelRoll, e.modelRoll);
      r !== this._modelRoll && (this._modelRoll = r, s.push("modelRoll"));
    }
    "modelOptions" in t && (Ke(this._modelOptions, t.modelOptions) || (this._modelOptions = t.modelOptions ? structuredClone(t.modelOptions) : void 0, s.push("modelOptions"))), "modelAutoScale" in t && this._modelAutoScale !== t.modelAutoScale && (this._modelAutoScale = !!t.modelAutoScale, s.push("modelAutoScale")), "baseUrl" in t && t.baseUrl !== this._baseUrl && (this._baseUrl = t.baseUrl ?? "", s.push("baseUrl")), "primitiveOptions" in t && (Ke(this._primitiveOptions, t.primitiveOptions) || (this._primitiveOptions = t.primitiveOptions ? structuredClone(t.primitiveOptions) : void 0, s.push("primitiveOptions"))), s.length && this.propertyChanged.raiseEvent(s);
  }
  getValues() {
    return {
      altitudeMode: ar(this.altitudeMode),
      allowPicking: this.allowPicking,
      classificationType: Dn(this.classificationType),
      scaleByDistance: Nn(this.scaleByDistance),
      eyeOffset: Rn(this.eyeOffset),
      heightAboveGround: this.heightAboveGround,
      skirt: this.skirt,
      groundLevel: this.groundLevel,
      extrudedHeight: this.extrudedHeight,
      storeysAboveGround: this.storeysAboveGround,
      storeysBelowGround: this.storeysBelowGround,
      storeyHeightsAboveGround: this.storeyHeightsAboveGround,
      storeyHeightsBelowGround: this.storeyHeightsBelowGround,
      modelUrl: this.modelUrl,
      modelScaleX: this.modelScaleX,
      modelScaleY: this.modelScaleY,
      modelScaleZ: this.modelScaleZ,
      modelHeading: this.modelHeading,
      modelPitch: this.modelPitch,
      modelRoll: this.modelRoll,
      modelAutoScale: this.modelAutoScale,
      modelOptions: this.modelOptions,
      baseUrl: this.baseUrl,
      primitiveOptions: this.primitiveOptions
    };
  }
  /**
   * The common vector properties for the input features.
   * @param features Features for which the vector property values should be returned.
   * @returns The common vector properties for the features. When a/all feature(s) does not has a property set, the layer or, if not set, the default value is returned. If features have different values for a property, the property key is not added to the returned obeject. If feature array is empty, an empty object is returned.
   */
  getValuesForFeatures(t) {
    const e = {};
    if (!t.length)
      return e;
    function s(N) {
      return N.every((rt, Nt, Ai) => Nt === 0 ? !0 : Ke(rt, Ai[0]));
    }
    const r = t.map((N) => this.getAltitudeMode(N));
    s(r) && (e.altitudeMode = ar(r[0]));
    const n = t.map((N) => this.getAllowPicking(N));
    s(n) && (e.allowPicking = n[0]);
    const a = t.map((N) => this.getClassificationType(N));
    s(a) && (e.classificationType = Dn(a[0]));
    const o = t.map((N) => Nn(this.getScaleByDistance(N)));
    s(o) && (e.scaleByDistance = o[0]);
    const l = t.map((N) => Rn(this.getEyeOffset(N)));
    s(l) && (e.eyeOffset = l[0]);
    const c = t.map((N) => this.getHeightAboveGround(N));
    s(c) && (e.heightAboveGround = c[0]);
    const d = t.map((N) => this.getSkirt(N));
    s(d) && (e.skirt = d[0]);
    const u = t.map((N) => this.getGroundLevel(N));
    s(u) && (e.groundLevel = u[0]);
    const f = t.map((N) => this.getExtrudedHeight(N));
    s(f) && (e.extrudedHeight = f[0]);
    const g = t.map((N) => this.getStoreysAboveGround(N));
    s(g) && (e.storeysAboveGround = g[0]);
    const m = t.map((N) => this.getStoreysBelowGround(N));
    s(m) && (e.storeysBelowGround = m[0]);
    const p = t.map((N) => this.getStoreyHeightsAboveGround(N));
    s(p) && (e.storeyHeightsAboveGround = p[0]);
    const y = t.map((N) => this.getStoreyHeightsBelowGround(N));
    s(y) && (e.storeyHeightsBelowGround = y[0]);
    const v = t.map((N) => this.getModelUrl(N));
    s(v) && (e.modelUrl = v[0]);
    const w = t.map((N) => this.getModelScaleX(N));
    s(w) && (e.modelScaleX = w[0]);
    const C = t.map((N) => this.getModelScaleY(N));
    s(C) && (e.modelScaleY = C[0]);
    const x = t.map((N) => this.getModelScaleZ(N));
    s(x) && (e.modelScaleZ = x[0]);
    const E = t.map((N) => this.getModelHeading(N));
    s(E) && (e.modelHeading = E[0]);
    const I = t.map((N) => this.getModelPitch(N));
    s(I) && (e.modelPitch = I[0]);
    const R = t.map((N) => this.getModelRoll(N));
    s(R) && (e.modelRoll = R[0]);
    const D = t.map((N) => this.getModelAutoScale(N));
    s(D) && (e.modelAutoScale = D[0]);
    const X = t.map((N) => this.getModelOptions(N));
    s(X) && (e.modelOptions = X[0]);
    const te = t.map((N) => this.getPrimitiveOptions(N));
    s(te) && (e.primitiveOptions = te[0]);
    const j = t.map((N) => this.getBaseUrl(N));
    return s(j) && (e.baseUrl = j[0]), e;
  }
  /**
   * Sets vector property options on a array of features. When a property equals the value that is returned from the getter of the VectorProperties instance, the property is unset from the feature(s).
   * @param options The vector property options to be set on the features.
   * @param features The features to set the vector property options on.
   */
  setValuesForFeatures(t, e) {
    const s = this.getValues(), r = [];
    Object.entries(t).forEach(([n, a]) => {
      const o = n;
      r.push({
        key: o,
        value: a,
        set: !Ke(a, s[o])
      });
    }), e.forEach((n) => {
      r.forEach(({ key: a, set: o, value: l }) => {
        const c = `olcs_${a}`;
        o ? n.set(c, l) : n.unset(c);
      });
    });
  }
  // XXX ugly design, this does NOT return a VcsMeta (missing version) but is missued to get config objects too often to change
  getVcsMeta(t) {
    const e = t || Gt.getDefaultOptions(), s = {};
    return ar(this.altitudeMode) !== e.altitudeMode && (s.altitudeMode = ar(this.altitudeMode)), this.allowPicking !== e.allowPicking && (s.allowPicking = this.allowPicking), Dn(this.classificationType) !== e.classificationType && (s.classificationType = Dn(this.classificationType)), Ke(Nn(this.scaleByDistance), e.scaleByDistance) || (s.scaleByDistance = Nn(this.scaleByDistance)), Ke(Rn(this.eyeOffset), e.eyeOffset) || (s.eyeOffset = Rn(this.eyeOffset)), this.heightAboveGround !== e.heightAboveGround && (s.heightAboveGround = this.heightAboveGround), this.skirt !== e.skirt && (s.skirt = this.skirt), this.groundLevel !== e.groundLevel && (s.groundLevel = this.groundLevel), this.extrudedHeight !== e.extrudedHeight && (s.extrudedHeight = this.extrudedHeight), this.storeysAboveGround !== e.storeysAboveGround && (s.storeysAboveGround = this.storeysAboveGround), this.storeysBelowGround !== e.storeysBelowGround && (s.storeysBelowGround = this.storeysBelowGround), Ke(this.storeyHeightsAboveGround, e.storeyHeightsAboveGround) || (s.storeyHeightsAboveGround = this.storeyHeightsAboveGround), Ke(this.storeyHeightsBelowGround, e.storeyHeightsBelowGround) || (s.storeyHeightsBelowGround = this.storeyHeightsBelowGround), this.modelUrl !== e.modelUrl && (s.modelUrl = this.modelUrl), this.modelScaleX !== e.modelScaleX && (s.modelScaleX = this.modelScaleX), this.modelScaleY !== e.modelScaleY && (s.modelScaleY = this.modelScaleY), this.modelScaleZ !== e.modelScaleZ && (s.modelScaleZ = this.modelScaleZ), this.modelHeading !== e.modelHeading && (s.modelHeading = this.modelHeading), this.modelPitch !== e.modelPitch && (s.modelPitch = this.modelPitch), this.modelRoll !== e.modelRoll && (s.modelRoll = this.modelRoll), this.baseUrl !== e.baseUrl && (s.baseUrl = this.baseUrl), s;
  }
  /**
   * destroys the vectorProperties and removes all listeners
   */
  destroy() {
    this.propertyChanged.destroy();
  }
}
function Vu(i, t) {
  if (i.image && i.image.src && /^data:/.test(i.image.src))
    if (t) {
      let e = t.indexOf(i.image.src);
      e === -1 && (t.push(i.image.src), e = t.length - 1), i.image.src = `:${e}`;
    } else
      i.image = {
        // XXX is this the correct fallback?
        radius: 5
      };
  return i;
}
function Sv(i, t = { version: xi }) {
  return i instanceof ge ? t.style = Vu(i.toJSON(), t.embeddedIcons) : i instanceof tt && (t.style = i.toJSON()), t;
}
function Sa(i, t) {
  if (ws(i, je(li, { type: String }))) {
    if (i instanceof li)
      return i;
    {
      const e = mn.createFromTypeOptions(i);
      if (e)
        return e instanceof ge && t instanceof ge ? e.assign(t.clone().assign(e)) : e;
    }
  }
  return t || Bu.clone();
}
class Li extends st {
  /**
   * @param  options
   */
  constructor(e) {
    super(e);
    h(this, "_style");
    h(this, "_defaultStyle");
    /**
     * An event, called when the style of the layer changes. Is passed the new style item as its value.
     */
    h(this, "styleChanged", new L());
    /**
     * a height offset for rendering of a balloon for a feature of this layer.
     */
    h(this, "balloonHeightOffset");
    h(this, "_splitDirection", we.NONE);
    /**
     * raised if the split direction changes, is passed the split direction as its only argument
     */
    h(this, "splitDirectionChanged", new L());
    /**
     * FeatureVisibility tracks the highlighting and hiding of features on this layer
     */
    h(this, "featureVisibility");
    const s = Li.getDefaultOptions();
    this._style = this.getStyleOrDefaultStyle(e.style), this._defaultStyle = this._style, this.balloonHeightOffset = ne(e.balloonHeightOffset, s.balloonHeightOffset), e.splitDirection && (this._splitDirection = e.splitDirection === "left" ? we.LEFT : we.RIGHT), this.featureVisibility = e.featureVisibility || new $a();
  }
  static get className() {
    return "FeatureLayer";
  }
  static getDefaultOptions() {
    return {
      ...st.getDefaultOptions(),
      style: void 0,
      balloonHeightOffset: 10,
      splitDirection: void 0
    };
  }
  /**
   * The style the layer had at construction
   */
  get defaultStyle() {
    return this._defaultStyle;
  }
  /**
   * style, use setStyle to change
   */
  get style() {
    return this._style;
  }
  /**
   * The splitDirection to be applied - for 3D vector features currently only working on points with a Model
   */
  get splitDirection() {
    return this._splitDirection;
  }
  set splitDirection(e) {
    e !== this._splitDirection && (this.getImplementations().forEach((s) => {
      s.updateSplitDirection(e);
    }), this._splitDirection = e, this.splitDirectionChanged.raiseEvent(this._splitDirection));
  }
  getImplementationOptions() {
    return {
      ...super.getImplementationOptions(),
      globalHider: this.globalHider,
      featureVisibility: this.featureVisibility,
      style: this.style,
      splitDirection: this.splitDirection
    };
  }
  setGlobalHider(e) {
    super.setGlobalHider(e), this.forceRedraw();
  }
  // eslint-disable-next-line class-methods-use-this
  getStyleOrDefaultStyle(e, s) {
    return Sa(e, s);
  }
  /**
   * Sets the style based on a styleName on a layer
   */
  setStyle(e, s) {
    S(e, je(K, li, Function)), e instanceof li ? this._style = e : (this._style = new ge({}), this._style.style = e), this.getImplementations().forEach((r) => {
      r.updateStyle(this._style, s);
    }), this.styleChanged.raiseEvent(this._style);
  }
  /**
   * Clears the style of this layer
   */
  clearStyle() {
    this.setStyle(this.defaultStyle);
  }
  toJSON() {
    const e = super.toJSON();
    return this.getStyleOrDefaultStyle().equals(this._style) || (e.style = this.style.toJSON()), this._splitDirection !== we.NONE && (e.splitDirection = this._splitDirection === we.RIGHT ? "right" : "left"), e;
  }
  destroy() {
    this.featureVisibility && this.featureVisibility.destroy(), this.styleChanged.destroy(), this.splitDirectionChanged.destroy(), super.destroy();
  }
}
ke.registerClass(Li.className, Li);
class Ui extends jt {
  /**
   * @param  [uniqueKey='name'] - a key to maintain uniquely within the collection. passing false disables uniqueness.
   */
  constructor(e) {
    super(e);
    /**
     * Event raised if an item is relocated within the collection. Is passed the moved item.
     */
    h(this, "moved");
    h(this, "_previousIndexSymbol");
    this.moved = new L(), this._previousIndexSymbol = Symbol("previousIndex");
  }
  static from(e, s) {
    const r = new Ui(s);
    if (e)
      for (const n of e)
        r.add(n);
    return r;
  }
  /**
   * Get the symbol which is attached to an item prior to its removal. If an item is removed, the current index of the item
   * is set on the item with this symbol.
   */
  get previousIndexSymbol() {
    return this._previousIndexSymbol;
  }
  /**
   * Returns an item at index.
   * @param  index
   */
  get(e) {
    return this._array[e];
  }
  /**
   * Adds an item to the collection. Can optionally be passed an index at which to insert the item.
   * @param  item - the item to be inserted
   * @param  index - an optional index at which to insert the item. clipped to the last entry
   * @returns  the index at which the item was inserted
   */
  add(e, s) {
    if (this._checkUniqueness(e)) {
      let r = this._array.length;
      return s != null && s < this._array.length ? (r = s >= 0 ? s : 0, this._array.splice(r, 0, e)) : this._array.push(e), this.added.raiseEvent(e), r;
    }
    return null;
  }
  remove(e) {
    e[this._previousIndexSymbol] = this._array.indexOf(e), super.remove(e);
  }
  _move(e, s, r) {
    let n = r;
    return n = n >= 0 ? n : 0, n = n < this._array.length ? n : this._array.length - 1, s !== n && (this._array.splice(s, 1), this._array.splice(n, 0, e), this.moved.raiseEvent(e)), n;
  }
  /**
   * Moves an item to a provided index
   * @returns  the new index of the item
   */
  moveTo(e, s) {
    const r = this._array.indexOf(e);
    return r > -1 ? this._move(e, r, s) : null;
  }
  /**
   * Lowers an item within the array
   * @param  [steps=1] - an integer number to lower by
   * @returns  the new index of the item
   */
  lower(e, s = 1) {
    const r = this._array.indexOf(e);
    return r > -1 ? this._move(e, r, r - Math.ceil(s)) : null;
  }
  /**
   * Raises an item within the array
   * @param  [steps=1] - an integer number to lower by
   * @returns  the new index of the item
   */
  raise(e, s = 1) {
    const r = this._array.indexOf(e);
    return r > -1 ? this._move(e, r, r + Math.ceil(s)) : null;
  }
  /**
   * Returns the index of an item or -1 if it is not part of this collection
   */
  indexOf(e) {
    return this._array.indexOf(e);
  }
  /**
   * Returns the index of a key. Returns undefined, if there is no uniqueness constraint
   */
  indexOfKey(e) {
    if (this.uniqueKey)
      return this._array.findIndex((s) => s[this.uniqueKey] === e);
  }
  destroy() {
    super.destroy(), this.moved.destroy();
  }
}
class wv {
  constructor() {
    h(this, "layers", /* @__PURE__ */ new Map());
  }
  /**
   * registers a Layer as Exclusive, the activation of a layer triggers the deactivation of all other exclusive Layers.
   * The layer collection adds exclusive layers to the manager on adding the layer to the collection.
   * @param  layer - layer to register
   */
  registerLayer(t) {
    const { exclusiveGroups: e } = t;
    e.length > 0 && (e.forEach((s) => {
      this.layers.has(s) || this.layers.set(s, /* @__PURE__ */ new Set()), this.layers.get(s).add(t);
    }), t.active && this.handleLayerActivated(t));
  }
  /**
   * Removes a layer from tracking. Layer collections remove the layer once they are removed from them.
   * @param  layer - layer to unregister
   */
  unregisterLayer(t) {
    const { exclusiveGroups: e } = t;
    e.length > 0 && e.forEach((s) => {
      this.layers.get(s).delete(t);
    });
  }
  handleSplitDirectionChanged(t) {
    t.active && this.handleLayerActivated(t);
  }
  /**
   * handles the changing of a layer
   * @param  layer
   */
  handleLayerActivated(t) {
    const { exclusiveGroups: e } = t;
    if (e.length > 0) {
      const s = t.splitDirection || 0;
      e.forEach((r) => {
        this.layers.has(r) && this.layers.get(r).forEach((n) => {
          n !== t && !(s && n.splitDirection && n.splitDirection !== s) && n.deactivate();
        });
      });
    }
  }
  handleExclusiveGroupsChanged(t) {
    [...this.layers.values()].forEach((e) => {
      e.delete(t);
    }), this.registerLayer(t);
  }
  /**
   * Gets all layers in the given group
   * @param  group
   */
  getActiveLayersForGroup(t) {
    const e = this.layers.get(t);
    if (e) {
      const s = [];
      return e.forEach((r) => {
        r.active && s.push(r);
      }), s;
    }
    return [];
  }
  /**
   * Clears all layer groups
   */
  clear() {
    this.layers.clear();
  }
  /**
   * Destroys the ExclusiveManager
   */
  destroy() {
    this.clear();
  }
}
const Cv = Number.MAX_SAFE_INTEGER;
class Ei extends Ui {
  constructor() {
    super();
    h(this, "_layerEventListeners");
    h(this, "_zIndexSymbol");
    /**
     * Event raised, when a layer of this collection changes its state. Passed the layer.
     */
    h(this, "stateChanged");
    /**
     * The exclusive manager for this collection. Layers within this collection are automatically added and tracked.
     */
    h(this, "exclusiveManager");
    /**
     * The global hider for this collection.
     */
    h(this, "_globalHider");
    /**
     * Locale for this layerCollection, will be synchronized by the vcsApp, if part of an vcsApp.
     * This Locale will be set on all Member Layers. On setting the Locale this will trigger a reload of all locale
     * aware layers.
     */
    h(this, "_locale");
    this._layerEventListeners = {}, this._zIndexSymbol = Symbol("zIndex"), this.stateChanged = new L(), this.exclusiveManager = new wv(), this._globalHider = new el(), this._locale = "en";
  }
  /**
   * Creates a LayerCollection from an iterable of layers, such as an Array.
   * @param  iterable
   */
  static from(e) {
    const s = new Ei();
    if (e)
      for (const r of e)
        s.add(r);
    return s;
  }
  /**
   * A symbol to describe the local z index of a layer. The local z index must not equal the layers z index, but is
   * always consistent in comparison to the neighbouring layers. If a layer is moved other then by z index, the collection
   * ensures consistency by setting a new local z index if needed.
   */
  get zIndexSymbol() {
    return this._zIndexSymbol;
  }
  /**
   * The current global hider of these layers
   */
  get globalHider() {
    return this._globalHider;
  }
  /**
   * The current global hider of these layers
   * @param  globalHider
   */
  set globalHider(e) {
    S(e, el), this._globalHider = e, this._array.forEach((s) => {
      s.setGlobalHider(this._globalHider);
    });
  }
  get locale() {
    return this._locale;
  }
  set locale(e) {
    S(e, String), this._locale !== e && (this._locale = e, [...this].forEach((s) => {
      s.locale = this._locale;
    }));
  }
  _listenToLayerEvents(e) {
    const s = e.stateChanged.addEventListener((o) => {
      o === ve.ACTIVE && this.exclusiveManager.handleLayerActivated(e), this.stateChanged.raiseEvent(e);
    }), r = e.zIndexChanged.addEventListener(() => {
      this._zIndexChanged(e);
    }), n = e.exclusiveGroupsChanged.addEventListener(() => {
      this.exclusiveManager.handleExclusiveGroupsChanged(e);
    }), a = [s, r, n];
    e.splitDirectionChanged && a.push(e.splitDirectionChanged.addEventListener(() => {
      this.exclusiveManager.handleSplitDirectionChanged(e);
    })), this._layerEventListeners[e.name] = a;
  }
  /**
   * Determines the location in the array before the first entry with a higher local z index or null if there is no such position
   * @param  zIndex
   * @private
   */
  _findZIndexPosition(e) {
    const s = this._array.findIndex(
      // @ts-ignore
      (r) => r[this._zIndexSymbol] > e
    );
    return s > -1 ? s : null;
  }
  /**
   * This is callback for a layers zIndex changed. It reevaluates the array given the new zIndex
   * an moves the specified layer to its new location determined by findeZIndexPosition or the end of the array failing that.
   * @param  layer
   * @private
   */
  _zIndexChanged(e) {
    const s = this.indexOf(e);
    if (s > -1) {
      e[this._zIndexSymbol] = e.zIndex;
      let r = this._findZIndexPosition(e.zIndex);
      r != null && r > 0 && r > s && (r -= 1), r = r ?? this._array.length - 1, this._move(e, s, r), this._ensureLocalZIndex(e);
    }
  }
  /**
   * Ensures the local z index is consistent with the neighbours of a given layer.
   * e.g. the layer on elower must have a lower or equal zIndex
   * and the one higher a higher or equal zIndex.
   */
  _ensureLocalZIndex(e) {
    const s = this.indexOf(e), r = e[this._zIndexSymbol];
    if (s > 0) {
      const n = this._array[s - 1][this._zIndexSymbol];
      n > r && (e[this._zIndexSymbol] = n);
    }
    if (s < this._array.length - 1) {
      const n = this._array[s + 1][this._zIndexSymbol];
      n < r && (e[this._zIndexSymbol] = n);
    }
  }
  /**
   * Adds a layer to the collection. Can optionally be passed an index at which to insert the layer.
   * The layer locale will be set to the same locale of the layerCollection. This will trigger a forceRedraw
   * of the layer if the layer locale is different and the layer is locale aware.
   * @param  layer
   * @param  index
   * @returns  returns the layer index or null, if the layers name is not unique
   */
  add(e, s) {
    let r = s;
    s == null && (r = this._findZIndexPosition(e.zIndex));
    const n = super.add(e, r);
    return n != null && (e[this._zIndexSymbol] = e.zIndex, e.setGlobalHider(this._globalHider), e.locale = this.locale, this._ensureLocalZIndex(e), this._listenToLayerEvents(e), this.exclusiveManager.registerLayer(e)), n;
  }
  _remove(e) {
    return this._layerEventListeners[e.name] && (this._layerEventListeners[e.name].forEach((s) => {
      s();
    }), delete this._layerEventListeners[e.name]), delete e[this._zIndexSymbol], e.setGlobalHider(), this.exclusiveManager.unregisterLayer(e), super._remove(e);
  }
  clear() {
    Object.values(this._layerEventListeners).flat().forEach((e) => {
      e();
    }), this._array.forEach((e) => {
      delete e[this._zIndexSymbol];
    }), this.exclusiveManager.clear(), this._layerEventListeners = {}, super.clear();
  }
  destroy() {
    Object.values(this._layerEventListeners).flat().forEach((e) => {
      e();
    }), this._layerEventListeners = {}, this.exclusiveManager.destroy(), this._globalHider.destroy(), super.destroy();
  }
}
var tl;
(function(i) {
  i[i.INACTIVE = 1] = "INACTIVE", i[i.ACTIVE = 2] = "ACTIVE", i[i.LOADING = 4] = "LOADING";
})(tl || (tl = {}));
const Ht = tl, J = Symbol("vcsLayerName");
function Rh() {
  return he("vcMap");
}
class ci extends Ut {
  /**
   * @param  options
   */
  constructor(e) {
    super(e);
    h(this, "mapElement");
    h(this, "_target");
    /**
     * The layer collection of this map. LayerCollections can be shared among maps.
     * When adding the map to a {@link MapCollection}, the layer collection of the {@link MapCollection} will be set.
     */
    h(this, "_layerCollection");
    /**
     * Whether to destroy the layerCollection when destroying the map. Defaults to
     * false if passing in a LayerCollection and true if a LayerCollection is created.
     * Is set to false, when setting a different LayerCollection.
     */
    h(this, "destroyLayerCollection");
    h(this, "_collectionListeners");
    h(this, "initialized");
    h(this, "_movementApiCallsDisabled", !1);
    h(this, "_movementKeyEventsDisabled", !1);
    h(this, "_movementPointerEventsDisabled", !1);
    h(this, "movementDisabledChanged");
    /**
     * The name of a map to fall back on, if this map cant show a viewpoint
     */
    h(this, "fallbackMap");
    /**
     * instead of using a fallback map, this map will fail to activate if another map is active and the current viewpoint cannot be shown
     */
    h(this, "fallbackToCurrentMap");
    h(this, "_visualizations");
    h(this, "_state");
    /**
     * Event raised when the maps state changes. Is passed the {@link MapState} as its only argument.
     */
    h(this, "stateChanged");
    /**
     * Event raised then the map has a pointer interaction. Raises {@link MapEvent}.
     */
    h(this, "pointerInteractionEvent");
    /**
     * The split position to use on this map. Is set by the mapCollection
     */
    h(this, "_splitPosition");
    h(this, "_postRender");
    const s = ci.getDefaultOptions();
    this.mapElement = document.createElement("div"), this.mapElement.setAttribute("id", Xe()), this.mapElement.classList.add("mapElement"), this.mapElement.style.display = "none", this._target = null, e.target && this.setTarget(e.target), this._layerCollection = e.layerCollection || new Ei(), this.destroyLayerCollection = !e.layerCollection, this._collectionListeners = [], this._setLayerCollectionListeners(), this.initialized = !1, this.movementDisabledChanged = new L(), this.fallbackMap = e.fallbackMap || null, this.fallbackToCurrentMap = ce(e.fallbackToCurrentMap, s.fallbackToCurrentMap), this._visualizations = /* @__PURE__ */ new Map(), this._state = Ht.INACTIVE, this.stateChanged = new L(), this.pointerInteractionEvent = new L(), this._splitPosition = 0.5, this._postRender = new L();
  }
  static get className() {
    return "VcsMap";
  }
  static getDefaultOptions() {
    return {
      fallbackMap: void 0,
      fallbackToCurrentMap: !1
    };
  }
  /**
   * Whether the map is active or not
   */
  get active() {
    return this._state === Ht.ACTIVE;
  }
  /**
   * Whether the map is loading or not
   */
  get loading() {
    return this._state === Ht.LOADING;
  }
  /**
   * The currently set HTML element in which to render the map
   */
  get target() {
    return this._target;
  }
  set movementDisabled(e) {
    this._movementApiCallsDisabled = e, this._movementKeyEventsDisabled = e, this._movementPointerEventsDisabled = e, Rh().deprecate("movementDisabled", "disableMovement");
  }
  /**
   * @deprecated use disableMovement() for setting and movementApiCallsDisabled, movementKeyEventsDisabled and movementPointerEventsDisabled getter
   */
  get movementDisabled() {
    return Rh().deprecate("movementDisabled", 'use the following getters: "movementApiCallsDisabled", "movementKeyEventsDisabled", "movementPointerEventsDisabled"'), this._movementApiCallsDisabled && this._movementKeyEventsDisabled && this._movementPointerEventsDisabled;
  }
  /** Whether api calls like gotoViewpoint & setting of oblique images are disabled */
  get movementApiCallsDisabled() {
    return this._movementApiCallsDisabled;
  }
  /** Whether movement related key events like the arrow keys for navigating in map are disabled. */
  get movementKeyEventsDisabled() {
    return this._movementKeyEventsDisabled;
  }
  /** Whether movement related pointer events for navigating in map are disabled. */
  get movementPointerEventsDisabled() {
    return this._movementPointerEventsDisabled;
  }
  /**
   * The layer collection of this map. LayerCollections can be shared among maps.
   * When adding the map to a , the layer collection of the  will be set.
   * When setting the layer collection, the destroyLayerCollection flag is automatically set to false.
   */
  get layerCollection() {
    return this._layerCollection;
  }
  /**
   * @param  layerCollection
   */
  set layerCollection(e) {
    S(e, Ei), this.destroyLayerCollection = !1, [...this._layerCollection].forEach((s) => {
      s.removedFromMap(this);
    }), this._layerCollection = e, this.active && [...this._layerCollection].forEach((s) => {
      s.mapActivated(this);
    }), this._setLayerCollectionListeners();
  }
  get splitPosition() {
    return this._splitPosition;
  }
  /**
   * The splitPosition should always be aligned with the mapCollection's splitPosition.
   * Use mapCollection to change splitPosition.
   */
  set splitPosition(e) {
    if (S(e, Number), e < 0 || e > 1)
      throw new Error("Position must be between 0 and 1");
    this._splitPosition = e;
  }
  /**
   * An event raised on the maps post render
   */
  get postRender() {
    return this._postRender;
  }
  _setLayerCollectionListeners() {
    this._collectionListeners.forEach((e) => {
      e();
    }), this._collectionListeners = [
      this.layerCollection.moved.addEventListener((e) => {
        this.indexChanged(e);
      }),
      this.layerCollection.added.addEventListener((e) => {
        this._layerAdded(e);
      }),
      this.layerCollection.removed.addEventListener((e) => {
        this._layerRemoved(e);
      })
    ];
  }
  /**
   * Determines whether this map can show this viewpoint. Returns true in any other map then {@link ObliqueMap}
   */
  // eslint-disable-next-line class-methods-use-this
  canShowViewpoint(e) {
    return Promise.resolve(!0);
  }
  /**
   * Sets the map target.
   */
  setTarget(e) {
    S(e, ie(je(String, HTMLElement))), this._target && this._target.removeChild(this.mapElement), this._target = typeof e == "string" ? document.getElementById(e) : e, this._target && this._target.appendChild(this.mapElement);
  }
  // eslint-disable-next-line class-methods-use-this,no-empty-function
  async initialize() {
    return Promise.resolve();
  }
  /**
   * is called if a layer changes its position in the layerCollection.
   */
  // eslint-disable-next-line no-unused-vars,class-methods-use-this
  indexChanged(e) {
  }
  /**
   * is called if a layer is added to the layerCollection.
   */
  _layerAdded(e) {
    this.active && e.mapActivated(this);
  }
  /**
   * is called if a layer is added to the layerCollection.
   */
  _layerRemoved(e) {
    e.removedFromMap(this);
  }
  /**
   * Validates a visualization. A visualization must have the vcsLayeName symbol set and a layer with said name must be
   * part of the maps layerCollection.
   */
  validateVisualization(e) {
    const s = e[J];
    return s == null ? (this.getLogger().warning("item is missing vcsLayerName symbol"), !1) : this.layerCollection.hasKey(s);
  }
  /**
   * Adds a visualization to the visualizations map for its layer. The visualization must be valid, use validateVisualization first
   */
  addVisualization(e) {
    if (!this.validateVisualization(e))
      throw new Error("Visualization item is not valid, validate before adding");
    const s = e[J];
    this._visualizations.has(s) || this._visualizations.set(s, /* @__PURE__ */ new Set()), this._visualizations.get(s).add(e);
  }
  /**
   * Removes a visualization
   */
  removeVisualization(e) {
    const s = e[J], r = s ? this._visualizations.get(s) : void 0;
    r && s && (r.delete(e), r.size === 0 && this._visualizations.delete(s));
  }
  /**
   * Gets the visualizations for a specific layer.
   */
  getVisualizationsForLayer(e) {
    return this._visualizations.get(e.name);
  }
  /**
   * Get all visualizations added to this map.
   */
  getVisualizations() {
    return [...this._visualizations.values()].map((e) => [...e]).flat();
  }
  /**
   * activates the map, if necessary initializes the map.
   * Once the promise resolves, the map can still be inactive, if deactivate was called while the map was activating.
   */
  async activate() {
    if (this._state === Ht.INACTIVE) {
      if (this._state = Ht.LOADING, this.stateChanged.raiseEvent(Ht.LOADING), this.mapElement.style.display = "", await this.initialize(), this._state !== Ht.LOADING || (this._state = Ht.ACTIVE, await Promise.all([...this.layerCollection].map((e) => e.mapActivated(this))), this._state !== Ht.ACTIVE))
        return;
      this.stateChanged.raiseEvent(this._state);
    }
  }
  /**
   * deactivates the map
   */
  deactivate() {
    this._state !== Ht.INACTIVE && (this.mapElement.style.display = "none", this._state = Ht.INACTIVE, [...this.layerCollection].forEach((e) => {
      e.mapDeactivated(this);
    }), this.stateChanged.raiseEvent(this._state));
  }
  /**
   * prevent all movement, including api calls (gotoViewpoint, setting oblique images), key and pointer events.
   */
  disableMovement(e) {
    const s = ws(e, Boolean) ? {
      apiCalls: e,
      pointerEvents: e,
      keyEvents: e
    } : e;
    this._movementApiCallsDisabled = s.apiCalls, this._movementKeyEventsDisabled = s.keyEvents, this._movementPointerEventsDisabled = s.pointerEvents, this.movementDisabledChanged.raiseEvent(s);
  }
  /**
   * sets the view to the given viewpoint
   * @param _viewpoint
   * @param _optMaximumHeight during animation (can be used to get rid of the bunny hop)
   * gotoViewpoint
   */
  // eslint-disable-next-line no-unused-vars,class-methods-use-this
  gotoViewpoint(e, s) {
    return Promise.resolve();
  }
  /**
   * Returns the most precise viewpoint possible in ObliqueMap.
   */
  // eslint-disable-next-line class-methods-use-this
  getViewpoint() {
    return Promise.resolve(null);
  }
  /**
   * Returns an approximate viewpoint in ObliqueMap, not requesting terrain.
   */
  // eslint-disable-next-line class-methods-use-this
  getViewpointSync() {
    return null;
  }
  /**
   * Resolution in meters per pixe
   * @param _coordinate - coordinate in mercator for which to determine resolution. only required in 3D
   */
  // eslint-disable-next-line class-methods-use-this,no-unused-vars
  getCurrentResolution(e) {
    return 1;
  }
  // eslint-disable-next-line no-unused-vars,class-methods-use-this
  pointIsVisible(e) {
    return !1;
  }
  /**
   * Requests this map to render when possible
   */
  // eslint-disable-next-line class-methods-use-this
  requestRender() {
  }
  toJSON() {
    const e = super.toJSON();
    return this.fallbackMap && (e.fallbackMap = this.fallbackMap), this.fallbackToCurrentMap && (e.fallbackToCurrentMap = this.fallbackToCurrentMap), e;
  }
  /**
   * disposes the map
   */
  destroy() {
    super.destroy(), this.mapElement && (this.mapElement.parentElement && this.mapElement.parentElement.removeChild(this.mapElement), this.mapElement = document.createElement("div")), this._target = null, this._collectionListeners.forEach((e) => {
      e();
    }), this._collectionListeners = [], this.layerCollection && [...this.layerCollection].forEach((e) => {
      e.removedFromMap(this);
    }), this.stateChanged && this.stateChanged.destroy(), this.destroyLayerCollection && this.layerCollection && this.layerCollection.destroy(), this.pointerInteractionEvent && this.pointerInteractionEvent.destroy(), this._layerCollection = new Ei(), this._layerCollection.destroy(), this._postRender.destroy();
  }
}
Ks.registerClass(ci.className, ci);
var F;
(function(i) {
  i[i.NONE = 2] = "NONE", i[i.ALT = 4] = "ALT", i[i.CTRL = 8] = "CTRL", i[i.SHIFT = 16] = "SHIFT", i[i.ALL = 30] = "ALL";
})(F || (F = {}));
var P;
(function(i) {
  i[i.NONE = 0] = "NONE", i[i.CLICK = 32] = "CLICK", i[i.DBLCLICK = 64] = "DBLCLICK", i[i.DRAG = 128] = "DRAG", i[i.DRAGSTART = 256] = "DRAGSTART", i[i.DRAGEND = 512] = "DRAGEND", i[i.MOVE = 1024] = "MOVE", i[i.DRAGEVENTS = 896] = "DRAGEVENTS", i[i.CLICKMOVE = 1056] = "CLICKMOVE", i[i.ALL = 2016] = "ALL";
})(P || (P = {}));
var Ne;
(function(i) {
  i[i.LEFT = 2048] = "LEFT", i[i.RIGHT = 4096] = "RIGHT", i[i.MIDDLE = 8192] = "MIDDLE", i[i.ALL = 14336] = "ALL";
})(Ne || (Ne = {}));
var at;
(function(i) {
  i[i.DOWN = 1] = "DOWN", i[i.UP = 2] = "UP", i[i.MOVE = 3] = "MOVE";
})(at || (at = {}));
function Fh(i, t, e) {
  const s = e.indexOfKey(t[J]);
  if (s > -1) {
    const r = i.getArray();
    if (!r.includes(t)) {
      let n = r.findIndex((a) => e.indexOfKey(a[J]) > s);
      n === -1 && (n = r.length), i.insertAt(n, t);
    }
  }
}
class qr extends ci {
  constructor() {
    super(...arguments);
    h(this, "_olMap", null);
    h(this, "_olListeners", []);
  }
  static get className() {
    return "BaseOLMap";
  }
  get splitPosition() {
    return super.splitPosition;
  }
  set splitPosition(e) {
    super.splitPosition = e, this.requestRender();
  }
  get olMap() {
    return this._olMap;
  }
  _raisePointerInteraction(e, s) {
    const r = {
      "-1": Ne.ALL,
      0: Ne.LEFT,
      1: Ne.MIDDLE,
      2: Ne.RIGHT
    };
    let n = e.originalEvent.shiftKey ? F.SHIFT : F.NONE;
    n = e.originalEvent.ctrlKey ? F.CTRL : n, n = e.originalEvent.altKey ? F.ALT : n, n !== F.NONE && e.preventDefault(), e.originalEvent.preventDefault();
    const a = [e.coordinate[0], e.coordinate[1]];
    this.pointerInteractionEvent.raiseEvent({
      map: this,
      position: a,
      positionOrPixel: a,
      windowPosition: H.fromArray(e.pixel, 0, new H()),
      key: n,
      pointer: r[e.originalEvent.button || 0],
      pointerEvent: s
    });
  }
  setTarget(e) {
    super.setTarget(e), this._olMap && this.target && this._olMap.updateSize();
  }
  initialize() {
    if (!this._olMap) {
      this._olMap = new rf({
        layers: [],
        controls: [],
        interactions: nf({
          altShiftDragRotate: !1,
          pinchRotate: !1,
          shiftDragZoom: !1,
          doubleClickZoom: !1
        }),
        target: this.mapElement
      });
      const e = (
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        this._olMap.on("pointerdown", (a) => {
          this._raisePointerInteraction(a, at.DOWN);
        })
      ), s = (
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        this._olMap.on("pointerup", (a) => {
          this._raisePointerInteraction(a, at.UP);
        })
      ), r = this._olMap.on("pointermove", (a) => {
        this._raisePointerInteraction(a, at.MOVE);
      }), n = this._olMap.on("postrender", (a) => {
        this.postRender.raiseEvent({ map: this, originalEvent: a });
      });
      this._olListeners.push(e, s, r, n);
    }
    return Promise.resolve();
  }
  async activate() {
    await super.activate(), this.active && this._olMap && this._olMap.updateSize();
  }
  indexChanged(e) {
    const s = this.getVisualizationsForLayer(e);
    s && s.forEach((r) => {
      const n = this._olMap.getLayers();
      n.remove(r), Fh(n, r, this.layerCollection);
    });
  }
  addOLLayer(e) {
    this.validateVisualization(e) && (this.addVisualization(e), Fh(this._olMap.getLayers(), e, this.layerCollection));
  }
  /**
   * Internal API for deregistering representations.
   */
  removeOLLayer(e) {
    this.removeVisualization(e), this._olMap && this._olMap.getLayers().remove(e);
  }
  disableMovement(e) {
    super.disableMovement(e), this._olMap && this._olMap.getInteractions().forEach((s) => {
      s.setActive(!this.movementPointerEventsDisabled);
    });
  }
  // eslint-disable-next-line no-unused-vars
  getCurrentResolution(e) {
    const s = this.olMap ? this.olMap.getView() : null;
    return s ? s.getResolution() ?? 1 : 1;
  }
  requestRender() {
    this._olMap && this._olMap.render();
  }
  destroy() {
    this._olMap && this._olMap.setTarget(), le(this._olListeners), super.destroy();
  }
}
Ks.registerClass(qr.className, qr);
class Pe extends qr {
  /**
   * @param  options
   */
  constructor(e) {
    super(e);
    h(this, "fixedNorthOrientation");
    const s = Pe.getDefaultOptions();
    this.fixedNorthOrientation = ce(e.fixedNorthOrientation, s.fixedNorthOrientation);
  }
  static get className() {
    return "OpenlayersMap";
  }
  static getDefaultOptions() {
    return {
      ...ci.getDefaultOptions(),
      fixedNorthOrientation: !0
    };
  }
  async initialize() {
    this.initialized || (await super.initialize(), this.olMap.setView(new ul({
      center: [1.2309226203948376e6, 6350766117974091e-9],
      zoom: 13
    })), this.initialized = !0);
  }
  getViewpoint() {
    return Promise.resolve(this.getViewpointSync());
  }
  getViewpointSync() {
    if (!this.olMap)
      return null;
    const e = this.olMap.getView(), s = e.getCenter();
    if (!s)
      return null;
    const r = $e(e.getProjection(), "EPSG:4326"), n = Math.PI / 3, a = this.olMap.getViewport(), o = {
      height: a.offsetHeight || 1,
      width: a.offsetWidth || 1
    }, l = o.width / o.height, c = Math.atan(Math.tan(n * 0.5) / l) * 2, d = r(s.slice(0, 2), void 0, void 0), u = e.getProjection().getMetersPerUnit() ?? 1, g = (e.getResolution() ?? 1) * o.height, m = Math.cos(Math.abs(b.toRadians(d[1]))), p = g * u * m, y = Math.abs(p / 2 / Math.tan(c / 2)), v = -b.toDegrees(e.getRotation()), w = d, C = -90;
    return new It({
      groundPosition: w,
      pitch: C,
      heading: v,
      distance: y
    });
  }
  gotoViewpoint(e) {
    if (this.movementApiCallsDisabled || !e.isValid() || !this.olMap)
      return Promise.resolve();
    let { heading: s } = e;
    this.fixedNorthOrientation && (s = 0);
    const r = this.olMap.getView(), n = $e("EPSG:4326", r.getProjection());
    let a = [];
    e.groundPosition ? a = e.groundPosition.slice(0, 2) : a = e.cameraPosition.slice(0, 2);
    const { distance: o } = e, l = n(a, void 0, void 0), c = Math.PI / 3, d = this.olMap.getViewport(), u = {
      height: d.offsetHeight ? d.offsetHeight : 1,
      width: d.offsetWidth ? d.offsetWidth : 1
    }, f = u.width / u.height, g = Math.atan(Math.tan(c * 0.5) / f) * 2, m = 2 * (o ?? 1) * Math.tan(g / 2), p = r.getProjection().getMetersPerUnit() ?? 1, y = Math.cos(Math.abs(b.toRadians(a[1]))), w = m / p / y / u.height;
    if (e.animate) {
      let C = 0;
      return !this.fixedNorthOrientation && s != null && (C = -b.toRadians(s)), new Promise((x) => {
        r.animate({
          duration: e.duration ? e.duration * 1e3 : 100,
          center: l,
          easing: af,
          // XXX map to viewpoint easingFunctionName?
          resolution: w,
          rotation: C
        }, () => {
          x();
        });
      });
    } else
      r.setCenter(l), r.setResolution(w), !this.fixedNorthOrientation && s != null && r.setRotation(-b.toRadians(s));
    return Promise.resolve();
  }
  pointIsVisible(e) {
    if (!this.olMap)
      return !1;
    const s = this.olMap.getView(), r = s.calculateExtent(this.olMap.getSize()), n = $e(s.getProjection(), "EPSG:4326"), a = [r[0], r[3]], o = [r[2], r[1]], l = [
      n(a, void 0, void 0),
      n(o, void 0, void 0)
    ];
    return Lc(Ir(l), e[0], e[1]);
  }
  toJSON() {
    const e = super.toJSON(), s = Pe.getDefaultOptions();
    return this.fixedNorthOrientation !== s.fixedNorthOrientation && (e.fixedNorthOrientation = this.fixedNorthOrientation), e;
  }
}
Ks.registerClass(Pe.className, Pe);
class es extends Ut {
  constructor(e, s) {
    super(s);
    h(this, "_map");
    h(this, "url");
    h(this, "_state", ve.INACTIVE);
    h(this, "_initialized", !1);
    h(this, "headers");
    this._map = e, this.url = s.url, this.headers = s.headers;
  }
  static get className() {
    return "LayerImplementation";
  }
  get map() {
    if (!this._map)
      throw new Error("Accessing destroyed implementation");
    return this._map;
  }
  /**
   * Whether this implementation has been initialized (e.g. activated at least once)
   */
  get initialized() {
    return this._initialized;
  }
  get active() {
    return this._state === ve.ACTIVE;
  }
  get loading() {
    return this._state === ve.LOADING;
  }
  /**
   * interface to initialize this implementation, is used to setup elements which have to be created only once.
   * Has to set this.initialized = true;
   */
  initialize() {
    return this._initialized = !0, Promise.resolve();
  }
  /**
   * activates the implementation, if the map is also active. calls initialize (only use internally)
   * Once the promise resolves, the layer can still be inactive, if deactivate was called while initializing the layer.
   */
  async activate() {
    this.map.active && !this.active && (this._state = ve.LOADING, await this.initialize(), this.loading && (this._state = ve.ACTIVE));
  }
  /**
   * deactivates the implementation (only use internally)
   */
  deactivate() {
    this._state = ve.INACTIVE;
  }
  /**
   * destroys this implementation, after destroying the implementation cannot be used anymore.
   */
  destroy() {
    this._initialized = !1, this._state = ve.INACTIVE, this._map = void 0, super.destroy();
  }
}
class qa extends es {
  constructor(e, s) {
    super(e, s);
    h(this, "olLayer", null);
    h(this, "splitDirection");
    h(this, "_splitDirectionRenderListeners", null);
    this.splitDirection = s.splitDirection;
  }
  static get className() {
    return "LayerOpenlayersImpl";
  }
  async initialize() {
    this.initialized || (this.olLayer = this.getOLLayer(), this.olLayer[J] = this.name, this.map.addOLLayer(this.olLayer)), await super.initialize(), this.updateSplitDirection(this.splitDirection);
  }
  async activate() {
    await super.activate(), this.active && this.olLayer.setVisible(!0);
  }
  deactivate() {
    super.deactivate(), this.olLayer && this.olLayer.setVisible(!1);
  }
  /**
   * returns the ol Layer
   * @returns {import("ol/layer").Layer<import("ol/source/Source").default>}
   */
  // eslint-disable-next-line class-methods-use-this
  getOLLayer() {
    throw new Error();
  }
  updateSplitDirection(e) {
    var s;
    this.splitDirection = e, this.initialized && (this.splitDirection === we.NONE && this._splitDirectionRenderListeners ? (le(this._splitDirectionRenderListeners), this._splitDirectionRenderListeners = null, (s = this.olLayer) == null || s.changed()) : e !== we.NONE && !this._splitDirectionRenderListeners && (this._splitDirectionRenderListeners = [], this._splitDirectionRenderListeners.push(this.olLayer.on("prerender", this._splitPreRender.bind(this))), this._splitDirectionRenderListeners.push(this.olLayer.on("postrender", (r) => {
      r.context.restore();
    })), this.olLayer.changed()));
  }
  _splitPreRender(e) {
    const s = e.context, r = s.canvas.width * this.map.splitPosition;
    s.save(), s.beginPath(), this.splitDirection === we.LEFT ? s.rect(0, 0, r, s.canvas.height) : s.rect(r, 0, s.canvas.width - r, s.canvas.height), s.clip();
  }
  destroy() {
    this.olLayer && this.map.removeOLLayer(this.olLayer), this.olLayer = null, this._splitDirectionRenderListeners && (le(this._splitDirectionRenderListeners), this._splitDirectionRenderListeners = null), super.destroy();
  }
}
const Is = Symbol("FVlastUpdated"), yr = Symbol("GlobalHiderLastUpdated");
function Mv(i, t) {
  Object.keys(i.highlightedObjects).forEach((e) => {
    const s = t.getFeatureById(e);
    s && !i.hasHighlightFeature(e, s) && i.addHighlightFeature(e, s);
  }), Object.keys(i.hiddenObjects).forEach((e) => {
    const s = t.getFeatureById(e);
    s && !i.hasHiddenFeature(e, s) && i.addHiddenFeature(e, s);
  }), t[Is] = Date.now();
}
function xv(i, t) {
  Object.keys(i.hiddenObjects).forEach((e) => {
    const s = t.getFeatureById(e);
    s && !i.hasFeature(e, s) && i.addFeature(e, s);
  }), t[yr] = Date.now();
}
function Dl(i, t, e) {
  const s = t.on("addfeature", (r) => {
    if (!r.feature)
      return;
    const { feature: n } = r, a = n.getId();
    i.highlightedObjects[a] && i.addHighlightFeature(a, n), i.hiddenObjects[a] && i.addHiddenFeature(a, n), e.hiddenObjects[a] && e.addFeature(a, n);
    const o = Date.now();
    t[Is] = o, t[yr] = o;
  });
  return (!t[Is] || t[Is] < i.lastUpdated) && Mv(i, t), (!t[yr] || t[yr] < i.lastUpdated) && xv(e, t), [
    i.changed.addEventListener(({ action: r, ids: n }) => {
      r === fe.HIGHLIGHT ? (n.forEach((a) => {
        const o = t.getFeatureById(a);
        o && i.addHighlightFeature(a, o);
      }), t[Is] = Date.now()) : r === fe.HIDE && (n.forEach((a) => {
        const o = t.getFeatureById(a);
        o && i.addHiddenFeature(a, o);
      }), t[Is] = Date.now());
    }),
    e.changed.addEventListener(({ action: r, ids: n }) => {
      r === fe.HIDE && (n.forEach((a) => {
        const o = t.getFeatureById(a);
        o && e.addFeature(a, o);
      }), t[yr] = Date.now());
    }),
    () => {
      le(s);
    }
  ];
}
class ju extends qa {
  constructor(e, s) {
    super(e, s);
    h(this, "source");
    h(this, "style");
    h(this, "maxResolution");
    h(this, "minResolution");
    h(this, "featureVisibility");
    h(this, "_featureVisibilityListeners", []);
    h(this, "olLayer", null);
    h(this, "globalHider");
    this.source = s.source, this.style = s.style, this.maxResolution = s.maxResolution, this.minResolution = s.minResolution, this.featureVisibility = s.featureVisibility, this.globalHider = s.globalHider;
  }
  static get className() {
    return "VectorOpenlayersImpl";
  }
  // eslint-disable-next-line no-unused-vars
  updateStyle(e, s) {
    this.style = e, this.initialized && this.olLayer.setStyle(this.style.style);
  }
  getOLLayer() {
    const e = new Ic({
      visible: !1,
      source: this.source,
      style: this.style.style
    });
    return this.minResolution && e.setMinResolution(this.minResolution), this.maxResolution && e.setMaxResolution(this.maxResolution), e;
  }
  async activate() {
    this.active || (await super.activate(), this.active && this._featureVisibilityListeners.length === 0 && (this._featureVisibilityListeners = Dl(this.featureVisibility, this.source, this.globalHider)));
  }
  deactivate() {
    super.deactivate(), this._featureVisibilityListeners.forEach((e) => {
      e();
    }), this._featureVisibilityListeners = [];
  }
  setVisibility(e) {
    this.initialized && this.olLayer.setVisible(e);
  }
  destroy() {
    this._featureVisibilityListeners.forEach((e) => {
      e();
    }), this._featureVisibilityListeners = [], super.destroy();
  }
}
function Ev(i) {
  const t = i.getStride(), e = i.getFlatCoordinates();
  if (e.length > 0) {
    const s = Math.floor(e.length / t), r = new Array(s);
    for (let n = 0; n < s; n++) {
      const a = n * t;
      r[n] = new Array(t);
      for (let o = 0; o < t; o++)
        r[n][o] = e[a + o];
    }
    return r;
  }
  return [];
}
function Wt(i, t) {
  if (!t && i instanceof of)
    return Ev(i);
  const e = t;
  let s = null;
  return i instanceof Ve ? s = [e] : i instanceof xt ? s = e : i instanceof ht ? s = e.reduce((r, n) => r.concat(n)) : i instanceof dl ? s = e : i instanceof Fa ? s = e.reduce((r, n) => r.concat(n)) : i instanceof ks ? s = e.reduce((r, n) => r.concat(n)).reduce((r, n) => r.concat(n)) : i instanceof bt ? s = e : i instanceof Yi && (s = i.getGeometries().map((r, n) => Wt(r, e == null ? void 0 : e[n])).reduce((r, n) => r.concat(n))), s;
}
function $u(i, t) {
  const e = Vn(z.mercatorToWgs84(i), t, Math.PI / 2), s = z.wgs84ToMercator(e), r = i[0] - s[0], n = i[1] - s[1], a = r * r, o = n * n, l = Math.sqrt(a + o);
  return new bt(i, l);
}
function qu(i) {
  return i instanceof bt ? Tc(i) : (i instanceof ht && i.unset("_vcsGeomType"), i);
}
function il(i) {
  const [t, e] = i[i.length - 1];
  i[0][0] === t && i[0][1] === e || i.push(i[0].slice());
}
function Gh(i) {
  const [t, e] = i[i.length - 1];
  i[0][0] === t && i[0][1] === e && i.pop();
}
function Uu(i) {
  if (i instanceof ht) {
    const t = i.getCoordinates();
    t.forEach((e) => {
      Gh(e);
    }), i.setCoordinates(t);
  } else if (i instanceof ks) {
    const t = i.getCoordinates();
    t.forEach((e) => {
      e.forEach((s) => {
        Gh(s);
      });
    }), i.setCoordinates(t);
  }
}
function Ov(i) {
  let t = 0;
  const e = i.length;
  for (let s = 0; s <= e - 2; s++) {
    const r = i[s], n = i[s + 1];
    t += r[0] * n[1] - r[1] * n[0];
  }
  return t /= 2, t;
}
function bv(i) {
  return Ov(i) < 0 && i.reverse(), i;
}
function vt(i) {
  return i === "XY" || i === "XYM";
}
function z1(i) {
  const t = i.getLayout();
  if (vt(t))
    return;
  const e = i.getCoordinates();
  Wt(i, e).forEach((r) => {
    t === "XYZM" ? r[2] = r.pop() : r.pop();
  }), i.setCoordinates(e, t === "XYZM" ? "XYM" : "XY");
}
async function H1(i, t, e) {
  const s = i.getLayout(), r = i.getCoordinates(), n = Wt(i, r), a = n.map((o) => fn(o));
  if (e === Y.CLAMP_TO_GROUND ? await t.sampleHeightMostDetailed(a) : t.terrainProvider.availability ? await Ys(t.terrainProvider, a) : a.forEach((o) => {
    o.height = 0;
  }), s === "XY" || s === "XYM") {
    const o = Math.max(...a.map((l) => l.height));
    n.forEach((l, c) => {
      s === "XYM" && (n[c][3] = l[2]), n[c][2] = o;
    });
  } else {
    const o = n.reduce((l, c, d) => {
      const u = a[d].height - c[2];
      return Math.max(u, l);
    }, -1 / 0);
    Number.isFinite(o) && o !== 0 && n.forEach((l, c) => {
      n[c][2] += o;
    });
  }
  i.setCoordinates(r, s === "XYM" || s === "XYZM" ? "XYZM" : "XYZ");
}
async function Wu(i, t, e) {
  const s = i.getLayout(), r = i.getCoordinates(), n = Wt(i, r), a = n.map((o) => fn(o));
  e === Y.CLAMP_TO_GROUND ? await t.sampleHeightMostDetailed(a) : t.terrainProvider.availability ? await Ys(t.terrainProvider, a) : a.forEach((o) => {
    o.height = 0;
  }), a.forEach((o, l) => {
    s === "XYM" && (n[l][3] = n[l][2]), n[l][2] = o.height;
  }), i.setCoordinates(r, s === "XYM" || s === "XYZM" ? "XYZM" : "XYZ");
}
async function Pv(i, t, e) {
  vt(i.getLayout()) && await Wu(i, t, e);
}
function kh(i, t) {
  const e = i.getLayout(), s = i.getCoordinates();
  Wt(i, s).forEach((n) => {
    e === "XYM" && (n[3] = n[2]), n[2] = t;
  }), i.setCoordinates(s, e === "XYM" || e === "XYZM" ? "XYZM" : "XYZ");
}
async function B1(i, t, e) {
  const s = i.clone(), r = s.getGeometry();
  if (!r)
    return null;
  const n = t.getAltitudeMode(s);
  let a = t.getGroundLevel(s);
  if (n === Y.NONE)
    a != null ? kh(r, a) : vt(r.getLayout()) && await Pv(r, e, Y.CLAMP_TO_GROUND);
  else if (Ot(n))
    a != null ? kh(r, a) : await Wu(r, e, n !== Y.CLAMP_TO_TERRAIN ? Y.CLAMP_TO_GROUND : Y.CLAMP_TO_TERRAIN);
  else if (ui(n)) {
    const o = kl(r);
    await Promise.all(o.map(async (l) => {
      const c = Rl(s, l, t);
      if ({ groundLevel: a } = c, c.clampOrigin) {
        const m = [
          fn(c.clampOrigin)
        ];
        c.heightReference === Y.RELATIVE_TO_TERRAIN ? await Ys(e.terrainProvider, m) : await e.sampleHeightMostDetailed(m), a = m[0].height;
      }
      const d = l.getCoordinates(), u = Wt(l, d), { heightAboveGround: f } = c, g = f == null ? (m) => {
        m[2] += a;
      } : (m) => {
        m[2] = a + f;
      };
      u.forEach(g), l.setCoordinates(d, "XYZ");
    })), r instanceof dl ? r.setCoordinates(o.map((l) => l.getCoordinates())) : r instanceof ks ? r.setCoordinates(o.map((l) => l.getCoordinates())) : r instanceof Fa ? r.setCoordinates(o.map((l) => l.getCoordinates())) : r instanceof Yi && r.setGeometries(o);
  }
  return s.set("olcs_altitudeMode", "absolute"), s.unset("olcs_groundLevel"), s.unset("olcs_heightAboveGround"), s;
}
function zh(i, t, e) {
  const s = Math.abs(i), r = [];
  if (t.length) {
    let n = 0;
    for (let o = 0; o < t.length; o++)
      if (n += t[o], n < s)
        r.push(t[o]);
      else
        return r.push(t[o] - (n - s)), r;
    const a = t[t.length - 1];
    for (; n < s; )
      if (n += a, n < s)
        r.push(a);
      else
        return r.push(a - (n - s)), r;
  } else if (e)
    return new Array(e).fill(s / e);
  return [s];
}
function Hh(i, t) {
  if (i && t.length) {
    const e = i - t.length;
    e > 0 ? t.push(...new Array(e).fill(t[t.length - 1])) : e < 0 && t.splice(t.length + e), i > 100 && t.splice(100);
  } else
    t.splice(0);
}
function Lv(i, t) {
  const e = [];
  let s = t;
  return i.storeyHeightsAboveGround.forEach((r) => {
    const n = s + r;
    e.push({
      currentHeight: s,
      extrudedHeight: n
    }), s = n;
  }), s = t, i.storeyHeightsBelowGround.forEach((r) => {
    const n = s - r;
    e.push({
      currentHeight: s,
      extrudedHeight: n
    }), s = n;
  }), { storeys: e, skirtLevel: s };
}
function Ot(i) {
  return i === Y.CLAMP_TO_GROUND || i === Y.CLAMP_TO_TERRAIN || i === Y.CLAMP_TO_3D_TILE;
}
function ui(i) {
  return i === Y.RELATIVE_TO_GROUND || i === Y.RELATIVE_TO_TERRAIN || i === Y.RELATIVE_TO_3D_TILE;
}
function Nl(i) {
  return i === Y.NONE;
}
function Iv(i) {
  return i === Y.CLAMP_TO_GROUND ? Y.RELATIVE_TO_GROUND : i === Y.CLAMP_TO_TERRAIN ? Y.RELATIVE_TO_TERRAIN : Y.RELATIVE_TO_3D_TILE;
}
function Tv(i, t) {
  const e = t.getExtrudedHeight(i);
  let s = t.getStoreysAboveGround(i), r = t.getStoreysBelowGround(i), n = t.getStoreyHeightsAboveGround(i), a = t.getStoreyHeightsBelowGround(i);
  e && (e > 0 ? (n = zh(e, n, s), s = n.length, a = [], r = 0) : e < 0 && (a = zh(e, a, r), r = a.length, n = [], s = 0)), Hh(s, n), Hh(r, a);
  const o = t.getSkirt(i);
  return {
    extruded: !!(n.length || a.length || o),
    storeyHeightsAboveGround: n,
    storeyHeightsBelowGround: a,
    skirt: o
  };
}
function Av(i) {
  const t = i.getStride(), e = i.getFlatCoordinates();
  let s = 0, r = 0;
  for (let a = 0; a < e.length; a += t)
    s += e[a], r += e[a + 1];
  const n = e.length / t;
  return [s / n, r / n];
}
function Yu(i) {
  if (vt(i.getLayout()))
    throw new Error("expected geometry to have an YXZ geometry layout");
  const t = i.getStride(), e = i.getFlatCoordinates();
  let s = 1 / 0;
  for (let r = 0; r < e.length; r += t) {
    const n = e[r + 2];
    s = n < s ? n : s;
  }
  return s;
}
function Rl(i, t, e) {
  const s = Tv(i, e);
  let r = e.getAltitudeMode(i), n;
  const a = t.getLayout(), o = e.getGroundLevel(i);
  if (vt(a) && Nl(r) && o == null && (r = Y.CLAMP_TO_GROUND), Ot(r)) {
    const c = t.getType();
    let d = !1;
    if ((c === "Point" || c === "MultiPoint") && (d = e.renderAs(i) !== "geometry"), s.extruded || d)
      r = Iv(r), n = 0;
    else
      return {
        heightReference: r,
        layout: a
      };
  }
  if (ui(r)) {
    n = e.getHeightAboveGround(i) ?? n ?? (vt(a) ? 0 : void 0);
    const c = o != null ? void 0 : Av(t), d = !vt(a) && n == null && (!s.extruded || s.extruded && s.storeyHeightsAboveGround.length + s.storeyHeightsBelowGround.length === 1);
    return {
      ...s,
      heightReference: r,
      layout: a,
      heightAboveGround: n,
      clampOrigin: c,
      groundLevel: o,
      perPositionHeight: d
    };
  }
  const l = !vt(a) && o == null && (!s.extruded || s.extruded && s.storeyHeightsAboveGround.length + s.storeyHeightsBelowGround.length === 1);
  return {
    ...s,
    groundLevelOrMinHeight: o ?? Yu(t),
    perPositionHeight: l,
    heightReference: r,
    layout: a
  };
}
function Dv(i, t) {
  let e = 0;
  if (t.heightReference === Y.NONE)
    e = t.groundLevelOrMinHeight;
  else if (ui(t.heightReference)) {
    const s = t;
    s.heightAboveGround != null ? e = s.heightAboveGround : e = Yu(i), s.groundLevel && (e += s.groundLevel);
  }
  return e;
}
function Xu(i) {
  if (Ot(i.heightReference)) {
    const s = vt(i.layout);
    return (r) => {
      const n = z.mercatorToWgs84(r);
      return n[2] = s ? 0 : n[2], n;
    };
  } else if (ui(i.heightReference)) {
    const { heightAboveGround: s, groundLevel: r } = i;
    return (n) => {
      const a = z.mercatorToWgs84(n);
      return s != null && (a[2] = s), r && (a[2] += r), a;
    };
  }
  const { groundLevelOrMinHeight: t, perPositionHeight: e } = i;
  return (s) => {
    const r = z.mercatorToWgs84(s);
    return !e && t && (r[2] = t), r;
  };
}
function Ua(i) {
  const t = Xu(i);
  return (e) => {
    const s = t(e);
    return _.fromDegrees(s[0], s[1], s[2]);
  };
}
function Zu(i, t, e, s) {
  const r = {
    ...i,
    perPositionHeight: e,
    extrudedHeight: s
  };
  return e || (r.height = t), new Bf(r);
}
function Nv(i, t, e, s, r) {
  return [
    {
      type: "solid",
      geometry: Zu(i, e, s, r),
      heightInfo: t
    }
  ];
}
function Rv(i, t, e, s, r) {
  return [
    {
      type: "outline",
      geometry: new Hf({
        ...i,
        height: s ? void 0 : e,
        extrudedHeight: r,
        perPositionHeight: s,
        vertexFormat: Hs.FLAT_VERTEX_FORMAT
      }),
      heightInfo: t
    }
  ];
}
function Fv(i, t, e, s) {
  return [
    {
      type: "fill",
      geometry: Zu(i, e, s),
      heightInfo: t
    }
  ];
}
function Ju(i, t) {
  var r;
  const e = k((r = t.getStroke()) == null ? void 0 : r.getWidth(), 1), s = [];
  return s.push({
    positions: i.polygonHierarchy.positions,
    width: e
  }), i.polygonHierarchy.holes.forEach((n) => {
    s.push({
      positions: n.positions,
      width: e
    });
  }), s;
}
function Gv(i, t, e) {
  return Ju(i, e).map((s) => ({
    type: "groundLine",
    geometry: new gl(s),
    heightInfo: t
  }));
}
function kv(i, t, e) {
  return Ju(i, e).map((s) => ({
    type: "line",
    geometry: new ls(s),
    heightInfo: t
  }));
}
function zv(i, t) {
  let e;
  const s = [], r = i.getLinearRings(), n = Ua(t);
  for (let a = 0; a < r.length; a++) {
    const l = r[a].getCoordinates().map(n);
    _.equals(l[0], l[l.length - 1]) || l.push(l[0]), a === 0 ? e = l : s.push(new jo(l));
  }
  return {
    polygonHierarchy: new jo(e, s)
  };
}
function Ku(i) {
  if (i.getType() !== "Polygon")
    return !1;
  const t = i.getFlatCoordinates(), e = i.getEnds(), s = i.getStride();
  if (!e.every((a, o) => {
    const l = o ? e[o - 1] : 0;
    return a - l >= s * 3;
  }))
    return !1;
  const n = s * 3 * i.getLinearRingCount();
  return t && t.length >= n && i.getLinearRingCount() ? t.every((a) => Number.isFinite(a)) : !1;
}
let mo;
function Hv() {
  return mo || (mo = {
    type: "polygon",
    getGeometryOptions: zv,
    createSolidGeometries: Nv,
    createOutlineGeometries: Rv,
    createFillGeometries: Fv,
    createGroundLineGeometries: Gv,
    createLineGeometries: kv,
    validateGeometry: Ku
  }), mo;
}
function Qu(i, t, e, s) {
  const r = {
    ...i,
    granularity: 0.02,
    extrudedHeight: s
  };
  if (!e)
    r.height = t;
  else {
    const n = ee.fromCartesian(i.center);
    r.height = n.height;
  }
  return new jf(r);
}
function Bv(i, t, e, s, r) {
  return [
    {
      type: "solid",
      geometry: Qu(i, e, s, r),
      heightInfo: t
    }
  ];
}
function Vv(i, t, e, s, r) {
  const n = {
    ...i,
    granularity: 0.02,
    extrudedHeight: r
  };
  if (!s)
    n.height = e;
  else {
    const a = ee.fromCartesian(i.center);
    n.height = a.height;
  }
  return [
    {
      type: "outline",
      geometry: new Vf(n),
      heightInfo: t
    }
  ];
}
function jv(i, t, e, s) {
  return [
    {
      type: "fill",
      geometry: Qu(i, e, s),
      heightInfo: t
    }
  ];
}
function ed(i, t) {
  var d;
  const e = k((d = t.getStroke()) == null ? void 0 : d.getWidth(), 1), { center: s, radius: r } = i, n = ee.fromCartesian(s), a = [
    b.toDegrees(n.longitude),
    b.toDegrees(n.latitude)
  ];
  return {
    positions: lf(a, r, 40).getLinearRing(0).getCoordinates().map((u) => _.fromDegrees(u[0], u[1], n.height)),
    width: e
  };
}
function $v(i, t, e) {
  const s = ed(i, e);
  return [
    {
      type: "groundLine",
      geometry: new gl(s),
      heightInfo: t
    }
  ];
}
function qv(i, t, e) {
  const s = ed(i, e);
  return [
    {
      type: "line",
      geometry: new ls(s),
      heightInfo: t
    }
  ];
}
function Uv(i, t) {
  const e = i.getCenter(), s = e.slice();
  s[0] += i.getRadius();
  const r = Ua(t), n = r(e), a = r(s);
  return {
    radius: _.distance(n, a),
    center: n
  };
}
function td(i) {
  if (i.getType() !== "Circle")
    return !1;
  const t = i.getFlatCoordinates(), e = i.getStride();
  return t && t.length >= e + 1 && t[e] !== t[0] ? t.every((s) => Number.isFinite(s)) : !1;
}
let po;
function Wv() {
  return po || (po = {
    type: "circle",
    getGeometryOptions: Uv,
    createSolidGeometries: Bv,
    createOutlineGeometries: Vv,
    createFillGeometries: jv,
    createGroundLineGeometries: $v,
    createLineGeometries: qv,
    validateGeometry: td
  }), po;
}
var gt;
(function(i) {
  i.NONE = "none", i.BOTH = "both", i.START = "start", i.END = "end";
})(gt || (gt = {}));
function Yv(i, t = 1.5) {
  var n;
  let e = 13, s = 13, r = [
    [0, 13],
    [13, 13],
    [6, 0]
  ];
  if (rs(i, Tt.SPHERE)) {
    const a = Math.floor((((n = i.geometryOptions) == null ? void 0 : n.radius) ?? 1) * t);
    return `<svg height="${a * 2}" width="${a * 2}" xmlns="http://www.w3.org/2000/svg">
  <circle cx="${a}" cy="${a}" r="${a}" style="fill:white;" />
</svg>`;
  }
  if (rs(i, Tt.BOX) && i.geometryOptions.minimum && i.geometryOptions.maximum) {
    const a = Array.isArray(i.geometryOptions.minimum) ? i.geometryOptions.minimum : _.pack(i.geometryOptions.minimum, []), o = Array.isArray(i.geometryOptions.maximum) ? i.geometryOptions.maximum : _.pack(i.geometryOptions.maximum, []);
    s = Math.floor((o[0] - a[0]) * t), e = Math.floor((o[1] - a[1]) * t), r = [
      [0, 0],
      [s, 0],
      [s, e],
      [0, e]
    ];
  } else if (rs(i, Tt.CYLINDER) && i.geometryOptions.length) {
    const a = Math.floor(i.geometryOptions.topRadius * t), o = Math.floor(i.geometryOptions.bottomRadius * t), l = Math.max(a, o);
    e = Math.floor(i.geometryOptions.length * t), s = l * 2, r = [
      [s / 2 - o, e],
      [s / 2 + o, e],
      [s / 2 + a, 0],
      [s / 2 - a, 0]
    ], o === 0 ? r.splice(1, 1) : a === 0 && r.splice(2, 1);
  }
  return `<svg height="${e}" width="${s}" xmlns="http://www.w3.org/2000/svg"><polygon points="${r.map((a) => a.join(",")).join(" ")}" style="fill:white;" /></svg>`;
}
function Xv() {
  return {
    type: Tt.CYLINDER,
    geometryOptions: {
      length: 9,
      bottomRadius: 3,
      topRadius: 0
    },
    offset: [0, 0, -4.3]
  };
}
class Wa extends K {
  constructor(e = {}) {
    const s = e.color ?? "#000000", r = {
      stroke: new Be({
        color: s,
        width: k(e.width, 1)
      }),
      zIndex: e.zIndex
    }, n = e.primitiveOptions ?? Xv(), a = e.arrowIcon ?? {
      src: `data:image/svg+xml,${encodeURIComponent(Yv(n))}`,
      color: We(s)
    };
    r.image = a instanceof Pc ? a : new ni(a);
    super(r);
    h(this, "primitiveOptions");
    h(this, "end");
    this.primitiveOptions = n, this.end = ja(e.end, gt, gt.END), this.setRenderer(this._render.bind(this));
  }
  /**
   * Same as getStroke().getWidth() / getStroke().setWidth()
   */
  get width() {
    var e;
    return (e = this.getStroke()) == null ? void 0 : e.getWidth();
  }
  set width(e) {
    var s;
    (s = this.getStroke()) == null || s.setWidth(e);
  }
  /**
   * The color of the stroke and icon styles. Setting the color will not re-apply the icons color.
   */
  get color() {
    var e;
    return ((e = this.getStroke()) == null ? void 0 : e.getColor()) ?? [255, 255, 255, 1];
  }
  set color(e) {
    var s;
    (s = this.getStroke()) == null || s.setColor(e);
  }
  _drawArrow(e, s, r, n) {
    var l;
    e.save();
    let a = ((l = this.getImage()) == null ? void 0 : l.getScale()) ?? 1;
    a = Array.isArray(a) ? a : [a, a], e.setTransform(a[0], 0, 0, a[1], s[0], s[1]), e.rotate(Math.PI - r);
    const o = this.getImage().getImage(n);
    e.translate(0, Math.floor(o.height / 2)), e.drawImage(o, -o.width / 2, -o.height / 2), e.restore();
  }
  _render(e, s) {
    if (s.geometry.getType() === "LineString" && e.length > 1 && this.width) {
      const r = s.context;
      this.end !== gt.NONE && ((this.end === gt.START || this.end === gt.BOTH) && this._drawArrow(r, e[0], bi(e[1], e[0]), s.pixelRatio), (this.end === gt.END || this.end === gt.BOTH) && this._drawArrow(r, e.at(-1), bi(e.at(-2), e.at(-1)), s.pixelRatio)), r.save(), r.lineJoin = "round", r.lineWidth = this.width, r.strokeStyle = mt(this.color), r.beginPath(), r.moveTo(e[0][0], e[0][1]);
      for (let n = 0; n < e.length; n++)
        r.lineTo(e[n][0], e[n][1]);
      r.stroke(), r.restore();
    }
  }
  /**
   * Returns the style used to render primitives (a style with a circle image and the color of this style).
   */
  getOlcsStyle() {
    return new K({
      image: new Vi({
        radius: 2,
        fill: new et({ color: this.color })
      })
    });
  }
  _getCloneOptions() {
    return {
      color: this.color,
      width: this.width,
      arrowIcon: this.getImage().clone(),
      zIndex: this.getZIndex()
    };
  }
  clone() {
    return new Wa(this._getCloneOptions());
  }
}
function Zv(i, t, e, s) {
  const { modelMatrix: r } = i;
  let n = e.clone();
  const a = s.clone();
  Object.defineProperty(i, "modelMatrix", {
    get() {
      return r;
    },
    set(o) {
      const l = G.getScale(o, new _());
      l.equals(n) || (_.multiplyComponents(l, e, l), G.setScale(o, l, r), n = l, _.multiplyComponents(s, n, a), G.multiplyByPoint(t, a, a), G.setTranslation(r, a, r));
    }
  });
}
function id(i, t) {
  const { modelMatrix: e } = i;
  let s = t.clone();
  Object.defineProperty(i, "modelMatrix", {
    get() {
      return e;
    },
    set(r) {
      const n = G.getScale(r, new _());
      n.equals(s) || (_.multiplyComponents(n, t, n), G.setScale(r, n, e), s = n);
    }
  });
}
const Bh = new _();
function sd(i, t, e, s, r, n, a) {
  const o = bu(n), l = (f) => {
    f.height += n[2], ee.toCartesian(f, void 0, Bh);
    let g = t;
    const m = i[rl];
    m != null && (g = new _(m, m, m));
    const p = G.fromScale(g);
    a && G.setTranslation(p, _.multiplyComponents(a, g, new _()), p);
    const y = ji.headingPitchRollToFixedFrame(Bh, e);
    i.modelMatrix = G.multiply(y, p, i.modelMatrix);
  }, c = r.updateHeight(o, l, s), d = r.getHeight(o, s);
  if (d) {
    const f = o.clone();
    f.height = d, l(f);
  }
  const u = i.destroy.bind(i);
  i.destroy = () => {
    c(), u();
  };
}
async function Jv(i, t, e, s, r, n, a) {
  const o = s.getModel(i);
  if (!o)
    return null;
  const l = _.fromArray(o.scale), c = us.fromDegrees(o.heading, o.pitch, o.roll), d = s.getAllowPicking(i), u = a == null ? void 0 : a.getFill();
  let f;
  if (u instanceof pn) {
    const v = u.getColor();
    v && (f = U.fromCssColorString(hf(v)));
  }
  const g = G.multiply(ji.headingPitchRollToFixedFrame(t, c), G.fromScale(l), new G()), m = s.getModelOptions(i), p = await ml.fromGltfAsync({
    asynchronous: !i[pe],
    url: o.url,
    modelMatrix: g,
    allowPicking: d,
    color: f,
    ...m
  }), y = () => {
    p.activeAnimations.addAll({
      loop: $f.REPEAT
    });
  };
  if (p.ready)
    y();
  else {
    const v = p.readyEvent.addEventListener(() => {
      v(), y();
    });
  }
  return o.autoScale && !_.ONE.equals(l) && id(p, l), ui(n.heightReference) && n.groundLevel == null && sd(p, l, c, n.heightReference, r, e), {
    type: "primitive",
    item: p,
    autoScale: o.autoScale
  };
}
function yo(i, t, e) {
  var r, n;
  let s;
  return rs(i, Tt.CYLINDER) ? s = e ? new qf(i.geometryOptions) : new Vc(i.geometryOptions) : rs(i, Tt.ELLIPSOID) && (Array.isArray((r = i.geometryOptions) == null ? void 0 : r.radii) && (i.geometryOptions.radii = _.fromArray(i.geometryOptions.radii)), Array.isArray((n = i.geometryOptions) == null ? void 0 : n.innerRadii) && (i.geometryOptions.innerRadii = _.fromArray(i.geometryOptions.innerRadii)), s = e ? new Uf(i.geometryOptions) : new jc(i.geometryOptions)), rs(i, Tt.SPHERE) && (s = e ? new Wf(i.geometryOptions) : new Yf(i.geometryOptions)), rs(i, Tt.BOX) && (Array.isArray(i.geometryOptions.minimum) && (i.geometryOptions.minimum = _.fromArray(i.geometryOptions.minimum)), Array.isArray(i.geometryOptions.maximum) && (i.geometryOptions.maximum = _.fromArray(i.geometryOptions.maximum)), s = e ? new Xf(i.geometryOptions) : new pl(i.geometryOptions)), s ? new Ze({
    geometry: s,
    attributes: {
      color: Dr.fromColor(t)
    }
  }) : null;
}
function rd(i, t, e, s, r, n, a) {
  var R;
  const o = r.getPrimitive(i);
  if (!o)
    return [];
  const l = t.getImage();
  let c, d;
  if (l instanceof Us ? (c = l.getFill(), d = l.getStroke()) : l && (c = t.getFill(), d = t.getStroke()), !c && !d)
    return [];
  let u;
  c && (u = ri(c.getColor(), [255, 255, 255, 0.4]));
  let f;
  d && (f = ri(d.getColor(), [255, 255, 255, 0.4]));
  const g = _.fromArray(o.scale), m = us.fromDegrees(o.heading, o.pitch, o.roll), p = r.getAllowPicking(i), y = G.fromScale(g);
  let v;
  ((R = o.primitiveOptions.offset) == null ? void 0 : R.length) === 3 && (v = _.fromArray(o.primitiveOptions.offset), G.setTranslation(y, _.multiplyComponents(v, g, new _()), y));
  const w = ji.headingPitchRollToFixedFrame(e, m), C = G.multiply(w, y, new G());
  let x;
  if (o.primitiveOptions.depthFailColor) {
    const D = ri(o.primitiveOptions.depthFailColor, [255, 255, 255, 0.4]);
    x = new ia({
      translucent: D.alpha < 1,
      material: At.fromType("Color", {
        color: D
      })
    });
  }
  const E = (D, X, te) => {
    const j = new St({
      asynchronous: !i[pe],
      geometryInstances: X.filter((N) => N),
      modelMatrix: C,
      appearance: new Hs({
        translucent: D,
        flat: !0
      }),
      depthFailAppearance: te,
      allowPicking: p,
      ...o.primitiveOptions.additionalOptions
    });
    return o.autoScale && (v ? Zv(j, w, g, v) : _.ONE.equals(g) || id(j, g)), ui(a.heightReference) && a.groundLevel == null && sd(j, g, m, a.heightReference, n, s, v), j;
  }, I = [];
  if (u)
    I.push(E(u.alpha < 1 || !!x, [yo(o.primitiveOptions, u)], x));
  else if (x) {
    const D = U.TRANSPARENT;
    I.push(E(!0, [yo(o.primitiveOptions, D)], x));
  }
  return f && I.push(E(f.alpha < 1 || !!x, [
    yo(o.primitiveOptions, f, !0)
  ])), I.map((D) => ({
    type: "primitive",
    item: D,
    autoScale: o.autoScale
  }));
}
async function Kv(i, t, e, s, r, n, a) {
  const o = r.renderAs(i);
  if (o === "model") {
    const l = await Jv(i, e, s, r, a, n, t);
    return l ? [l] : [];
  }
  return o === "primitive" ? rd(i, t, e, s, r, a, n) : [];
}
function Qv(i, t, e, s) {
  const r = t.getImage();
  if (r) {
    const n = new U(1, 1, 1, r.getOpacity());
    let a = null;
    r instanceof ni && (r.load(), r.getImageState() === Pn.LOADING && (a = new Promise((l, c) => {
      const d = () => {
        r.getImageState() === Pn.LOADED || r.getImageState() === Pn.EMPTY ? (l(r.getImage(1)), r.unlistenImageChange(d)) : r.getImageState() === Pn.ERROR && (c(), r.unlistenImageChange(d));
      };
      r.listenImageChange(d);
    }))), a || (a = r.getImage(1));
    const o = {
      color: n,
      scale: r.getScaleArray()[0],
      heightReference: e,
      verticalOrigin: Lt.BOTTOM,
      id: i.getId()
    };
    return o.image = a, o.eyeOffset = s.getEyeOffset(i), o.scaleByDistance = s.getScaleByDistance(i), Ot(e) && (o.disableDepthTestDistance = Number.POSITIVE_INFINITY), o;
  }
  return null;
}
function eS(i, t, e, s) {
  const r = t.getText(), n = r ? r.getText() : null;
  if (n && r) {
    const a = {};
    a.text = n, a.heightReference = e;
    const o = r.getOffsetX() ?? 0, l = r.getOffsetY() ?? 0;
    a.pixelOffset = new H(o, l), a.scale = r.getScaleArray()[0];
    const c = r.getFont();
    c && (a.font = c);
    const d = r.getFill(), u = r.getStroke();
    let f;
    d && (a.fillColor = ri(
      d.getColor(),
      // XXX PatternDescriptor
      [0, 0, 0, 1]
    ), f = eo.FILL), u && (a.outlineWidth = k(u.getWidth(), 1), a.outlineColor = ri(u.getColor(), [0, 0, 0, 1]), f = eo.OUTLINE), d && u && (f = eo.FILL_AND_OUTLINE), a.style = f;
    let g;
    switch (r.getTextAlign()) {
      case "left":
        g = to.LEFT;
        break;
      case "right":
        g = to.RIGHT;
        break;
      case "center":
      default:
        g = to.CENTER;
    }
    a.horizontalOrigin = g;
    let m;
    switch (r.getTextBaseline()) {
      case "top":
        m = Lt.TOP;
        break;
      case "middle":
        m = Lt.CENTER;
        break;
      case "bottom":
        m = Lt.BOTTOM;
        break;
      case "alphabetic":
        m = Lt.TOP;
        break;
      case "hanging":
        m = Lt.BOTTOM;
        break;
      default:
        m = Lt.BASELINE;
    }
    return a.verticalOrigin = m, a.eyeOffset = s.getEyeOffset(i), a.scaleByDistance = s.getScaleByDistance(i), Ot(e) && (a.disableDepthTestDistance = Number.POSITIVE_INFINITY), a;
  }
  return null;
}
function nd(i) {
  if (i.getType() !== "Point")
    return !1;
  const t = i.getFlatCoordinates();
  return t && t.length >= 2 ? t.every((e) => Number.isFinite(e)) : !1;
}
function tS(i, t, e, s) {
  const r = i.skirt + i.storeyHeightsBelowGround.reduce((o, l) => o + l, 0) + i.storeyHeightsAboveGround.reduce((o, l) => o + l, 0), n = _.fromDegrees(e[0], e[1], e[2] - r);
  return Fl({ positions: [t, n] }, i, s);
}
function ad(i, t) {
  const s = Xu(t)(i.getCoordinates());
  if (!Ot(t.heightReference)) {
    const r = t.storeyHeightsAboveGround.reduce((n, a) => n + a, 0);
    r && (s[2] += r);
  }
  return s;
}
async function iS(i, t, e, s, r, n) {
  const a = ad(t, n), o = _.fromDegrees(a[0], a[1], a[2]), l = await Kv(i, e, o, a, s, n, r);
  if (l.length === 0) {
    const c = Qv(i, e, n.heightReference, s);
    c && l.push({
      type: "billboard",
      item: { ...c, position: o }
    });
    const d = eS(i, e, n.heightReference, s);
    d && l.push({
      type: "label",
      item: { ...d, position: o }
    });
  }
  return !Ot(n.heightReference) && n.extruded && e.getStroke() && l.push(...tS(n, o, a, e)), l;
}
function Vh(i, t, e) {
  let s = Nl(e) ? L0(t, i) : 0;
  return s += 90, {
    location: t,
    pitch: s,
    heading: b.toDegrees(bi(i, t) + b.PI_OVER_TWO)
  };
}
function sS(i, t, e, s, r, n) {
  var d;
  if (t.end === gt.NONE || !((d = t.primitiveOptions) != null && d.geometryOptions))
    return [];
  const a = [], o = s.getAltitudeMode(i), l = n ?? e.getCoordinates();
  if ((t.end === gt.START || t.end === gt.BOTH) && a.push(Vh(l[1], l[0], o)), (t.end === gt.END || t.end === gt.BOTH) && a.push(Vh(l.at(-2), l.at(-1), o)), a.length === 0)
    return [];
  const c = t.getOlcsStyle();
  return a.map((u) => {
    const f = new Ve(u.location), g = new Fe({
      ...i.getProperties(),
      olcs_primitiveOptions: t.primitiveOptions,
      olcs_modelHeading: u.heading,
      olcs_modelPitch: u.pitch,
      geometry: f,
      olcs_modelAutoScale: !0
    }), m = Rl(g, f, s), p = ad(f, m), y = _.fromDegrees(p[0], p[1], p[2]);
    return rd(g, c, y, p, s, r, m);
  }).flat();
}
function od(i, t, e, s, r) {
  return [
    {
      type: "solid",
      geometry: Zf.fromConstantHeights({
        ...i,
        maximumHeight: s ? void 0 : e,
        minimumHeight: r
      }),
      heightInfo: t
    }
  ];
}
function ld(i, t, e, s, r) {
  return [
    {
      type: "outline",
      geometry: Jf.fromConstantHeights({
        ...i,
        maximumHeight: s ? void 0 : e,
        minimumHeight: r
      }),
      heightInfo: t
    }
  ];
}
function hd(i, t, e) {
  const s = k(e.getStroke().getWidth(), 1);
  return [
    {
      type: "groundLine",
      geometry: new gl({
        ...i,
        width: s
      }),
      heightInfo: t
    }
  ];
}
function Fl(i, t, e) {
  const s = k(e.getStroke().getWidth(), 1);
  return [
    {
      type: "line",
      geometry: new ls({
        ...i,
        width: s
      }),
      heightInfo: t
    }
  ];
}
function cd(i, t) {
  const e = i.getCoordinates(), s = Ua(t);
  return { positions: e.map(s) };
}
function Gl(i) {
  if (i.getType() !== "LineString")
    return !1;
  const t = i.getFlatCoordinates(), e = i.getStride() * 2;
  return t && t.length >= e ? t.every((s) => Number.isFinite(s)) : !1;
}
let _o;
function jh() {
  return _o || (_o = {
    type: "lineString",
    getGeometryOptions: cd,
    createSolidGeometries: od,
    createOutlineGeometries: ld,
    createFillGeometries() {
      return [];
    },
    createGroundLineGeometries: hd,
    createLineGeometries: Fl,
    validateGeometry: Gl
  }), _o;
}
function rS(i, t, e) {
  const s = Ua(e);
  return { positions: i.map(s), arcType: sa.NONE };
}
function nS(i, t) {
  return {
    type: "arc",
    getGeometryOptions: t === Y.NONE ? rS.bind(null, i) : cd,
    createSolidGeometries: od,
    createOutlineGeometries: ld,
    createFillGeometries() {
      return [];
    },
    createGroundLineGeometries: hd,
    createLineGeometries: Fl,
    validateGeometry: Gl
  };
}
const ti = Symbol("FeatureArcStruct"), $h = Symbol("ArcStyleId");
function aS(i, t, e) {
  const s = Q.determinant(new Q(i[0], i[1], 1, t[0], t[1], 1, e[0], e[1], 1));
  if (s === 0)
    return null;
  const r = Q.determinant(new Q(i[0] ** 2 + i[1] ** 2, i[1], 1, t[0] ** 2 + t[1] ** 2, t[1], 1, e[0] ** 2 + e[1] ** 2, e[1], 1)), n = Q.determinant(new Q(i[0] ** 2 + i[1] ** 2, i[0], 1, t[0] ** 2 + t[1] ** 2, t[0], 1, e[0] ** 2 + e[1] ** 2, e[0], 1)), a = [0.5 * (r / s), -0.5 * (n / s)];
  return {
    center: a,
    radius: Pi(a, i)
  };
}
function oS(i, t, e) {
  const s = new H(t[0] - i[0], t[1] - i[1]);
  let r = H.normalize(s, new H());
  const { x: n, y: a } = r;
  r = new H(a, -n), H.multiplyByScalar(r, e, r);
  const o = Va(i, t);
  return H.add(r, new H(o[0], o[1]), r), [r.x, r.y];
}
function lS(i, t, e) {
  return i[1] <= t[1] ? e : Math.PI + (Math.PI - e);
}
function hS(i, t, e, s, r, n) {
  const a = H.UNIT_X, o = new H(i[0] - e[0], i[1] - e[1]), l = new H(t[0] - e[0], t[1] - e[1]);
  let c = H.angleBetween(a, o);
  c = lS(e, i, c);
  let d = H.angleBetween(o, l);
  const u = new Array(r), f = n / s;
  c += f, d -= f * 2;
  for (let g = 0; g <= r; ++g) {
    const m = c + Yn(g, r + 1) * d / r;
    u[g] = [
      e[0] + s * Math.cos(m),
      e[1] + s * Math.sin(m),
      0
    ];
  }
  return u;
}
function cS(i, t, e, s, r, n) {
  const a = Va(i, t);
  a[2] = a[2] ?? 0, a[2] += e / 2;
  const o = Pi(i, t), l = new _(i[0], i[1], i[2] ?? 0), c = new _(a[0], a[1], a[2] ?? 0), d = new _(t[0], t[1], t[2] ?? 0);
  let u;
  if (n > 0) {
    const v = 1 / _.distance(l, c) * n, w = e / 4, C = (v > 0.5 ? Math.abs(1 - v) : v) * w, x = _.lerp(l, c, v, new _());
    x.z += C;
    const E = _.lerp(d, c, v, new _());
    E.z += C, u = [x, c, E];
  } else
    u = [l, c, d];
  const f = (o - n * 2) / 64, g = new $c({
    times: [0, 0.5, 1],
    points: u,
    firstTangent: new _(0, 0, r * f),
    lastTangent: new _(0, 0, -r * f)
  }), m = new Array(s + 1);
  let p = new _();
  for (let y = 0; y <= s; y++)
    p = g.evaluate(y / s, p), m[y] = [
      p.x,
      p.y,
      p.z
    ];
  return m;
}
function sl(i, t, e, s) {
  t[ti] && t[ti].destroy();
  const r = t.getGeometry(), n = [], a = () => {
    le(n);
  };
  if (n.push(t.on("change:geometry", () => {
    sl(i, t, e, s);
  })), r instanceof xt) {
    n.push(r.on("change", () => {
      sl(i, t, e, s);
    }));
    const o = r.getFirstCoordinate(), l = r.getLastCoordinate(), c = Pi(o, l), d = c * i;
    let u = s;
    s * 2 > c && (u = 0);
    const f = oS(o, l, d), g = aS(o, l, f);
    if (!g) {
      t[ti] = {
        geometry: r,
        destroy: a
      };
      return;
    }
    const { center: m, radius: p } = g, y = hS(o, l, m, p, e, u), v = cS(o, l, d, e, i, u);
    t[ti] = {
      geometry: new xt(y),
      coordinates: v,
      destroy: a
    };
  } else
    t[ti] = {
      geometry: r,
      destroy: a
    };
}
class ud extends Wa {
  /**
   * @param  [options=]
   */
  constructor(e = {}) {
    super(e);
    h(this, "_arcFactor");
    /**
     * This styles revision ID. This will enforce an update of a features arc struct, if the feature get applied a new ArcStyle
     */
    h(this, "_revisionId", Xe());
    /**
     * The number of line segments to interpolate by
     */
    h(this, "_numberOfSegments");
    h(this, "_offset");
    this._arcFactor = k(e.arcFactor, 0.15), this._numberOfSegments = ne(e.numberOfSegments, 64), this._offset = k(e.offset, 0), this.setGeometry(this._getFeatureArcGeometry.bind(this));
  }
  /**
   * The number of segments to render the arc with.
   */
  get numberOfSegments() {
    return this._numberOfSegments;
  }
  set numberOfSegments(e) {
    S(e, Number), e !== this._numberOfSegments && e > 0 && Number.isInteger(e) && (this._numberOfSegments = e, this._revisionId = Xe());
  }
  /**
   * An offset from the arc end/start to the starting point / end point
   */
  get offset() {
    return this._offset;
  }
  set offset(e) {
    S(e, Number), e !== this._offset && e > 0 && (this._offset = e, this._revisionId = Xe());
  }
  /**
   * The factor with which to calculate the 'height' of an arc using the distance from start to end of the LineString.
   */
  get arcFactor() {
    return this._arcFactor;
  }
  set arcFactor(e) {
    S(e, Number), e !== this._arcFactor && (this._arcFactor = e, this._revisionId = Xe());
  }
  _getFeatureArcGeometry(e) {
    var s;
    return (!e[ti] || e[$h] !== this._revisionId) && (sl(this._arcFactor, e, this._numberOfSegments, this._offset), e[$h] = this._revisionId), (s = e[ti]) == null ? void 0 : s.geometry;
  }
  _getCloneOptions() {
    const e = super._getCloneOptions();
    return e.arcFactor = this._arcFactor, e.numberOfSegments = this._numberOfSegments, e;
  }
  clone() {
    return new ud(this._getCloneOptions());
  }
}
const Si = new _();
function uS(i, t) {
  return function(s) {
    ee.toCartesian(s, void 0, Si), _.subtract(Si, t, Si);
    const { modelMatrix: r } = i;
    i.modelMatrix = G.setTranslation(r, Si, new G());
  };
}
function dS(i, t) {
  return function(s) {
    if (ee.toCartesian(s, void 0, Si), _.subtract(Si, t, Si), i.ready) {
      const r = i._primitive, { modelMatrix: n } = r;
      r.modelMatrix = G.setTranslation(n, Si, new G());
    } else
      i._primitiveOptions.modelMatrix = G.setTranslation(G.IDENTITY, Si, new G());
  };
}
function fS(i, t, e, s) {
  const r = t.destroy.bind(t), n = fn(e);
  let a;
  t instanceof ka ? a = dS(t, ee.toCartesian(n)) : a = uS(t, ee.toCartesian(n));
  const o = i.updateHeight(n, a, s), l = i.getHeight(n, s);
  if (l) {
    const c = n.clone();
    c.height = l, a(c);
  }
  t.destroy = () => {
    o(), r();
  };
}
function dd(i, t, e) {
  const s = {
    flat: !0,
    renderState: {
      depthTest: {
        enabled: !0
      }
    }
  }, r = t.getColor();
  if (r instanceof CanvasPattern) {
    const n = document.createElement("canvas"), a = n.getContext("2d");
    a.fillStyle = r, a.fillRect(0, 0, 300, 300), s.material = At.fromType("Wallpaper", {
      image: n,
      anchor: Kf.worldToDrawingBufferCoordinates(i, _.fromDegreesArray(fl(e.getGeometry().getExtent()))[0])
    });
  } else {
    const n = ri(r, [0, 0, 0, 1]);
    s.material = At.fromType("Color", {
      color: n
    }), s.translucent = n.alpha !== 1;
  }
  return new ia(s);
}
function fd(i) {
  return i === Y.CLAMP_TO_TERRAIN ? os.TERRAIN : i === Y.CLAMP_TO_3D_TILE ? os.CESIUM_3D_TILE : os.BOTH;
}
function gS(i, t, e, s) {
  const r = e.getClassificationType(i), n = e.getAllowPicking(i), a = ri(
    t.getFill().getColor(),
    // XXX PatternDescriptor
    [0, 0, 0, 1]
  ), o = s.map(({ geometry: c }) => new Ze({
    geometry: c,
    attributes: {
      color: Dr.fromColor(a)
    }
  })), l = new Hs({
    flat: !1,
    renderState: {
      depthTest: {
        enabled: !0
      },
      lineWidth: 1
    },
    translucent: a.alpha !== 1
  });
  return {
    type: "primitive",
    item: new ka({
      allowPicking: n,
      asynchronous: !i[pe],
      classificationType: r,
      geometryInstances: o,
      appearance: l
    })
  };
}
function mS(i, t, e, s, r) {
  const n = e.getAllowPicking(i), a = r.map(({ geometry: l }) => new Ze({
    geometry: l
  })), o = dd(s, t.getFill(), i);
  return {
    type: "primitive",
    item: new St({
      shadows: za.ENABLED,
      allowPicking: n,
      asynchronous: !i[pe],
      geometryInstances: a,
      appearance: o
    })
  };
}
function pS(i, t, e, s, r) {
  const n = e.getAllowPicking(i), a = r.map(({ geometry: c }) => new Ze({
    geometry: c
  })), o = dd(s, t.getFill(), i), l = e.getClassificationType(i) ?? fd(r[0].heightInfo.heightReference);
  return {
    type: "primitive",
    item: new qc({
      classificationType: l,
      allowPicking: n,
      asynchronous: !i[pe],
      geometryInstances: a,
      appearance: o
    })
  };
}
function yS(i, t, e, s) {
  const r = e.getAllowPicking(i), n = ri(t.getStroke().getColor(), [0, 0, 0, 1]), a = s.map(({ geometry: l }) => new Ze({
    geometry: l,
    attributes: {
      color: Dr.fromColor(n)
    }
  })), o = new Hs({
    flat: !0,
    renderState: {
      depthTest: {
        enabled: !0
      },
      lineWidth: 1
    },
    translucent: n.alpha !== 1
  });
  return {
    type: "primitive",
    item: new St({
      geometryInstances: a,
      appearance: o,
      shadows: za.ENABLED,
      allowPicking: r,
      asynchronous: !i[pe]
    })
  };
}
function _S(i, t, e, s) {
  var c;
  const r = e.getAllowPicking(i), n = s.map(({ geometry: d }) => new Ze({
    geometry: d
  })), a = ri(t.getStroke().getColor(), [0, 0, 0, 1]);
  let o;
  (c = t.getStroke()) != null && c.getLineDash() ? o = At.fromType("Stripe", {
    horizontal: !1,
    repeat: 500,
    evenColor: a,
    oddColor: new U(0, 0, 0, 0)
    // transparent
  }) : o = At.fromType("Color", { color: a });
  const l = new ra({
    renderState: {
      depthTest: {
        enabled: !0
      },
      lineWidth: 1
    },
    translucent: a.alpha !== 1,
    material: o
  });
  return {
    type: "primitive",
    item: new St({
      geometryInstances: n,
      appearance: l,
      shadows: za.ENABLED,
      allowPicking: r,
      asynchronous: !i[pe]
    })
  };
}
function vS(i, t, e, s) {
  var d;
  const r = e.getAllowPicking(i), n = s.map(({ geometry: u }) => new Ze({
    geometry: u
  })), a = ri(t.getStroke().getColor(), [0, 0, 0, 1]);
  let o;
  (d = t.getStroke()) != null && d.getLineDash() ? o = At.fromType("Stripe", {
    horizontal: !1,
    repeat: 500,
    evenColor: a,
    oddColor: new U(0, 0, 0, 0)
    // transparent
  }) : o = At.fromType("Color", { color: a });
  const l = new ra({
    renderState: {
      depthTest: {
        enabled: !0
      },
      lineWidth: 1
    },
    translucent: a.alpha !== 1,
    material: o
  }), c = e.getClassificationType(i) ?? fd(s[0].heightInfo.heightReference);
  return {
    type: "primitive",
    item: new Uc({
      classificationType: c,
      geometryInstances: n,
      appearance: l,
      allowPicking: r,
      asynchronous: !i[pe]
    })
  };
}
function SS(i, t, e, s) {
  const r = !!i.getFill(), n = !!i.getStroke(), a = [], o = e.getGeometryOptions(t, s);
  if (Ot(s.heightReference))
    r && a.push(...e.createFillGeometries(o, s, 0, !1)), n && a.push(...e.createGroundLineGeometries(o, s, i));
  else {
    const l = s, { extruded: c, perPositionHeight: d } = l, u = Dv(t, l);
    if (c) {
      const f = Lv(l, u);
      if (r && f.storeys.forEach((g) => {
        a.push(...e.createSolidGeometries(o, s, g.currentHeight, d, g.extrudedHeight));
      }), n && f.storeys.forEach((g) => {
        a.push(...e.createOutlineGeometries(o, s, g.currentHeight, d, g.extrudedHeight));
      }), l.skirt) {
        const g = f.skirtLevel, m = g - l.skirt, p = l.storeyHeightsBelowGround.length ? !1 : d;
        r && a.push(...e.createSolidGeometries(o, s, g, p, m)), n && a.push(...e.createOutlineGeometries(o, s, g, p, m));
      }
    } else
      r && a.push(...e.createFillGeometries(o, s, u, d)), n && a.push(...e.createLineGeometries(o, s, i));
  }
  return a;
}
function wa(i, t, e = 1) {
  const s = [];
  return typeof i == "function" ? s.push(...wa(i(t, e), t, e)) : Array.isArray(i) ? i.forEach((r) => {
    s.push(...wa(r, t, e));
  }) : i instanceof K && s.push(i), s;
}
function kl(i) {
  if (i instanceof Ve || i instanceof ht || i instanceof xt || i instanceof bt)
    return [i];
  if (i instanceof dl)
    return i.getPoints();
  if (i instanceof ks)
    return i.getPolygons();
  if (i instanceof Fa)
    return i.getLineStrings();
  if (i instanceof Yi)
    return i.getGeometriesArray().map(kl).flat();
  throw new Error("Not an implemented geometry");
}
async function wS(i, t, e, s, r) {
  var d, u, f, g;
  const n = Rl(i, t, s);
  if (t instanceof Ve)
    return !e.getImage() && !((d = e.getText()) != null && d.getText()) || !nd(t) ? [] : await iS(i, t, e, s, r, n);
  let a, o;
  if (t instanceof ht ? a = Hv() : t instanceof xt ? e instanceof Wa ? ((u = i[ti]) != null && u.coordinates ? a = nS((f = i[ti]) == null ? void 0 : f.coordinates, n.heightReference) : a = jh(), o = e) : a = jh() : a = Wv(), !e.getFill() && !e.getStroke() || !a.validateGeometry(t))
    return [];
  const l = SS(e, t, a, n);
  let c = [];
  return o && (c = sS(i, o, t, s, r, (g = i[ti]) == null ? void 0 : g.coordinates)), [...l, ...c];
}
function gd() {
  return {
    classificationPrimitive: [],
    groundPrimitive: [],
    solidPrimitive: [],
    outlinePrimitive: [],
    linePrimitive: [],
    groundLinePrimitive: [],
    clampedPrimitives: /* @__PURE__ */ new Map()
  };
}
function CS(i, t, e) {
  const s = `${t.join(":")}:${i.heightInfo.heightReference}`;
  e.has(s) || e.set(s, []), e.get(s).push(i);
}
function MS(i, t, e, s) {
  const r = [], n = gd(), a = e.getClassificationType(t), o = ka.isSupported(s), l = qc.isSupported(s), c = Uc.isSupported(s);
  return i.forEach((d) => {
    if (d.type === "primitive" || d.type === "billboard" || d.type === "label")
      r.push(d);
    else if (d.type === "groundLine")
      c && n.groundLinePrimitive.push(d);
    else {
      const u = d, { heightReference: f } = u.heightInfo;
      ui(f) && u.heightInfo.clampOrigin ? CS(u, u.heightInfo.clampOrigin, n.clampedPrimitives) : d.type === "fill" || d.type === "solid" ? Ot(f) ? l && n.groundPrimitive.push(d) : a != null ? o && n.classificationPrimitive.push(d) : n.solidPrimitive.push(d) : d.type === "outline" ? n.outlinePrimitive.push(d) : d.type === "line" && n.linePrimitive.push(d);
    }
  }), { batches: n, convertedItems: r };
}
function xS(i, t, e, s) {
  const r = gd(), n = e.getClassificationType(t), a = ka.isSupported(s);
  return i.forEach((o) => {
    o.type === "solid" || o.type === "fill" ? n != null ? a && r.classificationPrimitive.push(o) : r.solidPrimitive.push(o) : o.type === "outline" ? r.outlinePrimitive.push(o) : o.type === "line" && r.linePrimitive.push(o);
  }), r;
}
function md(i, t, e, s, r) {
  const n = [];
  return i.classificationPrimitive.length && n.push(gS(t, e, s, i.classificationPrimitive)), i.solidPrimitive.length && n.push(mS(t, e, s, r, i.solidPrimitive)), i.outlinePrimitive.length && n.push(yS(t, e, s, i.outlinePrimitive)), i.linePrimitive.length && n.push(_S(t, e, s, i.linePrimitive)), i.groundLinePrimitive.length && n.push(vS(t, e, s, i.groundLinePrimitive)), i.groundPrimitive.length && n.push(pS(t, e, s, r, i.groundPrimitive)), i.clampedPrimitives.forEach((a, o) => {
    const [l, c, d] = o.split(":").map(Number), u = xS(a, t, s, r), f = md(u, t, e, s, r);
    f.forEach(({ item: g }) => {
      fS(r, g, [l, c], d);
    }), n.push(...f);
  }), n;
}
async function pd(i, t, e, s) {
  const n = wa(i.getStyle() || t, i, 0).map((a) => {
    const o = a.getGeometryFunction()(i);
    return o ? {
      style: a,
      geometries: kl(o)
    } : {
      style: a,
      geometries: []
    };
  });
  return (await Promise.all(n.map(async ({ geometries: a, style: o }) => {
    const c = (await Promise.all(a.map((f) => wS(i, f, o, e, s)))).flat(), { batches: d, convertedItems: u } = MS(c, i, e, s);
    return u.push(...md(d, i, o, e, s)), u;
  }))).flat();
}
function yd(i, t) {
  t.olFeature = i;
}
function qh(i, t) {
  const { length: e } = t;
  for (let s = 0; s < e; s++)
    if (t.get(s) === i)
      return s;
  return -1;
}
function Uh(i, t, e, s) {
  let r = s[i];
  return r != null && r > e.length && (r = void 0), e.add(t, r);
}
function vo(i, t) {
  for (let e = 0; e < t.length; e++) {
    const s = t.get(e);
    (s instanceof ml || s instanceof Wc) && (s.splitDirection = i);
  }
}
const rl = Symbol("Scale"), ES = new _();
function OS(i, t, e) {
  let s = new It({});
  return i.getScene().postRender.addEventListener(() => {
    const { length: r } = t;
    if (r === 0)
      return;
    const n = i.getViewpointSync();
    if (!(!e.value && s.equals(n, b.EPSILON5))) {
      for (let a = 0; a < r; a++) {
        const o = t.get(a);
        if (!o.isDestroyed()) {
          const { modelMatrix: l } = o, c = G.getTranslation(l, ES), d = i.getCurrentResolutionFromCartesian(c);
          o[rl] !== d && (o.modelMatrix = G.setScale(l, new _(d, d, d), o.modelMatrix), o[rl] = d);
        }
      }
      e.value = !1, s = n;
    }
  });
}
class zl {
  constructor(t, e, s) {
    h(this, "primitives", new $t());
    h(this, "scaledPrimitives", new $t());
    h(this, "billboards");
    h(this, "labels");
    h(this, "_featureItems", /* @__PURE__ */ new Map());
    h(this, "_convertingFeatures", /* @__PURE__ */ new Map());
    h(this, "splitDirection");
    h(this, "_rootCollection");
    h(this, "_scaledDirty");
    h(this, "_postRenderListener");
    const r = t.getScene();
    this.billboards = new Qf({ scene: r }), this.labels = new eg({ scene: r }), this.splitDirection = s, this._rootCollection = e, this._rootCollection.add(this.primitives), this._rootCollection.add(this.scaledPrimitives), this._rootCollection.add(this.billboards), this._rootCollection.add(this.labels), this._scaledDirty = { value: !0 }, this._postRenderListener = OS(t, this.scaledPrimitives, this._scaledDirty);
  }
  _addConvertedItems(t, e, s, r) {
    const n = s.map((a) => {
      let o, l;
      return a.type === "primitive" ? a.autoScale ? (o = Uh("scaled", a.item, this.scaledPrimitives, r), o && (l = () => {
        const c = qh(o, this.scaledPrimitives);
        if (c > -1)
          return this._scaledDirty.value = this.scaledPrimitives.remove(o), {
            type: "scaled",
            index: c
          };
      }, this._scaledDirty.value = !0)) : (o = Uh("primitive", a.item, this.primitives, r), o && (l = () => {
        const c = qh(o, this.primitives);
        if (c > -1)
          return this.primitives.remove(o), {
            type: "primitive",
            index: c
          };
      })) : a.type === "billboard" ? (o = this.billboards.add(a.item), o && (l = () => {
        this.billboards.remove(o);
      })) : a.type === "label" && (o = this.labels.add(a.item), o && (l = () => {
        this.labels.remove(o);
      })), o && (e && yd(t, o), this.splitDirection && (o instanceof ml || o instanceof Wc) && (o.splitDirection = this.splitDirection)), l;
    }).filter((a) => a != null);
    this._featureItems.set(t, n);
  }
  async addFeature(t, e, s, r) {
    var c, d, u, f;
    (c = this._convertingFeatures.get(t)) == null || c(!0);
    let n = !1, a = !1;
    this._convertingFeatures.set(t, (g) => {
      g ? a = !0 : n = !0;
    });
    const o = await pd(t, e, s, r);
    if (a) {
      o.forEach((g) => {
        g.type === "primitive" && g.item.destroy();
      });
      return;
    }
    const l = ((f = (u = (d = this._featureItems.get(t)) == null ? void 0 : d.map((g) => g())) == null ? void 0 : u.filter((g) => g != null)) == null ? void 0 : f.reduce((g, m) => {
      const p = g[m.type];
      return p != null ? g[m.type] = m.index != null && m.index < p ? m.index : g[m.type] : g[m.type] = m.index, g;
    }, {})) ?? {};
    this._featureItems.delete(t), n ? o.forEach((g) => {
      g.type === "primitive" && g.item.destroy();
    }) : this._addConvertedItems(t, s.getAllowPicking(t), o, l);
  }
  removeFeature(t) {
    var e, s;
    (e = this._convertingFeatures.get(t)) == null || e(!1), this._convertingFeatures.delete(t), (s = this._featureItems.get(t)) == null || s.forEach((r) => r()), this._featureItems.delete(t);
  }
  updateSplitDirection(t) {
    this.splitDirection = t, vo(t, this.primitives), vo(t, this.scaledPrimitives), vo(t, this.billboards);
  }
  clear() {
    this.primitives.removeAll(), this._scaledDirty.value = this.scaledPrimitives.length > 0, this.scaledPrimitives.removeAll(), this.billboards.removeAll(), this.labels.removeAll(), this._featureItems.clear(), this._convertingFeatures.forEach((t) => {
      t(!0);
    }), this._convertingFeatures.clear();
  }
  /**
   * Destroys this context and all its resources
   */
  destroy() {
    this._rootCollection && (this._rootCollection.remove(this.primitives), this._rootCollection.remove(this.scaledPrimitives), this._rootCollection.remove(this.billboards), this._rootCollection.remove(this.labels)), this._rootCollection = null, this._convertingFeatures.forEach((t) => {
      t(!0);
    }), this._convertingFeatures.clear(), this._featureItems.clear(), this._postRenderListener();
  }
}
class bS extends es {
  constructor(e, s) {
    super(e, s);
    h(this, "vectorProperties");
    h(this, "source");
    h(this, "splitDirection");
    h(this, "style");
    h(this, "featureVisibility");
    h(this, "_featureVisibilityListeners", []);
    // eslint-disable-next-line class-methods-use-this
    h(this, "_removeVectorPropertiesChangeHandler", () => {
    });
    h(this, "_rootCollection");
    h(this, "_olListeners", []);
    /**
     * A set of ol.Features to add once the map is back to cesium
     */
    h(this, "_featureToAdd", /* @__PURE__ */ new Set());
    h(this, "_context", null);
    h(this, "_scene");
    h(this, "globalHider");
    this.vectorProperties = s.vectorProperties, this.source = s.source, this.splitDirection = s.splitDirection, this.style = s.style, this.featureVisibility = s.featureVisibility, this._rootCollection = new $t(), this._rootCollection[J] = s.name, this.globalHider = s.globalHider;
  }
  static get className() {
    return "VectorCesiumImpl";
  }
  _addListeners() {
    this._olListeners.push(this.source.on("addfeature", (e) => {
      this._addFeature(e.feature).catch(() => {
        this.getLogger().error("failed to convert feature");
      });
    })), this._olListeners.push(this.source.on("removefeature", (e) => {
      this._removeFeature(e.feature);
    })), this._olListeners.push(this.source.on("changefeature", (e) => {
      this._featureChanged(e.feature).catch((s) => {
        this.getLogger().error("failed to convert feature");
      });
    })), this._removeVectorPropertiesChangeHandler = this.vectorProperties.propertyChanged.addEventListener(this.refresh.bind(this));
  }
  _setupContext(e) {
    const s = this._rootCollection;
    return this._context = new zl(e, s, this.splitDirection), e.addPrimitiveCollection(s), Promise.resolve();
  }
  async initialize() {
    this.initialized || (this._scene = this.map.getScene(), this._addListeners(), this._addFeatures(this.source.getFeatures()), await this._setupContext(this.map)), await super.initialize(), this.splitDirection && this.updateSplitDirection(this.splitDirection);
  }
  _addFeatures(e) {
    e.forEach((s) => {
      this._addFeature(s).catch((r) => {
        this.getLogger().error("failed to convert feature", s, r);
      });
    });
  }
  /**
   * converts a feature and adds the associated primitives to the collection of primitives
   */
  async _addFeature(e) {
    this.active ? await this._context.addFeature(e, this.style.style, this.vectorProperties, this._scene) : this._featureToAdd.add(e);
  }
  /**
   * Forces a complete re-render of all features.
   */
  refresh() {
    var e;
    (e = this._context) == null || e.clear(), this._addFeatures(this.source.getFeatures());
  }
  /**
   * removes the primitive of the specified feature
   */
  _removeFeature(e) {
    var s;
    (s = this._context) == null || s.removeFeature(e), this._featureToAdd.delete(e);
  }
  /**
   * called when a features property have changed
   */
  async _featureChanged(e) {
    this._featureToAdd.delete(e), await this._addFeature(e);
  }
  async activate() {
    this.active || (await super.activate(), this.active && (this._addFeatures([...this._featureToAdd]), this._featureToAdd.clear(), this._rootCollection.show = !0, this._featureVisibilityListeners.length === 0 && (this._featureVisibilityListeners = Dl(this.featureVisibility, this.source, this.globalHider))));
  }
  deactivate() {
    super.deactivate(), this._rootCollection.show = !1, this._featureVisibilityListeners.forEach((e) => {
      e();
    }), this._featureVisibilityListeners = [];
  }
  updateStyle(e, s) {
    this.style = e, this.initialized && !s && this.source.getFeatures().filter((n) => !n.getStyle()).forEach((n) => {
      this._featureChanged(n);
    });
  }
  updateSplitDirection(e) {
    var s;
    this.splitDirection = e, this.initialized && ((s = this._context) == null || s.updateSplitDirection(e));
  }
  _destroyCollection() {
    this.map.removePrimitiveCollection(this._rootCollection);
  }
  destroy() {
    var e;
    this.initialized && ((e = this._context) == null || e.destroy(), this._destroyCollection()), this._context = null, this._scene = void 0, this._removeVectorPropertiesChangeHandler(), this._olListeners.forEach((s) => {
      le(s);
    }), this._olListeners = [], this._featureToAdd.clear(), this._featureVisibilityListeners.forEach((s) => {
      s();
    }), this._featureVisibilityListeners = [], this.source = null, this.vectorProperties = null, this.featureVisibility = null, this.style = null, this.globalHider = void 0, this._rootCollection = null, super.destroy();
  }
}
var Oe;
(function(i) {
  i[i.NORTH = 1] = "NORTH", i[i.EAST = 2] = "EAST", i[i.SOUTH = 3] = "SOUTH", i[i.WEST = 4] = "WEST", i[i.NADIR = 5] = "NADIR";
})(Oe || (Oe = {}));
const _d = {
  north: Oe.NORTH,
  east: Oe.EAST,
  south: Oe.SOUTH,
  west: Oe.WEST,
  nadir: Oe.NADIR
};
function V1(i) {
  const t = Object.entries(_d).find(([, e]) => e === i);
  return t == null ? void 0 : t[0];
}
function Ii(i, t) {
  return t ? new tg({
    url: i,
    headers: t
  }) : i;
}
const bs = {};
async function Ur(i, t, e) {
  if (!bs[i])
    return bs[i] = await sh.fromUrl(Ii(i, e), t), bs[i];
  let s = bs[i];
  return (t.requestVertexNormals !== void 0 && s.requestVertexNormals !== t.requestVertexNormals || t.requestWaterMask !== void 0 && s.requestWaterMask !== t.requestWaterMask) && (bs[i] = await sh.fromUrl(Ii(i, e), t), s = bs[i]), s;
}
function Qs(i, t, e, s) {
  const r = e ? $e(e.proj, de.proj) : null, n = t.map((o) => {
    const l = r ? r(o, o.slice(), o.length) : o;
    return ee.fromDegrees(l[0], l[1]);
  }), a = s || t.map((o) => o.slice());
  return Ys(i, n).then((o) => (o.forEach((l, c) => {
    a[c][2] = l.height || 0;
  }), a));
}
function PS(i, t, e) {
  const s = i.tilingScheme.positionToTileXY(e, t, new H());
  return !!i.getTileDataAvailable(s.x, s.y, t);
}
let So = new H(), wo = new H();
function Wh(i, t = !1) {
  const e = i.slice(), s = Ir(e);
  let n = [
    fl(s),
    Ac(s),
    Dc(s),
    Ga(s)
  ].map((a) => {
    let o = 0, l = 1 / 0;
    return e.forEach((c, d) => {
      const u = oi(a, c);
      u < l && (l = u, o = d);
    }), e.splice(o, 1)[0];
  });
  return t === Oe.EAST ? n = [n[3], n[0], n[1], n[2]] : t === Oe.SOUTH ? n = [n[2], n[3], n[0], n[1]] : t === Oe.WEST && (n = [n[1], n[2], n[3], n[0]]), n;
}
function or(i, t) {
  return So = H.fromElements(i[0], i[1], So), wo = H.fromElements(t[0], t[1], wo), H.angleBetween(So, wo);
}
function Yh(i, t) {
  const [[e, s], [r, n]] = i, [[a, o], [l, c]] = t;
  let d, u;
  const f = {
    x: null,
    y: null,
    onLine1: !1,
    onLine2: !1
  }, g = (c - o) * (r - e) - (l - a) * (n - s);
  if (g === 0)
    return f;
  d = s - o, u = e - a;
  const m = (l - a) * d - (c - o) * u, p = (r - e) * d - (n - s) * u;
  return d = m / g, u = p / g, f.x = e + d * (r - e), f.y = s + d * (n - s), d > 0 && d < 1 && (f.onLine1 = !0), u > 0 && u < 1 && (f.onLine2 = !0), f;
}
function LS(i, t, e, s, r) {
  const n = Wh(i, e ? !1 : r), a = Wh(t, e ? r : !1), o = [];
  for (let d = 0; d < n.length; ++d) {
    const u = [];
    for (let m = 0; m < n.length; ++m) {
      const p = m === n.length - 1 ? 0 : m + 1;
      if (d === m || d === p || m === 3 && p === 0 || m === 1 && p === 2)
        continue;
      const y = Yh([n[d], s], [n[m], n[p]]);
      if (y.x == null || y.y == null)
        continue;
      const v = [
        s[0] - n[d][0],
        s[1] - n[d][1]
      ], w = [
        y.x - n[d][0],
        y.y - n[d][1]
      ], C = or(v, w);
      if (C == null || C / (Math.PI * 180) > 5)
        continue;
      const x = [
        n[m][0] - n[p][0],
        n[m][1] - n[p][1]
      ], E = [
        n[p][0] - n[m][0],
        n[p][1] - n[m][1]
      ], I = or(v, x);
      if (I == null)
        continue;
      const R = or(v, E);
      if (R == null)
        continue;
      const D = Pi(n[m], n[p]);
      if (D === 0)
        continue;
      const X = Pi(n[m], [y.x, y.y]) / D;
      let te = 0;
      X !== 0 && (te = or(E, [
        y.x - n[m][0],
        y.y - n[m][1]
      ]), te == null) || u.push({
        cornerPoint: d,
        intrX: y.x,
        intrY: y.y,
        angle: I <= R ? I : R,
        edgeStart: m,
        edgeEnd: p,
        ratioStart2End: te / Math.PI * 180 > 5 ? X * -1 : X
      });
    }
    let f = -1, g = -1;
    for (let m = 0; m < u.length; ++m)
      u[m].angle > f && (f = u[m].angle, g = m);
    g !== -1 && o.push(u[g]);
  }
  if (o.length < 2)
    return null;
  const l = [];
  for (let d = 0; d < o.length; ++d)
    for (let u = d + 1; u < o.length; ++u)
      l.push([o[d].angle + o[u].angle, d, u]);
  let c = null;
  return l.sort().reverse().find((d) => {
    const u = [
      o[d[1]],
      o[d[2]]
    ], f = a[u[0].edgeEnd], g = a[u[0].edgeStart], m = [
      f[0] - g[0],
      f[1] - g[1]
    ], p = [
      g[0] + m[0] * u[0].ratioStart2End,
      g[1] + m[1] * u[0].ratioStart2End
    ], y = a[u[1].edgeEnd], v = a[u[1].edgeStart], w = [
      y[0] - v[0],
      y[1] - v[1]
    ], C = [
      v[0] + w[0] * u[1].ratioStart2End,
      v[1] + w[1] * u[1].ratioStart2End
    ], x = [
      p[0] - a[u[0].cornerPoint][0],
      p[1] - a[u[0].cornerPoint][1]
    ], E = [
      C[0] - a[u[1].cornerPoint][0],
      C[1] - a[u[1].cornerPoint][1]
    ];
    return !(or(x, E) == null || (c = Yh([a[u[0].cornerPoint], p], [a[u[1].cornerPoint], C]), c.x == null || c.y == null));
  }), c;
}
function j1(i, t, e = {}) {
  let s;
  e.dataProjection && e.dataProjection === i.meta.projection ? s = t : s = e.dataProjection ? as(t, e.dataProjection.proj, i.meta.projection.proj) : as(t, W.proj, i.meta.projection.proj);
  function r() {
    return { coords: i.transformRealWorld2Image(s), height: i.averageHeight, estimate: !0 };
  }
  if (t[2]) {
    const n = i.transformRealWorld2Image(s, t[2]);
    return Promise.resolve({
      coords: n,
      height: t[2],
      estimate: !1
    });
  }
  return !e.dontUseTerrain && i.meta.terrainProvider ? Qs(i.meta.terrainProvider, [s], i.meta.projection).then(([n]) => n[2] ? {
    coords: i.transformRealWorld2Image(s, n[2]),
    height: s[2],
    estimate: !1
  } : (console.warn("The configured terrain on the oblique layer could not be queried, position might be inaccurate"), r())).catch(() => r()) : Promise.resolve(r());
}
function vd(i) {
  i.count += 1;
  const { image: t, worldCoordinate: e, imageCoordinate: s, terrainErrorThreshold: r, terrainErrorCountThreshold: n, count: a, height: o } = i;
  return Qs(t.meta.terrainProvider, [e]).then(([l]) => {
    if (l[2] != null) {
      const c = as(t.transformImage2RealWorld(s, l[2]), t.meta.projection.proj, de.proj);
      return c[2] = l[2], Math.abs(o - l[2]) < r || a > n ? { coords: c, estimate: !1 } : (i.height = c[2], i.worldCoordinate = l, vd(i));
    }
    return console.log("The configured terrain on the oblique layer could not be queried, position might be inaccurate"), { coords: l, estimate: !0 };
  }).catch(() => ({ coords: e, estimate: !0 }));
}
async function Wr(i, t, e = {}) {
  const s = as(i.transformImage2RealWorld(t, i.averageHeight), i.meta.projection.proj, de.proj), r = e.terrainErrorThreshold || 1, n = e.terrainErrorCountThreshold || 3;
  let a = { coords: s, estimate: !0 };
  return !e.dontUseTerrain && i.meta.terrainProvider && (a = await vd({
    worldCoordinate: s,
    imageCoordinate: t,
    image: i,
    count: 0,
    height: i.averageHeight,
    terrainErrorThreshold: r,
    terrainErrorCountThreshold: n
  })), a.coords = e.dataProjection ? as(a.coords, de.proj, e.dataProjection.proj) : as(a.coords, de.proj, W.proj), a;
}
function $1(i) {
  return he("hasSameOrigin").deprecate("hasSameOrigin", "isSameOrigin"), gi(i);
}
function IS(i) {
  let t = 0;
  for (let e = 0; e < i.length; e++) {
    let s = e + 1;
    s >= i.length && (s = 0);
    const r = i[e], n = i[s], a = oi(r, n);
    a > t && (t = a);
  }
  return Math.sqrt(t);
}
function Sd(i, t) {
  const e = IS(t.groundCoordinates), s = Math.PI / 3, r = i.getViewport(), n = {
    height: r.offsetHeight || 1,
    width: r.offsetWidth || 1
  }, a = n.width / n.height, o = Math.atan(Math.tan(s * 0.5) / a) * 2, [l, c] = t.meta.size, d = l > c ? l : c, u = e / d;
  return {
    size: n,
    fovy: o,
    metersPerUnit: u
  };
}
function TS(i, t, e) {
  const { size: s, fovy: r, metersPerUnit: n } = Sd(i, t), l = 2 * e * Math.tan(r / 2) / n / s.height;
  return i.getView().getZoomForResolution(l);
}
async function AS(i, t, e) {
  const s = i instanceof bt ? Tc(i) : i, r = s.getCoordinates(), n = Wt(s, r);
  let a = $e(W.proj, e.meta.projection.proj), o = [];
  if (e.meta.terrainProvider) {
    const l = n.map((c) => (z.mercatorToWgs84(c, !0), ee.fromDegrees(c[0], c[1])));
    a = $e(de.proj, e.meta.projection.proj), o = await Ys(e.meta.terrainProvider, l);
  }
  return n.forEach((l, c) => {
    a(l, l, 3);
    const d = o[c] ? o[c].height : null, u = e.transformRealWorld2Image(l, d || l[2] || e.averageHeight);
    n[c][0] = u[0], n[c][1] = u[1];
  }), t.setCoordinates(r), t;
}
function DS(i, t, e) {
  const s = i.getCoordinates(), n = Wt(i, s).map((a) => Wr(e, a).then((o) => {
    a[0] = o.coords[0], a[1] = o.coords[1], a[2] = o.coords[2];
  }));
  return Promise.all(n).then(() => (delete t[ze], t.setCoordinates(s), t));
}
function Xh(i, t = !1) {
  const e = i.getGeometry();
  if ((e.get("_vcsGeomType") === "bbox" || e.get("_vcsGeomType") === "rectangle") && t)
    return e;
  const r = e instanceof bt, n = qu(e);
  return n[br] = r, n;
}
function Zh(i, t) {
  const e = i.getGeometry(), s = i.getGeometry().clone();
  t.setGeometry(e[ze] ? s : qu(s)), e[ze] && t.getGeometry().setProperties(i.getGeometry().getProperties(), !1), i[kt] = t.getGeometry();
}
class NS extends es {
  constructor() {
    super(...arguments);
    h(this, "olLayer", null);
  }
  initialize() {
    return this.initialized || (this.olLayer = this.getOLLayer(), this.olLayer[J] = this.name, this.map.addOLLayer(this.olLayer)), super.initialize();
  }
  async activate() {
    await super.activate(), this.active && this.olLayer && this.olLayer.setVisible(!0);
  }
  deactivate() {
    super.deactivate(), this.olLayer && this.olLayer.setVisible(!1);
  }
  /**
   * returns the ol Layer
   */
  // eslint-disable-next-line class-methods-use-this
  getOLLayer() {
    throw new Error();
  }
  destroy() {
    this.olLayer && this.map.removeOLLayer(this.olLayer), this.olLayer = null, super.destroy();
  }
}
class wd extends NS {
  constructor(e, s) {
    super(e, s);
    h(this, "obliqueSource", new Tr({}));
    h(this, "_featureListeners", {});
    h(this, "_sourceListener", []);
    /**
     * The extent of the current image for which features where fetched
     */
    h(this, "currentExtent", null);
    /**
     * The image name for which the current features where fetched
     */
    h(this, "fetchedFeaturesForImageName", null);
    h(this, "_updatingMercator", {});
    h(this, "_updatingOblique", {});
    h(this, "_featureVisibilityListeners", []);
    h(this, "globalHider");
    h(this, "source");
    h(this, "style");
    h(this, "featureVisibility");
    h(this, "olLayer", null);
    h(this, "_imageChangedListener", null);
    this.globalHider = s.globalHider, this.source = s.source, this.style = s.style, this.featureVisibility = s.featureVisibility;
  }
  static get className() {
    return "VectorObliqueImpl";
  }
  getOLLayer() {
    return new Ic({
      visible: !1,
      source: this.obliqueSource,
      style: this.style.style
    });
  }
  // eslint-disable-next-line no-unused-vars
  updateStyle(e, s) {
    this.style = e, this.initialized && this.olLayer && this.olLayer.setStyle(this.style.style);
  }
  // eslint-disable-next-line class-methods-use-this,no-unused-vars
  updateSplitDirection(e) {
  }
  /**
   * clears the current image and fetches features for the next
   */
  _onObliqueImageChanged() {
    this._clearCurrentImage(), this._fetchFeaturesInView();
  }
  _featureInExtent(e) {
    if (this.currentExtent) {
      const s = e.getGeometry();
      if (s)
        return s[ze] || s.intersectsExtent(this.currentExtent);
    }
    return !1;
  }
  _addSourceListeners() {
    this._sourceListener.push(this.source.on("addfeature", (e) => {
      const s = e.feature;
      this._featureInExtent(s) && this.addFeature(s);
    })), this._sourceListener.push(this.source.on("removefeature", (e) => {
      this.removeFeature(e.feature);
    })), this._sourceListener.push(this.source.on("changefeature", (e) => {
      const s = e.feature, r = s.getId();
      !this._featureListeners[r] && this._featureInExtent(s) && this.addFeature(s);
    }));
  }
  async activate() {
    var e;
    this.active || (await super.activate(), this.active && (this.olLayer.setVisible(!0), this._featureVisibilityListeners.length === 0 && (this._featureVisibilityListeners = Dl(this.featureVisibility, this.source, this.globalHider)), this._addSourceListeners(), this._imageChangedListener = (e = this.map.imageChanged) == null ? void 0 : e.addEventListener(this._onObliqueImageChanged.bind(this)), this._fetchFeaturesInView()));
  }
  async addFeature(e) {
    if (this.active || (this.fetchedFeaturesForImageName = null), this.active && this.currentExtent) {
      const s = e.getId(), r = e.getGeometry();
      if (e[_n])
        return r && !this.obliqueSource.getFeatureById(s) && this.obliqueSource.addFeature(e), Promise.resolve();
      if (this.obliqueSource.getFeatureById(s) || this._updatingOblique[s])
        return Promise.resolve();
      const n = new ue({});
      n.setId(s), n[$r] = e, Zh(e, n), n.setStyle(e.getStyle()), this._setFeatureListeners(e, n), await this._convertToOblique(e, n), this.source.hasFeature(e) && this.obliqueSource.addFeature(n);
    }
    return Promise.resolve();
  }
  _originalGeometryChanged(e, s, r) {
    le(e.originalGeometryChanged), le(e.obliqueGeometryChanged), Zh(s, r), this.updateObliqueGeometry(s, r), e.originalGeometryChanged = s.getGeometry().on("change", this.updateObliqueGeometry.bind(this, s, r)), e.obliqueGeometryChanged = r.getGeometry().on("change", this.updateMercatorGeometry.bind(this, s, r));
  }
  _setFeatureListeners(e, s) {
    const r = s.getId(), n = {
      originalFeatureGeometryChanged: e.on("change:geometry", () => {
        const a = e.getGeometry();
        if (a[br]) {
          le(n.originalGeometryChanged), n.originalGeometryChanged = e.getGeometry().on("change", () => {
            this._updatingMercator[r] || (delete a[br], this._originalGeometryChanged(n, e, s));
          });
          return;
        }
        this._originalGeometryChanged(n, e, s);
      }),
      originalFeatureChanged: e.on("change", () => {
        s.setStyle(e.getStyle());
      }),
      originalGeometryChanged: e.getGeometry().on("change", this.updateObliqueGeometry.bind(this, e, s)),
      obliqueGeometryChanged: s.getGeometry().on("change", this.updateMercatorGeometry.bind(this, e, s))
    };
    this._featureListeners[r] = n;
  }
  async _convertToOblique(e, s) {
    const r = e.getId(), n = e.getGeometry(), a = s.getGeometry();
    this._updatingOblique[r] = !0;
    let o;
    n[ze] ? (s.getGeometry().setCoordinates(n.getCoordinates()), o = Promise.resolve()) : o = AS(n, a, this.map.currentImage), await o, this._updatingOblique[r] = null;
  }
  updateObliqueGeometry(e, s) {
    var n;
    const r = e.getId();
    this._updatingMercator[r] || (this._updatingOblique[r] != null && clearTimeout(this._updatingOblique[r]), (n = e.getGeometry()) != null && n[ze] ? this._convertToOblique(e, s) : this._updatingOblique[r] = setTimeout(() => {
      this._convertToOblique(e, s);
    }, 200));
  }
  updateMercatorGeometry(e, s) {
    const r = e.getId();
    if (this._updatingOblique[r])
      return;
    this._updatingMercator[r] != null && clearTimeout(this._updatingMercator[r]);
    const n = this.fetchedFeaturesForImageName;
    this._updatingMercator[r] = setTimeout(async () => {
      const a = Xh(e, !1);
      a[br] && e.setGeometry(a);
      const o = Xh(s, !0);
      this._updatingMercator[r] = !0, await DS(o, a, this.map.collection.getImageByName(n)), this._updatingMercator[r] = null;
    }, 200);
  }
  /**
   * Synchronizes image Features if the geometry has been changed.
   * also clears source and featureListeners
   */
  _clearCurrentImage() {
    Object.values(this._featureListeners).forEach((e) => {
      le(Object.values(e));
    }), this._featureListeners = {}, this._updatingOblique = {}, this._updatingMercator = {}, this.obliqueSource.getFeatures().forEach((e) => {
      const s = e[$r];
      if (s) {
        delete s[kt];
        const r = s.getGeometry();
        r != null && r[ze] && this.updateMercatorGeometry(s, e), r == null || delete r[ze];
      }
    }), this.obliqueSource.clear(!0), this.fetchedFeaturesForImageName = null;
  }
  /**
   * Fetches the features within the extent of the current image
   * @private
   */
  _fetchFeaturesInView() {
    this.active && this.map.currentImage && this.fetchedFeaturesForImageName !== this.map.currentImage.name && (this.currentExtent = this.map.getExtentOfCurrentImage().getCoordinatesInProjection(W), this.source.forEachFeatureInExtent(this.currentExtent, (e) => {
      this.addFeature(e);
    }), this.source.forEachFeature((e) => {
      var s;
      (s = e.getGeometry()) != null && s[ze] && this.addFeature(e);
    }), this.fetchedFeaturesForImageName = this.map.currentImage.name);
  }
  removeFeature(e) {
    const s = e.getId(), r = this.obliqueSource.getFeatureById(s);
    if (this._updatingOblique[s] != null && (clearTimeout(this._updatingOblique[s]), this._updatingOblique[s] = null), r) {
      const n = this._featureListeners[s];
      n && (le(Object.values(n)), delete this._featureListeners[s]), this.obliqueSource.removeFeature(r);
    }
  }
  deactivate() {
    super.deactivate(), this.olLayer && this.olLayer.setVisible(!1), this._featureVisibilityListeners.forEach((e) => {
      e();
    }), this._featureVisibilityListeners = [], le(this._sourceListener), this._sourceListener = [], this._imageChangedListener && (this._imageChangedListener(), this._imageChangedListener = null), this._clearCurrentImage();
  }
  destroy() {
    this.olLayer && this.map.removeOLLayer(this.olLayer), this.olLayer = null, le(this._sourceListener), this._sourceListener = [], this._imageChangedListener && (this._imageChangedListener(), this._imageChangedListener = null), this.obliqueSource.clear(!0), Object.values(this._updatingOblique).forEach((e) => {
      e != null && clearTimeout(e);
    }), Object.values(this._updatingMercator).forEach((e) => {
      e != null && clearTimeout(e);
    }), this._clearCurrentImage(), super.destroy();
  }
}
const Hl = Symbol("isDefaultImage");
var Oc;
Oc = Hl;
class Bl {
  constructor(t) {
    /**
     * Name of the image
     */
    h(this, "name");
    /**
     * Meta information shared across multiple images.
     */
    h(this, "meta");
    /**
     * viewDirection
     */
    h(this, "viewDirection");
    /**
     * viewDirectionAngle in radians, where 0 = east, PI / 2 = north, PI = west and PI * 1.5 = south
     */
    h(this, "viewDirectionAngle");
    /**
     * The ground coordinates of the image corners (in image world projection).
     */
    h(this, "groundCoordinates");
    /**
     * The center point of the image in world coordinates (in image world projection).
     */
    h(this, "centerPointOnGround");
    /**
     * The transformation matrix image to real world (in image world projection).
     */
    h(this, "pToRealworld");
    /**
     * The transformation matrix real to image (in image world projection).
     */
    h(this, "pToImage");
    /**
     * The projection center in image world projection
     */
    h(this, "projectionCenter");
    /**
     * The calculated average height of an image
     */
    h(this, "_averageHeight");
    h(this, Oc);
    this.name = t.name, this.meta = t.meta, this.viewDirection = t.viewDirection, this.viewDirectionAngle = t.viewDirectionAngle, this.groundCoordinates = t.groundCoordinates, this.centerPointOnGround = t.centerPointOnGround, this.pToRealworld = t.pToRealworld || null, this.pToImage = t.pToImage || null, this.projectionCenter = t.projectionCenter || null, this._averageHeight = null;
  }
  /**
   * returns the averageHeight of the image or 0 if not defined. Be sure to call calculateAverageHeight before hand.
   */
  get averageHeight() {
    return this._averageHeight != null ? this._averageHeight : 0;
  }
  /**
   * returns whether this image supports exact Coordinate transformation
   */
  get hasCamera() {
    return !!this.meta.principalPoint;
  }
  /**
   * @param  imageCoordinate
   * @param  optAvgHeight
   */
  transformImage2RealWorld(t, e) {
    let s = t;
    if (this.meta.principalPoint)
      this.meta.hasRadial && (s = this.meta.radialDistortionCoordinate(s, !0));
    else return this._transformNoCamera(s, !0, e);
    const r = new _(s[0], this.meta.size[1] - s[1], 1), n = Q.multiplyByVector(this.pToRealworld, r, new _()), a = e || this.averageHeight, o = new _(this.centerPointOnGround[0], this.centerPointOnGround[1], a), l = _.subtract(this.projectionCenter, o, new _()), c = _.dot(_.UNIT_Z, l) * -1, d = _.dot(_.UNIT_Z, n), u = c / d, f = _.add(this.projectionCenter, _.multiplyByScalar(n, u, new _()), new _());
    return [f.x, f.y, a];
  }
  transformRealWorld2Image(t, e) {
    if (!this.meta.principalPoint)
      return this._transformNoCamera(t, !1, e);
    const s = e || this.averageHeight, r = new rh(t[0], t[1], s, 1), n = G.multiplyByVector(this.pToImage, r, new rh()), a = [n.x / n.z, n.y / n.z], o = [
      a[0],
      this.meta.size[1] - a[1]
    ];
    return this.meta.radialDistortionCoordinate(o, !1);
  }
  _transformNoCamera(t, e, s) {
    const r = [
      [0, 0],
      [this.meta.size[0], 0],
      this.meta.size,
      [0, this.meta.size[1]]
    ], n = LS(e ? r : this.groundCoordinates, e ? this.groundCoordinates : r, e, t, this.viewDirection), a = s || this.averageHeight;
    if (n === null || n.x == null || n.y == null) {
      console.error("Real world coordinate could not be determined from footprint data, center will be returned");
      const l = [this.centerPointOnGround[0], this.centerPointOnGround[1]];
      return e && l.push(a), l;
    }
    const o = [n.x, n.y];
    return e && o.push(a), o;
  }
  /**
   * calculates the averageHeight of this image, if a terrainProvider is given the height will be requested
   */
  calculateImageAverageHeight() {
    if (this._averageHeight === null) {
      const t = (this.groundCoordinates[0][2] + this.groundCoordinates[1][2] + this.groundCoordinates[2][2] + this.groundCoordinates[3][2]) / 4;
      if (t === 0 && this.meta.terrainProvider)
        return Qs(this.meta.terrainProvider, [this.centerPointOnGround.slice()], this.meta.projection).then((e) => {
          e[0] && e[0][2] != null && (this._averageHeight = e[0][2]);
        }).catch(() => {
          this._averageHeight = t;
        });
      this._averageHeight = t;
    }
    return Promise.resolve();
  }
}
class Zn {
  constructor(t) {
    /**
     * The name of the camera associated with these meta data
     */
    h(this, "name");
    h(this, "principalPoint");
    h(this, "pixelSize");
    h(this, "radialE2F");
    h(this, "radialF2E");
    h(this, "hasRadial");
    /**
     * The size of the images associated with this meta data
     */
    h(this, "size");
    /**
     * The tile size of the images associated with this meta data
     */
    h(this, "tileSize");
    /**
     * The tile resolutions of the images associated with this meta data
     */
    h(this, "tileResolution");
    /**
     * The world projection of the images associated with this meta
     */
    h(this, "projection");
    h(this, "url");
    /**
     * An optional terrain provider
     */
    h(this, "terrainProvider");
    h(this, "format");
    h(this, "headers");
    this.name = t.name, this.principalPoint = t["principal-point"], this.pixelSize = t["pixel-size"], this.radialE2F = t["radial-distorsion-expected-2-found"], this.radialF2E = t["radial-distorsion-found-2-expected"], this.hasRadial = !!(this.pixelSize && this.radialE2F && this.radialF2E), this.size = t.size, this.tileSize = t.tileSize, this.tileResolution = t.tileResolution, this.projection = t.projection, this.url = t.url, this.terrainProvider = t.terrainProvider, this.format = t.format || "jpg", this.headers = t.headers;
  }
  /**
   * Removes radial distortion in image coordinates. Radial coefficients must be provided
   * @param  coordinate
   * @param  [useF2E=false] useFound2Expected, if not true expectedToFound is used
   */
  radialDistortionCoordinate(t, e) {
    if (this.hasRadial && this.principalPoint) {
      const s = e ? this.radialF2E : this.radialE2F, r = Pi(this.principalPoint, t) * this.pixelSize[0];
      if (r === 0)
        return t.slice();
      const n = t[0] - this.principalPoint[0], a = t[1] - this.principalPoint[1];
      let o = 0;
      for (let d = 0; d < s.length; ++d)
        o += s[d] * r ** d;
      const l = (r + o) / this.pixelSize[0], c = Math.atan2(a, n);
      return [
        this.principalPoint[0] + l * Math.cos(c),
        this.principalPoint[1] + l * Math.sin(c)
      ];
    }
    return t.slice();
  }
}
let Jh = 0;
function RS() {
  return Jh += 1, Jh;
}
function Cd(i) {
  var e, s, r;
  const t = {};
  if (i.version) {
    const n = i.version.match(/\d+\.\d+/);
    n && (t.version = Number(n[0]));
    const a = i.version.match(/-\d+-/);
    a && (t.buildNumber = Number((r = (s = (e = a == null ? void 0 : a[0]) == null ? void 0 : e.match) == null ? void 0 : s.call(e, /\d+/)) == null ? void 0 : r[0]));
  }
  return t;
}
function FS(i, t, e, s, r) {
  let n = [0, 0];
  i.generalImageInfo.width && i.generalImageInfo.height && (n = [i.generalImageInfo.width, i.generalImageInfo.height]);
  const a = i.generalImageInfo["tile-resolution"], o = [
    i.generalImageInfo["tile-width"],
    i.generalImageInfo["tile-height"]
  ];
  let l = e;
  const c = [];
  !l && i.generalImageInfo.crs && (l = new z({
    epsg: RS(),
    prefix: "OBLIQUE:",
    proj4: i.generalImageInfo.crs
  }));
  const d = {
    size: n,
    tileResolution: a,
    tileSize: o,
    projection: l,
    url: t,
    terrainProvider: s,
    headers: r
  };
  return i.generalImageInfo.cameraParameter && (Array.isArray(i.generalImageInfo.cameraParameter) ? i.generalImageInfo.cameraParameter.forEach((u) => {
    c.push(new Zn({
      ...d,
      ...u
    }));
  }) : typeof i.generalImageInfo.cameraParameter == "object" && Object.entries(i.generalImageInfo.cameraParameter).forEach(([u, f]) => {
    c.push(new Zn({
      name: u,
      ...d,
      ...f
    }));
  })), c.length === 0 && c.push(new Zn({
    name: "default",
    ...d
  })), c;
}
function Kh(i, t) {
  const e = i.images[0], s = {
    name: e.indexOf("name"),
    width: e.indexOf("width"),
    height: e.indexOf("height"),
    tileResolution: e.indexOf("tile-resolution"),
    viewDirection: e.indexOf("view-direction"),
    viewDirectionAngle: e.indexOf("view-direction-angle"),
    groundCoordinates: e.indexOf("groundCoordinates"),
    centerPointOnGround: e.indexOf("centerPointOnGround"),
    cameraIndex: e.indexOf("camera-index"),
    projectionCenter: e.indexOf("projection-center"),
    pToRealworld: e.indexOf("p-to-realworld"),
    pToImage: e.indexOf("p-to-image")
  }, r = new Array(i.images.length - 1);
  return i.images.forEach((n, a) => {
    if (a === 0)
      return;
    const o = [];
    n[s.pToRealworld] && n[s.pToRealworld].forEach((g) => {
      o.push(...g);
    });
    const l = n[s.pToRealworld] ? new Q(...o) : void 0, c = [];
    n[s.pToImage] && (n[s.pToImage].forEach((g) => {
      c.push(...g);
    }), c.push(0, 0, 0, 1));
    const d = n[s.projectionCenter] ? _.fromArray(n[s.projectionCenter]) : void 0, u = n[s.pToImage] ? new G(...c) : void 0, f = t[n[s.cameraIndex] || 0];
    (!f.size || f.size[0] === 0 && f.size[1] === 0) && (n[s.height] && n[s.width] ? f.size = [
      n[s.width],
      n[s.height]
    ] : console.error("missing image meta size")), f.tileResolution || (n[s.tileResolution] ? f.tileResolution = n[s.tileResolution] : console.error("missing image meta tileResolution")), r[a - 1] = new Bl({
      name: n[s.name],
      viewDirection: n[s.viewDirection],
      viewDirectionAngle: n[s.viewDirectionAngle],
      groundCoordinates: n[s.groundCoordinates],
      centerPointOnGround: n[s.centerPointOnGround],
      meta: f,
      projectionCenter: d,
      pToRealworld: l,
      pToImage: u
    });
  }), r;
}
function GS(i, t) {
  const { cameraParameter: e } = i.generalImageInfo, { version: s, buildNumber: r } = Cd(i);
  return i.images.map((n) => {
    const a = _d[n["view-direction"]], o = s >= 3.4 && r >= 18 ? n["view-directionAngle"] : void 0, l = n["projection-center"], { name: c, groundCoordinates: d, centerPointOnGround: u } = n, f = n["camera-name"], g = t.find((y) => y.name === f), m = g || t[0];
    m.size || (n.height && n.width ? m.size = [n.width, n.height] : console.error("missing image meta size")), m.tileResolution || (n.tileResolution ? m.tileResolution = n.tileResolution : console.error("missing image meta tileResolution"));
    const p = {
      name: c,
      meta: m,
      viewDirection: a,
      viewDirectionAngle: o,
      groundCoordinates: d,
      centerPointOnGround: u
    };
    if (g && f) {
      const y = e[f], v = Q.fromRowMajorArray([].concat(...y["camera-matrix"])), w = Q.inverse(v, new Q()), C = Q.fromRowMajorArray([].concat(...n["rotation-matrix"])), x = Q.transpose(C, new Q()), E = y["focal-length"] * -1;
      Q.multiplyByScalar(w, E, w);
      const I = Q.multiply(x, w, new Q()), R = G.fromRotationTranslation(v, _.ZERO, new G()), D = _.fromArray(l), X = G.fromTranslation(_.multiplyByScalar(D, -1, new _()), new G()), te = G.fromRotationTranslation(C, _.ZERO, new G()), j = G.multiply(R, G.multiply(te, X, new G()), new G());
      p.projectionCenter = D, p.pToRealworld = I, p.pToImage = j;
    }
    return new Bl(p);
  });
}
async function vn(i, t) {
  const e = await fetch(i, t);
  if (!e.ok)
    throw new Error(`Failed fetching url ${i} with status: ${e.status}`);
  return e;
}
async function ms(i, t) {
  return (await vn(i, t)).json();
}
async function kS(i, t) {
  return (await vn(i, t)).arrayBuffer();
}
async function Vl(i, t) {
  const s = await (await vn(i, t)).blob();
  return URL.createObjectURL(s);
}
function qt(i, t) {
  const e = {};
  return t && (e.headers = t), fi.contains(i) && (e.credentials = "include"), e;
}
var Se;
(function(i) {
  i[i.PENDING = 1] = "PENDING", i[i.LOADING = 2] = "LOADING", i[i.READY = 3] = "READY";
})(Se || (Se = {}));
function Jn(i) {
  return i.some((t) => t === Se.PENDING) ? Se.PENDING : i.some((t) => t === Se.LOADING) ? Se.LOADING : Se.READY;
}
class Qh {
  constructor(t, e, s, r) {
    h(this, "url");
    h(this, "baseUrl");
    h(this, "projection");
    h(this, "_terrainProviderOptions");
    h(this, "_terrainProvider");
    h(this, "_imageMetas", []);
    /**
     * Event raised when images are loaded.
     */
    h(this, "imagesLoaded", new L());
    h(this, "_tiles", /* @__PURE__ */ new Map());
    h(this, "_loadingPromises", /* @__PURE__ */ new Map());
    h(this, "_state", Se.PENDING);
    h(this, "_tileLevel");
    h(this, "_tileGrid", Nc());
    h(this, "_images", []);
    h(this, "_loadingPromise");
    h(this, "_headers");
    h(this, "copyright");
    this.url = t, /\.json$/.test(this.url) || (this.url = this.url.replace(/\/?$/, "/image.json")), this.baseUrl = this.url.replace(/\/?([^/]+\.json)?$/, "");
    let n = e;
    n && !(n instanceof z) && (n = new z(n)), this.projection = n, this._terrainProviderOptions = s ? { ...s } : void 0, this._headers = structuredClone(r);
  }
  /**
   * The loaded images of this DataSet
   */
  get images() {
    return this._images.slice();
  }
  /**
   * Gets the state of the meta data information. For tiled data sets, this does not
   * reflect the state of loaded tiles.
   */
  get state() {
    return this._state;
  }
  /**
   * Loads the data set.
   */
  async load() {
    if (!this._loadingPromise) {
      this._state = Se.LOADING;
      const t = qt(this.url, this._headers);
      this._loadingPromise = ms(this.url, t).then((e) => this._initialize(e)).catch((e) => Promise.reject(e));
    }
    return this._loadingPromise;
  }
  /**
   * Returns all tiles of this data set, including its DataState
   */
  getTiles() {
    const t = {};
    return this._tiles.forEach((e, s) => {
      t[s] = e;
    }), t;
  }
  /**
   * initialize the DataSet with an existing Object.
   * DataSets cannot be initialized more then once.
   */
  async initialize(t) {
    if (this._state !== Se.PENDING)
      throw new Error("DataSet has already been loaded");
    this._loadingPromise = Promise.resolve(), await this._initialize(t);
  }
  async _initialize(t) {
    var e;
    if ((e = this._terrainProviderOptions) != null && e.url) {
      const s = {
        requestVertexNormals: this._terrainProviderOptions.requestVertexNormals,
        requestWaterMask: this._terrainProviderOptions.requestWaterMask
      };
      this._terrainProvider = await Ur(this._terrainProviderOptions.url, s, this._terrainProviderOptions.headers);
    }
    this._parseMetaData(t), this._state = Se.READY;
  }
  _parseMetaData(t) {
    this._imageMetas = FS(t, this.baseUrl, this.projection, this._terrainProvider, this._headers);
    const { version: e, buildNumber: s } = Cd(t);
    if (t.tileLevel)
      this._tileLevel = t.tileLevel, t.availableTiles.forEach((r) => {
        this._tiles.set(r, Se.PENDING);
      });
    else {
      let r = [];
      e >= 3.5 || e === 3.4 && s > 36 ? r = Kh(t, this._imageMetas) : (e >= 3.1 || e === void 0) && (r = GS(t, this._imageMetas)), r.length > 0 && (this._images = r, this.imagesLoaded.raiseEvent({ images: r }));
    }
  }
  _getClosestTileCoordinate(t) {
    if (!this._tileLevel)
      return null;
    const e = this._tileGrid.getTileCoordForCoordAndZ(t, this._tileLevel);
    if (this._tiles.has(e.join("/")))
      return e;
    let s = 1 / 0, r = null;
    return [...this._tiles.keys()].forEach((n) => {
      const a = n.split("/").map(Number), o = oi([e[1], e[2]], [a[1], a[2]]);
      o < s && (s = o, r = a);
    }), r || e;
  }
  _getTileCoordinatesForExtent(t) {
    const e = this._tileGrid.getTileCoordForCoordAndZ([t[0], t[3]], this._tileLevel), s = this._tileGrid.getTileCoordForCoordAndZ([t[2], t[1]], this._tileLevel), r = [];
    for (let n = e[1]; n <= s[1]; n++)
      for (let a = e[2]; a <= s[2]; a++)
        r.push([this._tileLevel, n, a]);
    return r.map((n) => n.join("/")).filter((n) => {
      const a = this._tiles.get(n);
      return a && a !== Se.READY;
    });
  }
  /**
   * Requests the state of data at a certain location. No data is automatically READY.
   * @param  mercatorCoordinate - coordinate in web mercator
   */
  getDataStateForCoordinate(t) {
    if (this._state !== Se.READY || this._tiles.size === 0)
      return this._state;
    const e = this._getClosestTileCoordinate(t).join("/");
    return this._tiles.has(e) ? this._tiles.get(e) : Se.READY;
  }
  /**
   * Loads all the tiles for a given extent.
   */
  getDataStateForExtent(t) {
    if (this._state !== Se.READY || this._tiles.size === 0)
      return this._state;
    const s = this._getTileCoordinatesForExtent(t).map((r) => this._tiles.get(r)).filter((r) => r);
    return Jn(s);
  }
  _loadTile(t) {
    if (this._loadingPromises.has(t))
      return this._loadingPromises.get(t);
    if (this._tiles.get(t) !== Se.PENDING)
      return Promise.resolve();
    this._tiles.set(t, Se.LOADING);
    const e = qt(this.url, this._headers), s = ms(`${this.baseUrl}/${t}.json`, e).then((r) => {
      const n = Kh(r, this._imageMetas);
      n.length > 0 && (this._images = this._images.concat(n), this.imagesLoaded.raiseEvent({
        images: n,
        tileCoordinate: t
      }));
    }).catch((r) => {
      console.error(r);
    }).finally(() => {
      this._tiles.set(t, Se.READY), this._loadingPromises.delete(t);
    });
    return this._loadingPromises.set(t, s), s;
  }
  /**
   * Loads the closest data tile for a certain location. Resolves when all data for the location has been loaded.
   * @param  mercatorCoordinate - coordinate in web mercator
   */
  async loadDataForCoordinate(t) {
    const e = this._getClosestTileCoordinate(t);
    e && await this._loadTile(e.join("/"));
  }
  /**
   * Loads all the tiles for a given extent.
   */
  async loadDataForExtent(t) {
    const e = this._getTileCoordinatesForExtent(t);
    await Promise.all(e.map((s) => this._loadTile(s)));
  }
  destroy() {
    this.imagesLoaded.destroy(), this._images = [], this._imageMetas = [], this._tiles.clear(), this._loadingPromises.clear(), this._terrainProvider = void 0;
  }
  toJSON() {
    const t = { url: this.url };
    return this.projection && (t.projection = this.projection.toJSON()), this._terrainProviderOptions && (t.terrainProvider = { ...this._terrainProviderOptions }), this._headers && (t.headers = this._headers), t;
  }
}
function Ya(i) {
  return function(e, s) {
    const r = e.getImage(), n = qt(s, i);
    Vl(s, n).then((a) => {
      r.src = a, r.onload = () => {
        URL.revokeObjectURL(a);
      };
    }).catch(() => {
      e.setState(Rc.ERROR);
    });
  };
}
let Co = "";
function zS() {
  if (!Co) {
    const i = document.createElement("canvas");
    i.height = 512, i.width = 512;
    const t = i.getContext("2d");
    t.fillStyle = "#409D76", t.fillRect(0, 0, 512, 512), t.font = "bold 46px Monospace, Courier New", t.fillStyle = "#424242", t.textAlign = "center", t.fillText("No Image", 256, 256), Co = i.toDataURL("png");
  }
  return Co;
}
class HS {
  constructor(t, e) {
    h(this, "id", Xe());
    h(this, "size");
    h(this, "url");
    h(this, "tileSize");
    h(this, "format");
    h(this, "minZoom");
    h(this, "maxZoom");
    h(this, "scaleFactor");
    h(this, "tileResolution");
    h(this, "_view");
    h(this, "_tileImageSource");
    h(this, "_layer");
    h(this, "_headers");
    this.size = t.size, this.url = t.url, this.tileSize = t.tileSize, this.format = t.format, this.minZoom = e.minZoom, this.maxZoom = e.maxZoom, this.scaleFactor = e.scaleFactor, this._headers = t.headers;
    const { tileResolution: s } = t;
    this.tileResolution = s.slice(0, s.length - e.hideLevels);
    const r = [0, 0, ...this.size], n = new cf({
      code: "ZOOMIFY",
      units: "pixels",
      extent: r
    }), a = this.maxZoom > 0 ? this.maxZoom : this.tileResolution.length + 4, o = Math.log(2) / Math.log(this.scaleFactor);
    this._view = new ul({
      projection: n,
      center: [this.size[0] / 2, this.size[1] / 2],
      constrainOnlyCenter: !0,
      minZoom: this.minZoom * o,
      maxZoom: a * o,
      extent: [-2e3, -2e3, this.size[0] + 2e3, this.size[1] + 2e3],
      zoom: this.minZoom * o,
      zoomFactor: this.scaleFactor
    });
    const l = {
      projection: n,
      tileGrid: new Fc({
        origin: [0, 0],
        extent: r,
        resolutions: this.tileResolution,
        tileSize: this.tileSize
      })
    };
    fi.contains(this.url) ? l.crossOrigin = "use-credentials" : gi(this.url) || (l.crossOrigin = "anonymous"), this._headers && (l.tileLoadFunction = Ya(this._headers)), this._tileImageSource = new uf(l), this._layer = new Ws({
      source: this.tileImageSource,
      extent: r
    });
  }
  /**
   * The view for these oblique images.
   */
  get view() {
    if (!this._view)
      throw new Error("trying to access destroyed oblique view");
    return this._view;
  }
  /**
   * The layer of these images.
   */
  get layer() {
    if (!this._layer)
      throw new Error("trying to access destroyed oblique view");
    return this._layer;
  }
  /**
   * The layer of these images.
   */
  get tileImageSource() {
    if (!this._tileImageSource)
      throw new Error("trying to access destroyed oblique view");
    return this._tileImageSource;
  }
  /**
   * Sets the layers source to request data for this image
   * @param  name
   * @param  [isDefaultImage=false]
   */
  setImageName(t, e = !1) {
    e && this.tileImageSource.setTileLoadFunction((s) => {
      s.getImage().src = zS(), s.load();
    }), this.tileImageSource.setTileUrlFunction((s) => {
      const [r, n, a] = s, o = -a - 1;
      return `${this.url}/${t}/${r}/${n}/${o}.${this.format}`;
    }), this.tileImageSource.refresh();
  }
  destroy() {
    this._view = void 0, this._layer = void 0, this.tileImageSource.clear(), this._tileImageSource = void 0;
  }
}
function ec(i, t) {
  return i < 0 ? 0 : i > t ? t : i;
}
class BS {
  constructor(t) {
    h(this, "_active", !1);
    h(this, "_loadingImage", null);
    h(this, "_olMap");
    h(this, "_viewCache", /* @__PURE__ */ new Map());
    h(this, "_currentImage", null);
    h(this, "_currentView");
    h(this, "_collection", null);
    h(this, "_mapChangeEvent", "postrender");
    /**
     * Event raised once a new image is set on the provider. Will be passed the new image as the only argument.
     */
    h(this, "imageChanged", new L());
    /**
     * Whether the post render handler should switch on image edge. Setting
     * this to false will suspend all post render handler switches.
     */
    h(this, "switchEnabled", !0);
    /**
     * Threshold from 0 to 1 to define when to start switching to other images. Where 0 indicates
     * to only switch, when the view center is outside of the image and 1 to always switch. 0.2 would start switching
     * if the view center is within the outer 20% of the image.
     */
    h(this, "switchThreshold", 0);
    h(this, "_postRenderListener");
    this._olMap = t;
  }
  /**
   * The event to listen to on the map. can be 'postrender' or 'moveend'. Default is 'postrender'
   */
  get mapChangeEvent() {
    return this._mapChangeEvent;
  }
  set mapChangeEvent(t) {
    this._mapChangeEvent = t, this._active && (this._postRenderListener && le(this._postRenderListener), this._postRenderListener = this._olMap.on(this._mapChangeEvent, this._postRenderHandler.bind(this)));
  }
  get loading() {
    return !!this._loadingImage;
  }
  get active() {
    return this._active;
  }
  get currentImage() {
    return this._currentImage;
  }
  get collection() {
    return this._collection;
  }
  /**
   * Set a new collection. The collection must be loaded.
   * If a previous collection was set, the current image and its resources will be removed from the olMap.
   */
  setCollection(t) {
    if (this._loadingImage = null, !t.loaded) {
      console.error("cannot set an unloaded collection");
      return;
    }
    this._collection = t, this._removeCurrentView(), this._currentView = void 0, this._currentImage = null;
  }
  /**
   * Activate the provider, its current view and its post render handler
   */
  activate() {
    if (!this._collection)
      throw new Error("cannot activate provider without an oblique collection.");
    this._active || (this._active = !0, this._setCurrentView(), this._postRenderListener || (this._postRenderListener = this._olMap.on(this._mapChangeEvent, this._postRenderHandler.bind(this))));
  }
  /**
   * Deactivates the provider, removing the current view and post render handler from the map
   */
  deactivate() {
    this._currentView && this._removeCurrentView(), this._postRenderListener && (le(this._postRenderListener), this._postRenderListener = void 0), this._active = !1;
  }
  _pullCoordinateToImageCenter(t) {
    if (this.currentImage) {
      const e = [
        this.currentImage.meta.size[0] / 2,
        this.currentImage.meta.size[1] / 2
      ];
      t[0] < e[0] ? t[0] += 50 : t[0] -= 50, t[1] < e[1] ? t[1] += 50 : t[1] -= 50;
    }
    return t;
  }
  _postRenderHandler() {
    if (this._active && !this.loading && this.switchEnabled) {
      const t = this._currentImage ? this._currentImage.meta.size : null, e = this._olMap.getView().getCenter(), s = this.switchThreshold, r = 1 - s;
      if (!this._currentImage || e[0] / t[0] > s && e[0] / t[0] < r && e[1] / t[1] > s && e[1] / t[1] < r)
        return;
      const n = this._pullCoordinateToImageCenter(e.slice()), a = this._currentImage.transformImage2RealWorld(n).slice(0, 2), l = $e(this._currentImage.meta.projection.proj, W.proj)(a, void 0, void 0), c = 200, d = [
        l[0] - c,
        l[1] - c,
        l[0] + c,
        l[1] + c
      ], u = this._collection.getDataStateForExtent(d);
      if (u === Se.READY) {
        const f = this._collection.getImageForCoordinate(l, this._currentImage.viewDirection);
        f && f.name !== this._currentImage.name && this._changeImage(f, e);
      } else u === Se.PENDING && this._collection.loadDataForExtent(d);
    }
  }
  async _changeImage(t, e) {
    this._loadingImage = t;
    const { coords: s } = await Wr(this._currentImage, e);
    this._loadingImage === t && await this.setImage(t, s);
  }
  /**
   * Sets the current image
   * @param  image
   * @param  optCenter - mercator coordinates of an optional center to use. uses the images center if undefined
   */
  async setImage(t, e) {
    if (!this._collection)
      throw new Error("cannot set an image without an oblique collection.");
    this._loadingImage = t;
    const s = !this._currentImage || this._currentImage.name !== t.name;
    if (this._currentImage = t, s && await t.calculateImageAverageHeight(), t !== this._loadingImage)
      return !1;
    let r;
    this._viewCache.has(t.meta) ? r = this._viewCache.get(t.meta) : (r = new HS(t.meta, this._collection.viewOptions), this._viewCache.set(t.meta, r));
    const n = this._currentView;
    this._currentView = r, s && this._currentView.setImageName(this._currentImage.name, this._currentImage[Hl]);
    const [a, o] = this._currentImage.meta.size;
    let l = [a / 2, o / 2];
    if (e) {
      const c = $e(W.proj, this._currentImage.meta.projection.proj)(e.slice(0, 2), void 0, void 0), d = this._currentImage.transformRealWorld2Image(c, e[2]);
      d[0] = ec(d[0], a), d[1] = ec(d[1], o), l = d;
    }
    return this._currentView.view.setCenter(l), this._active && this._setCurrentView(n), this._loadingImage = null, s && this.imageChanged.raiseEvent(t), !0;
  }
  _setCurrentView(t) {
    this._currentView && (t && t === this._currentView || (t && this._olMap.removeLayer(t.layer), this._olMap.getView() && this._olMap.getView().getResolution() && this._currentView.view.setResolution(this._olMap.getView().getResolution()), this._olMap.setView(this._currentView.view), this._olMap.getLayers().insertAt(0, this._currentView.layer)));
  }
  _removeCurrentView() {
    this._currentView && (this._olMap.getView() === this._currentView.view && this._olMap.setView(new ul()), this._olMap.removeLayer(this._currentView.layer));
  }
  /**
   * Sets a new image based on a ground coordinate and a direction.
   * @param  coordinate
   * @param  direction
   * @param  [zoom=2]
   */
  async setView(t, e, s = 2) {
    if (!this._collection)
      throw new Error("cannot set the view without an oblique collection.");
    const r = t.slice(), n = `${t.join("")}${e}${s}`;
    this._loadingImage = n;
    const a = await this._collection.loadImageForCoordinate(t, e);
    if (a) {
      if (this._loadingImage !== n)
        return;
      if (this._loadingImage = a, !r[2] && a.meta.terrainProvider) {
        const l = [r];
        await Qs(a.meta.terrainProvider, l, W, l);
      }
      if (this._loadingImage !== a)
        return;
      await this.setImage(a, r) && this._currentView && this._currentView.view.setZoom(s);
    } else
      throw new Error("could not find an image for this direction");
  }
  /**
   * Returns a viewpoint for the currently set view.
   */
  async getView() {
    if (this._currentView && this._currentImage) {
      const t = this._currentView.view.getCenter(), { coords: e } = await Wr(this._currentImage, t);
      return {
        center: e,
        direction: this._currentImage.viewDirection,
        zoom: this._currentView.view.getZoom()
      };
    }
    return null;
  }
  /**
   * Destroys all openlayers resources created by this oblique provider
   */
  destroy() {
    this._removeCurrentView(), [...this._viewCache.values()].forEach((t) => {
      t.destroy();
    }), this._viewCache.clear(), this._loadingImage = null, this._postRenderListener && (le(this._postRenderListener), this._postRenderListener = void 0), this.imageChanged.destroy(), this._collection = null, this._olMap = void 0;
  }
}
function Md(i, t, e = 0, s = i.length - 1, r = VS) {
  for (; s > e; ) {
    if (s - e > 600) {
      const l = s - e + 1, c = t - e + 1, d = Math.log(l), u = 0.5 * Math.exp(2 * d / 3), f = 0.5 * Math.sqrt(d * u * (l - u) / l) * (c - l / 2 < 0 ? -1 : 1), g = Math.max(e, Math.floor(t - c * u / l + f)), m = Math.min(s, Math.floor(t + (l - c) * u / l + f));
      Md(i, t, g, m, r);
    }
    const n = i[t];
    let a = e, o = s;
    for (lr(i, e, t), r(i[s], n) > 0 && lr(i, e, s); a < o; ) {
      for (lr(i, a, o), a++, o--; r(i[a], n) < 0; ) a++;
      for (; r(i[o], n) > 0; ) o--;
    }
    r(i[e], n) === 0 ? lr(i, e, o) : (o++, lr(i, o, s)), o <= t && (e = o + 1), t <= o && (s = o - 1);
  }
}
function lr(i, t, e) {
  const s = i[t];
  i[t] = i[e], i[e] = s;
}
function VS(i, t) {
  return i < t ? -1 : i > t ? 1 : 0;
}
class nl {
  constructor(t = 9) {
    this._maxEntries = Math.max(4, t), this._minEntries = Math.max(2, Math.ceil(this._maxEntries * 0.4)), this.clear();
  }
  all() {
    return this._all(this.data, []);
  }
  search(t) {
    let e = this.data;
    const s = [];
    if (!Gn(t, e)) return s;
    const r = this.toBBox, n = [];
    for (; e; ) {
      for (let a = 0; a < e.children.length; a++) {
        const o = e.children[a], l = e.leaf ? r(o) : o;
        Gn(t, l) && (e.leaf ? s.push(o) : xo(t, l) ? this._all(o, s) : n.push(o));
      }
      e = n.pop();
    }
    return s;
  }
  collides(t) {
    let e = this.data;
    if (!Gn(t, e)) return !1;
    const s = [];
    for (; e; ) {
      for (let r = 0; r < e.children.length; r++) {
        const n = e.children[r], a = e.leaf ? this.toBBox(n) : n;
        if (Gn(t, a)) {
          if (e.leaf || xo(t, a)) return !0;
          s.push(n);
        }
      }
      e = s.pop();
    }
    return !1;
  }
  load(t) {
    if (!(t && t.length)) return this;
    if (t.length < this._minEntries) {
      for (let s = 0; s < t.length; s++)
        this.insert(t[s]);
      return this;
    }
    let e = this._build(t.slice(), 0, t.length - 1, 0);
    if (!this.data.children.length)
      this.data = e;
    else if (this.data.height === e.height)
      this._splitRoot(this.data, e);
    else {
      if (this.data.height < e.height) {
        const s = this.data;
        this.data = e, e = s;
      }
      this._insert(e, this.data.height - e.height - 1, !0);
    }
    return this;
  }
  insert(t) {
    return t && this._insert(t, this.data.height - 1), this;
  }
  clear() {
    return this.data = Ts([]), this;
  }
  remove(t, e) {
    if (!t) return this;
    let s = this.data;
    const r = this.toBBox(t), n = [], a = [];
    let o, l, c;
    for (; s || n.length; ) {
      if (s || (s = n.pop(), l = n[n.length - 1], o = a.pop(), c = !0), s.leaf) {
        const d = jS(t, s.children, e);
        if (d !== -1)
          return s.children.splice(d, 1), n.push(s), this._condense(n), this;
      }
      !c && !s.leaf && xo(s, r) ? (n.push(s), a.push(o), o = 0, l = s, s = s.children[0]) : l ? (o++, s = l.children[o], c = !1) : s = null;
    }
    return this;
  }
  toBBox(t) {
    return t;
  }
  compareMinX(t, e) {
    return t.minX - e.minX;
  }
  compareMinY(t, e) {
    return t.minY - e.minY;
  }
  toJSON() {
    return this.data;
  }
  fromJSON(t) {
    return this.data = t, this;
  }
  _all(t, e) {
    const s = [];
    for (; t; )
      t.leaf ? e.push(...t.children) : s.push(...t.children), t = s.pop();
    return e;
  }
  _build(t, e, s, r) {
    const n = s - e + 1;
    let a = this._maxEntries, o;
    if (n <= a)
      return o = Ts(t.slice(e, s + 1)), Ps(o, this.toBBox), o;
    r || (r = Math.ceil(Math.log(n) / Math.log(a)), a = Math.ceil(n / Math.pow(a, r - 1))), o = Ts([]), o.leaf = !1, o.height = r;
    const l = Math.ceil(n / a), c = l * Math.ceil(Math.sqrt(a));
    tc(t, e, s, c, this.compareMinX);
    for (let d = e; d <= s; d += c) {
      const u = Math.min(d + c - 1, s);
      tc(t, d, u, l, this.compareMinY);
      for (let f = d; f <= u; f += l) {
        const g = Math.min(f + l - 1, u);
        o.children.push(this._build(t, f, g, r - 1));
      }
    }
    return Ps(o, this.toBBox), o;
  }
  _chooseSubtree(t, e, s, r) {
    for (; r.push(e), !(e.leaf || r.length - 1 === s); ) {
      let n = 1 / 0, a = 1 / 0, o;
      for (let l = 0; l < e.children.length; l++) {
        const c = e.children[l], d = Mo(c), u = US(t, c) - d;
        u < a ? (a = u, n = d < n ? d : n, o = c) : u === a && d < n && (n = d, o = c);
      }
      e = o || e.children[0];
    }
    return e;
  }
  _insert(t, e, s) {
    const r = s ? t : this.toBBox(t), n = [], a = this._chooseSubtree(r, this.data, e, n);
    for (a.children.push(t), vr(a, r); e >= 0 && n[e].children.length > this._maxEntries; )
      this._split(n, e), e--;
    this._adjustParentBBoxes(r, n, e);
  }
  // split overflowed node into two
  _split(t, e) {
    const s = t[e], r = s.children.length, n = this._minEntries;
    this._chooseSplitAxis(s, n, r);
    const a = this._chooseSplitIndex(s, n, r), o = Ts(s.children.splice(a, s.children.length - a));
    o.height = s.height, o.leaf = s.leaf, Ps(s, this.toBBox), Ps(o, this.toBBox), e ? t[e - 1].children.push(o) : this._splitRoot(s, o);
  }
  _splitRoot(t, e) {
    this.data = Ts([t, e]), this.data.height = t.height + 1, this.data.leaf = !1, Ps(this.data, this.toBBox);
  }
  _chooseSplitIndex(t, e, s) {
    let r, n = 1 / 0, a = 1 / 0;
    for (let o = e; o <= s - e; o++) {
      const l = _r(t, 0, o, this.toBBox), c = _r(t, o, s, this.toBBox), d = WS(l, c), u = Mo(l) + Mo(c);
      d < n ? (n = d, r = o, a = u < a ? u : a) : d === n && u < a && (a = u, r = o);
    }
    return r || s - e;
  }
  // sorts node children by the best axis for split
  _chooseSplitAxis(t, e, s) {
    const r = t.leaf ? this.compareMinX : $S, n = t.leaf ? this.compareMinY : qS, a = this._allDistMargin(t, e, s, r), o = this._allDistMargin(t, e, s, n);
    a < o && t.children.sort(r);
  }
  // total margin of all possible split distributions where each node is at least m full
  _allDistMargin(t, e, s, r) {
    t.children.sort(r);
    const n = this.toBBox, a = _r(t, 0, e, n), o = _r(t, s - e, s, n);
    let l = Fn(a) + Fn(o);
    for (let c = e; c < s - e; c++) {
      const d = t.children[c];
      vr(a, t.leaf ? n(d) : d), l += Fn(a);
    }
    for (let c = s - e - 1; c >= e; c--) {
      const d = t.children[c];
      vr(o, t.leaf ? n(d) : d), l += Fn(o);
    }
    return l;
  }
  _adjustParentBBoxes(t, e, s) {
    for (let r = s; r >= 0; r--)
      vr(e[r], t);
  }
  _condense(t) {
    for (let e = t.length - 1, s; e >= 0; e--)
      t[e].children.length === 0 ? e > 0 ? (s = t[e - 1].children, s.splice(s.indexOf(t[e]), 1)) : this.clear() : Ps(t[e], this.toBBox);
  }
}
function jS(i, t, e) {
  if (!e) return t.indexOf(i);
  for (let s = 0; s < t.length; s++)
    if (e(i, t[s])) return s;
  return -1;
}
function Ps(i, t) {
  _r(i, 0, i.children.length, t, i);
}
function _r(i, t, e, s, r) {
  r || (r = Ts(null)), r.minX = 1 / 0, r.minY = 1 / 0, r.maxX = -1 / 0, r.maxY = -1 / 0;
  for (let n = t; n < e; n++) {
    const a = i.children[n];
    vr(r, i.leaf ? s(a) : a);
  }
  return r;
}
function vr(i, t) {
  return i.minX = Math.min(i.minX, t.minX), i.minY = Math.min(i.minY, t.minY), i.maxX = Math.max(i.maxX, t.maxX), i.maxY = Math.max(i.maxY, t.maxY), i;
}
function $S(i, t) {
  return i.minX - t.minX;
}
function qS(i, t) {
  return i.minY - t.minY;
}
function Mo(i) {
  return (i.maxX - i.minX) * (i.maxY - i.minY);
}
function Fn(i) {
  return i.maxX - i.minX + (i.maxY - i.minY);
}
function US(i, t) {
  return (Math.max(t.maxX, i.maxX) - Math.min(t.minX, i.minX)) * (Math.max(t.maxY, i.maxY) - Math.min(t.minY, i.minY));
}
function WS(i, t) {
  const e = Math.max(i.minX, t.minX), s = Math.max(i.minY, t.minY), r = Math.min(i.maxX, t.maxX), n = Math.min(i.maxY, t.maxY);
  return Math.max(0, r - e) * Math.max(0, n - s);
}
function xo(i, t) {
  return i.minX <= t.minX && i.minY <= t.minY && t.maxX <= i.maxX && t.maxY <= i.maxY;
}
function Gn(i, t) {
  return t.minX <= i.maxX && t.minY <= i.maxY && t.maxX >= i.minX && t.maxY >= i.minY;
}
function Ts(i) {
  return {
    children: i,
    height: 1,
    leaf: !0,
    minX: 1 / 0,
    minY: 1 / 0,
    maxX: -1 / 0,
    maxY: -1 / 0
  };
}
function tc(i, t, e, s, r) {
  const n = [t, e];
  for (; n.length; ) {
    if (e = n.pop(), t = n.pop(), e - t <= s) continue;
    const a = t + Math.ceil((e - t) / s / 2) * s;
    Md(i, a, t, e, r), n.push(t, a, a, e);
  }
}
var xd = { exports: {} };
(function(i, t) {
  (function(e, s) {
    i.exports = s();
  })(R0, function() {
    var e = function(n, a) {
      if (n === void 0 && (n = []), a === void 0 && (a = s), this.data = n, this.length = this.data.length, this.compare = a, this.length > 0)
        for (var o = (this.length >> 1) - 1; o >= 0; o--)
          this._down(o);
    };
    e.prototype.push = function(n) {
      this.data.push(n), this.length++, this._up(this.length - 1);
    }, e.prototype.pop = function() {
      if (this.length !== 0) {
        var n = this.data[0], a = this.data.pop();
        return this.length--, this.length > 0 && (this.data[0] = a, this._down(0)), n;
      }
    }, e.prototype.peek = function() {
      return this.data[0];
    }, e.prototype._up = function(n) {
      for (var a = this, o = a.data, l = a.compare, c = o[n]; n > 0; ) {
        var d = n - 1 >> 1, u = o[d];
        if (l(c, u) >= 0)
          break;
        o[n] = u, n = d;
      }
      o[n] = c;
    }, e.prototype._down = function(n) {
      for (var a = this, o = a.data, l = a.compare, c = this.length >> 1, d = o[n]; n < c; ) {
        var u = (n << 1) + 1, f = o[u], g = u + 1;
        if (g < this.length && l(o[g], f) < 0 && (u = g, f = o[g]), l(f, d) >= 0)
          break;
        o[n] = f, n = u;
      }
      o[n] = d;
    };
    function s(r, n) {
      return r < n ? -1 : r > n ? 1 : 0;
    }
    return e;
  });
})(xd);
var YS = xd.exports;
const XS = /* @__PURE__ */ Pu(YS);
function ic(i, t, e, s, r, n) {
  let a = i.data;
  const o = [], l = i.toBBox, c = new XS(void 0, ZS);
  for (; a; ) {
    for (let d = 0; d < a.children.length; d++) {
      const u = a.children[d], f = JS(t, e, a.leaf ? l(u) : u);
      c.push({
        node: u,
        isItem: a.leaf,
        dist: f
      });
    }
    for (; c.length && c.peek().isItem; ) {
      const d = c.pop().node;
      if (o.push(d), s && o.length === s) return o;
    }
    a = c.pop(), a && (a = a.node);
  }
  return o;
}
function ZS(i, t) {
  return i.dist - t.dist;
}
function JS(i, t, e) {
  const s = sc(i, e.minX, e.maxX), r = sc(t, e.minY, e.maxY);
  return s * s + r * r;
}
function sc(i, t, e) {
  return i < t ? t - i : i <= e ? 0 : i - e;
}
function rc(i) {
  return i.map((t) => {
    const e = $e(t.meta.projection.proj, W.proj), s = new ue({
      // error in TransformFunction type definition, remove undefined after openlayer fixed the type
      geometry: new ht([
        t.groundCoordinates.map((r) => e(r.slice(0, 2), void 0, void 0))
      ]),
      viewDirection: t.viewDirection
    });
    return s.setId(t.name), s;
  });
}
function nc(i) {
  const t = Nc();
  return Object.entries(i).map(([e, s]) => {
    const r = e.split("/").map((o) => Number.parseInt(o, 10)), n = t.getTileCoordExtent(r), a = new ue({
      geometry: kc(n),
      state: s
    });
    return a.setId(e), a;
  });
}
class ps extends Ut {
  /**
   * @param  options
   */
  constructor(e) {
    super(e);
    /**
     * Maps each direction to an RTree
     */
    h(this, "_directionTrees", /* @__PURE__ */ new Map());
    /**
     * Maps image name to image
     */
    h(this, "_images", /* @__PURE__ */ new Map());
    /**
     * Maps urls to general infos & cameras
     */
    h(this, "_dataSets", []);
    h(this, "viewOptions");
    h(this, "_loaded", !1);
    /**
     * Event raised when images are loaded. Is passed an Array of ObliqueImages as its only argument.
     */
    h(this, "imagesLoaded", new L());
    h(this, "_tileFeatureSource", null);
    h(this, "_imageFeatureSource", null);
    h(this, "_destroyed", new L());
    h(this, "_loadingPromise");
    /**
     * Optional Id to synchronize with the vcPublisher Datasources. This can also be used to track a connection
     * to other sources of data.
     */
    h(this, "datasourceId");
    const s = ps.getDefaultOptions();
    this.viewOptions = {
      maxZoom: ne(e.maxZoom, s.maxZoom),
      minZoom: ne(e.minZoom, s.minZoom),
      scaleFactor: k(e.scaleFactor, s.scaleFactor),
      hideLevels: ne(e.hideLevels, s.hideLevels)
    }, Array.isArray(e.dataSets) && e.dataSets.forEach((r) => {
      this._addDataSet(r);
    }), this.datasourceId = e.datasourceId || s.datasourceId;
  }
  static get className() {
    return "ObliqueCollection";
  }
  static getDefaultOptions() {
    return {
      maxZoom: 0,
      minZoom: 0,
      scaleFactor: 4,
      dataSets: void 0,
      hideLevels: 0,
      datasourceId: void 0
    };
  }
  get dataSets() {
    return this._dataSets.slice();
  }
  /**
   * Indicates, that this collection has been loaded
   */
  get loaded() {
    return this._loaded;
  }
  get destroyed() {
    return this._destroyed;
  }
  /**
   * A vector source of all tiles available to this collection in mercator. The feature have a "state" property,
   * the id is the string tile coordinate "z/x/y" of the tile
   */
  get tileFeatureSource() {
    return this._tileFeatureSource || (this._tileFeatureSource = this._createTileFeatureSource()), this._tileFeatureSource;
  }
  /**
   * A vector source of all image currently loaded for this collection in mercator.
   * The id is the image name. The feature has a "viewDirection" property.
   */
  get imageFeatureSource() {
    return this._imageFeatureSource || (this._imageFeatureSource = this._createImageFeatureSource()), this._imageFeatureSource;
  }
  /**
   * All currently loaded images
   */
  get images() {
    return [...this._images.values()];
  }
  _createTileFeatureSource() {
    const e = nc(this.getTiles()), s = new Tr();
    return s.addFeatures(e), s;
  }
  _createImageFeatureSource() {
    const e = rc([...this._images.values()]), s = new Tr();
    return s.addFeatures(e), s;
  }
  async _loadDataSet(e) {
    if (await e.load(), this._tileFeatureSource) {
      const s = nc(e.getTiles());
      this._tileFeatureSource.addFeatures(s);
    }
  }
  /**
   * Adds an oblique data set to this collection.
   */
  _addDataSet(e) {
    let s;
    e instanceof Qh ? s = e : s = new Qh(e.url, e.projection, e.terrainProvider, e.headers), s.imagesLoaded.addEventListener(({ images: r, tileCoordinate: n }) => {
      this._loadImages(r, n);
    }), this._loadImages(s.images), this._dataSets.push(s);
  }
  /**
   * Adds an oblique data set to this collection.
   */
  async addDataSet(e) {
    this._loadingPromise && (await this._loadingPromise, await this._loadDataSet(e)), this._addDataSet(e);
  }
  /**
   * Loads all meta data associated with this collection
   */
  async load() {
    this._loadingPromise || (this._loadingPromise = Promise.all(this._dataSets.map((e) => this._loadDataSet(e))).then(() => {
    }), await this._loadingPromise, this._loaded = !0), await this._loadingPromise;
  }
  _loadImages(e, s) {
    if (s && this._tileFeatureSource) {
      const n = this._tileFeatureSource.getFeatureById(s);
      n && n.set("state", Se.READY);
    }
    const r = /* @__PURE__ */ new Map();
    if (e.forEach((n) => {
      this._images.set(n.name, n), r.has(n.viewDirection) || r.set(n.viewDirection, []);
      const a = $e(n.meta.projection.proj, W.proj), o = n.centerPointOnGround.slice(0, 2);
      a(o, o, void 0), r.get(n.viewDirection).push({
        minX: o[0],
        minY: o[1],
        maxX: o[0],
        maxY: o[1],
        name: n.name
      });
    }), r.forEach((n, a) => {
      this._directionTrees.get(a) || this._directionTrees.set(a, new nl()), this._directionTrees.get(a).load(n);
    }), this._imageFeatureSource) {
      const n = rc(e);
      this._imageFeatureSource.addFeatures(n);
    }
    this.imagesLoaded.raiseEvent(e);
  }
  /**
   * Gets all available tile coordinates across all data sets, including their loaded state. Return value is
   * an object, where the key is the tile coordinate in z/x/y and the value is the data state
   */
  getTiles() {
    const e = {};
    return this._dataSets.forEach((s) => {
      Object.entries(s.getTiles()).forEach(([r, n]) => {
        e[r] ? e[r] = Jn([n, e[r]]) : e[r] = n;
      });
    }), e;
  }
  /**
   * Returns an image by its name, if it has been loaded
   */
  getImageByName(e) {
    return this._images.get(e);
  }
  /**
   * Returns a list of viewDirections which a currently available in this collection
   */
  getAvailableViewDirections() {
    return [...this._directionTrees.keys()];
  }
  /**
   * Returns the state of the data for a given location an all underlying data sources
   * @param  mercatorCoordinate - coordinate in web mercator
   */
  getDataStateForCoordinate(e) {
    const s = this._dataSets.map((r) => r.getDataStateForCoordinate(e));
    return Jn(s);
  }
  /**
   * Returns the state of the data for a given location an all underlying data sources
   * @param  extent - coordinate in web mercator
   */
  getDataStateForExtent(e) {
    const s = this._dataSets.map((r) => r.getDataStateForExtent(e));
    return Jn(s);
  }
  /**
   * Loads data for a given mercator Coordinate
   * @param  mercatorCoordinate - coordinate in web mercator
   */
  async loadDataForCoordinate(e) {
    await Promise.all(this._dataSets.map((s) => s.loadDataForCoordinate(e)));
  }
  /**
   * Loads all data tiles in the given extent
   */
  async loadDataForExtent(e) {
    await Promise.all(this._dataSets.map((s) => s.loadDataForExtent(e)));
  }
  _getNextImageForCoordinate(e, s) {
    const r = this._directionTrees.get(s);
    if (r) {
      const n = ic(r, e[0], e[1], 1);
      if (n.length === 1 && n[0].name)
        return this.getImageByName(n[0].name);
    }
  }
  /**
   * Returns the <i>closest</i> image for the given location and direction (location and image extent must not overlap).
   * Returns undefined, if there are no images for the given direction
   * @param  mercatorCoordinate - coordinate in web mercator
   * @param  direction - the preferred direction if no image in that direction can be found, other direction will be queried
   */
  getImageForCoordinate(e, s) {
    const r = [
      s,
      ...Object.values(Oe).filter((n) => n !== s)
    ];
    for (let n = 0; n < r.length; n++) {
      const a = this._getNextImageForCoordinate(e, r[n]);
      if (a)
        return a;
    }
  }
  /**
   * Loads all data for a location and then returns the <i>closest</i> image for the given location and direction (location and image extent must not overlap).
   * Returns undefined, if there are no images for the given direction
   * @param  mercatorCoordinate - coordinate in web mercator
   * @param  direction
   */
  async loadImageForCoordinate(e, s) {
    return await this.loadDataForCoordinate(e), this.getImageForCoordinate(e, s);
  }
  /**
   * Checks, if an image exists for a given coordinated
   * @param  mercatorCoordinate - coordinate in web mercator
   * @param  direction
   */
  async hasImageAtCoordinate(e, s) {
    const r = await this.loadImageForCoordinate(e, s);
    if (r) {
      const n = $e(W.proj, r.meta.projection.proj), a = e.slice(0, 2);
      n(a, a, void 0);
      const o = Ir(r.groundCoordinates);
      return Qn(o, a);
    }
    return !1;
  }
  /**
   * Loads the image adjacent to a given image in a certain direction from the provided image.
   * Returns undefined if there are no images in that direction or there are no images for the direction
   * of the provided image.
   * @param  image
   * @param  heading - 0 = east, PI / 2 = north, PI = west and PI * 1.5 = south
   * @param  [deviation=PI/4]
   */
  async loadAdjacentImage(e, s, r = Math.PI / 4) {
    const n = this._directionTrees.get(e.viewDirection);
    if (n) {
      const a = $e(e.meta.projection.proj, W.proj), o = e.groundCoordinates.map((f) => a(f.slice(0, 2), void 0, void 0)), l = Ir(o);
      await this.loadDataForExtent(Gc(l, 200));
      const c = cs(l), u = ic(n, c[0], c[1], 20).find((f) => {
        if (f.name !== e.name) {
          let g = Math.atan2(f.minY - c[1], f.minX - c[0]);
          g <= 0 && (g += Math.PI * 2);
          let m = g - s;
          if (m > Math.PI ? m -= Math.PI * 2 : m < -Math.PI && (m += Math.PI * 2), m <= r && m >= -r)
            return f;
        }
        return !1;
      });
      if (u)
        return this.getImageByName(u.name);
    }
  }
  /**
   * Destroys all data sets and all images and any image/tile features for this collection
   */
  destroy() {
    this._dataSets.forEach((e) => {
      e.destroy();
    }), this._dataSets = [], [...this._directionTrees.values()].forEach((e) => {
      e.clear();
    }), this._directionTrees.clear(), this._images.clear(), this._tileFeatureSource && (this._tileFeatureSource.clear(!0), this._tileFeatureSource = null), this._imageFeatureSource && (this._imageFeatureSource.clear(!0), this._imageFeatureSource = null), this.imagesLoaded.destroy(), super.destroy(), this.destroyed.raiseEvent(), this._destroyed.destroy();
  }
  toJSON() {
    const e = super.toJSON(), s = ps.getDefaultOptions();
    return this.viewOptions.maxZoom !== s.maxZoom && (e.maxZoom = this.viewOptions.maxZoom), this.viewOptions.minZoom !== s.minZoom && (e.minZoom = this.viewOptions.minZoom), this.viewOptions.scaleFactor !== s.scaleFactor && (e.scaleFactor = this.viewOptions.scaleFactor), this.viewOptions.hideLevels !== s.hideLevels && (e.hideLevels = this.viewOptions.hideLevels), this.datasourceId !== s.datasourceId && (e.datasourceId = this.datasourceId), this.dataSets.length > 0 && (e.dataSets = this.dataSets.map((r) => r.toJSON())), e;
  }
}
const KS = new Zn({
  name: "defaultObliqueMeta",
  size: [512, 512],
  tileSize: [512, 512],
  tileResolution: [1],
  projection: W,
  format: "png",
  url: ""
});
class QS extends ps {
  constructor() {
    super({});
  }
  getImageForCoordinate(t, e) {
    const s = [
      [t[0] - 100, t[1] - 100, 0],
      [t[0] + 100, t[1] - 100, 0],
      [t[0] + 100, t[1] + 100, 0],
      [t[0] - 100, t[1] + 100, 0]
    ], r = new Bl({
      meta: KS,
      viewDirection: Oe.NORTH,
      viewDirectionAngle: 0,
      name: this.name,
      groundCoordinates: s,
      centerPointOnGround: t
    });
    return r[Hl] = !0, r;
  }
}
const ew = {
  [Oe.NORTH]: 0,
  [Oe.EAST]: 90,
  [Oe.SOUTH]: 180,
  [Oe.WEST]: 270,
  [Oe.NADIR]: 0
}, ac = new QS();
function Eo(i) {
  const { heading: t } = i;
  let e = Oe.NORTH;
  return t >= 45 && t < 135 ? e = Oe.EAST : t >= 135 && t < 225 ? e = Oe.SOUTH : t >= 225 && t < 315 && (e = Oe.WEST), e;
}
function Oo(i) {
  const t = i.groundPosition ?? i.cameraPosition ?? [0, 0, 0];
  return as(t, de.proj, W.proj);
}
class Ae extends qr {
  constructor(e) {
    super(e);
    h(this, "_loadingCollection");
    h(this, "_mapChangeEvent");
    h(this, "_switchThreshold");
    h(this, "_switchEnabled");
    /**
     * An event raise, when the collection changes. Is passed the collection as its only argument.
     */
    h(this, "collectionChanged");
    h(this, "failedToSetCollection", new L());
    h(this, "maintainViewpointOnCollectionChange");
    h(this, "_activeCollectionDestroyedListener");
    h(this, "_obliqueProvider", null);
    h(this, "initializedPromise", null);
    const s = Ae.getDefaultOptions();
    this._loadingCollection = null, this._mapChangeEvent = e.changeOnMoveEnd ? "moveend" : "postrender", this._switchThreshold = k(e.switchThreshold, s.switchThreshold), this._switchThreshold > 1 ? this._switchThreshold = 0.2 : this._switchThreshold < 0 && (this._switchThreshold = 0), this._switchEnabled = ce(e.switchOnEdge, s.switchOnEdge), this.collectionChanged = new L(), this.maintainViewpointOnCollectionChange = ce(e.maintainViewpointOnCollectionChange, s.maintainViewpointOnCollectionChange), this._activeCollectionDestroyedListener = () => {
    };
  }
  static get className() {
    return "ObliqueMap";
  }
  static getDefaultOptions() {
    return {
      ...ci.getDefaultOptions(),
      changeOnMoveEnd: !1,
      switchThreshold: 0,
      switchOnEdge: !0,
      maintainViewpointOnCollectionChange: !1
    };
  }
  /**
   * Whether the post render handler should switch on image edge. Setting
   * this to false will suspend all post render handler switches.
   */
  get switchEnabled() {
    return this._switchEnabled;
  }
  /**
   * @param  switchEnabled
   */
  set switchEnabled(e) {
    this._switchEnabled = e, this._obliqueProvider && (this._obliqueProvider.switchEnabled = e);
  }
  /**
   * Threshold from 0 to 1 to define when to start switching to other images. Where 0 indicates
   * to only switch, when the view center is outside of the image and 1 to always switch. 0.2 would start switching
   * if the view center is within the outer 20% of the image.
   */
  get switchThreshold() {
    return this._switchThreshold;
  }
  /**
   * @param  threshold
   */
  set switchThreshold(e) {
    S(e, Number), this._switchThreshold = e, this._switchThreshold > 1 ? this._switchThreshold = 0.2 : this._switchThreshold < 0 && (this._switchThreshold = 0), this._obliqueProvider && (this._obliqueProvider.switchThreshold = this._switchThreshold);
  }
  async initialize() {
    this.initializedPromise || (this.initializedPromise = super.initialize().then(async () => {
      this._obliqueProvider = new BS(this.olMap), this.mapChangeEvent = this._mapChangeEvent, this.switchThreshold = this._switchThreshold, this.switchEnabled = this._switchEnabled;
      let e = this._loadingCollection;
      e || (e = ac), e && await this._setCollection(e);
    }).then(() => {
      this.initialized = !0;
    })), await this.initializedPromise;
  }
  get mapChangeEvent() {
    return this._mapChangeEvent;
  }
  set mapChangeEvent(e) {
    S(e, String), this._mapChangeEvent = e, this._obliqueProvider && (this._obliqueProvider.mapChangeEvent = e);
  }
  get collection() {
    var e;
    return ((e = this._obliqueProvider) == null ? void 0 : e.collection) ?? null;
  }
  get imageChanged() {
    var e;
    return ((e = this._obliqueProvider) == null ? void 0 : e.imageChanged) ?? null;
  }
  get currentImage() {
    var e;
    return ((e = this._obliqueProvider) == null ? void 0 : e.currentImage) ?? null;
  }
  async canShowViewpoint(e) {
    if (await this.initialize(), this.collection) {
      const s = Eo(e), r = Oo(e);
      return this.collection.hasImageAtCoordinate(r, s);
    }
    return !1;
  }
  async activate() {
    var e, s;
    await super.activate(), this.active && ((s = (e = this._obliqueProvider) == null ? void 0 : e.activate) == null || s.call(e));
  }
  getExtentOfCurrentImage() {
    const e = this.currentImage;
    if (e) {
      const s = Ir(e.groundCoordinates);
      return new be({
        coordinates: ih(s, e.meta.projection.proj, W.proj),
        projection: W.toJSON()
      });
    }
    return new be({
      coordinates: [
        -189243134349e-4,
        -155387110963e-4,
        189243134349e-4,
        155387110963e-4
      ],
      projection: W.toJSON()
    });
  }
  deactivate() {
    var e, s;
    super.deactivate(), (s = (e = this._obliqueProvider) == null ? void 0 : e.deactivate) == null || s.call(e);
  }
  /**
   * Sets a new oblique collection
   */
  async setCollection(e, s) {
    S(e, ps), !this.movementApiCallsDisabled && (this._loadingCollection = e, this.initializedPromise && (await this.initializedPromise, this._loadingCollection === e && await this._setCollection(e, s)));
  }
  /**
   * Sets a new oblique collection
   */
  async _setCollection(e, s) {
    var n;
    this._loadingCollection = e, await e.load();
    const r = s || await this.getViewpoint();
    if (this._loadingCollection === e) {
      if (s && this.maintainViewpointOnCollectionChange && this.collection) {
        const a = Eo(s), o = Oo(s);
        if (!await e.hasImageAtCoordinate(o, a)) {
          this.failedToSetCollection.raiseEvent(e);
          return;
        }
      }
      (n = this._obliqueProvider) == null || n.setCollection(e), this._activeCollectionDestroyedListener(), this._activeCollectionDestroyedListener = e.destroyed.addEventListener(() => {
        this._setCollection(ac);
      }), this.collectionChanged.raiseEvent(e), r && await this.gotoViewpoint(r);
    }
  }
  /**
   * Sets an image by its name on the map
   */
  async setImageByName(e, s) {
    var n, a;
    if (this.movementApiCallsDisabled || !this.initializedPromise)
      return;
    await this.initializedPromise;
    const r = (a = (n = this._obliqueProvider) == null ? void 0 : n.collection) == null ? void 0 : a.getImageByName(e);
    r && await this._obliqueProvider.setImage(r, s);
  }
  async getViewpoint() {
    const e = this.currentImage;
    if (!e)
      return null;
    const s = this.olMap.getView().getCenter();
    if (!s)
      return null;
    const r = { dataProjection: de }, { coords: n } = await Wr(e, s, r);
    return this._computeViewpointInternal(n);
  }
  getViewpointSync() {
    const e = this.currentImage;
    if (!e)
      return null;
    const s = this.olMap.getView().getCenter();
    if (!s)
      return null;
    const r = e.transformImage2RealWorld(s, e.averageHeight), a = $e(e.meta.projection.proj, de.proj)(r.slice(0, 2), void 0, void 0);
    return this._computeViewpointInternal(a);
  }
  _computeViewpointInternal(e) {
    const s = this.currentImage, r = this.olMap, { size: n, fovy: a, metersPerUnit: o } = Sd(r, s), u = (r.getView().getResolution() || 1) * n.height * o, f = Math.abs(u / 2 / Math.tan(a / 2)), g = e[2] || s.averageHeight, m = f + g;
    return new It({
      cameraPosition: [e[0], e[1], m],
      groundPosition: e,
      heading: ew[s.viewDirection],
      pitch: -90,
      roll: 0,
      distance: f
    });
  }
  async gotoViewpoint(e) {
    if (this.movementApiCallsDisabled || !this.olMap || !this._obliqueProvider || !e.isValid())
      return;
    const s = Eo(e), r = Oo(e), { distance: n } = e;
    if (await this._obliqueProvider.setView(r, s), this._obliqueProvider.currentImage) {
      const a = TS(this.olMap, this._obliqueProvider.currentImage, n);
      this.olMap.getView().setZoom(a);
    }
  }
  pointIsVisible(e) {
    const s = this.currentImage;
    if (!s || !this.active)
      return !1;
    const n = this.olMap.getView().calculateExtent(this.olMap.getSize()), a = s.transformImage2RealWorld([n[0], n[1]]), o = s.transformImage2RealWorld([n[2], n[3]]), l = [a[0], a[1], o[0], o[1]], c = ih(l, s.meta.projection.proj, de.proj);
    return Lc(c, e[0], e[1]);
  }
  toJSON() {
    const e = super.toJSON(), s = Ae.getDefaultOptions();
    return this.mapChangeEvent === "moveend" && (e.changeOnMoveEnd = !0), this.switchThreshold !== s.switchThreshold && (e.switchThreshold = this.switchThreshold), this.switchEnabled !== s.switchOnEdge && (e.switchOnEdge = this.switchEnabled), this.maintainViewpointOnCollectionChange !== s.maintainViewpointOnCollectionChange && (e.maintainViewpointOnCollectionChange = this.maintainViewpointOnCollectionChange), e;
  }
  destroy() {
    this._obliqueProvider && this._obliqueProvider.destroy(), this.collectionChanged.destroy(), this.failedToSetCollection.destroy(), this._activeCollectionDestroyedListener(), super.destroy();
  }
}
Ks.registerClass(Ae.className, Ae);
var Pr;
(function(i) {
  i.HEIGHT = "height", i.DISTANCE = "distance";
})(Pr || (Pr = {}));
class Yr {
  constructor(t) {
    /**
     * The mode to use. When using DISTANCE mode, be sure to have a terrainProvider set.
     */
    h(this, "mode");
    h(this, "_terrainUrl");
    /**
     * The minimum height/distance to the terrain the camera must maintain
     */
    h(this, "limit");
    /**
     * The level to request terrain data at
     */
    h(this, "level");
    /**
     * last checked camera position
     */
    h(this, "lastCheckedPosition", new ee());
    h(this, "terrainRequestHeaders");
    /**
     * last updated terrain height
     */
    h(this, "_terrainHeight", null);
    h(this, "_updatingTerrainHeight", !1);
    const e = Yr.getDefaultOptions();
    this.mode = ja(t.mode, Pr, e.mode), this._terrainUrl = t.terrainUrl || e.terrainUrl, this.limit = k(t.limit, e.limit), this.level = t.level === null ? null : ne(t.level, e.level), this.terrainRequestHeaders = t.terrainRequestHeaders;
  }
  static get className() {
    return "CameraLimiter";
  }
  static getDefaultOptions() {
    return {
      mode: Pr.HEIGHT,
      terrainUrl: void 0,
      terrainRequestHeaders: void 0,
      limit: 200,
      level: 12
    };
  }
  /**
   * The url of the terrain to use. Required for mode DISTANCE
   */
  get terrainUrl() {
    return this._terrainUrl;
  }
  set terrainUrl(t) {
    S(t, ie(String)), this._terrainUrl !== t && (this._terrainUrl = t);
  }
  async _limitWithLevel(t) {
    const e = await Ur(this.terrainUrl, {}, this.terrainRequestHeaders);
    return this.level && PS(e, this.level, t) ? ig(e, this.level, [t]) : this._limitMostDetailed(t);
  }
  async _limitMostDetailed(t) {
    const e = await Ur(this.terrainUrl, {}, this.terrainRequestHeaders);
    return Ys(e, [t]);
  }
  async _updateTerrainHeight(t) {
    if (!this._updatingTerrainHeight && !t.equalsEpsilon(this.lastCheckedPosition, b.EPSILON5)) {
      this._updatingTerrainHeight = !0;
      const [e] = this.level != null ? await this._limitWithLevel(t.clone()) : await this._limitMostDetailed(t.clone());
      this._terrainHeight = e.height, this.lastCheckedPosition = t, this._updatingTerrainHeight = !1;
    }
  }
  /**
   * Limits the given camera based on this limiters specs.
   */
  limitCamera(t) {
    let e = Promise.resolve();
    const s = ee.fromCartesian(t.position);
    if (s)
      if (this.mode === Pr.DISTANCE && this.terrainUrl) {
        if (e = this._updateTerrainHeight(s), this._terrainHeight && s.height - this._terrainHeight < this.limit) {
          const r = this._terrainHeight + this.limit;
          ee.toCartesian(new ee(s.longitude, s.latitude, r), $o.WGS84, t.position);
        }
      } else s.height < this.limit && ee.toCartesian(new ee(s.longitude, s.latitude, this.limit), $o.WGS84, t.position);
    return e;
  }
  toJSON() {
    const t = {}, e = Yr.getDefaultOptions();
    return this.terrainUrl && (t.terrainUrl = this.terrainUrl), this.limit !== e.limit && (t.limit = this.limit), this.mode !== e.mode && (t.mode = this.mode), this.level !== e.level && (t.level = this.level), Ke(this.terrainRequestHeaders, e.terrainRequestHeaders) || (t.terrainRequestHeaders = this.terrainRequestHeaders), t;
  }
}
function Ca(i, t, e) {
  const s = e.indexOfKey(t[J]);
  if (s > -1 && !i.contains(t)) {
    const r = i.length;
    let n = r;
    for (let a = 0; a < r; a++) {
      const o = i.get(a);
      if (e.indexOfKey(o[J]) > s) {
        n = a;
        break;
      }
    }
    i.add(t, n);
  }
}
async function Ed(i, t, e) {
  const s = e.indexOfKey(t[J]);
  if (s > -1) {
    i.contains(t) || await i.add(t);
    const r = i.length;
    let n = r;
    for (let o = 0; o < r; o++) {
      const l = i.get(o);
      if (e.indexOfKey(l[J]) > s) {
        n = o;
        break;
      }
    }
    let a = i.indexOf(t);
    if (n > a && (n -= 1), a < n)
      for (; a < n; )
        i.raise(t), a = i.indexOf(t);
    else if (a > n)
      for (; a > n; )
        i.lower(t), a = i.indexOf(t);
  }
}
function tw(i, t, e) {
  const { destroyPrimitives: s } = i;
  i.destroyPrimitives = !1, i.remove(t), Ca(i, t, e), i.destroyPrimitives = s;
}
function iw(i, t, e) {
  i.remove(t, !1), Ca(i, t, e);
}
function sw(i, t, e) {
  Ed(i, t, e);
}
function oc(i, t) {
  return t.clockRange = i.clockRange, t.clockStep = i.clockStep, t.multiplier = i.multiplier, (!t.startTime || !t.startTime.equals(i.startTime) || !t.stopTime || !t.stopTime.equals(i.stopTime)) && (t.startTime = i.startTime, t.stopTime = i.stopTime, t.currentTime = i.currentTime), i.definitionChanged.addEventListener((e, s, r) => {
    t[s] = r;
  });
}
class B extends ci {
  constructor(e) {
    super(e);
    h(this, "_cesiumWidget");
    h(this, "dataSourceDisplay");
    /**
     * clock for animated data
     */
    h(this, "dataSourceDisplayClock");
    /**
     * default clock is set, when no datasource clock is active
     */
    h(this, "_defaultClock");
    /**
     * clocks of active data sources
     * the last clock of the array corresponds to the active dataSourceDisplayClock
     */
    h(this, "_dataSourceClocks");
    h(this, "enableLightning");
    h(this, "tileCacheSize");
    h(this, "screenSpaceEventHandler");
    h(this, "_screenSpaceListeners");
    h(this, "defaultJDate");
    /**
     * The defaultShadowMap which is created when calling the constructor of the CesiumWidet in {@link initialize}. This is a reference, not a clone.
     */
    h(this, "_defaultShadowMap");
    /**
     * A cache of the shadowMap that is set, before {@link initialize} is called. It is applied as soon the instance is initialized.
     */
    h(this, "_initialShadowMap");
    h(this, "shadowMapChanged");
    h(this, "webGLaa");
    h(this, "globeColor");
    h(this, "_clusterDataSourceDisplay");
    h(this, "_terrainProvider");
    h(this, "defaultTerrainProvider");
    h(this, "useOriginalCesiumShader");
    h(this, "_cameraLimiter");
    h(this, "_cameraLimiterOptions");
    h(this, "_preUpdateListener");
    h(this, "_clockSyncListener");
    h(this, "_listeners");
    h(this, "_lastEventFrameNumber");
    h(this, "_lightIntensity");
    h(this, "_contextOptions");
    const s = B.getDefaultOptions();
    this._cesiumWidget = null, this.dataSourceDisplay = null, this.dataSourceDisplayClock = new sg({ shouldAnimate: !0 });
    const r = new rg();
    r.currentTime = this.dataSourceDisplayClock.currentTime, this._defaultClock = r, this._dataSourceClocks = [], this.enableLightning = ce(e.enableLightning, s.enableLightning), this.tileCacheSize = ne(e.tileCacheSize, s.tileCacheSize), this.screenSpaceEventHandler = null, this._screenSpaceListeners = [], this.defaultJDate = Yc.fromDate(new Date(2014, 6, 20, 13, 0, 0, 0)), this._defaultShadowMap = null, this._initialShadowMap = null, this.shadowMapChanged = new L(), this.webGLaa = ce(e.webGLaa, s.webGLaa), this.useOriginalCesiumShader = ce(e.useOriginalCesiumShader, s.useOriginalCesiumShader), this.globeColor = U.fromCssColorString(e.globeColor || s.globeColor), this._clusterDataSourceDisplay = null, this._terrainProvider = null, this.defaultTerrainProvider = null, this._cameraLimiter = null, this._cameraLimiterOptions = e.cameraLimiter || s.cameraLimiter, this._preUpdateListener = null, this._clockSyncListener = null, this._listeners = [], this._lastEventFrameNumber = null, this._lightIntensity = k(e.lightIntensity, s.lightIntensity), this._contextOptions = structuredClone(e.contextOptions);
  }
  static get className() {
    return "CesiumMap";
  }
  static getDefaultOptions() {
    return {
      ...ci.getDefaultOptions(),
      enableLightning: !0,
      tileCacheSize: 1,
      webGLaa: !1,
      cameraLimiter: void 0,
      globeColor: "#3f47cc",
      useOriginalCesiumShader: !1,
      lightIntensity: 3,
      contextOptions: void 0
    };
  }
  /**
   * returns the light Intensity, see Cesium https://cesium.com/learn/cesiumjs/ref-doc/SunLight.html?classFilter=sunlight#intensity
   */
  get lightIntensity() {
    return this._lightIntensity;
  }
  /**
   * sets the light Intensity, see Cesium https://cesium.com/learn/cesiumjs/ref-doc/SunLight.html?classFilter=sunlight#intensity
   */
  set lightIntensity(e) {
    this._lightIntensity = e, this.initialized && this._cesiumWidget && (this._cesiumWidget.scene.light.intensity = e);
  }
  get splitPosition() {
    return super.splitPosition;
  }
  set splitPosition(e) {
    super.splitPosition = e, this._cesiumWidget && (this._cesiumWidget.scene.splitPosition = e);
  }
  get defaultShadowMap() {
    return this._defaultShadowMap;
  }
  get terrainProvider() {
    return this._terrainProvider;
  }
  /**
   * A camera limit to not allow the camera to get too close to the globe.
   */
  get cameraLimiter() {
    return this._cameraLimiter;
  }
  set cameraLimiter(e) {
    S(e, ie(Yr)), this._cameraLimiter !== e && (this._cameraLimiter = e, this._cameraLimiter && !this._preUpdateListener && this._cesiumWidget ? this._setupPreUpdateListener() : !this._cameraLimiter && this._preUpdateListener && (this._preUpdateListener(), this._preUpdateListener = null));
  }
  _setupPreUpdateListener() {
    this._cesiumWidget && (this._preUpdateListener = this._cesiumWidget.scene.preUpdate.addEventListener(() => {
      this._cameraLimiter && this._cesiumWidget && this._cameraLimiter.limitCamera(this._cesiumWidget.scene.camera);
    }));
  }
  _raisePointerInteraction(e, s, r, n) {
    var l, c;
    const a = (
      // eslint-disable-next-line no-underscore-dangle
      (((c = (l = this.screenSpaceEventHandler) == null ? void 0 : l._positions) == null ? void 0 : c.length) ?? 0) > 1
    ), o = n.position ? n.position : n.endPosition;
    this.pointerInteractionEvent.raiseEvent({
      map: this,
      windowPosition: o,
      key: e,
      pointer: s,
      multipleTouch: a,
      pointerEvent: r
    });
  }
  _setupInteractions() {
    if (!(this._cesiumWidget && this.screenSpaceEventHandler))
      throw new Error("Cannot setup interactions on uninitailized map");
    const e = [
      {
        csModifier: io.ALT,
        vcsModifier: F.ALT
      },
      {
        csModifier: io.CTRL,
        vcsModifier: F.CTRL
      },
      {
        csModifier: io.SHIFT,
        vcsModifier: F.SHIFT
      },
      { csModifier: void 0, vcsModifier: F.NONE }
    ], s = [
      {
        type: Ni.LEFT_DOWN,
        pointerEvent: at.DOWN,
        pointer: Ne.LEFT
      },
      {
        type: Ni.LEFT_UP,
        pointerEvent: at.UP,
        pointer: Ne.LEFT
      },
      {
        type: Ni.RIGHT_DOWN,
        pointerEvent: at.DOWN,
        pointer: Ne.RIGHT
      },
      {
        type: Ni.RIGHT_UP,
        pointerEvent: at.UP,
        pointer: Ne.RIGHT
      },
      {
        type: Ni.MIDDLE_DOWN,
        pointerEvent: at.DOWN,
        pointer: Ne.MIDDLE
      },
      {
        type: Ni.MIDDLE_UP,
        pointerEvent: at.UP,
        pointer: Ne.MIDDLE
      },
      {
        type: Ni.MOUSE_MOVE,
        pointerEvent: at.MOVE,
        pointer: Ne.ALL
      }
    ];
    this._screenSpaceListeners = s.map(({ pointerEvent: r, pointer: n, type: a }) => e.map(({ csModifier: o, vcsModifier: l }) => {
      var d, u;
      const c = a === Ni.MOUSE_MOVE ? (f) => {
        const g = this._cesiumWidget;
        g.scene.frameState.frameNumber !== this._lastEventFrameNumber && (this._lastEventFrameNumber = g.scene.frameState.frameNumber, this._raisePointerInteraction(l, n, r, f));
      } : (f) => {
        this._raisePointerInteraction(l, n, r, f);
      };
      return (u = (d = this.screenSpaceEventHandler) == null ? void 0 : d.setInputAction) == null || u.call(d, c, a, o), () => {
        var f, g;
        (g = (f = this == null ? void 0 : this.screenSpaceEventHandler) == null ? void 0 : f.removeInputAction) == null || g.call(f, a, o);
      };
    })).flat();
  }
  initialize() {
    var e;
    if (!this.initialized) {
      this.useOriginalCesiumShader ? globalThis.useVcsCustomShading && console.error("Cannot activate Original Cesium Shader, flag to use VCS Shader is already set by another Cesium Map or VCMap Instance") : globalThis.useVcsCustomShading = !0;
      const s = {
        ...this._contextOptions,
        webgl: {
          ...(e = this._contextOptions) == null ? void 0 : e.webgl,
          antialias: this.webGLaa
        }
      };
      this._cesiumWidget = new ng(this.mapElement, {
        requestRenderMode: !1,
        scene3DOnly: !0,
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore // error in Cesium, recheck on next cesium update
        baseLayer: !1,
        shadows: !1,
        terrainShadows: za.ENABLED,
        contextOptions: s
      }), this._cesiumWidget.scene.globe.tileCacheSize = this.tileCacheSize, this._cesiumWidget.scene.globe.baseColor = this.globeColor, this.dataSourceDisplay = new nh({
        scene: this._cesiumWidget.scene,
        dataSourceCollection: new ah()
      }), this._cesiumWidget.scene.frameState.creditDisplay.update = () => {
      }, this._cesiumWidget.scene.frameState.creditDisplay.beginFrame = () => {
      }, this._cesiumWidget.scene.frameState.creditDisplay.endFrame = () => {
      };
      const { clock: r } = this._cesiumWidget;
      r.shouldAnimate = !0, this._listeners.push(r.onTick.addEventListener(() => {
        var o, l;
        this.dataSourceDisplayClock.tick();
        const a = this.dataSourceDisplayClock.currentTime;
        (l = (o = this.dataSourceDisplay) == null ? void 0 : o.update) == null || l.call(o, a);
      })), ag.maximumRequestsPerServer = 12, this._cesiumWidget.scene.shadowMap.maximumDistance = 5e3, this._cesiumWidget.scene.shadowMap.darkness = 0.6, this._cesiumWidget.scene.globe.depthTestAgainstTerrain = !0, this._cesiumWidget.scene.highDynamicRange = !1, this._cesiumWidget.scene.splitPosition = this.splitPosition, this._cesiumWidget.scene.light.intensity = this._lightIntensity, this._cesiumWidget.scene.globe.enableLighting = this.enableLightning, this.setDay(this.defaultJDate);
      const n = document.getElementsByClassName("cesium-widget-credits");
      if (n)
        for (let a = 0; a < n.length; a++) {
          const o = n[a];
          o.style.display = "none";
        }
      this._cameraLimiterOptions && !this._cameraLimiter && (this._cameraLimiter = new Yr(this._cameraLimiterOptions)), this._cameraLimiter && this._setupPreUpdateListener(), this.screenSpaceEventHandler = new og(this._cesiumWidget.scene.canvas), this._setupInteractions(), this.initialized = !0, this.defaultTerrainProvider = this._cesiumWidget.scene.terrainProvider, this._terrainProvider = this.defaultTerrainProvider, this._listeners.push(this._cesiumWidget.scene.terrainProviderChanged.addEventListener(this._terrainProviderChanged.bind(this))), this._listeners.push(this._cesiumWidget.scene.postRender.addEventListener((a, o) => {
        this.postRender.raiseEvent({
          map: this,
          originalEvent: { scene: a, time: o }
        });
      })), this._defaultShadowMap = this._cesiumWidget.scene.shadowMap, this._initialShadowMap && (this.setShadowMap(this._initialShadowMap), this._initialShadowMap = null);
    }
    return Promise.resolve();
  }
  async activate() {
    await super.activate(), this.active && this._cesiumWidget && (this._cesiumWidget.useDefaultRenderLoop = !0, this._cesiumWidget.resize());
  }
  deactivate() {
    super.deactivate(), this._cesiumWidget && (this._cesiumWidget.useDefaultRenderLoop = !1);
  }
  /**
   * getHeight for coordinates
   * @param  positions - in web mercator
   * @returns  the array of coordinates with heights updated in place
   */
  getHeightFromTerrain(e) {
    if (!this._cesiumWidget)
      return Promise.resolve(e);
    const { terrainProvider: s } = this._cesiumWidget.scene;
    return s.availability ? Qs(s, e, W, e) : Promise.resolve(e);
  }
  getViewpoint() {
    return Promise.resolve(this.getViewpointSync());
  }
  getViewpointSync() {
    if (!this._cesiumWidget || !this._cesiumWidget.scene || !this.target)
      return null;
    const e = this._cesiumWidget.scene.camera, s = e.position;
    let r, n;
    const a = new Xc(e.position, e.direction), o = this._cesiumWidget.scene.globe.pick(a, this._cesiumWidget.scene);
    if (o) {
      n = _.distance(o, s);
      const d = $o.WGS84.cartesianToCartographic(o);
      r = [
        b.toDegrees(d.longitude),
        b.toDegrees(d.latitude),
        d.height
      ];
    }
    const l = e.positionCartographic, c = [
      b.toDegrees(l.longitude),
      b.toDegrees(l.latitude),
      l.height
    ];
    return new It({
      groundPosition: r,
      cameraPosition: c,
      distance: n,
      heading: b.toDegrees(e.heading),
      pitch: b.toDegrees(e.pitch),
      roll: b.toDegrees(e.roll)
    });
  }
  async gotoViewpoint(e, s) {
    if (this.movementApiCallsDisabled || !e.isValid() || !this._cesiumWidget)
      return;
    let r;
    const { distance: n } = e, a = b.toRadians(e.heading), o = b.toRadians(e.pitch), l = b.toRadians(e.roll);
    if (e.cameraPosition) {
      const u = e.cameraPosition;
      r = _.fromDegrees(u[0], u[1], u[2]);
    } else {
      if (!e.groundPosition)
        return;
      const u = e.groundPosition;
      if (!u[2]) {
        const p = await this.getHeightFromTerrain([
          z.wgs84ToMercator(u)
        ]);
        u[2] = p[0][2];
      }
      const f = _.fromDegrees(u[0], u[1], u[2]), g = new Zc(this._cesiumWidget.scene), m = {
        destination: f,
        orientation: {
          heading: a,
          pitch: o,
          roll: l
        }
      };
      g.setView(m), g.moveBackward(n), r = g.position;
    }
    const c = this._cesiumWidget.scene.camera, d = {
      heading: a,
      pitch: o,
      roll: l
    };
    r = r || null, c.cancelFlight(), e.animate ? await new Promise((u) => {
      const f = {
        destination: r,
        orientation: d,
        complete: () => {
          u();
        },
        cancel: () => {
          u();
        }
      };
      e.duration && (f.duration = e.duration), e.easingFunction && (f.easingFunction = e.easingFunction), s && (f.maximumHeight = s), c.flyTo(f);
    }) : c.setView({
      destination: r,
      orientation: d
    });
  }
  _getCurrentResolutionFromCartesianLatitude(e, s) {
    if (!this._cesiumWidget)
      return 1;
    const r = this._cesiumWidget.scene.camera, n = _.distance(e, r.position), a = Math.PI / 3, o = this.mapElement.offsetWidth, l = this.mapElement.offsetHeight, c = o / l, d = Math.atan(Math.tan(a * 0.5) / c) * 2, u = 2 * n * Math.tan(d / 2), f = Math.cos(Math.abs(s));
    return u / f / l;
  }
  getCurrentResolution(e) {
    const s = z.mercatorToWgs84(e), r = _.fromDegrees(s[0], s[1], s[2]);
    return this._getCurrentResolutionFromCartesianLatitude(r, b.toRadians(s[1]));
  }
  getCurrentResolutionFromCartesian(e) {
    return this._getCurrentResolutionFromCartesianLatitude(e, ee.fromCartesian(e).latitude);
  }
  disableMovement(e) {
    super.disableMovement(e), this._cesiumWidget && (this._cesiumWidget.scene.screenSpaceCameraController.enableInputs = !this.movementPointerEventsDisabled);
  }
  /**
   * set dataSource clock as display clock to visualize time dependent animation
   */
  setDataSourceDisplayClock(e) {
    const s = this._dataSourceClocks[this._dataSourceClocks.length - 1];
    e !== s && (this._clockSyncListener && (this._clockSyncListener(), this._clockSyncListener = null), this._clockSyncListener = oc(e, this.dataSourceDisplayClock)), this._dataSourceClocks.push(e);
  }
  /**
   * unset dataSource clock
   */
  unsetDataSourceDisplayClock(e) {
    const s = this._dataSourceClocks.lastIndexOf(e);
    if (s > -1 && (this._dataSourceClocks.splice(s, 1), s === this._dataSourceClocks.length)) {
      const r = this._dataSourceClocks[this._dataSourceClocks.length - 1] || this._defaultClock;
      this._clockSyncListener && (this._clockSyncListener(), this._clockSyncListener = null), this._clockSyncListener = oc(r, this.dataSourceDisplayClock);
    }
  }
  /**
   * sets the position of the sun according to the day
   * @param  julianDate See the Cesium API
   */
  setDay(e) {
    this._cesiumWidget && (this._cesiumWidget.clock.currentTime = e, this._cesiumWidget.clock.multiplier = 1);
  }
  /**
   * sets the lighting of the globe with the sun as a light source
   */
  setLightning(e) {
    this.enableLightning = e, this._cesiumWidget && (this._cesiumWidget.scene.globe.enableLighting = e);
  }
  /**
   * Sets a shadow map on the scene of the cesiumMaps cesiumWidget. Raises an event if the shadow map changes. This function should be used to set the shadowMap instead of setting it directly on the scene.
   * @param shadowMap The shadowMap to assign to the scene of the cesium widget.
   */
  setShadowMap(e) {
    if (!e)
      return;
    if (!this._cesiumWidget) {
      this._initialShadowMap = e;
      return;
    }
    const { scene: s } = this._cesiumWidget;
    s.shadowMap !== e && (s.shadowMap = e, this.shadowMapChanged.raiseEvent(e));
  }
  /**
   * Sets the default shadow map.
   */
  setDefaultShadowMap() {
    if (!this._cesiumWidget || !this._defaultShadowMap) {
      this._initialShadowMap = null;
      return;
    }
    this.setShadowMap(this._defaultShadowMap);
  }
  /**
   * returns the cesium Widget Object
   */
  getCesiumWidget() {
    return this._cesiumWidget;
  }
  /**
   * returns the Entities Collection
   */
  getEntities() {
    var e, s;
    return (s = (e = this.dataSourceDisplay) == null ? void 0 : e.defaultDataSource) == null ? void 0 : s.entities;
  }
  /**
   * returns the dataSourceCollection associated with the scene
   */
  getDatasources() {
    var e;
    return (e = this.dataSourceDisplay) == null ? void 0 : e.dataSources;
  }
  /**
   * Returns the cluster dataSourceDisplays dataSources.
   * This datasource can only handle Entities with Billboards, Labels or Points.
   */
  getClusterDatasources() {
    if (this._clusterDataSourceDisplay)
      return this._clusterDataSourceDisplay.dataSources;
    if (!this._cesiumWidget)
      throw new Error("Cannot get Datasource collection from uninitialized map");
    const e = new ah(), s = (r, n, a) => {
      const { entities: o } = a;
      return [
        new lg(n, o),
        new hg(n, o),
        new cg(n, o)
      ];
    };
    return this._clusterDataSourceDisplay = new nh({
      scene: this._cesiumWidget.scene,
      dataSourceCollection: e,
      visualizersCallback: s
      // XXX remove after type fix in cesium,
    }), this._listeners.push(this._cesiumWidget.clock.onTick.addEventListener((r) => {
      var n, a;
      (a = (n = this._clusterDataSourceDisplay) == null ? void 0 : n.update) == null || a.call(n, r.currentTime);
    })), e;
  }
  indexChanged(e) {
    const s = this.getVisualizationsForLayer(e);
    s && s.forEach((r) => {
      r instanceof $t ? tw(this.getScene().primitives, r, this.layerCollection) : r instanceof vs ? iw(this.getScene().imageryLayers, r, this.layerCollection) : r instanceof Jc && sw(this.dataSourceDisplay.dataSources, r, this.layerCollection);
    });
  }
  /**
   * Internal API used to register visualizations from layer implementations
   * @param  primitiveCollection
   */
  addPrimitiveCollection(e) {
    if (!this._cesiumWidget)
      throw new Error("Cannot add primitive to uninitialized map");
    this.validateVisualization(e) && (this.addVisualization(e), Ca(this._cesiumWidget.scene.primitives, e, this.layerCollection));
  }
  /**
   * Internal API to unregister the visualization for a layers implementation
   * @param  primitiveCollection
   */
  removePrimitiveCollection(e) {
    var s;
    this.removeVisualization(e), (s = this.getScene()) == null || s.primitives.remove(e);
  }
  /**
   * Internal API used to register visualizations from layer implementations
   * @param  imageryLayer
   */
  addImageryLayer(e) {
    if (!this._cesiumWidget)
      throw new Error("Cannot add primitive to uninitialized map");
    this.validateVisualization(e) && (this.addVisualization(e), Ca(this._cesiumWidget.scene.imageryLayers, e, this.layerCollection));
  }
  /**
   * Internal API used to unregister visualizations from layer implementations
   */
  removeImageryLayer(e) {
    var s;
    this.removeVisualization(e), (s = this.getScene()) == null || s.imageryLayers.remove(e);
  }
  /**
   * Internal API used to register visualizations from layer implementations
   */
  async addDataSource(e) {
    if (!this.dataSourceDisplay)
      throw new Error("Cannot add data source to uninitialized map");
    this.validateVisualization(e) && (this.addVisualization(e), await Ed(this.dataSourceDisplay.dataSources, e, this.layerCollection));
  }
  /**
   * Internal API used to unregister visualizations from layer implementations
   */
  removeDataSource(e) {
    this.removeVisualization(e), this.dataSourceDisplay && !this.dataSourceDisplay.isDestroyed() && !this.dataSourceDisplay.dataSources.isDestroyed() && this.dataSourceDisplay.dataSources.remove(e);
  }
  /**
   * set the cesium TerrainProvider
   */
  setTerrainProvider(e) {
    this.terrainProvider !== e && this._cesiumWidget && (this._cesiumWidget.scene.terrainProvider = e);
  }
  /**
   * unsets the TerrainProvider (changes to the default TerrainProvider if the given terranProvider is currently active)
   */
  unsetTerrainProvider(e) {
    this.terrainProvider === e && (this._terrainProvider = this.defaultTerrainProvider, this._cesiumWidget && this.defaultTerrainProvider && (this._cesiumWidget.scene.terrainProvider = this.defaultTerrainProvider));
  }
  /**
   * returns the cesium DataSourceDisplay Object
   */
  getDataSourceDisplay() {
    return this.dataSourceDisplay;
  }
  /**
   * returns the cesium Scene Object, returns null on non initialized or destroyed maps
   */
  getScene() {
    var e;
    return (e = this._cesiumWidget) == null ? void 0 : e.scene;
  }
  pointIsVisible(e) {
    if (!this._cesiumWidget)
      return !1;
    const { camera: s } = this._cesiumWidget.scene, r = _.fromDegrees(e[0], e[1], 0);
    return s.frustum.computeCullingVolume(s.positionWC, s.directionWC, s.upWC).computeVisibility(new Kc(r)) === $n.INSIDE;
  }
  /**
   * is called when the cesium Terrainprovider changes. Sets the .terrainProvider and deactivates currently
   * active TerrainLayer layer if necessary
   */
  _terrainProviderChanged(e) {
    var s;
    if (this.terrainProvider !== e) {
      const r = this.layerCollection.getByKey((s = this == null ? void 0 : this.terrainProvider) == null ? void 0 : s[J]);
      this._terrainProvider = e, r && r.deactivate();
    }
  }
  /**
   * returns true if the WEBGL Extension WEBGL_depth_texture is supported. (Is used for picking)
   */
  pickPositionSupported() {
    var e;
    return this.initialized ? ((e = this._cesiumWidget) == null ? void 0 : e.scene.pickPositionSupported) ?? !1 : !1;
  }
  /**
   * returns true if the WEBGL Extension EXT_frag_depth is supported. (Is used for GroundPoloygons)
   */
  isGroundPrimitiveSupported() {
    var e;
    return this.initialized ? ((e = this._cesiumWidget) == null ? void 0 : e.scene.context.fragmentDepth) ?? !1 : !1;
  }
  toJSON() {
    const e = super.toJSON(), s = B.getDefaultOptions();
    return this.enableLightning !== s.enableLightning && (e.enableLightning = this.enableLightning), this.tileCacheSize !== s.tileCacheSize && (e.tileCacheSize = this.tileCacheSize), this.webGLaa !== s.webGLaa && (e.webGLaa = this.webGLaa), this.globeColor.toCssHexString() !== s.globeColor && (e.globeColor = this.globeColor.toCssHexString()), this._cameraLimiter ? e.cameraLimiter = this._cameraLimiter.toJSON() : this._cameraLimiterOptions && !this.initialized && (e.cameraLimiter = this._cameraLimiterOptions), this._lightIntensity !== s.lightIntensity && (e.lightIntensity = this._lightIntensity), this.useOriginalCesiumShader !== s.useOriginalCesiumShader && (e.useOriginalCesiumShader = this.useOriginalCesiumShader), this._contextOptions !== s.contextOptions && (e.contextOptions = structuredClone(this._contextOptions)), e;
  }
  destroy() {
    this.dataSourceDisplay && !this.dataSourceDisplay.isDestroyed() && this.dataSourceDisplay.destroy(), this._screenSpaceListeners.forEach((e) => {
      e();
    }), this.screenSpaceEventHandler && (this.screenSpaceEventHandler.destroy(), this.screenSpaceEventHandler = null), this._listeners.forEach((e) => {
      e();
    }), this._listeners = [], this._terrainProvider = null, this.defaultTerrainProvider = null, this._clockSyncListener && (this._clockSyncListener(), this._clockSyncListener = null), this._preUpdateListener && (this._preUpdateListener(), this._preUpdateListener = null), this._cameraLimiter && (this._cameraLimiter = null), [...this.layerCollection].forEach((e) => {
      e.removedFromMap(this);
    }), this._clusterDataSourceDisplay && this._clusterDataSourceDisplay.destroy(), this._cesiumWidget && (this._cesiumWidget.destroy(), this._cesiumWidget = null), this._initialShadowMap = null, this._defaultShadowMap = null, this.shadowMapChanged.destroy(), super.destroy();
  }
}
Ks.registerClass(B.className, B);
class ct extends Li {
  constructor(e) {
    super(e);
    h(this, "_supportedMaps", [
      B.className,
      Ae.className,
      Pe.className
    ]);
    h(this, "source", new Tr({}));
    h(this, "projection");
    h(this, "maxResolution");
    h(this, "minResolution");
    h(this, "dontUseTerrainForOblique");
    h(this, "highlightStyle");
    /**
     * A flag to indicate, whether the features in the layer have a UUID, allowing certain interactions,
     * e.g. hidding its features in plannings
     */
    h(this, "hasFeatureUUID", !1);
    h(this, "_visibility", !0);
    /**
     * If true, the cesium synchronizers are destroyed on map change
     */
    h(this, "isDynamic");
    h(this, "_onStyleChangeRemover", null);
    h(this, "vectorProperties");
    h(this, "_initialStyle");
    const s = ct.getDefaultOptions();
    this.projection = new z(e.projection), this.maxResolution = e.maxResolution != null ? e.maxResolution : s.maxResolution, this.minResolution = e.minResolution != null ? e.minResolution : s.minResolution, this.dontUseTerrainForOblique = ce(e.dontUseTerrainForOblique, s.dontUseTerrainForOblique), this.highlightStyle = void 0, e.highlightStyle && (this.highlightStyle = e.highlightStyle instanceof ge ? e.highlightStyle : new ge(e.highlightStyle)), this.isDynamic = ce(e.isDynamic, s.isDynamic), this.vectorProperties = new Gt({
      allowPicking: this.allowPicking,
      ...e.vectorProperties
    });
    let r;
    e.style instanceof li ? r = e.style.toJSON() : r = e.style, this._initialStyle = r;
  }
  static get className() {
    return "VectorLayer";
  }
  static getDefaultOptions() {
    return {
      ...st.getDefaultOptions(),
      projection: void 0,
      maxResolution: void 0,
      minResolution: void 0,
      dontUseTerrainForOblique: !1,
      zIndex: 50,
      highlightStyle: void 0,
      isDynamic: !1,
      vectorProperties: {}
      // XXX or should we return VectorProperties default options?
    };
  }
  get allowPicking() {
    return super.allowPicking;
  }
  set allowPicking(e) {
    super.allowPicking = e, this.vectorProperties.allowPicking = e;
  }
  get visibility() {
    return this._visibility;
  }
  set visibility(e) {
    this._visibility !== e && (this._visibility = e, this.forceRedraw());
  }
  initialize() {
    return super.initialize().then(() => {
      this._trackStyleChanges();
    });
  }
  /**
   * Returns the layers vcsMeta object
   * @param  options
   */
  getVcsMeta(e = {}) {
    const s = this.vectorProperties.getVcsMeta();
    if (s.version = xi, e.embedIcons && (s.embeddedIcons = []), e.writeStyle) {
      const r = this.getStyleOrDefaultStyle(this._initialStyle);
      (e.writeDefaultStyle || !r.equals(this.style)) && Sv(this.style, s);
    }
    return Object.keys(this.properties).length !== 0 && (s.layerProperties = { ...this.properties }), s;
  }
  /**
   * Sets the meta values based on a  Object. Does not carry over the style
   * @param  vcsMeta
   */
  setVcsMeta(e) {
    this.vectorProperties.setVcsMeta(e), e.layerProperties && Object.assign(this.properties, e.layerProperties);
  }
  getImplementationOptions() {
    return {
      ...super.getImplementationOptions(),
      source: this.source,
      maxResolution: this.maxResolution,
      minResolution: this.minResolution,
      vectorProperties: this.vectorProperties
    };
  }
  createImplementationsForMap(e) {
    return this.visibility ? e instanceof Pe ? [new ju(e, this.getImplementationOptions())] : e instanceof B ? [new bS(e, this.getImplementationOptions())] : e instanceof Ae ? [new wd(e, this.getImplementationOptions())] : [] : [];
  }
  getStyleOrDefaultStyle(e, s) {
    return super.getStyleOrDefaultStyle(e, s || gs.clone());
  }
  setStyle(e, s) {
    super.setStyle(e, s), this._trackStyleChanges();
    const r = this.style instanceof tt;
    this.getFeatures().forEach((n) => {
      if (n[yt]) {
        let a;
        r ? (a = !0, n.setStyle(void 0)) : n.getStyle() !== n[yt].style && (a = !0, n.setStyle(n[yt].style)), a && Reflect.has(n, Mi) && Al(n);
      }
    });
  }
  /**
   * Changes features which use the layers style or if the layers style is a declarative style so they are re-rendered
   * @protected
   */
  _trackStyleChanges() {
    this._onStyleChangeRemover && (this._onStyleChangeRemover(), this._onStyleChangeRemover = null);
    const e = this.style instanceof tt;
    this._onStyleChangeRemover = this.style.styleChanged.addEventListener(() => {
      this.getFeatures().forEach((s) => {
        (e || !s[yt]) && s.changed();
      });
    });
  }
  /**
   * sets the highlightstyle of this layer
   */
  setHighlightStyle(e) {
    S(e, je(K, ge, Function)), e instanceof ge ? this.highlightStyle = e : (this.highlightStyle || (this.highlightStyle = new ge({})), this.highlightStyle.style = e);
  }
  /**
   * returns the openlayers vector source
   */
  getSource() {
    return this.source;
  }
  /**
   * add features to the vector layer and return an array with their ids.
   * The geometry will be mutated and transformed to EPSG 3857 mercator coordinate system
   * features will be added an id, if they do not already have one.
   *
   * returns the ids of the added features. if a feature has an id and the same id is alread in the
   * layer, it will not be added.
   * @todo mechanism to enforce XYZ coordinate layout for internal usage
   */
  addFeatures(e) {
    S(e, [ue]);
    const s = this.style instanceof tt, r = e.map((n) => {
      const a = n.getId();
      if (a == null)
        n.setId(Xe());
      else if (this.hasFeatureUUID = !0, a && this.getFeatureById(a))
        return !1;
      if (this.projection.epsg !== W.epsg) {
        const o = n.getGeometry();
        o && (o[hi] || (o.transform(this.projection.proj, W.proj), o[hi] = !0));
      }
      return n[J] = this.name, s && n[yt] && n.setStyle(), n;
    }).filter((n) => n);
    return this.source.addFeatures(r), r.map((n) => n.getId());
  }
  /**
   * removes features from the vector layer
   */
  removeFeaturesById(e) {
    const s = this.getFeaturesById(e);
    for (let r = 0; r < s.length; r++)
      this.source.removeFeature(s[r]);
  }
  /**
   * removes all features from the vector layer
   */
  removeAllFeatures() {
    this.source.clear();
  }
  /**
   * returns an array with features
   * feature geometries are always in EPSG 3857 mercator coordinate system
   */
  getFeaturesById(e) {
    return S(e, [je(String, Number)]), e.map((s) => this.getFeatureById(s)).filter((s) => s != null);
  }
  /**
   * returns an feature if found, otherwise null
   * feature geometries are always in EPSG 3857 mercator coordinate system
   */
  getFeatureById(e) {
    return this.source.getFeatureById(e);
  }
  /**
   * returns an array with features
   * Feature geometries are always in EPSG 3857 mercator coordinate system
   */
  getFeatures() {
    return this.source.getFeatures();
  }
  /**
   * Returns the configured Extent of this layer or tries to calculate the extent based on the current features.
   * Returns null of no extent was configured and the layer is void of any features with a valid geometry.
   */
  getZoomToExtent() {
    const e = super.getZoomToExtent();
    if (e)
      return e;
    const s = new be({
      projection: W.toJSON(),
      coordinates: this.source.getExtent()
    });
    return s.isValid() ? s : null;
  }
  toJSON() {
    const e = super.toJSON(), s = ct.getDefaultOptions();
    this.projection.epsg !== P0().epsg && (e.projection = this.projection.toJSON()), this.maxResolution !== s.maxResolution && (e.maxResolution = this.maxResolution), this.minResolution !== s.minResolution && (e.minResolution = this.minResolution), this.dontUseTerrainForOblique !== s.dontUseTerrainForOblique && (e.dontUseTerrainForOblique = this.dontUseTerrainForOblique), this.highlightStyle && (e.highlightStyle = this.highlightStyle.toJSON()), this.isDynamic !== s.isDynamic && (e.isDynamic = this.isDynamic);
    const r = this.vectorProperties.getVcsMeta();
    return Object.keys(r).length > 0 && (e.vectorProperties = r), e;
  }
  destroy() {
    this.source && this.source.clear(!0), this._onStyleChangeRemover && this._onStyleChangeRemover(), this.vectorProperties.destroy(), super.destroy();
  }
}
ke.registerClass(ct.className, ct);
const Bt = Symbol("vcsFeatureType");
class wi {
  constructor(t = 1 / 0, e = 1 / 0, s = 1 / 0, r = -1 / 0, n = -1 / 0, a = -1 / 0) {
    h(this, "minX");
    h(this, "minY");
    h(this, "minZ");
    h(this, "maxX");
    h(this, "maxY");
    h(this, "maxZ");
    this.minX = t, this.minY = e, this.minZ = s, this.maxX = r, this.maxY = n, this.maxZ = a;
  }
  static fromArray(t) {
    return S(t, [Number]), S(t.length, 6), new wi(t[0], t[1], t[2], t[3], t[4], t[5]);
  }
  static fromGeometry(t) {
    const e = new wi();
    return e.extendWithGeometry(t), e;
  }
  /**
   * @param  heightInfo
   */
  static fromHeightInfo(t) {
    const e = new wi();
    return e.extendWithHeightInfo(t), e;
  }
  static fromCoordinates(t) {
    S(t, [[Number]]);
    const e = new wi();
    return t.forEach((s) => {
      e.extendXYZ(s[0], s[1], s[2] ?? 0);
    }), e;
  }
  extendWithGeometry(t) {
    if (t)
      if (t.getType() === "GeometryCollection")
        t.getGeometriesArray().forEach((e) => {
          this.extendWithGeometry(e);
        });
      else if (t.getType() === "Circle") {
        const e = t.getFlatCoordinates(), s = t.getStride(), r = e[s] - e[0];
        this.extendXY(e[0] - r, e[1] - r), this.extendXY(e[0] + r, e[1] + r), s > 2 && this.extendZ(e[2]);
      } else {
        const e = t.getFlatCoordinates(), s = t.getStride();
        this.extendFlatCoordinates(e, s);
      }
  }
  extendWithHeightInfo(t) {
    if (t.extruded) {
      const e = t.groundLevelOrMinHeight + t.storeyHeightsAboveGround.reduce((r, n) => r + n, 0);
      this.extendZ(e);
      const s = t.groundLevelOrMinHeight - t.storeyHeightsBelowGround.reduce((r, n) => r + n, 0);
      this.extendZ(s);
    }
  }
  extendXYZ(t, e, s) {
    this.minX = Math.min(this.minX, t), this.minY = Math.min(this.minY, e), this.minZ = Math.min(this.minZ, s), this.maxX = Math.max(this.maxX, t), this.maxY = Math.max(this.maxY, e), this.maxZ = Math.max(this.maxZ, s);
  }
  extendXY(t, e) {
    this.minX = Math.min(this.minX, t), this.minY = Math.min(this.minY, e), this.maxX = Math.max(this.maxX, t), this.maxY = Math.max(this.maxY, e);
  }
  extendZ(t) {
    this.minZ = Math.min(this.minZ, t), this.maxZ = Math.max(this.maxZ, t);
  }
  extendFlatCoordinates(t, e) {
    const { length: s } = t;
    for (let r = 0; r < s; r += e)
      e > 2 ? this.extendXYZ(t[r], t[r + 1], t[r + 2]) : this.extendXY(t[r], t[r + 1]);
  }
  to2D() {
    return [this.minX, this.minY, this.maxX, this.maxY];
  }
  toArray() {
    return [this.minX, this.minY, this.minZ, this.maxX, this.maxY, this.maxZ];
  }
  isEmpty() {
    return this.minX === 1 / 0 && this.minY === 1 / 0 && this.minZ === 1 / 0 && this.maxX === -1 / 0 && this.maxY === -1 / 0 && this.maxZ === -1 / 0;
  }
  getCenter() {
    if (this.isEmpty())
      return [0, 0, 0];
    const t = this.minZ + (this.maxZ - this.minZ) / 2;
    return [
      this.minX + (this.maxX - this.minX) / 2,
      this.minY + (this.maxY - this.minY) / 2,
      Number.isFinite(t) ? t : 0
    ];
  }
  getSize() {
    return this.isEmpty() ? [0, 0, 0] : [
      this.maxX - this.minX,
      this.maxY - this.minY,
      this.maxZ - this.minZ
    ];
  }
  clone() {
    return new wi(this.minX, this.minY, this.minZ, this.maxX, this.maxY, this.maxZ);
  }
}
const rw = "EPSG:3857";
let bo;
function jl() {
  return bo || (bo = new zc()), bo;
}
function nw(i) {
  const { crs: t } = i;
  if (t) {
    if (t.type === "name")
      return t.properties.name;
    if (t.type === "EPSG")
      return `EPSG:${t.properties.code}`;
  }
  return null;
}
function aw(i) {
  if (i.get("altitudeMode") && (i.set("olcs_altitudeMode", i.get("altitudeMode"), !0), i.unset("altitudeMode", !0)), i.get("extrudedHeight")) {
    if (i.get("drawingType"))
      i.set("olcs_extrudedHeight", i.get("extrudedHeight"), !0);
    else {
      const t = wi.fromGeometry(i.getGeometry()), e = Number.isFinite(t.minZ) ? t.minZ : 0;
      i.set("olcs_extrudedHeight", i.get("extrudedHeight") - e, !0);
    }
    i.unset("extrudedHeight", !0);
  }
  i.get("skirt") && (i.set("olcs_skirt", i.get("skirt"), !0), i.unset("skirt", !0)), i.get("radius") && i.unset("radius", !0);
}
function ow(i, t) {
  var s;
  const e = jl().readGeometry(i, t.formatOptions);
  return String((s = t.formatOptions) == null ? void 0 : s.featureProjection) === "EPSG:3857" && (e[hi] = !0), Uu(e), new ue({ geometry: e });
}
function Od(i, t) {
  return i.image && i.image.src && /^:\d+$/.test(i.image.src) && (t.embeddedIcons ? i.image.src = t.embeddedIcons[Number(i.image.src.substring(1))] : delete i.image.src), i;
}
function lw(i, t) {
  const e = i.color ? We(i.color) : !1, s = k(i.width, 1.25), r = k(i.pointRadius, 5), n = k(i.opacity, 0.8);
  if (delete i.color, delete i.width, delete i.pointRadius, delete i.opacity, t === "Polygon" || t === "Circle") {
    const a = e ? e.slice() : [255, 255, 255, 0.4];
    return a[3] = n, {
      fill: { color: a },
      stroke: {
        color: e || We("#3399CC"),
        width: s
      }
    };
  }
  if (t === "LineString")
    return {
      stroke: {
        color: e || We("#3399CC"),
        width: s
      }
    };
  if (t === "Point")
    return {
      image: {
        fill: {
          color: [255, 255, 255, 0.4]
        },
        radius: r,
        stroke: {
          color: e || We("#3399CC"),
          width: 1
        }
      }
    };
}
function lc(i, t) {
  var a;
  if (!i.geometry)
    return null;
  const e = i.geometry.olcs_radius;
  let s = jl().readGeometry(i.geometry, t.formatOptions);
  if (i.radius && s instanceof Ve) {
    const o = s.getCoordinates();
    s = new bt(o, i.radius);
  }
  if (e && s instanceof Ve) {
    const o = s.getCoordinates();
    s = $u(o, e);
  }
  String((a = t.formatOptions) == null ? void 0 : a.featureProjection) === "EPSG:3857" && (s[hi] = !0), i.vcsMeta = i.vcsMeta || {};
  const { properties: r } = i;
  r && t.readLegacyStyleOptions && !i.vcsMeta.style && (i.vcsMeta.style = lw(r, s.getType())), Uu(s);
  const n = new ue({ ...r, geometry: s });
  if (i.id && n.setId(i.id), i.state && (n[Bt] = i.state), i.vcsMeta.style && !t.dontReadStyle) {
    i.vcsMeta.style = Od(i.vcsMeta.style, t);
    let o;
    t.defaultStyle ? (o = t.defaultStyle.clone().assign(new ge(i.vcsMeta.style)), o.label != null && s.set("_vcsGeomType", "Label")) : o = new ge(i.vcsMeta.style), n[yt] = o, n.setStyle(o.style);
  }
  return aw(n), n;
}
function Hi(i, t = {}) {
  const e = typeof i == "string" ? JSON.parse(i) : i, s = nw(e), r = s ? { epsg: s } : t.dataProjection, n = {
    formatOptions: {
      dataProjection: r ? r.epsg : de.epsg,
      featureProjection: t.targetProjection ? t.targetProjection.epsg : W.epsg
    },
    dontReadStyle: t.dontReadStyle,
    readLegacyStyleOptions: t.readLegacyStyleOptions,
    defaultStyle: t.defaultStyle
  };
  if (t.dynamicStyle && !n.defaultStyle && (n.defaultStyle = gs), e.type === "FeatureCollection") {
    e.vcsMeta = e.vcsMeta || {
      embeddedIcons: e.vcsEmbeddedIcons
    };
    let a;
    return e.vcsMeta.embeddedIcons && (n.embeddedIcons = e.vcsMeta.embeddedIcons), e.vcsMeta.style && t.dynamicStyle && (e.vcsMeta.style.type === tt.className ? a = new tt(e.vcsMeta.style) : (e.vcsMeta.style = Od(e.vcsMeta.style, n), n.defaultStyle = (n.defaultStyle ?? gs).clone().assign(new ge(e.vcsMeta.style)), a = n.defaultStyle)), {
      features: e.features.map((o) => lc(o, n)).filter((o) => o),
      style: e.vcsMeta.style ? a : void 0,
      vcsMeta: e.vcsMeta ? e.vcsMeta : void 0
    };
  } else if (e.type === "Feature") {
    const a = lc(e, n);
    return {
      features: a ? [a] : [],
      vcsMeta: e.vcsMeta ? e.vcsMeta : void 0
    };
  } else if (e.type != null)
    return { features: [ow(e, n)] };
  return { features: [] };
}
function Xr(i, t = {}, e = []) {
  let s = i.getGeometry();
  if (!s)
    throw new Error("Cannot write geometry less feature to geojson");
  let r = null;
  if (s instanceof bt) {
    const l = s.getCoordinates();
    r = bc(z.mercatorToWgs84(l[0], !0), z.mercatorToWgs84(l[1], !0)), s = new Ve(s.getCenter());
  } else if (s instanceof ht) {
    const l = s.getCoordinates();
    l.forEach((c) => {
      il(c);
    }), s = new ht(l, s.getLayout());
  } else if (s instanceof ks) {
    const l = s.getCoordinates();
    l.forEach((c) => {
      c.forEach((d) => {
        il(d);
      });
    }), s = new ks(l, s.getLayout());
  }
  const n = jl().writeGeometryObject(s, {
    featureProjection: rw,
    rightHanded: !0
  }), a = i.getProperties();
  delete a[i.getGeometryName()], delete a.style, delete a.olcs_allowPicking;
  const o = {
    type: "Feature",
    properties: a,
    geometry: n
  };
  return t.writeId && (o.id = i.getId()), r && (o.geometry.olcs_radius = r), o.vcsMeta = {
    version: xi
  }, t.writeStyle && i[yt] && (o.vcsMeta.style = Vu(i[yt].getOptionsForFeature(i), e)), o;
}
function q1(i, t) {
  const e = i.vcsMeta || { version: xi };
  e.version = xi;
  const r = {
    type: "FeatureCollection",
    features: i.features.map((a) => Xr(a, t, e.embeddedIcons)),
    vcsMeta: e
  };
  return t != null && t.asObject ? r : JSON.stringify(r, void 0, t != null && t.prettyPrint ? 2 : void 0);
}
const hw = Xe();
function $l(i) {
  i[Je] = hw;
}
class al {
  /**
   * @param  config
   */
  constructor(t) {
    h(this, "_uuid");
    h(this, "name");
    h(this, "description");
    h(this, "properties");
    h(this, "startingViewpointName");
    h(this, "startingMapName");
    h(this, "startingObliqueCollectionName");
    h(this, "projection");
    h(this, "_config");
    this._uuid = t._id || Xe(), this.name = t.name ?? this._uuid, this.description = t.description, this.properties = t.properties, this.startingViewpointName = t.startingViewpointName, this.startingMapName = t.startingMapName, this.startingObliqueCollectionName = t.startingObliqueCollectionName, this.projection = t.projection ? new z(t.projection) : t.projection, this._config = t;
  }
  get _id() {
    return this._uuid;
  }
  get config() {
    return JSON.parse(JSON.stringify(this._config));
  }
  /**
   * Sets the config object by serializing all runtime objects of the current app.
   * @param  app
   */
  setConfigFromApp(t) {
    this._config = { ...this.config, ...t.serializeModule(this._uuid) };
  }
  toJSON() {
    var e;
    const t = {};
    return this._config._id && (t._id = this._config._id), t.name = this.name, this.properties && Object.keys(this.properties).length > 0 && (t.properties = JSON.parse(JSON.stringify(this.properties))), this.description !== void 0 && (t.description = this.description), this.startingViewpointName !== void 0 && (t.startingViewpointName = this.startingViewpointName), this.startingMapName !== void 0 && (t.startingMapName = this.startingMapName), this.startingObliqueCollectionName !== void 0 && (t.startingObliqueCollectionName = this.startingObliqueCollectionName), this.projection !== void 0 && (t.projection = ((e = this.projection) == null ? void 0 : e.toJSON()) ?? null), t;
  }
}
function cw(i, t) {
  if (t.style && i.setStyle(Sa(t.style, i.defaultStyle)), t.highlightStyle) {
    const e = Sa(t.highlightStyle, i.highlightStyle);
    i.setHighlightStyle(e);
  }
  t.vectorProperties && i.vectorProperties.setValues(t.vectorProperties), t.zIndex != null && (i.zIndex = t.zIndex);
}
function Po(i, t, e, s) {
  if (s == null ? t !== e : s !== t)
    throw new Error(`Cannot merge options, values of ${i} do not match`);
}
class Bi extends Ut {
  constructor(e) {
    super(e);
    h(this, "title");
    h(this, "_app", null);
    h(this, "_featureProperty");
    h(this, "_classRegistryName");
    h(this, "_layerOptions");
    h(this, "_layer");
    h(this, "_keyProperty");
    /**
     * Event raised if the collection is reset
     */
    h(this, "_collectionChanged", new L());
    h(this, "_collectionListeners", []);
    h(this, "_collection", _i(new Ui(), this._getDynamicModuleId.bind(this), this._serializeItem.bind(this), this._deserializeItem.bind(this)));
    // eslint-disable-next-line class-methods-use-this
    h(this, "_moduleRemovedListener", () => {
    });
    const s = Bi.getDefaultConfig();
    this.title = e.title || this.name, this._featureProperty = e.featureProperty || s.featureProperty, this._classRegistryName = e.classRegistryName, this._layerOptions = e.layerOptions || s.layerOptions, this._layer = null, this._featureProperty && (this._layer = new ct(this._layerOptions), $l(this._layer)), this._keyProperty = e.keyProperty || s.keyProperty, this.setCollection(new Ui(this._keyProperty));
  }
  static get className() {
    return "Category";
  }
  static getDefaultConfig() {
    return {
      title: "",
      featureProperty: void 0,
      classRegistryName: void 0,
      layerOptions: {},
      keyProperty: "name"
    };
  }
  get classRegistryName() {
    return this._classRegistryName;
  }
  get collection() {
    return this._collection;
  }
  /**
   * Event raised if the collection is reset
   */
  get collectionChanged() {
    return this._collectionChanged;
  }
  /**
   * Returns the layer of this collection. Caution, do not use the layer API to add or remove items.
   * When adding items to the collection, the features are added to the layer async (timeout of 0), since there is weird behavior
   * when removing and adding a feature with the same id in the same sync call.
   */
  get layer() {
    return this._layer;
  }
  _itemAdded(e) {
    if (this._featureProperty && this._layer) {
      const s = e[this._keyProperty];
      this._layer.removeFeaturesById([s]);
      const r = e[this._featureProperty];
      let n;
      if (r instanceof Fe)
        n = r;
      else if (typeof r == "object") {
        const { features: a } = Hi(r);
        a[0] && (n = a[0]);
      }
      n && (n.setId(String(s)), setTimeout(() => {
        var a;
        (a = this._layer) == null || a.addFeatures([n]);
      }, 0));
    }
  }
  _itemRemoved(e) {
    this._featureProperty && this._layer && this._layer.removeFeaturesById([e[this._keyProperty]]);
  }
  // eslint-disable-next-line class-methods-use-this,no-unused-vars
  _itemReplaced(e) {
  }
  // eslint-disable-next-line class-methods-use-this,no-unused-vars
  _itemMoved(e) {
  }
  _getDynamicModuleId() {
    if (!this._app)
      throw new Error("Cannot get dynamic module id, before setting the vcApp");
    return this._app.dynamicModuleId;
  }
  /**
   * Throws if typed, featureProperty and keyProperty do not match. Merges other options.
   * Only merges: style, highlightStyle, zIndex & vectorProperties from layerOptions.
   * @param  options
   */
  mergeOptions(e) {
    const s = Bi.getDefaultConfig();
    Po("classRegistryName", this._classRegistryName, s.classRegistryName, e.classRegistryName), Po("featureProperty", this._featureProperty, s.featureProperty, e.featureProperty), Po("keyProperty", this._keyProperty, s.keyProperty, e.keyProperty), this.title = e.title || this.title, e.layerOptions && this._layer && cw(this._layer, e.layerOptions);
  }
  /**
   * When setting the category, it MUST use the same uniqueKey as the previous collection (default is "name").
   * All items in the current collection _will be destroyed_ and the current collection will be destroyed. The category will take
   * complete ownership of the collection and destroy it once the category is destroyed. The collection will
   * be turned into an {@link OverrideCollection}
   * @param  collection
   */
  setCollection(e) {
    if (S(e, jt), this._keyProperty !== e.uniqueKey)
      throw new Error("The collections key property does not match the categories key property");
    this._collectionListeners.forEach((s) => {
      s();
    }), this._collection && yi(this._collection), this._layer && this._layer.removeAllFeatures(), this._collection = e[Ko] ? e : _i(e, this._getDynamicModuleId.bind(this), this._serializeItem.bind(this), this._deserializeItem.bind(this)), [...this.collection].forEach((s) => {
      this._itemAdded(s);
    }), this._collectionListeners = [
      this._collection.added.addEventListener(this._itemAdded.bind(this)),
      this._collection.removed.addEventListener(this._itemRemoved.bind(this)),
      this._collection.replaced.addEventListener(this._itemReplaced.bind(this))
    ], this._collection.moved && this._collectionListeners.push(this._collection.moved.addEventListener(this._itemMoved.bind(this))), this.collectionChanged.raiseEvent();
  }
  setApp(e) {
    if (this._app)
      throw new Error("Cannot switch apps");
    this._app = e, this._moduleRemovedListener = this._app.moduleRemoved.addEventListener((s) => {
      this._collection.removeModule(s._id);
    }), this._layer && this._app.layers.add(this._layer);
  }
  _deserializeItem(e) {
    if (!this._app)
      throw new Error("Cannot deserialize item before setting the vcApp");
    const s = this._classRegistryName ? this._app[this._classRegistryName] : null;
    let r = null;
    return s && s instanceof pi && (r = ei(s, e)), Promise.resolve(r ?? e);
  }
  _serializeItem(e) {
    const s = JSON.parse(JSON.stringify(e));
    if (this._featureProperty && this._layer) {
      const r = this._layer.getFeatureById(e[this._keyProperty]);
      r && (s[this._featureProperty] = Xr(r));
    }
    return s;
  }
  serializeModule(e) {
    return this._collection.size === 0 ? null : {
      name: this.name,
      items: this.collection.serializeModule(e)
    };
  }
  toJSON() {
    const e = super.toJSON(), s = Bi.getDefaultConfig();
    return this.title !== this.name && (e.title = this.title), this._featureProperty !== s.featureProperty && (e.featureProperty = this._featureProperty), this._classRegistryName !== s.classRegistryName && (e.classRegistryName = this._classRegistryName), Object.keys(this._layerOptions).length > 0 && (e.layerOptions = { ...this._layerOptions }), this._keyProperty !== s.keyProperty && (e.keyProperty = this._keyProperty), e;
  }
  destroy() {
    super.destroy(), this._app && this._layer && this._app.layers.remove(this._layer), this._layer && this._layer.destroy(), this._collectionListeners.forEach((e) => {
      e();
    }), this._collectionListeners.splice(0), this._moduleRemovedListener(), this._moduleRemovedListener = () => {
    }, yi(this._collection), this._collectionChanged.destroy(), this._app = null;
  }
}
Iu.registerClass(Bi.className, Bi);
function hc() {
  return he("CategoryCollection");
}
class uw extends Ui {
  constructor(e) {
    super();
    h(this, "_app");
    /**
     * Map of category names, where the value is a map of moduleId and items.
     */
    h(this, "_cache", /* @__PURE__ */ new Map());
    h(this, "_moduleRemovedListener");
    this._app = e, this._moduleRemovedListener = this._app.moduleRemoved.addEventListener((s) => {
      this._cache.forEach((r, n) => {
        r.delete(s._id), r.size === 0 && this._cache.delete(n);
      });
    });
  }
  /**
   * Do not call add directly. Use request category for adding categories.
   */
  add(e) {
    if (this.hasKey(e.name))
      return null;
    e.setApp(this._app);
    const s = super.add(e);
    return s != null && this._cache.has(e.name) && (this._cache.get(e.name).forEach((r, n) => {
      this.parseCategoryItems(e.name, r, n);
    }), this._cache.delete(e.name)), s;
  }
  /**
   * Categories should be static. Removing them can lead to undefined behavior.
   */
  remove(e) {
    super.remove(e), this._cache.delete(e.name);
  }
  /**
   * Parses the category items. Items will only be parsed, if a category with said name exists. Otherwise,
   * they will be cached, until such a category is requested.
   */
  async parseCategoryItems(e, s, r) {
    const n = this.getByKey(e);
    n ? await n.collection.parseItems(s, r) : this._cache.has(e) ? this._cache.get(e).set(r, s) : this._cache.set(e, /* @__PURE__ */ new Map([[r, s]]));
  }
  /**
   * Add categories with this API.
   */
  requestCategory(e) {
    if (!e.name)
      return hc().error("Cannot request a category without a name"), null;
    e.type || (hc().warning(`Implicitly typing category ${e.name} as ${Bi.className}`), e.type = Bi.className);
    let s;
    if (this.hasKey(e.name))
      s = this.getByKey(e.name), s.mergeOptions(e);
    else if (s = ei(this._app.categoryClassRegistry, e), s && this.add(s) == null)
      return null;
    if (!s)
      throw new Error(`Category ${e.name} with type ${e.type} could not be created`);
    return s;
  }
  destroy() {
    super.destroy(), this._moduleRemovedListener(), this._cache.clear();
  }
}
const dw = Symbol("isProvidedFeature");
class js extends Ut {
  constructor(e, s) {
    super(s);
    /**
     * The layer name of the associated layer
     */
    h(this, "layerName");
    /**
     * The style set on features created by this provider
     */
    h(this, "style");
    /**
     * Whether to show the geometry on selection.
     */
    h(this, "showGeometry");
    /**
     * The vector properties assigned to features created by this provider
     */
    h(this, "vectorProperties");
    /**
     * Map ClassNames Can be used to only apply this featureProvider to the specified maps
     */
    h(this, "mapTypes");
    const r = js.getDefaultOptions();
    this.layerName = e, this.style = s.style ? Sa(s.style, gs.clone()) : void 0, this.showGeometry = ce(s.showGeometry, r.showGeometry), this.vectorProperties = s.vectorProperties instanceof Gt ? s.vectorProperties : new Gt({
      ...r.vectorProperties,
      ...s.vectorProperties
    }), this.mapTypes = Array.isArray(s.mapTypes) ? s.mapTypes : r.mapTypes;
  }
  static get className() {
    return "AbstractFeatureProvider";
  }
  static getDefaultOptions() {
    return {
      vectorProperties: {
        allowPicking: !1
      },
      showGeometry: !1,
      mapTypes: []
    };
  }
  /**
   * checks if the featureProvider is supported for provided Map
   */
  isSupported(e) {
    return e && (this.mapTypes.length === 0 || this.mapTypes.includes(e.className));
  }
  /**
   * Ensures the feature has an ID, applies all vectorProperties and adds style and the vcsLayerName
   * and isProvidedFeature symbols to the feature
   */
  getProviderFeature(e) {
    return e.getId() || e.setId(Xe()), this.style && e.setStyle(this.style.style), e[J] = this.layerName, e[dw] = !0, Object.entries(this.vectorProperties.getValues()).forEach(([s, r]) => {
      const n = `olcs_${s}`;
      e.get(n) === void 0 && r !== void 0 && e.set(n, r);
    }), e;
  }
  /**
   * This method must be overwritten by any implementations. Before returning the array of features, be sure to use the getProviderFeature
   * on each feature to ensure all properties and symbols required by the VCM architecture
   * to handle your feature is called: (e.g. <code>return features.map(f => this.getProviderFeature(f)</code>);
   * @param coordinate - in mercator
   * @param resolution - meters per pixel for the given location
   * @param headers - headers optional request headers to be sent with the server request
   */
  // eslint-disable-next-line no-unused-vars,class-methods-use-this
  getFeaturesByCoordinate(e, s, r) {
    return Promise.resolve([]);
  }
  /**
   * Returns the object required to configure this feature provider.
   */
  toJSON() {
    const e = super.toJSON(), s = js.getDefaultOptions();
    delete e.name, this.showGeometry !== s.showGeometry && (e.showGeometry = this.showGeometry), this.style && (e.style = this.style.toJSON());
    const r = this.vectorProperties.getVcsMeta({
      ...Gt.getDefaultOptions(),
      ...s.vectorProperties
    });
    return Object.keys(r).length > 0 && (e.vectorProperties = r), e;
  }
  destroy() {
    this.style = void 0, this.vectorProperties.destroy(), super.destroy();
  }
}
class ol extends js {
  /**
   * @param  layerName
   * @param  options
   */
  constructor(e, s) {
    super(e, s);
    h(this, "tileProvider");
    this.mapTypes = ["CesiumMap"], this.tileProvider = s.tileProvider;
  }
  static get className() {
    return "TileProviderFeatureProvider";
  }
  async getFeaturesByCoordinate(e, s, r) {
    const n = await this.tileProvider.getFeaturesByCoordinate(e, s, r), a = (o) => this.style ? !!this.style.cesiumStyle.show.evaluate(o) : !0;
    return n.filter((o) => this.vectorProperties.getAllowPicking(o) && a(o));
  }
  destroy() {
    this.tileProvider.destroy(), super.destroy();
  }
}
Ll.registerClass(ol.className, ol);
var it;
(function(i) {
  i.GEOGRAPHIC = "geographic", i.MERCATOR = "mercator";
})(it || (it = {}));
function bd(i) {
  const t = {};
  return i.numberOfLevelZeroTilesX && i.numberOfLevelZeroTilesX > 1 && (t.numberOfLevelZeroTilesX = i.numberOfLevelZeroTilesX), i.numberOfLevelZeroTilesY && i.numberOfLevelZeroTilesY > 1 && (t.numberOfLevelZeroTilesY = i.numberOfLevelZeroTilesY), i.tilingSchema === it.MERCATOR ? new yl(t) : new Qc(t);
}
function fw(i, t, e, s = 0) {
  if (!i.isValid())
    return s;
  const r = i.getCoordinatesInProjection(de);
  r[1] < -85 && (r[1] = -85), r[3] > 85 && (r[3] = 85);
  const a = [
    fl(r),
    Ac(r),
    Dc(r),
    Ga(r)
  ].map((l) => ee.fromDegrees(l[0], l[1]));
  let o = s;
  for (; o < e; ) {
    const l = a.map((d) => t.positionToTileXY(d, o)), c = [];
    if (c.push(Math.abs(l[0].x - l[1].x)), c.push(Math.abs(l[0].y - l[3].y)), c[0] > 1 || c[1] > 1) {
      o -= 1;
      break;
    }
    o += 1;
  }
  return o;
}
class Dt extends st {
  /**
   * @param  options
   */
  constructor(e) {
    super({ url: "", ...e });
    h(this, "extent");
    /**
     * The {@link TilingScheme} of this layer
     * Changes require calling layer.redraw() to take effect.
     */
    h(this, "tilingSchema");
    /**
     * The maximum level to load.
     * Changes require calling layer.redraw() to take effect.
     */
    h(this, "maxLevel");
    h(this, "_minLevel");
    /**
     * The minimum level to load.
     * Changes require calling layer.redraw() to take effect.
     */
    h(this, "minLevel");
    /**
     * defines the visible level in the rendered map, maps to Openlayers `minZoom` and Cesium `minimiumTerrainLevel`.
     * Changes requires calling layer.redraw() to take effect.
     */
    h(this, "minRenderingLevel");
    /**
     * defines the visible level in the rendered map, maps to Openlayers `minZoom` and Cesium `minimiumTerrainLevel`.
     * Changes requires calling layer.redraw() to take effect.
     */
    h(this, "maxRenderingLevel");
    h(this, "_opacity");
    h(this, "_splitDirection", we.NONE);
    /**
     * can be used to forward options to the cesium ImageryLayer
     * @see https://cesium.com/learn/cesiumjs/ref-doc/ImageryLayer.html#.ConstructorOptions
     * Changes requires calling layer.redraw() to take effect.
     */
    h(this, "imageryLayerOptions");
    /**
     * raised if the split direction changes, is passed the split direction as its only argument
     */
    h(this, "splitDirectionChanged", new L());
    const s = Dt.getDefaultOptions();
    this.extent = e.extent ? new be(e.extent) : new be(), this.tilingSchema = ja(e.tilingSchema, it, s.tilingSchema), this.maxLevel = ne(e.maxLevel, s.maxLevel), this._minLevel = ne(e.minLevel, s.minLevel);
    const r = bd(e);
    this.minLevel = fw(this.extent, r, this.maxLevel, this._minLevel), this.minRenderingLevel = ne(e.minRenderingLevel, s.minRenderingLevel), this.maxRenderingLevel = ne(e.maxRenderingLevel, s.maxRenderingLevel), this._opacity = ga(e.opacity, s.opacity, 0, 1), e.splitDirection && (this._splitDirection = e.splitDirection === "left" ? we.LEFT : we.RIGHT), this.imageryLayerOptions = structuredClone(e.imageryLayerOptions);
  }
  static get className() {
    return "RasterLayer";
  }
  static getDefaultOptions() {
    return {
      ...st.getDefaultOptions(),
      minLevel: 0,
      maxLevel: 18,
      minRenderingLevel: void 0,
      maxRenderingLevel: void 0,
      tilingSchema: it.GEOGRAPHIC,
      opacity: 1,
      splitDirection: void 0,
      imageryLayerOptions: void 0
    };
  }
  /**
   * The split directions of this layer
   */
  get splitDirection() {
    return this._splitDirection;
  }
  set splitDirection(e) {
    e !== this._splitDirection && (this._splitDirection = e, this.getImplementations().forEach((s) => {
      s.updateSplitDirection(e);
    }), this.splitDirectionChanged.raiseEvent(this._splitDirection));
  }
  /**
   * The opacity between 0 (fully transparent) and 1 (fully opaque)
   */
  get opacity() {
    return this._opacity;
  }
  set opacity(e) {
    const s = ga(e, this._opacity, 0, 1);
    this._opacity !== s && (this._opacity = s, this.getImplementations().forEach((r) => {
      r.updateOpacity(s);
    }));
  }
  getImplementationOptions() {
    var s;
    const e = {
      ...super.getImplementationOptions(),
      minLevel: this.minLevel,
      maxLevel: this.maxLevel,
      minRenderingLevel: this.minRenderingLevel,
      maxRenderingLevel: this.maxRenderingLevel,
      tilingSchema: this.tilingSchema,
      opacity: this.opacity,
      splitDirection: this._splitDirection,
      imageryLayerOptions: this.imageryLayerOptions
    };
    return (s = this.extent) != null && s.isValid() && (e.extent = this.extent), e;
  }
  toJSON() {
    var r;
    const e = super.toJSON(), s = Dt.getDefaultOptions();
    return (r = this.extent) != null && r.equals(new be()) && delete e.extent, this._minLevel !== s.minLevel && (e.minLevel = this._minLevel), this.maxLevel !== s.maxLevel && (e.maxLevel = this.maxLevel), this.minRenderingLevel !== s.minRenderingLevel && (e.minRenderingLevel = this.minRenderingLevel), this.maxRenderingLevel !== s.maxRenderingLevel && (e.maxRenderingLevel = this.maxRenderingLevel), this.tilingSchema !== s.tilingSchema && (e.tilingSchema = this.tilingSchema), this.opacity !== s.opacity && (e.opacity = this.opacity), this._splitDirection !== we.NONE && (e.splitDirection = this._splitDirection === we.RIGHT ? "right" : "left"), this.imageryLayerOptions !== s.imageryLayerOptions && (e.imageryLayerOptions = structuredClone(this.imageryLayerOptions)), e;
  }
  destroy() {
    this.splitDirectionChanged.destroy(), super.destroy();
  }
}
ke.registerClass(Dt.className, Dt);
function Pd(i, t) {
  return i === "geographic" ? t === "1.3.0" ? "CRS:84" : "EPSG:4326" : "EPSG:3857";
}
function Ld(i) {
  const t = i.tilingSchema === "geographic" ? de : W, e = t.proj.getExtent(), s = ko(e), r = i.tilingSchema === it.GEOGRAPHIC ? s / (i.tileSize[0] * 2) : s / i.tileSize[0], n = i.maxLevel + 1, a = [];
  for (let c = 0; c < n; ++c)
    a.push(r / 2 ** c);
  const o = {
    origin: Ga(e),
    resolutions: a,
    tileSize: i.tileSize,
    minZoom: i.minLevel
  };
  i.extent && i.extent.isValid() && (o.extent = i.extent.getCoordinatesInProjection(t));
  const l = {
    url: i.url,
    tileGrid: new Fc(o),
    params: i.parameters,
    projection: Pd(i.tilingSchema, i.version)
  };
  return fi.contains(i.url) ? l.crossOrigin = "use-credentials" : gi(i.url) || (l.crossOrigin = "anonymous"), i.headers && (l.tileLoadFunction = Ya(i.headers)), new df(l);
}
function gw(i) {
  const t = {
    url: i.url,
    params: i.parameters,
    projection: Pd(i.tilingSchema, i.version)
  };
  return fi.contains(i.url) ? t.crossOrigin = "use-credentials" : gi(i.url) || (t.crossOrigin = "anonymous"), i.headers && (t.imageLoadFunction = function(s, r) {
    const n = s.getImage(), a = qt(r, i.headers);
    Vl(r, a).then((o) => {
      n.src = o, n.onload = () => {
        URL.revokeObjectURL(o);
      };
    }).catch(() => {
      he("ImageWMSSource").error(`Could not load image: ${r}`);
    });
  }), new ff(t);
}
const mw = {
  GML: Bo,
  GML2: zo,
  GML3: Bo
}, pw = [
  "application/geojson",
  "application/json",
  "application/vnd.geo+json",
  "application/geo+json"
];
function yw(i, t = {}) {
  if (i === "text/xml") {
    const e = t.gmlFormat ? new mw[t.gmlFormat]() : new zo();
    return new Ho({ ...t, gmlFormat: e });
  }
  return pw.includes(i) ? new zc(t) : i === "application/vnd.ogc.gml" ? new zo(t) : i === "application/vnd.ogc.gml/3.1.1" || i === "text/xml; subtype=gml/3.1.1" ? new Bo(t) : null;
}
class ys extends js {
  constructor(e, s) {
    super(e, s);
    h(this, "extent", null);
    h(this, "_wmsSourceOptions");
    /**
     * The WmsLayer Source used to generate getFeatureInfo urls
     */
    h(this, "_wmsSource");
    /**
     * The response type of the get feature info response, e.g. text/xml
     */
    h(this, "featureInfoResponseType");
    h(this, "_formatOptions");
    /**
     * The feature response format determined by the response type. Use formatOptions to configure the underlying ol.format.Feature
     */
    h(this, "featureFormat");
    /**
     * The feature response projection, if not present in the response format.
     */
    h(this, "projection");
    const r = ys.getDefaultOptions();
    s.extent && (s.extent instanceof be ? this.extent = s.extent : this.extent = new be(s.extent)), this._wmsSourceOptions = {
      url: s.url,
      tilingSchema: s.tilingSchema || r.tilingSchema,
      maxLevel: ne(s.maxLevel, r.maxLevel),
      minLevel: ne(s.minLevel, r.minLevel),
      tileSize: s.tileSize || r.tileSize,
      parameters: s.parameters,
      version: s.version || r.version
    }, this._wmsSource = Ld(this._wmsSourceOptions), this.featureInfoResponseType = s.responseType || r.responseType, this._formatOptions = s.formatOptions || r.formatOptions, this.featureFormat = yw(this.featureInfoResponseType, s.formatOptions), this.projection = s.projection ? new z(s.projection) : void 0;
  }
  static get className() {
    return "WMSFeatureProvider";
  }
  static getDefaultOptions() {
    return {
      ...js.getDefaultOptions(),
      responseType: "text/xml",
      style: void 0,
      formatOptions: void 0,
      projection: void 0,
      url: "",
      tilingSchema: it.GEOGRAPHIC,
      version: "1.1.1",
      maxLevel: 0,
      minLevel: 0,
      tileSize: [256, 256],
      parameters: {},
      extent: void 0
    };
  }
  get wmsSource() {
    if (!this._wmsSource)
      throw new Error("Accessing destroyed WMSFeatureProvider");
    return this._wmsSource;
  }
  set wmsSource(e) {
    this._wmsSource = e;
  }
  featureResponseCallback(e, s) {
    let r;
    try {
      r = this.featureFormat.readFeatures(e, {
        dataProjection: this.projection ? this.projection.proj : void 0,
        featureProjection: W.proj
      });
    } catch {
      return this.getLogger().warning("Features could not be read, please verify the featureInfoResponseType with the capabilities from the server"), [];
    }
    return Array.isArray(r) ? (r.forEach((n) => {
      n.getGeometry() || n.setGeometry(new Ve(s));
    }), r) : [];
  }
  async getFeaturesByCoordinate(e, s, r) {
    const n = this.wmsSource.getProjection();
    let a = e;
    n && (a = $e(W.proj, n)(e.slice(), void 0, void 0));
    const l = this.wmsSource.getFeatureInfoUrl(a, s / 111194.87428468118, n, { INFO_FORMAT: this.featureInfoResponseType });
    if (l) {
      const c = qt(l, r);
      let d;
      try {
        d = await (await vn(l, c)).text();
      } catch {
        return this.getLogger().error(`Failed fetching WMS FeatureInfo ${l}`), [];
      }
      return this.featureResponseCallback(d, e).map((u) => this.getProviderFeature(u));
    }
    return [];
  }
  toJSON() {
    var r, n;
    const e = super.toJSON(), s = ys.getDefaultOptions();
    return this.featureInfoResponseType !== s.responseType && (e.responseType = this.featureInfoResponseType), this._formatOptions !== s.formatOptions && (e.formatOptions = { ...this._formatOptions }), this.projection && (e.projection = this.projection.toJSON()), e.url = this._wmsSourceOptions.url, e.parameters = { ...this._wmsSourceOptions.parameters }, this._wmsSourceOptions.tilingSchema !== s.tilingSchema && (e.tilingSchema = this._wmsSourceOptions.tilingSchema), this._wmsSourceOptions.maxLevel !== s.maxLevel && (e.maxLevel = this._wmsSourceOptions.maxLevel), this._wmsSourceOptions.minLevel !== s.minLevel && (e.minLevel = this._wmsSourceOptions.minLevel), this._wmsSourceOptions.version !== s.version && (e.version = this._wmsSourceOptions.version), (this._wmsSourceOptions.tileSize[0] !== ((r = s == null ? void 0 : s.tileSize) == null ? void 0 : r[0]) || this._wmsSourceOptions.tileSize[1] !== ((n = s == null ? void 0 : s.tileSize) == null ? void 0 : n[1])) && (e.tileSize = this._wmsSourceOptions.tileSize.slice()), this.extent && (e.extent = this.extent.toJSON()), e;
  }
  destroy() {
    this._wmsSource = void 0, this.featureFormat = null, this.projection = void 0, this._formatOptions = void 0, super.destroy();
  }
}
Ll.registerClass(ys.className, ys);
class ae {
  /**
   * @param  [defaultActive=EventType.NONE] - A bitmask representing the default  to listen to
   * @param  [defaultModificationKey=ModificationKeyType.NONE] - A bitmask representing the default  keys to listen to
   * @param  [defaultPointerKey=PointerKeyType.LEFT] - A bitmask representing the  pointer key to listen to
   */
  constructor(t = P.NONE, e = F.NONE, s = Ne.LEFT) {
    /**
     * A unique identifier for this interaction
     */
    h(this, "id");
    h(this, "_defaultActive");
    /**
     * The current active bitmask for {@link EventType}
     */
    h(this, "active");
    h(this, "_defaultModificationKey");
    /**
     * The current active {@link ModificationKeyType}
     */
    h(this, "modificationKey");
    h(this, "_defaultPointerKey");
    /**
     * The currently active {@link PointerKeyType}
     */
    h(this, "pointerKey");
    this.id = Xe(), this._defaultActive = t, this.active = this._defaultActive, this._defaultModificationKey = e, this.modificationKey = this._defaultModificationKey, this._defaultPointerKey = s, this.pointerKey = this._defaultPointerKey;
  }
  /**
   * Main function, called when an event is raised for this interaction
   */
  // eslint-disable-next-line class-methods-use-this
  pipe(t) {
    return Promise.resolve(t);
  }
  /**
   * Called when the modifier keys have changed.
   */
  // eslint-disable-next-line class-methods-use-this,no-unused-vars
  modifierChanged(t) {
  }
  /**
   * Sets the interaction active.
   * Use boolean (true|false) to toggle default behavior.
   * Pass it a bitmask of {@link EventType}
   * to change the active state.
   * Call without arguments to reset the default active, modification key and pointer Key behavior
   */
  setActive(t) {
    typeof t > "u" ? (this.active = this._defaultActive, this.modificationKey = this._defaultModificationKey, this.pointerKey = this._defaultPointerKey) : typeof t == "boolean" ? this.active = t ? this._defaultActive : P.NONE : this.active = t;
  }
  /**
   * Sets the modification key to listen to or the default modification key if none is provided.
   */
  setModification(t) {
    t ? this.modificationKey = t : this.modificationKey = this._defaultModificationKey;
  }
  /**
   * Sets the pointer key for this interaction or the default pointer if none is provided.
   */
  setPointer(t) {
    t ? this.pointerKey = t : this.pointerKey = this._defaultPointerKey;
  }
  /**
   * destroys the implementation, removing any created resources
   */
  // eslint-disable-next-line class-methods-use-this
  destroy() {
  }
}
class ql extends ae {
  constructor() {
    super(P.ALL, F.ALL, Ne.ALL);
    h(this, "_scratchCartographic", new ee());
    h(this, "_scratchCartesian", new _());
    this.setActive();
  }
  async pipe(e) {
    return e.map.className === "CesiumMap" ? this._cesiumHandler(e) : e.map.className === "ObliqueMap" ? ql.obliqueHandler(e) : e;
  }
  _cesiumHandler(e) {
    const r = e.map.getScene();
    if (!r || (e.ray = r.camera.getPickRay(e.windowPosition), !e.ray))
      return Promise.resolve(e);
    const n = r.globe.pick(e.ray, r, this._scratchCartesian);
    return n ? (this._scratchCartographic = ee.fromCartesian(n, r.globe.ellipsoid, this._scratchCartographic), e.position = z.wgs84ToMercator([
      b.toDegrees(this._scratchCartographic.longitude),
      b.toDegrees(this._scratchCartographic.latitude),
      this._scratchCartographic.height
    ], !0)) : e.position = [0, 0, 0], e.positionOrPixel = e.position, Promise.resolve(e);
  }
  static obliqueHandler(e) {
    const r = e.map.currentImage;
    if (r) {
      const n = e.type & (P.MOVE ^ P.DRAGEVENTS), a = e.position.slice(0, 2);
      if (Number.isFinite(a[0]) && Number.isFinite(a[1]))
        return Wr(r, a, {
          dontUseTerrain: !!n,
          dataProjection: W
        }).then((o) => (e.obliqueParameters = { pixel: a, estimate: o.estimate }, e.position = o.coords, e));
    }
    return e.stopPropagation = !0, Promise.resolve(e);
  }
}
class Cs extends ae {
  constructor(e) {
    super(P.ALL, F.ALL, Ne.ALL);
    /**
     * The interactions to handle one after the other
     */
    h(this, "chain");
    this.chain = e || [], this.setActive();
  }
  /**
   * Add an interaction to the chain. Optionally passing an index where to add the interaction to.
   */
  addInteraction(e, s) {
    s != null ? this.chain.splice(s, 0, e) : this.chain.push(e);
  }
  /**
   * Removes an interaction from the chain, returning the index from which it was removed
   */
  removeInteraction(e) {
    const s = this.chain.findIndex((r) => r.id === e.id);
    return s > -1 && this.chain.splice(s, 1), s;
  }
  async pipe(e) {
    let s = e;
    const r = this.chain.slice(), n = r.length;
    for (let a = 0; a < n; a++) {
      const o = r[a];
      if (o.active & e.type && o.modificationKey & e.key && o.pointerKey & e.pointer && (s = await o.pipe(s), s.stopPropagation))
        break;
    }
    return s;
  }
  modifierChanged(e) {
    this.chain.filter((s) => s.active !== P.NONE).forEach((s) => {
      s.modifierChanged(e);
    });
  }
  /**
   * You cannot set the modification of an interaction chain, only of its containing interactions
   */
  setModification() {
    super.setModification();
  }
  /**
   * You cannot set the pointer of an interaction chain, only of its containing interactions
   */
  setPointer() {
    super.setPointer();
  }
  destroy() {
    this.chain.forEach((e) => {
      e.destroy();
    }), this.chain = [], super.destroy();
  }
}
class _w extends ae {
  constructor() {
    super(P.ALL ^ P.MOVE, F.ALL, Ne.ALL);
    /**
     * event type for which to pick the position of the scene. this will create a second render.
     */
    h(this, "pickPosition", P.CLICK);
    /**
     * whether to pick translucent depth or not, defaults to true
     */
    h(this, "pickTranslucent", !0);
    /**
     * Pulls the picked position towards the camera position by this number
     */
    h(this, "pullPickedPosition", 0);
    /**
     * The number of pixels to take into account for picking features
     */
    h(this, "hitTolerance", 10);
    h(this, "_draggingFeature", null);
    this.setActive();
  }
  async pipe(e) {
    return e.type & P.DRAG && !(this.pickPosition & P.DRAG) ? (this._draggingFeature && (e.feature = this._draggingFeature), e) : (e.type & P.DRAGEND && (this._draggingFeature = null), e.map.className === "OpenlayersMap" ? await this._openlayersHandler(e) : e.map.className === "ObliqueMap" ? await this._obliqueHandler(e) : e.map.className === "CesiumMap" && await this._cesiumHandler(e), e.type & P.DRAGSTART && e.feature && (this._draggingFeature = e.feature), e.type & P.DRAG && this._draggingFeature && (e.feature = this._draggingFeature), e);
  }
  setActive(e) {
    typeof e > "u" && (this.pickPosition = P.CLICK, this.pullPickedPosition = 0), super.setActive(e);
  }
  _openlayersHandler(e) {
    let s = null, r = null;
    return e.map.olMap.forEachFeatureAtPixel([e.windowPosition.x, e.windowPosition.y], (n, a) => (n && (n.get("olcs_allowPicking") == null || n.get("olcs_allowPicking") === !0) && (s = n, r = a), !0), { hitTolerance: this.hitTolerance }), s && r && (e.feature = s, e.feature.get("features") && (e.feature[J] = r[J]), e.exactPosition = !0), Promise.resolve(e);
  }
  _obliqueHandler(e) {
    let s = null, r = null;
    return e.map.olMap.forEachFeatureAtPixel([e.windowPosition.x, e.windowPosition.y], (n, a) => (n && (s = n[$r] || n), r = a, !0), { hitTolerance: this.hitTolerance }), s && r && (e.feature = s, e.feature.get("features") && (e.feature[J] = r[J]), e.exactPosition = !0), Promise.resolve(e);
  }
  _cesiumHandler(e) {
    const r = e.map.getScene();
    if (!r)
      return Promise.resolve(e);
    const n = r.pick(e.windowPosition, this.hitTolerance, this.hitTolerance);
    let a = new ee(), o = new _(), l = new _();
    const { pickTranslucentDepth: c } = r, d = () => o ? (this.pullPickedPosition && e.ray && (l = _.multiplyByScalar(e.ray.direction, this.pullPickedPosition, l), o = _.subtract(o, l, o)), a = ee.fromCartesian(o, r.globe.ellipsoid, a), e.position = z.wgs84ToMercator([
      b.toDegrees(a.longitude),
      b.toDegrees(a.latitude),
      a.height
    ], !0), e.positionOrPixel = e.position, r.pickTranslucentDepth = c, Promise.resolve(e)) : (o = new _(), Promise.resolve(e));
    if (n) {
      if (n.primitive && n.primitive.olFeature)
        e.feature = n.primitive.olFeature;
      else if (n.primitive && n.primitive[J] && (n instanceof Xi || n instanceof Zi)) {
        e.feature = n;
        const u = Object.getOwnPropertySymbols(n.primitive), f = u.length;
        for (let g = 0; g < f; g++)
          e.feature[u[g]] = n.primitive[u[g]];
      } else n.id && n.id.olFeature ? e.feature = n.id.olFeature : n.id && n.id[J] && n.id instanceof Ji && (e.feature = n.id);
      if (!(e.type & this.pickPosition))
        return Promise.resolve(e);
      if (r.pickPositionSupported)
        return n.primitive && this.pickTranslucent && (r.pickTranslucentDepth = !0, e.exactPosition = !0), o = r.pickPosition(e.windowPosition, o), d();
    }
    return Promise.resolve(e);
  }
}
class vw extends ae {
  constructor() {
    super(P.CLICK, F.ALL, Ne.ALL), this.setActive();
  }
  // eslint-disable-next-line class-methods-use-this
  async pipe(t) {
    if (!t.feature) {
      const e = [...t.map.layerCollection].filter((s) => s.featureProvider && s.active && s.isSupported(t.map) && s.featureProvider.isSupported(t.map)).reverse();
      if (e.length > 0) {
        const s = t.map.getCurrentResolution(t.position), r = (await Promise.all(e.map((n) => {
          var a, o;
          return (o = (a = n.featureProvider) == null ? void 0 : a.getFeaturesByCoordinate) == null ? void 0 : o.call(a, t.position, s, n.headers);
        }))).flat();
        r.length > 0 && (t.feature = r[0]);
      }
    }
    return t;
  }
}
function Sw() {
  return he("EventHandler");
}
class ww {
  constructor() {
    h(this, "_positionInteraction");
    h(this, "_featureInteraction");
    h(this, "_featureProviderInteraction");
    h(this, "_interactionChain");
    h(this, "clickDuration");
    h(this, "dragDuration");
    h(this, "_lastDown");
    h(this, "_lastClick");
    h(this, "_lastKeyEventModifiers");
    h(this, "_lastDispatchedModifier");
    h(this, "_dragging");
    h(this, "_running");
    h(this, "_eventQueue");
    h(this, "_exclusiveInteraction");
    h(this, "_multiples");
    h(this, "exclusiveRemoved");
    h(this, "exclusiveAdded");
    h(this, "_boundKeyListener");
    h(this, "_modifierChanged");
    this._positionInteraction = new ql(), this._featureInteraction = new _w(), this._featureProviderInteraction = new vw(), this._interactionChain = new Cs([
      this._positionInteraction,
      this._featureInteraction,
      this._featureProviderInteraction
    ]), this.clickDuration = 400, this.dragDuration = 100, this._lastDown = null, this._lastClick = {
      time: null,
      windowPosition: new H()
    }, this._lastKeyEventModifiers = /* @__PURE__ */ new Map(), this._lastKeyEventModifiers.set(F.SHIFT, !1), this._lastKeyEventModifiers.set(F.ALT, !1), this._lastKeyEventModifiers.set(F.CTRL, !1), this._lastDispatchedModifier = F.NONE, this._dragging = null, this._running = !1, this._eventQueue = [], this._exclusiveInteraction = null, this._multiples = !1, this.exclusiveRemoved = new L(), this.exclusiveAdded = new L(), this._boundKeyListener = this._keyListener.bind(this), window.addEventListener("keydown", this._boundKeyListener), window.addEventListener("keyup", this._boundKeyListener), this._modifierChanged = new L();
  }
  get positionInteraction() {
    return this._positionInteraction;
  }
  get featureInteraction() {
    return this._featureInteraction;
  }
  get featureProviderInteraction() {
    return this._featureProviderInteraction;
  }
  /**
   * A copy of all the EventHandler interactions
   */
  get interactions() {
    return this._interactionChain.chain.slice();
  }
  /**
   * An event called, when the modifier changes. Order of precedence, if more then one key is pressed: SHIFT, ALT, CTRL
   */
  get modifierChanged() {
    return this._modifierChanged;
  }
  /**
   * if an exclusive Interaction is set, this will return the id of the exclusive Interaction
   * This can be used to add another Interaction to the same Id
   */
  get exclusiveInteractionId() {
    var t;
    return (t = this._exclusiveInteraction) == null ? void 0 : t.id;
  }
  /**
   * Add a dynamic interaction to the interaction chain. This is the default methodology for
   * user map interactions, such as drawing or measuring. If another exclusive interaction is added,
   * this interaction is removed and a provided callback is called. Use the id parameter to add multiple interactions
   * from the same source (if you don't wish to provide an {@link InteractionChain})
   * @param  interaction
   * @param  removed - the callback for when the interaction is forcefully removed.
   * @param  index - the position at which to push the interaction. If no index is provided, the interaction is pushed at the end and therefore is executed last.
   * @param  id - an id to allow for multiple interactions to belong to the same exclusive registerer
   * @returns  function to remove the interaction with. returns number of removed interactions (0|1)
   */
  addExclusiveInteraction(t, e, s, r) {
    return S(t, ae), S(e, Function), S(s, ie(Number)), S(r, ie(String)), this._exclusiveInteraction && this._exclusiveInteraction.id !== r && this.removeExclusive(), this._interactionChain.addInteraction(t, s), this._exclusiveInteraction ? (this._exclusiveInteraction.interactions.push(t), this._exclusiveInteraction.cb.push(e)) : this._exclusiveInteraction = {
      id: r || Xe(),
      cb: [e],
      interactions: [t]
    }, this.exclusiveAdded.raiseEvent(), this._exclusiveUnListen.bind(this, t, this._exclusiveInteraction.id);
  }
  /**
   * Removes any exclusive listeners. Typically only called from the framework to ensure the pubsub listeners are consistent
   */
  removeExclusive() {
    this._exclusiveInteraction && (this._exclusiveInteraction.interactions.filter((t) => t).forEach((t) => {
      this._interactionChain.removeInteraction(t);
    }), this._exclusiveInteraction.cb.filter((t) => t).forEach((t) => {
      t();
    }), this._exclusiveInteraction = null, this.exclusiveRemoved.raiseEvent());
  }
  /**
   * Removes an exclusive interaction by its id
   */
  _exclusiveUnListen(t, e) {
    if (!this._exclusiveInteraction || this._exclusiveInteraction && this._exclusiveInteraction.id !== e)
      return 0;
    const s = this._interactionChain.removeInteraction(t), r = this._exclusiveInteraction.interactions.findIndex((n) => n && n.id === t.id);
    return r > -1 && (this._exclusiveInteraction.interactions.splice(r, 1, void 0), this._exclusiveInteraction.cb.splice(r, 1, void 0)), this._exclusiveInteraction.interactions.every((n) => n === void 0) && (this._exclusiveInteraction = null), s > -1 && this.exclusiveRemoved.raiseEvent(), s !== -1 ? 1 : 0;
  }
  /**
   * Adds an interaction permanently to the interaction chain. Only add non-interferring
   * interactions in such a fashion (for instance for displaying the cursor position)
   * @param  interaction
   * @param  [index=3] - at what position this interaction should be added. By default, it is added after the featureProviderInteraction
   * @returns  function to remove the interaction with. returns number of removed interactions (0|1)
   */
  addPersistentInteraction(t, e = 3) {
    return S(t, ae), S(e, Number), this._interactionChain.addInteraction(t, e), () => this._interactionChain.removeInteraction(t) !== -1 ? 1 : 0;
  }
  /**
   * Handles an event triggered by
   */
  handleMapEvent(t) {
    t.pointerEvent === at.MOVE ? this._mouseMove(t) : t.pointerEvent === at.DOWN ? this._mouseDown(t) : t.pointerEvent === at.UP && this._mouseUp(t);
  }
  _mouseDown(t) {
    if (this._lastDown) {
      this._multiples = !0;
      return;
    }
    t.windowPosition.x === 0 && t.windowPosition.y === 0 || (this._lastDown = t, this._lastDown.time = Date.now());
  }
  _mouseUp(t) {
    if (t.multipleTouch) {
      this._multiples = !0, this._lastDown = null;
      return;
    }
    if (this._multiples) {
      this._lastDown = null, this._multiples = !1;
      return;
    }
    const e = {
      ...t,
      chainEnded: new L()
    };
    this._dragging ? (e.type = P.DRAGEND, e.key = this._dragging.key, e.pointer = this._dragging.pointer, this._startChain(e)) : this._lastDown && (this._lastClick.time && Date.now() - this._lastClick.time < this.clickDuration && H.distanceSquared(this._lastClick.windowPosition, e.windowPosition) < 12 ? (this._lastClick.time = null, e.type = P.DBLCLICK) : (this._lastClick.time = Date.now(), H.clone(e.windowPosition, this._lastClick.windowPosition), e.type = P.CLICK), this._startChain(e)), this._dragging = null, this._lastDown = null;
  }
  _mouseMove(t) {
    let e = {
      ...t,
      chainEnded: new L()
    };
    this._lastDown ? this._dragging ? (e.type = P.DRAG, e.key = this._dragging.key, e.pointer = this._dragging.pointer, this._startChain(e, !0)) : !this._dragging && Date.now() - this._lastDown.time > this.dragDuration && (e = {
      type: P.DRAGSTART,
      ...this._lastDown,
      chainEnded: new L()
    }, this._dragging = e, this._startChain(e, !0)) : (e.type = P.MOVE, this._startChain(e, !0));
  }
  _keyListener(t) {
    if ((t.key === "Shift" || t.key === "Alt") && (t.preventDefault(), t.stopPropagation()), this._lastKeyEventModifiers.get(F.SHIFT) !== t.shiftKey || this._lastKeyEventModifiers.get(F.ALT) !== t.altKey || this._lastKeyEventModifiers.get(F.CTRL) !== t.ctrlKey) {
      this._lastKeyEventModifiers.set(F.SHIFT, t.shiftKey), this._lastKeyEventModifiers.set(F.ALT, t.altKey), this._lastKeyEventModifiers.set(F.CTRL, t.ctrlKey);
      const e = [...this._lastKeyEventModifiers.keys()].find((s) => this._lastKeyEventModifiers.get(s)) || F.NONE;
      e !== this._lastDispatchedModifier && (this._interactionChain.modifierChanged(e), this._lastDispatchedModifier = e, this._modifierChanged.raiseEvent(e));
    }
  }
  /**
   * @param  event
   * @param  discardOnRunning if true the event will discarded if an eventHandler is already Running
   */
  _startChain(t, e) {
    this._running && e || (this._running ? this._eventQueue.push(t) : (this._running = !0, this._interactionChain.pipe(t).catch((s) => {
      Sw().error(s.message);
    }).finally(() => {
      var r, n;
      (r = t.chainEnded) == null || r.raiseEvent(), (n = t.chainEnded) == null || n.destroy(), this._running = !1;
      const s = this._eventQueue.shift();
      s && this._startChain(s);
    })));
  }
  /**
   * Destroys the event handler and its interaction chain.
   */
  destroy() {
    this.removeExclusive(), this.exclusiveAdded.destroy(), this.exclusiveRemoved.destroy(), this._interactionChain.destroy(), this._positionInteraction.destroy(), this._featureInteraction.destroy(), this._eventQueue = [], window.removeEventListener("keydown", this._boundKeyListener), window.removeEventListener("keyup", this._boundKeyListener);
  }
}
const Gi = Symbol("cesiumTilesetLastUpdated"), kn = Symbol("updateFeatureOverride");
function Id(i) {
  if (!i)
    return zs();
  const { rectangle: t } = i.root.boundingVolume;
  if (t) {
    const o = Et.southwest(t), l = Et.northeast(t), c = z.wgs84ToMercator([
      b.toDegrees(o.longitude),
      b.toDegrees(o.latitude)
    ]), d = z.wgs84ToMercator([
      b.toDegrees(l.longitude),
      b.toDegrees(l.latitude)
    ]);
    return [c[0], c[1], d[0], d[1]];
  }
  const { center: e, radius: s } = i.boundingSphere, r = ee.fromCartesian(e), n = z.wgs84ToMercator([
    b.toDegrees(r.longitude),
    b.toDegrees(r.latitude),
    r.height
  ]);
  return $u(n, s).getExtent();
}
class ns extends es {
  constructor(e, s) {
    super(e, s);
    h(this, "cesium3DTileset");
    h(this, "tilesetOptions");
    h(this, "splitDirection");
    h(this, "style");
    h(this, "featureVisibility");
    h(this, "globalHider");
    h(this, "tilesetProperties");
    h(this, "modelMatrix");
    h(this, "offset");
    h(this, "_initializedPromise", null);
    h(this, "_originalOrigin", null);
    h(this, "_styleLastUpdated", Date.now());
    h(this, "_onStyleChangeRemover", null);
    h(this, "_customShader");
    this.cesium3DTileset = null, this.tilesetOptions = s.tilesetOptions, this.splitDirection = s.splitDirection, this.style = s.style, this.featureVisibility = s.featureVisibility, this.globalHider = s.globalHider, this.tilesetProperties = s.tilesetProperties, this.modelMatrix = s.modelMatrix, this.offset = s.offset, this._customShader = s.customShader;
  }
  static get className() {
    return "CesiumTilesetCesiumImpl";
  }
  get customShader() {
    return this._customShader;
  }
  async initialize() {
    if (!this._initializedPromise) {
      this._initializedPromise = na.fromUrl(Ii(this.url, this.headers), {
        ...this.tilesetOptions,
        show: !1
        // show is handled by activate
      });
      try {
        this.cesium3DTileset = await this._initializedPromise;
      } catch (e) {
        if (this.url && !/\.json$/.test(this.url))
          this.url = `${this.url.replace(/\/$/, "")}/tileset.json`, this._initializedPromise = na.fromUrl(Ii(this.url, this.headers), {
            ...this.tilesetOptions,
            show: !1
            // show is handled by activate
          }), this.cesium3DTileset = await this._initializedPromise;
        else
          throw e;
      }
      if (this.cesium3DTileset.customShader = this._customShader, this.isDestroyed) {
        this.cesium3DTileset.destroy();
        return;
      }
      this.tilesetProperties && this.tilesetProperties.forEach(({ key: e, value: s }) => {
        this.cesium3DTileset[e] = s;
      }), this.cesium3DTileset[J] = this.name, this.cesium3DTileset.tileVisible.addEventListener(this.applyStyle.bind(this)), this.cesium3DTileset.tileUnload.addEventListener((e) => {
        delete e[Gi], delete e.content[Gi], delete e.content[kn];
      }), this._originalOrigin = _.clone(this.cesium3DTileset.boundingSphere.center), this.modelMatrix ? this.cesium3DTileset.modelMatrix = this.modelMatrix : this.offset && this._calculateOffset(), this.map.addPrimitiveCollection(this.cesium3DTileset), await super.initialize(), this.splitDirection && (this.cesium3DTileset.splitDirection = this.splitDirection), this.updateStyle(this.style);
    }
    await this._initializedPromise;
  }
  _calculateOffset() {
    if (this.cesium3DTileset && !this.modelMatrix && this._originalOrigin)
      if (!this.offset)
        this.cesium3DTileset.modelMatrix = G.IDENTITY;
      else {
        const e = ee.fromCartesian(this._originalOrigin);
        e.longitude += b.toRadians(this.offset[0]), e.latitude += b.toRadians(this.offset[1]), e.height += this.offset[2];
        const s = ee.toCartesian(e), r = _.subtract(s, this._originalOrigin, s);
        this.cesium3DTileset.modelMatrix = G.fromTranslation(r);
      }
  }
  updateModelMatrix(e) {
    this.modelMatrix = e, this.cesium3DTileset && (this.modelMatrix ? this.cesium3DTileset.modelMatrix = this.modelMatrix : this.offset ? this._calculateOffset() : this.cesium3DTileset.modelMatrix = G.IDENTITY);
  }
  updateOffset(e) {
    this.offset = e, this._calculateOffset();
  }
  updateCustomShader(e) {
    this._customShader = e, this.cesium3DTileset && (this.cesium3DTileset.customShader = this._customShader);
  }
  async activate() {
    await super.activate(), this.active && this.cesium3DTileset && (this.cesium3DTileset.show = !0);
  }
  deactivate() {
    super.deactivate(), this.cesium3DTileset && (this.cesium3DTileset.show = !1);
  }
  updateStyle(e, s) {
    this.style = e, this.initialized && this.cesium3DTileset && (this.cesium3DTileset.style = this.style.cesiumStyle, this._onStyleChangeRemover && this._onStyleChangeRemover(), this._onStyleChangeRemover = this.style.styleChanged.addEventListener(() => {
      var r;
      (r = this.cesium3DTileset) == null || r.makeStyleDirty(), this._styleLastUpdated = Date.now();
    }), this._styleLastUpdated = Date.now(), this.cesium3DTileset.colorBlendMode !== this.style.colorBlendMode && (this.style.colorBlendMode !== jn.HIGHLIGHT ? this.cesium3DTileset.extras && // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access,no-underscore-dangle
    this.cesium3DTileset.extras._3DTILESDIFFUSE && (this.cesium3DTileset.colorBlendMode = this.style.colorBlendMode) : this.cesium3DTileset.colorBlendMode = this.style.colorBlendMode));
  }
  updateSplitDirection(e) {
    this.splitDirection = e, this.cesium3DTileset && (this.cesium3DTileset.splitDirection = e);
  }
  applyStyle(e) {
    if (e.contentReady)
      if (e.content instanceof ug)
        for (let s = 0; s < e.content.innerContents.length; s++)
          this.styleContent(e.content.innerContents[s]);
      else
        this.styleContent(e.content);
  }
  styleContent(e) {
    var s, r, n, a, o;
    if (!e[Gi] || e[Gi] < this.featureVisibility.lastUpdated || e[Gi] < (((s = this.globalHider) == null ? void 0 : s.lastUpdated) ?? 0) || e[Gi] < this._styleLastUpdated) {
      delete e[kn];
      const l = e.featuresLength, c = {
        hideLocal: [],
        hideGlobal: [],
        highlight: []
      };
      for (let d = 0; d < l; d++) {
        const u = e.getFeature(d);
        if (u) {
          let f = u.getProperty("id");
          f || (f = `${e.url}${d}`);
          let g = !0;
          this.featureVisibility.highlightedObjects[f] && !this.featureVisibility.hasHighlightFeature(f, u) && (this.featureVisibility.addHighlightFeature(f, u), c.highlight.push([f, u]), g = !1), this.featureVisibility.hiddenObjects[f] && !this.featureVisibility.hasHiddenFeature(f, u) && (this.featureVisibility.addHiddenFeature(f, u), c.hideLocal.push([f, u])), (r = this.globalHider) != null && r.hiddenObjects[f] && !((n = this.globalHider) != null && n.hasFeature(f, u)) && ((a = this.globalHider) == null || a.addFeature(f, u), c.hideGlobal.push([f, u])), g && this._styleLastUpdated > (e[Gi] ?? 0) && u[Mi] && Al(u);
        }
      }
      (c.hideLocal.length > 0 || c.hideGlobal.length > 0 || c.highlight.length > 0) && (e[kn] = () => {
        c.hideGlobal.forEach(([d, u]) => {
          var f;
          (f = this.globalHider) != null && f.hasFeature(d, u) && Vr(u);
        }), c.hideLocal.forEach(([d, u]) => {
          this.featureVisibility.hasHiddenFeature(d, u) && Vr(u);
        }), c.highlight.forEach(([d, u]) => {
          this.featureVisibility.hasHighlightFeature(d, u) && jr(u);
        });
      }), e[Gi] = Date.now();
    } else
      (o = e[kn]) == null || o.call(e);
  }
  destroy() {
    if (this.cesium3DTileset) {
      if (this.map.initialized) {
        const e = this.cesium3DTileset;
        this.map.removePrimitiveCollection(e);
      } else
        this.cesium3DTileset.destroy();
      this.cesium3DTileset = null;
    }
    this._onStyleChangeRemover && this._onStyleChangeRemover(), super.destroy();
  }
}
class U1 {
  constructor(t, e) {
    h(this, "entities");
    h(this, "splitDirection");
    h(this, "_splitDirectionProperty");
    h(this, "_featureItems", /* @__PURE__ */ new Map());
    h(this, "_convertingFeatures", /* @__PURE__ */ new Map());
    this.entities = t.entities, this.splitDirection = e, this._splitDirectionProperty = new eu(e);
  }
  _addConvertedItems(t, e, s) {
    const r = s.map((n) => {
      let a, o;
      return n.type === "billboard" ? a = this.entities.add({
        billboard: {
          ...n.item,
          splitDirection: this._splitDirectionProperty
        },
        position: n.item.position
      }) : n.type === "label" && (a = this.entities.add({
        label: n.item,
        position: n.item.position
      })), a && (o = () => {
        this.entities.remove(a);
      }), a && e && yd(t, a), o;
    }).filter((n) => n != null);
    this._featureItems.set(t, r);
  }
  async addFeature(t, e, s, r) {
    var o, l;
    (o = this._convertingFeatures.get(t)) == null || o();
    let n = !1;
    this._convertingFeatures.set(t, () => {
      n = !0;
    });
    const a = await pd(t, e, s, r);
    (l = this._featureItems.get(t)) == null || l.forEach((c) => c()), n ? a.forEach((c) => {
      c.type === "primitive" && c.item.destroy();
    }) : this._addConvertedItems(t, s.getAllowPicking(t), a);
  }
  removeFeature(t) {
    var e, s;
    (e = this._convertingFeatures.get(t)) == null || e(), this._convertingFeatures.delete(t), (s = this._featureItems.get(t)) == null || s.forEach((r) => r()), this._featureItems.delete(t);
  }
  // eslint-disable-next-line class-methods-use-this,no-unused-vars
  updateSplitDirection(t) {
    this.splitDirection = t, this._splitDirectionProperty.setValue(this.splitDirection);
  }
  clear() {
    this.entities.removeAll(), this._featureItems.clear(), this._convertingFeatures.forEach((t) => {
      t();
    }), this._convertingFeatures.clear();
  }
  destroy() {
    this.clear();
  }
}
function Cw(i, t) {
  return i.values.forEach((e) => {
    t.add(e);
  }), i.collectionChanged.addEventListener((e, s, r) => {
    s.forEach((n) => {
      t.add(n);
    }), r.forEach((n) => {
      t.remove(n);
    });
  });
}
class Mw extends es {
  constructor(e, s) {
    super(e, s);
    h(this, "dataSource");
    h(this, "entities");
    h(this, "clock");
    // eslint-disable-next-line class-methods-use-this
    h(this, "_collectionListener", () => {
    });
    this.dataSource = new Jc(this.name), this.dataSource[J] = this.name, this.entities = s.entities, this.clock = s.clock;
  }
  static get className() {
    return "DataSourceCesiumImpl";
  }
  async initialize() {
    this.initialized || (this._collectionListener = Cw(this.entities, this.dataSource.entities), await this.map.addDataSource(this.dataSource)), await super.initialize();
  }
  async activate() {
    await super.activate(), this.active && (this.dataSource.show = !0), this.clock && this.map.setDataSourceDisplayClock(this.clock);
  }
  deactivate() {
    super.deactivate(), this.dataSource.show = !1, this.clock && this.map.unsetDataSourceDisplayClock(this.clock);
  }
  flyToEntity(e) {
    if (this.active) {
      const s = this.dataSource.entities.getById(e);
      if (!s) {
        this.getLogger().warning("could not find entity on this layer");
        return;
      }
      const r = this.map.getDataSourceDisplay(), n = this.map.getScene(), { camera: a } = n, o = new Kc(), l = this.map.getViewpointSync(), { heading: c, pitch: d } = l, u = new dg(b.toRadians(c), b.toRadians(d < -45 ? d : -45), void 0);
      let f, g = 0;
      const m = () => {
        const y = r.getBoundingSphere(s, !0, o);
        if (y !== oh.PENDING) {
          if (y === oh.FAILED) {
            g += 1, g > 3 && f();
            return;
          }
          a.flyToBoundingSphere(o, {
            duration: 1,
            offset: u
          }), f();
        }
      }, p = r.defaultDataSource;
      if (p.isLoading) {
        const y = p.loadingEvent.addEventListener(() => {
          f = n.postRender.addEventListener(m), y();
        });
      } else
        f = n.postRender.addEventListener(m);
    }
  }
  destroy() {
    this.map.initialized && !this.isDestroyed && this.map.removeDataSource(this.dataSource), this._collectionListener(), this.dataSource.entities.removeAll(), this.clock && this.map.unsetDataSourceDisplayClock(this.clock), super.destroy();
  }
}
class er extends es {
  constructor(e, s) {
    super(e, s);
    h(this, "cesiumLayer", null);
    h(this, "splitDirection");
    h(this, "minLevel");
    h(this, "maxLevel");
    h(this, "minRenderingLevel");
    h(this, "maxRenderingLevel");
    h(this, "extent");
    h(this, "opacity");
    h(this, "tilingSchema");
    h(this, "imageryLayerOptions");
    this.splitDirection = s.splitDirection, this.minLevel = s.minLevel, this.maxLevel = s.maxLevel, this.minRenderingLevel = s.minRenderingLevel, this.maxRenderingLevel = s.maxRenderingLevel, this.extent = s.extent, this.opacity = s.opacity, this.tilingSchema = s.tilingSchema, this.imageryLayerOptions = s.imageryLayerOptions;
  }
  static get className() {
    return "RasterLayerCesiumImpl";
  }
  async initialize() {
    if (!this.initialized) {
      if (this.cesiumLayer = await this.getCesiumLayer(), this.isDestroyed)
        return this.cesiumLayer.destroy(), Promise.resolve();
      this.cesiumLayer[J] = this.name, this.cesiumLayer.show = !1, this.map.addImageryLayer(this.cesiumLayer);
    }
    return super.initialize();
  }
  updateSplitDirection(e) {
    this.splitDirection = e, this.initialized && this.cesiumLayer && (this.cesiumLayer.splitDirection = e);
  }
  getCesiumLayerOptions() {
    return {
      ...this.imageryLayerOptions,
      alpha: this.opacity,
      splitDirection: this.splitDirection,
      minimumTerrainLevel: this.minRenderingLevel,
      maximumTerrainLevel: this.maxRenderingLevel
    };
  }
  // eslint-disable-next-line class-methods-use-this
  getCesiumLayer() {
    throw new Error("implementation error");
  }
  async activate() {
    await super.activate(), this.active && this.cesiumLayer && (this.cesiumLayer.show = !0);
  }
  deactivate() {
    super.deactivate(), this.cesiumLayer && (this.cesiumLayer.show = !1);
  }
  updateOpacity(e) {
    this.opacity = e, this.initialized && this.cesiumLayer && (this.cesiumLayer.alpha = e);
  }
  destroy() {
    this.cesiumLayer && this.map.removeImageryLayer(this.cesiumLayer), this.cesiumLayer = null, super.destroy();
  }
}
class xw extends er {
  static get className() {
    return "OpenStreetMapCesiumImpl";
  }
  getCesiumLayer() {
    const t = this.getCesiumLayerOptions();
    return Promise.resolve(new vs(new fg({ maximumLevel: this.maxLevel }), t));
  }
}
class Ew extends er {
  constructor(e, s) {
    super(e, s);
    h(this, "credit");
    this.credit = s.credit;
  }
  static get className() {
    return "SingleImageCesiumImpl";
  }
  async getCesiumLayer() {
    var a;
    const e = {
      credit: this.credit
    }, s = (a = this.extent) == null ? void 0 : a.getCoordinatesInProjection(de);
    s && (e.rectangle = Et.fromDegrees(s[0], s[1], s[2], s[3]));
    const r = await gg.fromUrl(Ii(this.url, this.headers), e), n = this.getCesiumLayerOptions();
    return n.rectangle = e.rectangle, new vs(r, n);
  }
}
class Ow extends es {
  constructor(e, s) {
    super(e, s);
    h(this, "requestVertexNormals");
    h(this, "requestWaterMask");
    h(this, "terrainProvider");
    this.requestVertexNormals = s.requestVertexNormals, this.requestWaterMask = s.requestWaterMask;
  }
  static get className() {
    return "TerrainCesiumImpl";
  }
  async initialize() {
    return this.initialized || (this.terrainProvider = await Ur(this.url, {
      requestVertexNormals: this.requestVertexNormals,
      requestWaterMask: this.requestWaterMask
    }, this.headers), this.terrainProvider[J] = this.name), super.initialize();
  }
  async activate() {
    await super.activate(), this.active && this.terrainProvider && this.map.setTerrainProvider(this.terrainProvider);
  }
  deactivate() {
    super.deactivate(), this.terrainProvider && this.map.unsetTerrainProvider(this.terrainProvider);
  }
  destroy() {
    this.terrainProvider && this.map.unsetTerrainProvider(this.terrainProvider), this.terrainProvider = void 0, super.destroy();
  }
}
class bw extends er {
  constructor(e, s) {
    super(e, s);
    h(this, "format");
    this.format = s.format;
  }
  static get className() {
    return "TmsCesiumImpl";
  }
  async getCesiumLayer() {
    const e = {
      fileExtension: this.format,
      maximumLevel: this.maxLevel,
      minimumLevel: this.minLevel,
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      show: !1
    };
    if (this.extent && this.extent.isValid()) {
      const n = this.extent.getCoordinatesInProjection(de);
      e.rectangle = Et.fromDegrees(n[0], n[1], n[2], n[3]);
    }
    this.tilingSchema === it.GEOGRAPHIC && (e.tilingScheme = new Qc());
    const s = await mg.fromUrl(Ii(this.url, this.headers), e), r = this.getCesiumLayerOptions();
    return new vs(s, r);
  }
}
const Ma = new Array(25);
for (let i = 0; i < Ma.length; i++)
  Ma[i] = 200375083427892e-7 * 2 / 256 / 2 ** (i + 1);
function Ul(i) {
  const t = Et.southwest(i), e = Et.northeast(i), s = [
    b.toDegrees(t.longitude),
    b.toDegrees(t.latitude)
  ], r = [
    b.toDegrees(e.longitude),
    b.toDegrees(e.latitude)
  ], n = fa(s), a = fa(r);
  return [...n, ...a];
}
class ut extends Ut {
  constructor(e) {
    var n;
    super(e);
    /**
     * Cesium Webmercator TilingScheme
     */
    h(this, "tilingScheme", new yl());
    /**
     * sorted baseLevels, maximumLevel first example: [18,17,16]
     */
    h(this, "baseLevels");
    h(this, "_tileCacheSize");
    /**
     * cache of tiles for each baseLevel
     */
    h(this, "cache", /* @__PURE__ */ new Map());
    /**
     * Caches the loaded rTrees for quick Access to all features.
     */
    h(this, "rtreeCache", /* @__PURE__ */ new Map());
    h(this, "trackFeaturesToTiles");
    h(this, "allowTileAggregation");
    /**
     * set of currently loaded featureIds with the corresponding tileIds
     */
    h(this, "featureIdToTileIds", /* @__PURE__ */ new Map());
    h(this, "tileLoadedEvent", new L());
    h(this, "_locale", "en");
    h(this, "_idProperty");
    const s = ut.getDefaultOptions();
    this._tileCacheSize = ne(e.tileCacheSize, s.tileCacheSize);
    const r = Array.isArray(e.baseLevels) ? e.baseLevels.slice() : ((n = s.baseLevels) == null ? void 0 : n.slice()) || [];
    r.sort((a, o) => o - a), this.baseLevels = [...new Set(r)], this.baseLevels.forEach((a) => {
      this.cache.set(a, new gf(this.tileCacheSize));
    }), this.trackFeaturesToTiles = ce(e.trackFeaturesToTiles, s.trackFeaturesToTiles), this.allowTileAggregation = ce(e.allowTileAggregation, s.allowTileAggregation), this._idProperty = e.idProperty || s.idProperty;
  }
  static get className() {
    return "TileProvider";
  }
  static getDefaultOptions() {
    return {
      tileCacheSize: 50,
      baseLevels: [15],
      trackFeaturesToTiles: !0,
      allowTileAggregation: !0,
      idProperty: void 0
    };
  }
  /**
   * use setTileCacheSize to change
   */
  get tileCacheSize() {
    return this._tileCacheSize;
  }
  get idProperty() {
    return this._idProperty;
  }
  get locale() {
    return this._locale;
  }
  /**
   * sets the locale and reloads the layer the if the URL is a locale aware Object.
   */
  set locale(e) {
    S(e, String), this._locale !== e && (this._locale = e);
  }
  async setTileCacheSize(e) {
    const s = [];
    this._tileCacheSize = e, this.cache.forEach((r, n) => {
      for (r.setSize(this._tileCacheSize); r.canExpireCache(); )
        s.push(this._removeLastTileFromCache(n));
    }), await Promise.all(s);
  }
  /**
   * tracks Features if the features have ids.
   */
  _trackFeatures(e, s) {
    this.trackFeaturesToTiles && e.forEach((r) => {
      const n = r.getId();
      n && (this.featureIdToTileIds.has(String(n)) || this.featureIdToTileIds.set(String(n), /* @__PURE__ */ new Set()), this.featureIdToTileIds.get(String(n)).add(s));
    });
  }
  /**
   * untracks Features
   */
  _unTrackFeatures(e, s) {
    this.trackFeaturesToTiles && e.forEach((r) => {
      const n = r.getId();
      if (n && this.featureIdToTileIds.has(String(n))) {
        const a = this.featureIdToTileIds.get(String(n));
        a.delete(s), a.size === 0 && this.featureIdToTileIds.delete(String(n));
      }
    });
  }
  async _addTilePromiseToCache(e, s, r) {
    const n = e.then((a) => {
      a.forEach((l) => {
        const c = this.idProperty ? l.get(this.idProperty) : null;
        c != null && l.setId(String(c)), l.getId() || l.setId(Xe());
      });
      const o = new nl(a.length);
      return o.load(a.map((l) => {
        const c = l.getGeometry();
        if (c) {
          const d = c.getExtent();
          return {
            minX: d[0],
            minY: d[1],
            maxX: d[2],
            maxY: d[3],
            value: l
          };
        }
        return null;
      }).filter((l) => l)), this.tileLoadedEvent.raiseEvent({ tileId: r, rtree: o }), this._trackFeatures(a, r), this.rtreeCache.set(r, o), o;
    }).catch(() => {
      this.getLogger().warning(`Could not load Tile ${r}`);
      const a = new nl();
      return this.rtreeCache.set(r, a), a;
    });
    this.cache.get(s).set(r, n), this.cache.get(s).canExpireCache() && await Promise.all([
      n,
      this._removeLastTileFromCache(s)
    ]), await n;
  }
  _removeLastTileFromCache(e) {
    var n;
    const s = this.cache.get(e).peekLastKey(), r = (n = this.cache.get(e)) == null ? void 0 : n.pop();
    if (r)
      return r.then((a) => {
        a && (this.rtreeCache.delete(s), setTimeout(() => {
          this._unTrackFeatures(a.all().map((o) => o.value), s), a.clear();
        }, 0));
      });
  }
  /**
   * returns the closest baseLevel for the given resolution
   * @param  latitude in radians
   */
  getBaseLevelForResolution(e, s) {
    const r = e / Math.cos(s);
    let n = 0;
    for (let o = 0; o < Ma.length && (n = o, !(r >= Ma[o])); o++)
      ;
    const a = this.getBaseLevel(n);
    return a === void 0 ? this.baseLevels[this.baseLevels.length - 1] : a;
  }
  /**
   * returns the nearest parent BaseLevel or undefined if no parent baseLevel is found
   */
  getBaseLevel(e) {
    return this.baseLevels.find((s) => e >= s);
  }
  // eslint-disable-next-line class-methods-use-this
  getCacheKey(e, s, r) {
    return `${r}/${e}/${s}`;
  }
  async _getRtreeForBaseTile(e, s, r) {
    const n = this.tilingScheme.positionToTileXY(s, e), a = this.getCacheKey(n.x, n.y, e);
    if (this.cache.has(e)) {
      if (!this.cache.get(e).containsKey(a)) {
        const o = this.loader(n.x, n.y, e, r);
        this._addTilePromiseToCache(o, e, a);
      }
      return this.cache.get(e).get(a);
    }
    return null;
  }
  /**
   * returns the features intersecting this coordinate. Depending on the resolution a buffer around the coordinate is requested.
   * The Buffer has the size of the resolution.
   * @param coordinate in mercator
   * @param resolution in m per pixel
   * @param headers optional request headers to be sent with the server request
   */
  async getFeaturesByCoordinate(e, s, r) {
    const n = mf(e);
    Gc(n, s, n);
    const a = Ol(e), o = ee.fromDegrees(a[0], a[1]), l = this.getBaseLevelForResolution(s, o.latitude), c = await this._getRtreeForBaseTile(l, o, r);
    return c ? c.search({
      minX: n[0],
      minY: n[1],
      maxX: n[2],
      maxY: n[3]
    }).map((u) => u.value) : [];
  }
  /**
   * returns features for the requested Tile.
   * @param x
   * @param y
   * @param level - if the level is not a base level, will use the closest match
   * @param headers optional request headers to be sent with the server request
   */
  async getFeaturesForTile(e, s, r, n) {
    const a = this.tilingScheme.tileXYToRectangle(e, s, r), o = Et.center(a), l = this.getBaseLevel(r);
    if (l != null) {
      const c = await this._getRtreeForBaseTile(l, o, n);
      if (c) {
        if (r === l)
          return c.all().map((d) => d.value);
        {
          const d = Ul(a);
          return c.search({
            minX: d[0],
            minY: d[1],
            maxX: d[2],
            maxY: d[3]
          }).map((f) => f.value);
        }
      }
    } else if (this.allowTileAggregation && this.baseLevels[this.baseLevels.length - 1] - r <= 2) {
      const c = r + 1, d = e * 2, u = s * 2;
      return [
        ...await this.getFeaturesForTile(d, u, c, n),
        ...await this.getFeaturesForTile(d + 1, u, c, n),
        ...await this.getFeaturesForTile(d + 1, u + 1, c, n),
        ...await this.getFeaturesForTile(d, u + 1, c, n)
      ];
    }
    return [];
  }
  /**
   * Retrieves all features which intersect the given extent. Will load all intersecting tiles.
   * @param extent
   * @param level - Optional level to request. Will use highest level if omitted. If the provided level is not a base level, will use the closest match.
   * @param headers Optional request headers to be sent with the server request
   */
  async getFeaturesForExtent(e, s, r) {
    let n = s ?? this.baseLevels[0];
    n = this.getBaseLevel(n);
    const [a, o, l, c] = e.getCoordinatesInProjection(de), d = this.tilingScheme.positionToTileXY(ee.fromDegrees(a, c), n), u = this.tilingScheme.positionToTileXY(ee.fromDegrees(l, o), n), f = [];
    for (let { x: p } = d; p <= u.x; p++)
      for (let { y } = d; y <= u.y; y++)
        f.push([p, y]);
    const g = await Promise.all(f.map(([p, y]) => this.getFeaturesForTile(p, y, n, r))), m = e.getCoordinatesInProjection(W);
    return g.flat().filter((p) => {
      const y = p.getGeometry();
      return y && y.intersectsExtent(m);
    });
  }
  /**
   * calls the given Function for Each feature currently in the cache
   * @param  callback
   */
  forEachFeature(e) {
    this.rtreeCache.forEach((s) => {
      s.all().map((r) => r.value).forEach(e);
    });
  }
  /**
   * Public API to load features from a source (for example a rest API, or WfsLayer)
   *
   * Can be used to write custom TileProvider to provide an interface to a "feature Source"
   * Can also be used to manipulate the features, for example setting an ID Prefix or filter the features.
   *
   * @example to request Geojson from a rest API:
   * const rectangle = this.tilingScheme.tileXYToRectangle(x, y, z);
   * const southwest = Rectangle.southwest(rectangle);
   * const northeast = Rectangle.northeast(rectangle);
   * const minx = CesiumMath.toDegrees(southwest.longitude);
   * const miny = CesiumMath.toDegrees(southwest.latitude);
   * const maxx = CesiumMath.toDegrees(northeast.longitude);
   * const maxy = CesiumMath.toDegrees(northeast.latitude);
   * const url = `http://myFeatureSource/layer/getFeatures?minx=${minx}&miny=${miny}&maxx=${maxx}&maxy=${maxy}`
   *
   * return fetch.get(url)
   *  .then(response => response.json())
   *  .then((data) => {
   *     const { features } = parseGeoJSON(data.data, { dynamicStyle: true });
   *     return features;
   *   });
   */
  // eslint-disable-next-line class-methods-use-this,no-unused-vars
  loader(e, s, r, n) {
    return Promise.resolve([]);
  }
  toJSON() {
    var r;
    const e = super.toJSON(), s = ut.getDefaultOptions();
    return s.tileCacheSize !== this.tileCacheSize && (e.tileCacheSize = this.tileCacheSize), this.baseLevels.length === ((r = s.baseLevels) == null ? void 0 : r.length) && this.baseLevels.every((n) => {
      var a;
      return (a = s.baseLevels) == null ? void 0 : a.includes(n);
    }) || (e.baseLevels = this.baseLevels.slice()), s.trackFeaturesToTiles !== this.trackFeaturesToTiles && (e.trackFeaturesToTiles = this.trackFeaturesToTiles), s.allowTileAggregation !== this.allowTileAggregation && (e.allowTileAggregation = this.allowTileAggregation), this.idProperty && (e.idProperty = this.idProperty), e;
  }
  /**
   * clears the cache and removes all entries
   */
  async clearCache() {
    const e = [];
    this.cache.forEach((s) => {
      s.forEach((r) => {
        e.push(r);
      }), s.clear();
    }), await Promise.all(e), this.rtreeCache.forEach((s) => {
      s.clear();
    }), this.rtreeCache.clear(), this.featureIdToTileIds.clear();
  }
  destroy() {
    super.destroy(), this.clearCache(), this.cache.clear(), this.isDestroyed = !0, this.tileLoadedEvent.destroy();
  }
}
Js.registerClass(ut.className, ut);
class Pw extends pf {
  /**
   * @param {CanvasRenderingContext2D} context Context.
   * @param {number} pixelRatio Pixel ratio.
   * @param {import("ol/extent").Extent} extent Extent.
   * @param {import("ol/transform").Transform} transform Transform.
   * @param {number} viewRotation View rotation.
   * @param {number=} squaredTolerance Optional squared tolerance for simplification.
   * @param {import("ol/proj").TransformFunction=} userTransform Transform from user to view projection.
   * @param {number} [scaleY=1] Scale value for Scaling Circles, Images, Text in Y direction.
   */
  constructor(t, e, s, r, n, a, o, l = 1) {
    super(t, e, s, r, n, a, o), this.scaleY = l, this.scaledImageScale_ = [0, 0], this.scaledTextScale_ = [0, 0];
  }
  /**
   * @private
   * @type {import("ol/size").Size}
   */
  get imageScale_() {
    return this.scaledImageScale_;
  }
  /**
   * @private
   * @param {import("ol/size").Size} value
   */
  set imageScale_(t) {
    const e = t || [1, 1];
    this.scaledImageScale_ = [e[0], e[1] * this.scaleY];
  }
  /**
   * @private
   * @type {import("ol/size").Size}
   */
  get textScale_() {
    return this.scaledTextScale_;
  }
  /**
   * @private
   * @param {import("ol/size").Size} value
   */
  set textScale_(t) {
    const e = t || [1, 1];
    this.scaledTextScale_ = [e[0], e[1] * this.scaleY];
  }
  /**
   * @param {Array<number>} flatCoordinates Flat coordinates.
   * @param {number} offset Offset.
   * @param {number} end End.
   * @param {number} stride Stride.
   * @param {boolean} close Close.
   * @private
   * @returns {number} end End.
   */
  moveToLineTo_(t, e, s, r, n) {
    const a = this.context_, o = yf(t, e, s, r, this.transform_, this.pixelCoordinates_);
    a.moveTo(o[0], o[1]);
    const { length: l } = o;
    for (let c = 2; c < l; c += 2)
      a.lineTo(o[c], o[c + 1]);
    return n && a.closePath(), s;
  }
  /**
   * Render a circle geometry into the canvas.  Rendering is immediate and uses
   * the current fill and stroke styles.
   *
   * takes the mercator yscale into account and draws a ellipse instead of a circle.
   */
  drawCircle(t) {
    if (Hc(this.extent_, t.getExtent())) {
      if (this.fillState_ || this.strokeState_) {
        this.fillState_ && this.setContextFillState_(this.fillState_), this.strokeState_ && this.setContextStrokeState_(this.strokeState_);
        const e = _f(t, this.transform_, this.pixelCoordinates_), s = e[2] - e[0], r = e[3] - e[1], n = Math.sqrt(s * s + r * r), a = this.context_;
        a.beginPath(), a.ellipse(e[0], e[1], n, n * this.scaleY, 0, 0, 2 * Math.PI), this.fillState_ && a.fill(), this.strokeState_ && a.stroke();
      }
      this.text_ !== "" && this.drawText_(t.getCenter(), 0, 2, 2);
    }
  }
}
function Lw(i, t, e, s) {
  const { canvas: r } = e;
  r.width = s[0], r.height = s[1], r.style.width = `${s[0]}px`, r.style.height = `${s[1]}px`;
  const n = (i[2] - i[0]) / (i[3] - i[1]), a = 1 / ((i[2] - i[0]) / 256), o = -1 / ((i[3] - i[1]) / 256), l = vf(Sf(), 1, 1), c = wf(l, 128, 128, a, o, 0, -t[0], -t[1]);
  return new Pw(e, 1, i, c, 0, void 0, void 0, n);
}
function Iw(i, t, e, s) {
  const r = document.createElement("canvas");
  r.width = s[0], r.height = s[0];
  const n = fa([
    b.toDegrees(e.longitude),
    b.toDegrees(e.latitude)
  ]), a = Lw(t, n, r.getContext("2d"), s);
  return i.forEach((o) => {
    o.getStyleFunction()(o, 1).forEach((d) => {
      a.drawFeature(o, d);
    });
  }), r;
}
class Tw {
  constructor(t) {
    h(this, "tileProvider");
    h(this, "_tilingScheme");
    h(this, "_tileSize");
    h(this, "_errorEvent", new qo());
    h(this, "headers");
    h(this, "emptyCanvas");
    h(this, "minLevel", 0);
    h(this, "maxLevel", 26);
    h(this, "_reload");
    this.tileProvider = t.tileProvider, this._tilingScheme = this.tileProvider.tilingScheme, this._tileSize = t.tileSize, this._errorEvent = new qo(), this.emptyCanvas = document.createElement("canvas"), this.emptyCanvas.width = this.tileWidth, this.emptyCanvas.height = this.tileHeight, this.headers = t.headers;
  }
  // eslint-disable-next-line class-methods-use-this
  get _ready() {
    return !0;
  }
  // eslint-disable-next-line class-methods-use-this
  get ready() {
    return !0;
  }
  get rectangle() {
    return this._tilingScheme.rectangle;
  }
  get tileWidth() {
    return this._tileSize[0];
  }
  get tileHeight() {
    return this._tileSize[1];
  }
  get maximumLevel() {
    return this.maxLevel;
  }
  get minimumLevel() {
    return this.minLevel;
  }
  get tilingScheme() {
    return this._tilingScheme;
  }
  // eslint-disable-next-line class-methods-use-this
  get tileDiscardPolicy() {
  }
  get errorEvent() {
    return this._errorEvent;
  }
  // eslint-disable-next-line class-methods-use-this
  get credit() {
  }
  // eslint-disable-next-line class-methods-use-this
  get proxy() {
  }
  // eslint-disable-next-line class-methods-use-this
  get hasAlphaChannel() {
    return !0;
  }
  /**
   * Requests the image for a given tile.  This function should
   * not be called before  returns true.
   *
   * @param  x The tile X coordinate.
   * @param  y The tile Y coordinate.
   * @param  level The tile level.
   * @returns  A promise for the image that will resolve when the image is available, or
   *          undefined if there are too many active requests to the server, and the request
   *          should be retried later.  The resolved image may be either an
   *          Image or a Canvas DOM object.
   */
  async requestImage(t, e, s) {
    const r = await this.tileProvider.getFeaturesForTile(t, e, s, this.headers);
    if (r.length === 0)
      return this.emptyCanvas;
    const n = this.tileProvider.tilingScheme.tileXYToRectangle(t, e, s), a = Ul(n), o = Et.center(n);
    return Iw(r, a, o, this._tileSize);
  }
}
class Aw extends er {
  constructor(e, s) {
    const r = {
      ...s,
      tilingSchema: it.MERCATOR,
      opacity: 1
    };
    super(e, r);
    h(this, "tileProvider");
    h(this, "tileSize");
    h(this, "_reloadTimeout");
    h(this, "imageryProvider");
    this.tileProvider = s.tileProvider, this.tileSize = s.tileSize;
  }
  static get className() {
    return "VectorRasterTileCesiumImpl";
  }
  getCesiumLayer() {
    this.imageryProvider = new Tw({
      tileProvider: this.tileProvider,
      tileSize: this.tileSize,
      headers: this.headers
    });
    const e = {
      alpha: this.opacity,
      splitDirection: this.splitDirection,
      minimumTerrainLevel: this.minLevel,
      maximumTerrainLevel: this.maxLevel
    };
    if (this.extent && this.extent.isValid()) {
      const s = this.extent.getCoordinatesInProjection(de);
      e.rectangle = Et.fromDegrees(s[0], s[1], s[2], s[3]);
    }
    return Promise.resolve(new vs(
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      this.imageryProvider,
      e
    ));
  }
  /**
   * reloads the tiles
   */
  _reloadTiles() {
    window.clearTimeout(this._reloadTimeout), this.imageryProvider && this.imageryProvider._reload && (this._reloadTimeout = window.setTimeout(() => {
      var e, s;
      (s = (e = this.imageryProvider) == null ? void 0 : e._reload) == null || s.call(e), this._reloadTimeout = void 0;
    }));
  }
  /**
   * rerenders the specified tiles
   * rendering happens async
   */
  updateTiles(e) {
    e.length > 0 && this._reloadTiles();
  }
  // eslint-disable-next-line no-unused-vars
  updateStyle(e, s) {
    this._reloadTiles();
  }
}
class Dw extends er {
  constructor(e, s) {
    super(e, s);
    h(this, "parameters");
    h(this, "highResolution");
    h(this, "tileSize");
    this.parameters = s.parameters, this.highResolution = s.highResolution, this.tileSize = s.tileSize;
  }
  static get className() {
    return "WmsCesiumImpl";
  }
  getCesiumLayer() {
    const e = { ...this.parameters };
    this.highResolution && (e.width = String(this.tileSize[0] * 2), e.height = String(this.tileSize[1] * 2));
    const s = {
      url: Ii(this.url, this.headers),
      layers: e.LAYERS,
      minimumLevel: this.minLevel,
      maximumLevel: this.maxLevel,
      parameters: e,
      tileWidth: this.tileSize[0],
      tileHeight: this.tileSize[1]
    };
    if (this.extent && this.extent.isValid()) {
      const a = this.extent.getCoordinatesInProjection(de);
      a && (s.rectangle = Et.fromDegrees(a[0], a[1], a[2], a[3]));
    }
    this.tilingSchema === "mercator" && (s.tilingScheme = new yl());
    const r = new pg(s), n = this.getCesiumLayerOptions();
    return Promise.resolve(new vs(r, n));
  }
}
class Nw extends er {
  constructor(e, s) {
    super(e, s);
    h(this, "layer");
    h(this, "style");
    h(this, "format");
    h(this, "tileMatrixSetID");
    h(this, "tileSize");
    h(this, "numberOfLevelZeroTilesX");
    h(this, "numberOfLevelZeroTilesY");
    h(this, "matrixIds");
    this.layer = s.layer, this.style = s.style, this.format = s.format, this.tileMatrixSetID = s.tileMatrixSetID, this.tileSize = s.tileSize, this.numberOfLevelZeroTilesX = s.numberOfLevelZeroTilesX, this.numberOfLevelZeroTilesY = s.numberOfLevelZeroTilesY, this.matrixIds = s.matrixIds;
  }
  static get className() {
    return "WmtsCesiumImpl";
  }
  getCesiumLayer() {
    const e = this.url, s = e.indexOf("{Layer}") !== -1 ? e.replace("{Layer}", this.layer) : e, r = this.extent.getCoordinatesInProjection(de), n = {
      url: Ii(s, this.headers),
      layer: this.layer,
      style: this.style,
      format: this.format,
      tileMatrixSetID: this.tileMatrixSetID,
      maximumLevel: this.maxLevel,
      rectangle: Et.fromDegrees(r[0], r[1], r[2], r[3]),
      tileWidth: this.tileSize[0],
      tileHeight: this.tileSize[1]
    };
    n.tilingScheme = bd({
      tilingSchema: this.tilingSchema,
      numberOfLevelZeroTilesX: this.numberOfLevelZeroTilesX,
      numberOfLevelZeroTilesY: this.numberOfLevelZeroTilesY
    }), n.tileMatrixLabels = this.matrixIds;
    const a = new yg(n), o = this.getCesiumLayerOptions();
    return Promise.resolve(new vs(a, o));
  }
}
function hs() {
  const i = navigator.userAgent || navigator.vendor || window.opera;
  return /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(i) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw-(n|u)|c55\/|capi|ccwa|cdm-|cell|chtm|cldc|cmd-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc-s|devi|dica|dmob|do(c|p)o|ds(12|-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(-|_)|g1 u|g560|gene|gf-5|g-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd-(m|p|t)|hei-|hi(pt|ta)|hp( i|ip)|hs-c|ht(c(-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i-(20|go|ma)|i230|iac( |-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|-[a-w])|libw|lynx|m1-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|-([1-8]|c))|phil|pire|pl(ay|uc)|pn-2|po(ck|rt|se)|prox|psio|pt-g|qa-a|qc(07|12|21|32|60|-[2-7]|i-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h-|oo|p-)|sdk\/|se(c(-|0|1)|47|mc|nd|ri)|sgh-|shar|sie(-|m)|sk-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h-|v-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl-|tdg-|tel(i|m)|tim-|t-mo|to(pl|sh)|ts(70|m-|m3|m5)|tx-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas-|your|zeto|zte-/i.test(i.substring(0, 4));
}
class di extends Li {
  constructor(e) {
    super(e);
    h(this, "highlightStyle");
    h(this, "screenSpaceError");
    h(this, "screenSpaceErrorMobile");
    h(this, "tilesetOptions");
    h(this, "_modelMatrix");
    h(this, "_offset");
    h(this, "_supportedMaps", [B.className]);
    h(this, "_customShader");
    this._supportedMaps = [B.className];
    const s = di.getDefaultOptions();
    this.highlightStyle = null, e.highlightStyle && (this.highlightStyle = e.highlightStyle instanceof ge ? e.highlightStyle : new ge(e.highlightStyle)), this.screenSpaceError = ne(e.screenSpaceError, s.screenSpaceError), this.screenSpaceErrorMobile = ne(e.screenSpaceErrorMobile, s.screenSpaceErrorMobile);
    const r = e.tilesetOptions || s.tilesetOptions;
    this.tilesetOptions = {
      maximumScreenSpaceError: hs() ? this.screenSpaceErrorMobile : this.screenSpaceError,
      ...r
    }, this._modelMatrix = void 0, this._offset = e.offset || s.offset;
  }
  static get className() {
    return "CesiumTilesetLayer";
  }
  static getDefaultOptions() {
    return {
      ...Li.getDefaultOptions(),
      highlightStyle: void 0,
      screenSpaceError: 16,
      screenSpaceErrorMobile: 32,
      tilesetOptions: {},
      offset: void 0
    };
  }
  /**
   * A model matrix to apply to each cesium3DTileset created from this layer.
   * This will overwrite any modelMatrix calculated by the offset property.
   */
  get modelMatrix() {
    return this._modelMatrix;
  }
  set modelMatrix(e) {
    S(e, ie(G)), this._modelMatrix = e, this.getImplementations().forEach((s) => {
      s.updateModelMatrix(e);
    });
  }
  /**
   * An offset in x, y, z. x and y are in degrees longitude latitude respectively.
   * If a modelMatrix is defined on this layer, setting an offset will not take effect until you
   * set the modelMatrix to undefined.
   */
  get offset() {
    return this._offset;
  }
  set offset(e) {
    S(e, ie([Number])), this._offset = e, this.getImplementations().forEach((s) => {
      s.updateOffset(e);
    });
  }
  get customShader() {
    return this._customShader;
  }
  set customShader(e) {
    this._customShader !== e && (this._customShader = e, this.getImplementations().forEach((s) => {
      s.updateCustomShader(e);
    }));
  }
  getImplementationOptions() {
    return {
      ...super.getImplementationOptions(),
      tilesetOptions: this.tilesetOptions,
      modelMatrix: this.modelMatrix,
      offset: this.offset,
      customShader: this.customShader
    };
  }
  createImplementationsForMap(e) {
    return e instanceof B ? [
      new ns(e, this.getImplementationOptions())
    ] : [];
  }
  /**
   * Returns the configured Extent of this layer or tries to calculate the extent based on tileset.
   * Returns null of no extent was configured and the layers tileset is not yet loaded or ready.
   */
  getZoomToExtent() {
    const e = super.getZoomToExtent();
    if (e)
      return e;
    const s = this.getImplementations()[0];
    if (s != null && s.cesium3DTileset) {
      const r = Id(s.cesium3DTileset), n = new be({
        projection: W.toJSON(),
        coordinates: r
      });
      if (n.isValid())
        return n;
    }
    return null;
  }
  /**
   * set the maximum screenspace error of this layer
   */
  setMaximumScreenSpaceError(e) {
    this.getImplementations().forEach((s) => {
      s.cesium3DTileset && (s.cesium3DTileset.maximumScreenSpaceError = e);
    });
  }
  toJSON() {
    const e = super.toJSON(), s = di.getDefaultOptions();
    this.highlightStyle && (e.highlightStyle = this.highlightStyle.toJSON()), this.screenSpaceError !== s.screenSpaceError && (e.screenSpaceError = this.screenSpaceError), this.screenSpaceErrorMobile !== s.screenSpaceErrorMobile && (e.screenSpaceErrorMobile = this.screenSpaceErrorMobile);
    const r = { ...this.tilesetOptions }, n = hs() ? this.screenSpaceErrorMobile : this.screenSpaceError;
    return r.maximumScreenSpaceError === n && delete r.maximumScreenSpaceError, Object.keys(r).length > 0 && (e.tilesetOptions = r), Array.isArray(this.offset) && (e.offset = this.offset.slice()), e;
  }
  /**
   * disposes of this layer, removes instances from the current maps and the framework
   */
  destroy() {
    super.destroy();
  }
}
ke.registerClass(di.className, di);
var He;
(function(i) {
  i[i.LOADING = 0] = "LOADING", i[i.PROCESSING = 1] = "PROCESSING", i[i.READY = 2] = "READY", i[i.FAILED = 3] = "FAILED";
})(He || (He = {}));
var _s;
(function(i) {
  i[i.VECTOR = 0] = "VECTOR", i[i.CHILD = 1] = "CHILD", i[i.NO_DATA = 2] = "NO_DATA", i[i.DEBUG = 3] = "DEBUG";
})(_s || (_s = {}));
function Wl(i, t) {
  const e = t.tileXYToRectangle(i.x, i.y, i.level);
  return [
    b.toDegrees(e.west),
    b.toDegrees(e.south),
    b.toDegrees(e.east),
    b.toDegrees(e.north)
  ];
}
function Rw(i, t) {
  const e = Wl(i, t), s = z.wgs84ToMercator([e[0], e[1]]), r = z.wgs84ToMercator([e[2], e[3]]);
  return [s[0], s[1], r[0], r[1]];
}
function Xa(i, t) {
  var s;
  const e = ((s = t.getScene()) == null ? void 0 : s.getHeight(Et.center(i.rectangle), Y.CLAMP_TO_GROUND)) ?? 0;
  return new _g({
    rectangle: i.rectangle,
    maximumHeight: e,
    minimumHeight: e
  });
}
function Fw(i, t, e) {
  const s = /* @__PURE__ */ new Set();
  for (let n = i; n <= t; n++) {
    const a = e.getBaseLevel(n);
    if (a != null) {
      const o = a < i ? i : a;
      s.add(o);
    }
  }
  if (s.size === 0)
    throw new Error("No base levels for this tile data set");
  const r = [...s].at(-1);
  return {
    dataLevels: s,
    dataRange: [i, r > i ? r : i]
  };
}
function ll(i) {
  return `${i.level}/${i.x}/${i.y}`;
}
class Gw {
  constructor(t, e) {
    h(this, "state", He.LOADING);
    h(this, "type", _s.CHILD);
    h(this, "tileBoundingRegion");
    h(this, "_tile");
    this.tileBoundingRegion = Xa(t, e), this.state = He.READY, this._tile = t;
  }
  get show() {
    var t, e;
    return ((e = (t = this._tile.parent) == null ? void 0 : t.data) == null ? void 0 : e.show) ?? !1;
  }
  // eslint-disable-next-line class-methods-use-this,@typescript-eslint/no-empty-function
  set show(t) {
  }
}
let Lo;
function kw() {
  return Lo || (Lo = new Gt({})), Lo;
}
class zw {
  constructor(t, e) {
    h(this, "state", He.LOADING);
    h(this, "type", _s.DEBUG);
    h(this, "tileBoundingRegion");
    h(this, "_tile");
    h(this, "_vectorContext");
    h(this, "_rootCollection", new $t());
    h(this, "_extentFeature");
    h(this, "_map");
    h(this, "_tileProvider");
    h(this, "_style");
    h(this, "_layerPrimitiveCollection");
    this._tile = t, this._map = e.map, this._tileProvider = e.tileProvider, this._style = e.style, this._layerPrimitiveCollection = e.primitiveCollection, this._vectorContext = new zl(this._map, this._rootCollection, we.NONE), this._rootCollection[J] = e.name, this._rootCollection.show = !1, this._layerPrimitiveCollection.add(this._rootCollection), this.tileBoundingRegion = Xa(t, this._map), this._load().catch(() => {
      this.state = He.FAILED;
    });
  }
  async _load() {
    this.state = He.LOADING;
    const t = this._map.getScene();
    this.state = He.PROCESSING;
    const e = Wl(this._tile, this._tileProvider.tilingScheme), s = new Fe({
      geometry: new Ve(z.wgs84ToMercator(cs(e))),
      olcs_altitudeMode: "relativeToGround",
      olcs_heightAboveGround: 5
    });
    s.setStyle(new K({
      text: new on({
        text: `${this._tile.level}/${this._tile.x}/${this._tile.y}`
      })
    })), this._extentFeature = new Fe({
      geometry: kc(e).transform(de.proj, W.proj)
    }), this._extentFeature[pe] = !0;
    const r = [this._extentFeature, s];
    await Promise.all(r.map((n) => this._vectorContext.addFeature(n, n.getStyle() ?? this._style, kw(), t))), this.state = He.READY;
  }
  get show() {
    return this._rootCollection.show;
  }
  set show(t) {
    this._rootCollection.show = t;
  }
  freeResources() {
    he("VcsDebugTile").log(`freeing resources: ${ll(this._tile)}`), this.destroy();
  }
  destroy() {
    this._vectorContext.destroy(), this._layerPrimitiveCollection.remove(this._rootCollection), this._tile.data = void 0;
  }
}
class Hw {
  constructor(t, e) {
    h(this, "state", He.LOADING);
    h(this, "type", _s.NO_DATA);
    h(this, "tileBoundingRegion");
    this.tileBoundingRegion = Xa(t, e), this.state = He.READY;
  }
  // eslint-disable-next-line class-methods-use-this
  get show() {
    return !1;
  }
  // eslint-disable-next-line class-methods-use-this,@typescript-eslint/no-empty-function
  set show(t) {
  }
}
class Bw {
  constructor(t, e) {
    h(this, "state", He.LOADING);
    h(this, "type", _s.VECTOR);
    h(this, "tileBoundingRegion");
    h(this, "_tile");
    h(this, "_vectorContext");
    h(this, "_rootCollection", new $t());
    h(this, "_featureListeners", []);
    h(this, "_map");
    h(this, "_tileProvider");
    h(this, "_style");
    h(this, "_vectorProperties");
    h(this, "_layerPrimitiveCollection");
    h(this, "_isDestroyed");
    this._tile = t, this._map = e.map, this._tileProvider = e.tileProvider, this._style = e.style, this._vectorProperties = e.vectorProperties, this._layerPrimitiveCollection = e.primitiveCollection, this._vectorContext = new zl(e.map, this._rootCollection, e.splitDirection), this._rootCollection[J] = e.name, this._rootCollection.show = !1, e.primitiveCollection.add(this._rootCollection), this.tileBoundingRegion = Xa(t, e.map), this._load().catch(() => {
      this.state = He.FAILED;
    }), this._isDestroyed = !1;
  }
  async _load() {
    this.state = He.LOADING;
    const t = this._map.getScene(), e = await this._tileProvider.getFeaturesForTile(this._tile.x, this._tile.y, this._tile.level);
    if (this._isDestroyed)
      return;
    const s = Rw(this._tile, this._tileProvider.tilingScheme);
    this.state = He.PROCESSING, await Promise.all(e.map(async (r) => {
      var a;
      if (this._isDestroyed)
        return;
      const n = (a = r.getGeometry()) == null ? void 0 : a.getExtent();
      n && Qn(s, cs(n)) && (this._featureListeners.push(r.on("change", () => {
        this._vectorContext.addFeature(r, this._style, this._vectorProperties, t).catch(() => {
          he("VcsVectorTile").error("failed to add changed feature");
        });
      })), await this._vectorContext.addFeature(r, this._style, this._vectorProperties, t));
    })), !this._isDestroyed && (this.state = He.READY);
  }
  get show() {
    return this._rootCollection.show;
  }
  set show(t) {
    this._rootCollection.show = t;
  }
  freeResources() {
    this.destroy();
  }
  destroy() {
    le(this._featureListeners), this._isDestroyed = !0, this._vectorContext.destroy(), this._layerPrimitiveCollection.remove(this._rootCollection), this._tile.data = void 0;
  }
}
const Vw = new _();
class jw {
  constructor(t, e, s) {
    h(this, "quadtree");
    h(this, "tilingScheme");
    h(this, "errorEvent", new qo());
    h(this, "_destroyed", !1);
    h(this, "_levelZeroMaximumError");
    h(this, "_tileOptions");
    h(this, "_showingTiles", /* @__PURE__ */ new Set());
    h(this, "_dataLevels");
    h(this, "_dataRange");
    h(this, "_extentWgs84");
    h(this, "_debug", !1);
    this._tileOptions = {
      map: t,
      primitiveCollection: e,
      style: s.style.style,
      name: s.name,
      tileProvider: s.tileProvider,
      vectorProperties: s.vectorProperties,
      splitDirection: s.splitDirection
    }, this._debug = ce(s.debug, !1), this.tilingScheme = s.tileProvider.tilingScheme, this._levelZeroMaximumError = vg.computeDefaultLevelZeroMaximumGeometricError(this.tilingScheme);
    const { dataLevels: r, dataRange: n } = Fw(s.minLevel, s.maxLevel, s.tileProvider);
    this._dataLevels = r, this._dataRange = n;
    const a = s.extent;
    a != null && a.isValid() && (this._extentWgs84 = a == null ? void 0 : a.getCoordinatesInProjection(de));
  }
  // eslint-disable-next-line class-methods-use-this
  get className() {
    return "VcsQuadtreeTileProvider";
  }
  _withinDataRange(t) {
    if (t.level >= this._dataRange[0] && t.level <= this._dataRange[1]) {
      if (this._extentWgs84) {
        const e = Wl(t, this.tilingScheme);
        return Hc(e, this._extentWgs84);
      }
      return !0;
    }
    return !1;
  }
  _initializeTile(t) {
    t.state === Ln.START && (t.data || (this._withinDataRange(t) ? this._dataLevels.has(t.level) ? t.data = this._debug ? new zw(t, this._tileOptions) : new Bw(t, this._tileOptions) : t.data = new Gw(t, this._tileOptions.map) : t.data = new Hw(t, this._tileOptions.map)), t.state = Ln.LOADING);
  }
  updateStyle(t) {
    this._tileOptions.style = t.style;
  }
  updateSplitDirection(t) {
    this._tileOptions.splitDirection = t;
  }
  update(t) {
    var e, s, r;
    (e = this.quadtree) == null || e.beginFrame(t), (s = this.quadtree) == null || s.render(t), (r = this.quadtree) == null || r.endFrame(t);
  }
  endUpdate(t) {
    var e;
    (e = this.quadtree) == null || e.forEachLoadedTile((s) => {
      s.data && (s.data.show = this._showingTiles.has(ll(s)));
    }), this._showingTiles.clear();
  }
  getLevelMaximumGeometricError(t) {
    return this._levelZeroMaximumError / (1 << t);
  }
  loadTile(t, e) {
    var s, r;
    this._initializeTile(e), ((s = e.data) == null ? void 0 : s.state) === He.READY ? (e.renderable = !0, e.state = Ln.DONE) : ((r = e.data) == null ? void 0 : r.state) === He.FAILED && (e.state = Ln.FAILED);
  }
  computeTileLoadPriority(t, e) {
    const s = t.data;
    if (s === void 0)
      return 0;
    const r = s.tileBoundingRegion.boundingVolume;
    if (r === void 0)
      return 0;
    const n = e.camera.positionWC, a = e.camera.directionWC, o = _.subtract(r.center, n, Vw), l = _.magnitude(o);
    return l < b.EPSILON5 ? 0 : (_.divideByScalar(o, l, o), (1 - _.dot(o, a)) * // eslint-disable-next-line no-underscore-dangle
    (t._distance ?? this.computeDistanceToTile(t, e)));
  }
  computeTileVisibility(t, e) {
    var a;
    const s = this.computeDistanceToTile(t, e);
    if (t._distance = s, e.fog && b.fog(s, e.fog.density) >= 1)
      return sr.NONE;
    let r = sr.NONE;
    const n = (a = t.data) == null ? void 0 : a.tileBoundingRegion.boundingVolume;
    if (n) {
      const o = e.cullingVolume.computeVisibility(n);
      o === $n.OUTSIDE ? r = sr.NONE : o === $n.INTERSECTING ? r = sr.PARTIAL : o === $n.INSIDE && (r = sr.FULL);
    }
    return r;
  }
  // eslint-disable-next-line class-methods-use-this
  showTileThisFrame(t) {
    var s;
    let e = t;
    for (; ((s = e == null ? void 0 : e.data) == null ? void 0 : s.type) === _s.CHILD; )
      e = e.parent;
    e != null && e.data && this._showingTiles.add(ll(e));
  }
  computeDistanceToTile(t, e) {
    var s;
    return this._initializeTile(t), ((s = t.data) == null ? void 0 : s.tileBoundingRegion.distanceToCamera(e)) ?? 9999999999;
  }
  canRefine(t) {
    return t.level < this._dataRange[1];
  }
  isDestroyed() {
    return this._destroyed;
  }
  // eslint-disable-next-line class-methods-use-this
  cancelReprojections() {
  }
  // eslint-disable-next-line class-methods-use-this
  initialize(t) {
  }
  // eslint-disable-next-line class-methods-use-this
  beginUpdate(t) {
  }
  // eslint-disable-next-line class-methods-use-this
  updateForPick(t) {
  }
  destroy() {
    this._destroyed = !0, this._showingTiles.clear();
  }
}
class xa extends st {
  constructor() {
    super(...arguments);
    /**
     * The entities of this layer. Use the `addEntity` API to add Enitities to ensure interoperability with vcm interfaces
     */
    h(this, "entities", new Sg());
    h(this, "clock");
    /**
     * The feature visibility of this layer. NOTE: Entities cannot be highlighted at this moment.
     */
    h(this, "featureVisibility", new $a());
    h(this, "_supportedMaps", [B.className]);
    h(this, "_featureVisibilityListeners", []);
  }
  static get className() {
    return "DataSourceLayer";
  }
  setGlobalHider(e) {
    super.setGlobalHider(e), this._setUpFeatureVisibility();
  }
  /**
   * Sets up listeners for featureVisibility and global hider
   */
  _setUpFeatureVisibility() {
    this._featureVisibilityListeners.forEach((e) => {
      e();
    }), this._featureVisibilityListeners = [
      this.featureVisibility.changed.addEventListener(({ action: e, ids: s }) => {
        e === fe.HIDE && s.forEach((r) => {
          const n = this.entities.getById(r);
          n && this.featureVisibility.addHiddenFeature(r, n);
        });
      }),
      this.entities.collectionChanged.addEventListener((e, s) => {
        s.forEach((r) => {
          this.featureVisibility.hiddenObjects[r.id] && this.featureVisibility.addHiddenFeature(r.id, r), this.globalHider && this.globalHider.hiddenObjects[r.id] && this.globalHider.addFeature(r.id, r);
        });
      })
    ], this.globalHider && this._featureVisibilityListeners.push(this.globalHider.changed.addEventListener(({ action: e, ids: s }) => {
      e === fe.HIDE && s.forEach((r) => {
        const n = this.entities.getById(r);
        n && this.globalHider.addFeature(r, n);
      });
    }));
  }
  initialize() {
    return this.initialized || this._setUpFeatureVisibility(), super.initialize();
  }
  getImplementationOptions() {
    return {
      ...super.getImplementationOptions(),
      entities: this.entities,
      clock: this.clock
    };
  }
  createImplementationsForMap(e) {
    return e instanceof B ? [new Mw(e, this.getImplementationOptions())] : [];
  }
  /**
   * adds an entity
   * @param  options - Cesium Entity options or the entity
   * @param  attributes - a set of properties, typically used for rendering a balloon
   * @param  allowPicking - whether to override the layers allowPicking setting for this entity
   * @returns  the entities id
   */
  addEntity(e, s, r) {
    const n = this.entities.add(e);
    return n[J] = this.name, n.attributes = s, n.allowPicking = r, n.id;
  }
  /**
   * Zooms to an entity with the given id
   */
  flyToEntity(e) {
    this.getImplementations().forEach((s) => {
      s.flyToEntity(e);
    });
  }
  /**
   * Removes an entity from this layer by id
   */
  removeEntityById(e) {
    this.entities.removeById(e);
  }
  destroy() {
    this.entities.removeAll(), this._featureVisibilityListeners.forEach((e) => {
      e();
    }), this._featureVisibilityListeners = [], this.featureVisibility.destroy(), super.destroy();
  }
}
ke.registerClass(xa.className, xa);
class Ea extends xa {
  /**
   * @param  options
   */
  constructor(e) {
    super(e);
    h(this, "_dataSource", new wg());
    h(this, "sourceUri");
    // eslint-disable-next-line class-methods-use-this
    h(this, "_loadedResolve", () => {
    });
    // eslint-disable-next-line class-methods-use-this
    h(this, "_loadedReject", () => {
    });
    /**
     * A Promise resolving with the DataSourceLayer on load
     */
    h(this, "loaded", new Promise((e, s) => {
      this._loadedResolve = e, this._loadedReject = s;
    }));
    h(this, "_initializedPromise");
    this.entities = this.dataSource.entities;
    const s = Ea.getDefaultOptions();
    this.sourceUri = e.sourceUri || s.sourceUri;
  }
  static get className() {
    return "CzmlLayer";
  }
  static getDefaultOptions() {
    return {
      ...xa.getDefaultOptions(),
      sourceUri: void 0
    };
  }
  get dataSource() {
    if (!this._dataSource)
      throw new Error("Accessing destroyed czml layer");
    return this._dataSource;
  }
  set dataSource(e) {
    this._dataSource = e;
  }
  initialize() {
    return this._initializedPromise || (this._initializedPromise = this._loadData().then(() => super.initialize()).then(() => {
      this._loadedResolve();
    }).catch((e) => {
      this._loadedReject(e);
    })), this._initializedPromise;
  }
  async _loadData() {
    await this.dataSource.load(Ii(this.url, this.headers), this.sourceUri ? { sourceUri: this.sourceUri } : void 0), this.entities.values.forEach((e) => {
      e[J] = this.name;
    }), this.clock = this.dataSource.clock;
  }
  async reload() {
    this.entities.removeAll(), await this._loadData(), await this.forceRedraw();
  }
  toJSON() {
    const e = super.toJSON();
    return this.sourceUri && (e.sourceUri = this.sourceUri), e;
  }
  destroy() {
    super.destroy(), this._dataSource && (this._dataSource._entityCluster.destroy(), this._dataSource._entityCluster = null, this._dataSource._entityCollection = null, this._dataSource._changed = null, this._dataSource._error = null, this._dataSource._loading = null), this._dataSource = null;
  }
}
ke.registerClass(Ea.className, Ea);
function $w(i, t, e) {
  const s = [];
  return i.forEach((r) => {
    const n = Xr(r, {
      writeStyle: !0
    });
    s.push({
      action: "add",
      feature: n,
      original: r,
      success(a) {
        r.setId(a), r[Bt] = "dynamic";
      }
    });
  }), t.forEach((r) => {
    const n = Xr(r, {
      writeStyle: !0
    });
    n._id = r.getId(), s.push({
      action: "edit",
      original: r,
      feature: n,
      success() {
        r[Bt] === "static" && (r[Bt] = "edited");
      }
    });
  }), e.forEach((r) => {
    s.push({
      original: r,
      action: "remove",
      feature: { _id: r.getId() },
      success() {
      }
    });
  }), s;
}
class qw extends Ut {
  constructor(e) {
    super({});
    h(this, "_layer");
    h(this, "_changesListeners", {
      addfeature: null,
      changefeature: null,
      removefeature: null
    });
    h(this, "_addedFeatures", /* @__PURE__ */ new Set());
    h(this, "_editedFeatures", /* @__PURE__ */ new Set());
    h(this, "_removedFeatures", /* @__PURE__ */ new Set());
    h(this, "_convertedFeatures", /* @__PURE__ */ new Set());
    h(this, "changed", new L());
    this._layer = e;
  }
  static get className() {
    return "FeatureStoreLayerChanges";
  }
  get layer() {
    if (!this._layer)
      throw new Error("Trying to access destroyed feature store changes");
    return this._layer;
  }
  /**
   * Whether changes are being tracked or not
   */
  get active() {
    return Object.values(this._changesListeners).some((e) => e !== null);
  }
  /**
   * starts tracking changes on the layer
   * starts tracking changes on the feature store layer
   */
  track() {
    this._changesListeners.addfeature === null && (this._changesListeners.addfeature = this.layer.source.on("addfeature", this._featureAdded.bind(this))), this._changesListeners.changefeature === null && (this._changesListeners.changefeature = this.layer.source.on("changefeature", this._featureChanged.bind(this))), this._changesListeners.removefeature === null && (this._changesListeners.removefeature = this.layer.source.on("removefeature", this._featureRemoved.bind(this)));
  }
  getChanges() {
    return {
      add: [...this._addedFeatures],
      edit: [...this._editedFeatures],
      remove: [...this._removedFeatures]
    };
  }
  hasChanges() {
    return this._addedFeatures.size !== 0 || this._editedFeatures.size !== 0 || this._removedFeatures.size !== 0;
  }
  /**
   * commits the changes to the provided url. url should contain accessTokens and point to a featureStore layers bulk operation endpoint
   */
  async commitChanges(e) {
    const s = $w(this._addedFeatures, this._editedFeatures, this._removedFeatures);
    if (s.length > 0) {
      const r = await e(s.map((a) => ({ action: a.action, feature: a.feature }))), n = r.failedActions.map(({ index: a, error: o }) => {
        const l = s[a];
        return this.getLogger().log(`failed action ${l.action}: ${o}`), s[a] = null, this._resetFeature(l.original);
      });
      s.forEach((a) => {
        var o;
        a && (a.action === "add" ? a.success((o = r.insertedIds.shift()) == null ? void 0 : o._id) : a.success());
      }), await Promise.all(n);
    } else {
      try {
        await Promise.all([...this._convertedFeatures].map(async (r) => {
          await this._resetFeature(r);
        }));
      } catch (r) {
        this.getLogger().error(String(r));
      }
      this._resetValues();
    }
  }
  /**
   * resets all changes since the last commit or the beginning of tracking
   */
  async reset() {
    const e = [];
    return this._addedFeatures.forEach((s) => {
      e.push(this._resetFeature(s));
    }), this._editedFeatures.forEach((s) => {
      e.push(this._resetFeature(s));
    }), this._removedFeatures.forEach((s) => {
      e.push(this._resetFeature(s));
    }), this._convertedFeatures.forEach((s) => {
      e.push(this._resetFeature(s));
    }), Promise.all(e).then(() => {
      this._resetValues();
    }).catch((s) => {
      this.getLogger().error(String(s)), this._resetValues();
    });
  }
  _resetFeature(e) {
    const s = e.getId(), r = [s];
    return e[Bt] ? e[Bt] === "static" ? (this.layer.resetStaticFeature(s), Promise.resolve()) : this.layer.injectedFetchDynamicFeatureFunc(s).then((n) => {
      const { features: a } = Hi(n);
      this.layer.removeFeaturesById(r), this.layer.addFeatures(a);
    }).catch((n) => {
      this.getLogger().error("failed to reset feature, giving up", String(n));
    }) : (this.layer.removeFeaturesById(r), Promise.resolve());
  }
  _resetValues() {
    this._addedFeatures.clear(), this._editedFeatures.clear(), this._removedFeatures.clear(), this._convertedFeatures.clear();
  }
  /**
   * stops tracking changes on the feature store layer
   */
  unTrack() {
    le(Object.values(this._changesListeners).filter((e) => e)), this._changesListeners.addfeature = null, this._changesListeners.changefeature = null, this._changesListeners.removefeature = null, this._resetValues();
  }
  /**
   * pauses the tracking of the given event, but does not reset features
   * @param  event - one of: addfeature, changefeature or removefeature
   */
  pauseTracking(e) {
    this._changesListeners[e] && (le(this._changesListeners[e]), this._changesListeners[e] = null);
  }
  _featureAdded(e) {
    const { feature: s } = e;
    s && (s[Bt] ? s[Bt] === "static" && (this._convertedFeatures.add(s), this.changed.raiseEvent()) : (this._addedFeatures.add(s), this.changed.raiseEvent()));
  }
  _featureChanged(e) {
    const { feature: s } = e;
    s && s[Bt] && (this._convertedFeatures.delete(s), this._editedFeatures.add(s), this.changed.raiseEvent());
  }
  _featureRemoved(e) {
    const { feature: s } = e;
    s && (s[Bt] ? (this._removedFeatures.add(s), this._editedFeatures.delete(s), this._convertedFeatures.delete(s), this.changed.raiseEvent()) : this._addedFeatures.delete(s));
  }
  /**
   * tracks the change of removing a static feature
   */
  removeFeature(e) {
    S(e, ue), this._featureRemoved({ feature: e });
  }
  /**
   * adds an addition to the tracker. prefer use of .track
   */
  addFeature(e) {
    S(e, ue), this._featureAdded({ feature: e });
  }
  /**
   * adds an edit to the tracker. prefer use of .track
   */
  editFeature(e) {
    S(e, ue), this._featureChanged({ feature: e });
  }
  destroy() {
    this.unTrack(), this._layer = void 0, this.changed.destroy(), super.destroy();
  }
}
class Uw extends $a {
  constructor(e) {
    super();
    h(this, "_changeTracker");
    this._changeTracker = e;
  }
  highlight(e) {
    const s = this._changeTracker.active;
    s && this._changeTracker.pauseTracking("changefeature"), super.highlight(e), s && this._changeTracker.track();
  }
  unHighlight(e) {
    const s = this._changeTracker.active;
    s && this._changeTracker.pauseTracking("changefeature"), super.unHighlight(e), s && this._changeTracker.track();
  }
  hideObjects(e) {
    const s = this._changeTracker.active;
    s && this._changeTracker.pauseTracking("changefeature"), super.hideObjects(e), s && this._changeTracker.track();
  }
  showObjects(e) {
    const s = this._changeTracker.active;
    s && this._changeTracker.pauseTracking("changefeature"), super.showObjects(e), s && this._changeTracker.track();
  }
}
const Zr = Symbol("isTiledFeature");
class Wi extends ct {
  constructor(e) {
    const s = Wi.getDefaultOptions();
    super({
      projection: s.projection,
      ...e
    });
    /**
     * Feature Store layers have feature UUIDs by design
     */
    h(this, "hasFeatureUUID", !0);
    h(this, "layerId");
    h(this, "staticRepresentation");
    h(this, "hiddenStaticFeatureIds");
    h(this, "changeTracker");
    h(this, "vcsMeta");
    h(this, "screenSpaceErrorMobile");
    h(this, "screenSpaceError");
    h(this, "featureVisibility");
    h(this, "_removeVectorPropertiesChangeHandler");
    /**
     * Synchronize featureVisibilities, while maintaining static features hidden.
     */
    h(this, "_featureVisibilitySyncListeners");
    /**
     * a function to retrieve a single feature from the server
     */
    // eslint-disable-next-line class-methods-use-this
    h(this, "injectedFetchDynamicFeatureFunc", () => {
      throw new Error("Missing get dynamic feature");
    });
    h(this, "_staticFeatureVisibility", new $a());
    h(this, "_setEditing", null);
    h(this, "_twoDimLoaded", null);
    h(this, "_twoDimStyleChanged", null);
    h(this, "_twoDimStaticSource", new Tr());
    this._supportedMaps = [
      B.className,
      Pe.className,
      Ae.className
    ], this.layerId = e.id, this.staticRepresentation = e.staticRepresentation || s.staticRepresentation || {}, this.hiddenStaticFeatureIds = new Set(e.hiddenStaticFeatureIds || s.hiddenStaticFeatureIds), this.changeTracker = new qw(this);
    const { vcsMeta: r } = s;
    if (e.vcsMeta && Object.assign(r, e.vcsMeta), this.vcsMeta = r, this.setVcsMeta(this.vcsMeta), this.screenSpaceErrorMobile = this.vcsMeta.screenSpaceError, this.screenSpaceError = this.vcsMeta.screenSpaceError, this._removeVectorPropertiesChangeHandler = this.vectorProperties.propertyChanged.addEventListener(() => {
      this.changeTracker.changed.raiseEvent();
    }), this.injectedFetchDynamicFeatureFunc = e.injectedFetchDynamicFeatureFunc ?? this.injectedFetchDynamicFeatureFunc, this.featureVisibility = e.featureVisibility ?? new Uw(this.changeTracker), this._featureVisibilitySyncListeners = [
      iv(this.featureVisibility, this._staticFeatureVisibility),
      this._staticFeatureVisibility.changed.addEventListener(({ action: n }) => {
        n === fe.SHOW && this._staticFeatureVisibility.hideObjects([
          ...this.hiddenStaticFeatureIds
        ]);
      })
    ], e.features) {
      const n = {
        type: "FeatureCollection",
        features: e.features,
        vcsMeta: e.vcsMeta
      }, { style: a, features: o } = Hi(n, {
        targetProjection: W,
        dynamicStyle: !0
      });
      a && (this._defaultStyle = a, this.setStyle(a)), this.addFeatures(o);
    }
  }
  static get className() {
    return "FeatureStoreLayer";
  }
  static getDefaultOptions() {
    return {
      id: "",
      type: "FeatureStoreLayer",
      featureType: "simple",
      features: [],
      ...ct.getDefaultOptions(),
      featureVisibility: void 0,
      projection: W.toJSON(),
      staticRepresentation: {},
      hiddenStaticFeatureIds: [],
      vcsMeta: {
        version: xi,
        screenSpaceError: 4,
        altitudeMode: "clampToGround"
      }
    };
  }
  initialize() {
    return this.initialized ? super.initialize() : super.initialize().then(() => {
      this._staticFeatureVisibility.hideObjects([
        ...this.hiddenStaticFeatureIds
      ]);
    });
  }
  _loadTwoDim() {
    if (!this.staticRepresentation.twoDim)
      return Promise.resolve();
    const { twoDim: e } = this.staticRepresentation;
    return this._twoDimLoaded || (this._twoDimLoaded = (async () => {
      const s = await ms(e, {
        headers: this.headers
      }), { features: r } = Hi(s, {
        targetProjection: W,
        dynamicStyle: !0
      }), n = this.style instanceof tt;
      r.forEach((a) => {
        a[J] = this.name, a[Zr] = !0, n && a[yt] && a.setStyle(), this._setEditing && this._setEditing.featureType != null && (a[this._setEditing.symbol] = this._setEditing.featureType);
      }), this._twoDimStaticSource.addFeatures(r);
    })()), this._twoDimLoaded;
  }
  _getTwoDimStaticImplOptions() {
    return {
      ...super.getImplementationOptions(),
      source: this._twoDimStaticSource,
      featureVisibility: this._staticFeatureVisibility
    };
  }
  createImplementationsForMap(e) {
    const s = super.createImplementationsForMap(e);
    return e instanceof B && this.staticRepresentation && this.staticRepresentation.threeDim ? s.push(new ns(e, {
      url: this.staticRepresentation.threeDim,
      tilesetOptions: {
        maximumScreenSpaceError: hs() ? this.screenSpaceErrorMobile : this.screenSpaceError,
        url: this.staticRepresentation.threeDim
      },
      tilesetProperties: [
        {
          key: Zr,
          value: !0
        }
      ],
      name: this.name,
      style: this.style,
      featureVisibility: this._staticFeatureVisibility,
      globalHider: this.globalHider,
      splitDirection: we.NONE,
      headers: this.headers
    })) : this.staticRepresentation && this.staticRepresentation.twoDim && (this._loadTwoDim(), e instanceof Pe ? s.push(new ju(e, this._getTwoDimStaticImplOptions())) : e instanceof Ae && s.push(new wd(e, this._getTwoDimStaticImplOptions()))), s;
  }
  reload() {
    return this._twoDimLoaded = null, this._twoDimStaticSource.clear(), super.reload();
  }
  async activate() {
    await super.activate(), this.active && this._setEditing && this.setEditing(this._setEditing.symbol, this._setEditing.featureType);
  }
  _trackStyleChanges() {
    if (super._trackStyleChanges(), this.staticRepresentation.twoDim) {
      this._twoDimStyleChanged && (this._twoDimStyleChanged(), this._twoDimStyleChanged = null);
      const e = this.style instanceof tt;
      this._twoDimStyleChanged = this.style.styleChanged.addEventListener(() => {
        this._twoDimStaticSource.getFeatures().forEach((s) => {
          (e || !s[yt]) && s.changed();
        });
      });
    }
  }
  setStyle(e, s) {
    const r = this.changeTracker.active;
    r && this.changeTracker.pauseTracking("changefeature"), super.setStyle(e, s);
    const n = this.style instanceof tt;
    this._twoDimStaticSource.getFeatures().forEach((a) => {
      if (a[yt]) {
        let o;
        n ? (o = !0, a.setStyle(void 0)) : a.getStyle() !== a[yt].style && (o = !0, a.setStyle(a[yt].style)), o && Reflect.has(a, Mi) && Al(a);
      }
    }), r && (this.changeTracker.track(), this.changeTracker.changed.raiseEvent());
  }
  setEditing(e, s) {
    this.getImplementations().forEach((r) => {
      r instanceof ns && (r.initialized ? (s != null ? r.cesium3DTileset[e] = s : delete r.cesium3DTileset[e], this._setEditing = null) : this._setEditing = { symbol: e, featureType: s });
    }), this.staticRepresentation.twoDim && (this._twoDimLoaded ? this._twoDimLoaded.then(() => {
      this._twoDimStaticSource.getFeatures().forEach((r) => {
        s != null ? r[e] = s : delete r[e];
      });
    }).catch((r) => {
      this.getLogger().error(`failed to set two dims editing: ${String(r)}`);
    }) : this._setEditing = { symbol: e, featureType: s });
  }
  getZoomToExtent() {
    if (this.extent && this.extent.isValid())
      return this.extent;
    const e = super.getZoomToExtent(), s = e ? e.getCoordinatesInProjection(W) : zs();
    if (this.staticRepresentation.threeDim) {
      const n = this.getImplementations().find((a) => a instanceof ns && a.cesium3DTileset);
      if (n != null && n.cesium3DTileset) {
        const a = Id(n.cesium3DTileset);
        Ar(s, a);
      }
    }
    this.staticRepresentation.twoDim && this._twoDimLoaded && Ar(s, this._twoDimStaticSource.getExtent());
    const r = new be({
      projection: W.toJSON(),
      coordinates: s
    });
    return r.isValid() ? r : null;
  }
  /**
   * set the maximum screen space error of this layer
   */
  setMaximumScreenSpaceError(e) {
    hs() ? this.screenSpaceErrorMobile = e : this.screenSpaceError = e, this.getImplementations().forEach((s) => {
      s instanceof ns && s.cesium3DTileset && (s.cesium3DTileset.maximumScreenSpaceError = e);
    });
  }
  /**
   * switch an array of static features to dynamic features
   * This is done by hiding the static features and adding their dynamic counterparts to the FeatureStoreLayer layer
   * @param  [featureId] input static feature ID
   */
  switchStaticFeatureToDynamic(e) {
    return this.hiddenStaticFeatureIds.has(e) ? Promise.resolve(this.getFeatureById(e)) : this.injectedFetchDynamicFeatureFunc ? this.injectedFetchDynamicFeatureFunc(e).then((s) => {
      const { features: r } = Hi(s, {
        targetProjection: W,
        defaultStyle: this.defaultStyle instanceof ge ? this.defaultStyle : gs
      });
      return this._staticFeatureVisibility.hideObjects([e]), this.hiddenStaticFeatureIds.add(e), this.addFeatures(r), r[0];
    }).catch((s) => {
      this.getLogger().error(s.message);
    }) : Promise.reject(new Error("no injected fetching function"));
  }
  /**
   * removes a static feature from featureStore layer
   * @param  featureId
   */
  removeStaticFeature(e) {
    this._staticFeatureVisibility.hideObjects([e]), this.hiddenStaticFeatureIds.add(e);
    const s = new ue();
    s.setId(e), s[Bt] = "static", this.changeTracker.removeFeature(s);
  }
  /**
   * Resets a feature which used to be static but is now dynamic. called from featureStoreChanges API.
   * @param  featureId
   */
  resetStaticFeature(e) {
    if (this.hiddenStaticFeatureIds.has(e)) {
      const s = [e];
      this.removeFeaturesById(s), this.hiddenStaticFeatureIds.delete(e), this.featureVisibility.hiddenObjects[e] || this._staticFeatureVisibility.showObjects(s);
    }
  }
  toJSON() {
    const e = super.toJSON(), s = Wi.getDefaultOptions();
    delete e.projection;
    const r = this.vectorProperties.getVcsMeta({
      ...Gt.getDefaultOptions(),
      ...s.vcsMeta
    });
    return Object.keys(r).length > 0 && (e.vcsMeta = { ...r, version: xi }), this.vcsMeta.screenSpaceError !== s.vcsMeta.screenSpaceError && (e.vcsMeta = e.vcsMeta || { version: xi }, e.vcsMeta.screenSpaceError = this.vcsMeta.screenSpaceError), Object.keys(this.staticRepresentation).length > 0 && (e.staticRepresentation = { ...this.staticRepresentation }), this.hiddenStaticFeatureIds.size > 0 && (e.hiddenStaticFeatureIds = [...this.hiddenStaticFeatureIds]), e;
  }
  destroy() {
    this.removeAllFeatures(), this._twoDimStaticSource.clear(), this._twoDimStyleChanged && (this._twoDimStyleChanged(), this._twoDimStyleChanged = null), this._featureVisibilitySyncListeners.forEach((e) => {
      e();
    }), this._featureVisibilitySyncListeners = [], this._staticFeatureVisibility.destroy(), this.changeTracker.destroy(), this._removeVectorPropertiesChangeHandler && this._removeVectorPropertiesChangeHandler(), super.destroy();
  }
}
ke.registerClass(Wi.className, Wi);
const Io = Symbol("featureFromOptions");
class Jr extends ct {
  constructor(e) {
    const s = Jr.getDefaultOptions();
    super({
      projection: s.projection,
      ...e
    });
    h(this, "_dataFetchedPromise", null);
    h(this, "_featuresToLoad");
    this._featuresToLoad = e.features || s.features;
  }
  static get className() {
    return "GeoJSONLayer";
  }
  static getDefaultOptions() {
    return {
      ...ct.getDefaultOptions(),
      projection: de.toJSON(),
      features: void 0
    };
  }
  async initialize() {
    return this.initialized || await this.fetchData(), super.initialize();
  }
  async reload() {
    if (this._dataFetchedPromise) {
      const e = this.getFeatures().filter((s) => s[Io]);
      this.removeAllFeatures(), this.source.addFeatures(e), this._dataFetchedPromise = null, await this.fetchData();
    }
    return super.reload();
  }
  /**
   * Fetches the data for the layer. If data is already fetched returns a resolved Promise
   */
  fetchData() {
    if (this._dataFetchedPromise)
      return this._dataFetchedPromise;
    if (Array.isArray(this._featuresToLoad) && (this._parseGeojsonData({
      type: "FeatureCollection",
      features: this._featuresToLoad
    }), this.getFeatures().forEach((e) => {
      e[Io] = !0;
    }), this._featuresToLoad = void 0), this.url) {
      const e = qt(this.url, this.headers);
      this._dataFetchedPromise = ms(this.url, e).then((s) => this._parseGeojsonData(s)).catch((s) => (this.getLogger().warning(`Could not send request for loading layer content (${String(s)})`), Promise.reject(s)));
    } else
      this._dataFetchedPromise = Promise.resolve();
    return this._dataFetchedPromise;
  }
  _parseGeojsonData(e) {
    const s = Hi(e, {
      dataProjection: this.projection,
      dynamicStyle: !0
    });
    if (this.addFeatures(s.features), s.style && this.setStyle(s.style), s.vcsMeta) {
      const r = { ...s.vcsMeta, ...this.vectorProperties.getVcsMeta() };
      this.setVcsMeta(r);
    }
  }
  toJSON() {
    const e = super.toJSON(), s = Jr.getDefaultOptions(), r = new z(s.projection);
    if (this.projection.equals(r) ? delete e.projection : e.projection = this.projection.toJSON(), Array.isArray(this._featuresToLoad))
      e.features = this._featuresToLoad.slice();
    else {
      const n = this.getFeatures().filter((a) => a[Io]);
      n.length > 0 && (e.features = n.map((a) => Xr(a, { writeStyle: !0, writeId: !0 })));
    }
    return e;
  }
  destroy() {
    super.destroy(), this._featuresToLoad = [];
  }
}
ke.registerClass(Jr.className, Jr);
class Sn extends qa {
  constructor(e, s) {
    super(e, s);
    h(this, "minLevel");
    h(this, "maxLevel");
    h(this, "minRenderingLevel");
    h(this, "maxRenderingLevel");
    h(this, "tilingSchema");
    h(this, "extent");
    h(this, "opacity");
    this.minLevel = s.minLevel, this.maxLevel = s.maxLevel, this.minRenderingLevel = s.minRenderingLevel, this.maxRenderingLevel = s.maxRenderingLevel, this.tilingSchema = s.tilingSchema, this.extent = s.extent, this.opacity = s.opacity;
  }
  static get className() {
    return "RasterLayerOpenlayersImpl";
  }
  updateOpacity(e) {
    this.opacity = e, this.initialized && this.olLayer.setOpacity(this.opacity);
  }
}
class Ww extends Sn {
  static get className() {
    return "OpenStreetMapOpenlayersImpl";
  }
  getOLLayer() {
    return new Ws({
      opacity: this.opacity,
      source: new Cf({
        maxZoom: this.maxLevel
      }),
      minZoom: this.minRenderingLevel,
      maxZoom: this.maxRenderingLevel
    });
  }
}
class Kr extends st {
  constructor(e) {
    super(e);
    h(this, "_splitDirection");
    h(this, "_opacity");
    /**
     * raised if the split direction changes, is passed the split direction as its only argument
     */
    h(this, "splitDirectionChanged", new L());
    /**
     * The maximum level to load.
     * Changes requires calling layer.redraw() to take effect.
     */
    h(this, "maxLevel");
    /**
     * defines the visible level in the rendered map, maps to Openlayers `minZoom` and Cesium `minimiumTerrainLevel`.
     * Changes requires calling layer.redraw() to take effect.
     */
    h(this, "minRenderingLevel");
    /**
     * defines the visible level in the rendered map, maps to Openlayers `minZoom` and Cesium `minimiumTerrainLevel`.
     * Changes requires calling layer.redraw() to take effect.
     */
    h(this, "maxRenderingLevel");
    /**
     * can be used to forward options to the cesium ImageryLayer
     * @see https://cesium.com/learn/cesiumjs/ref-doc/ImageryLayer.html#.ConstructorOptions
     * Changes requires calling layer.redraw() to take effect.
     */
    h(this, "imageryLayerOptions");
    h(this, "_supportedMaps", [B.className, Pe.className]);
    const s = Kr.getDefaultOptions();
    this._splitDirection = we.NONE, e.splitDirection && (this._splitDirection = e.splitDirection === "left" ? we.LEFT : we.RIGHT), this._opacity = ga(e.opacity, s.opacity, 0, 1), this.maxLevel = ne(e.maxLevel, s.maxLevel), this.minRenderingLevel = ne(e.minRenderingLevel, s.minRenderingLevel), this.maxRenderingLevel = ne(e.maxRenderingLevel, s.maxRenderingLevel), this.imageryLayerOptions = structuredClone(e.imageryLayerOptions);
  }
  static get className() {
    return "OpenStreetMapLayer";
  }
  static getDefaultOptions() {
    return {
      ...st.getDefaultOptions(),
      splitDirection: void 0,
      opacity: 1,
      maxLevel: 19,
      minRenderingLevel: void 0,
      maxRenderingLevel: void 0
    };
  }
  get splitDirection() {
    return this._splitDirection;
  }
  set splitDirection(e) {
    e !== this._splitDirection && (this._splitDirection = e, this.getImplementations().forEach((s) => {
      s.updateSplitDirection(this._splitDirection);
    }), this.splitDirectionChanged.raiseEvent(this._splitDirection));
  }
  /**
   * The opacity between 0 (fully transparent) and 1 (fully opaque)
   */
  get opacity() {
    return this._opacity;
  }
  set opacity(e) {
    const s = ga(e, this._opacity, 0, 1);
    this._opacity !== s && (this._opacity = s, this.getImplementations().forEach((r) => {
      r.updateOpacity(s);
    }));
  }
  getImplementationOptions() {
    return {
      ...super.getImplementationOptions(),
      opacity: this.opacity,
      splitDirection: this.splitDirection,
      minLevel: 0,
      maxLevel: this.maxLevel,
      minRenderingLevel: this.minRenderingLevel,
      maxRenderingLevel: this.maxRenderingLevel,
      tilingSchema: it.GEOGRAPHIC,
      imageryLayerOptions: this.imageryLayerOptions
    };
  }
  createImplementationsForMap(e) {
    return e instanceof Pe ? [
      new Ww(e, this.getImplementationOptions())
    ] : e instanceof B ? [
      new xw(e, this.getImplementationOptions())
    ] : [];
  }
  toJSON() {
    const e = super.toJSON(), s = Kr.getDefaultOptions();
    return this._splitDirection !== we.NONE && (e.splitDirection = this._splitDirection === we.RIGHT ? "right" : "left"), this.opacity !== s.opacity && (e.opacity = this.opacity), this.maxLevel !== s.maxLevel && (e.maxLevel = this.maxLevel), this.minRenderingLevel !== s.minRenderingLevel && (e.minRenderingLevel = this.minRenderingLevel), this.maxRenderingLevel !== s.maxRenderingLevel && (e.maxRenderingLevel = this.maxRenderingLevel), this._splitDirection !== we.NONE && (e.splitDirection = this._splitDirection === we.RIGHT ? "right" : "left"), this.imageryLayerOptions !== s.imageryLayerOptions && (e.imageryLayerOptions = structuredClone(this.imageryLayerOptions)), e;
  }
  destroy() {
    this.splitDirectionChanged.destroy(), super.destroy();
  }
}
ke.registerClass(Kr.className, Kr);
class Yw extends Sn {
  constructor(e, s) {
    super(e, s);
    h(this, "credit");
    this.credit = s.credit;
  }
  static get className() {
    return "SingleImageOpenlayersImpl";
  }
  /**
   * returns the ol Layer
   */
  getOLLayer() {
    const e = {
      attributions: this.credit,
      url: this.url,
      projection: "EPSG:4326",
      imageExtent: this.extent.getCoordinatesInProjection(de)
    };
    return fi.contains(e.url) ? e.crossOrigin = "use-credentials" : gi(this.url) || (e.crossOrigin = "anonymous"), this.headers && (e.imageLoadFunction = (s, r) => {
      const n = qt(r, this.headers);
      Vl(r, n).then((a) => {
        const o = s.getImage();
        o.src = a, o.onload = () => {
          URL.revokeObjectURL(a);
        };
      }).catch(() => {
        s.handleImageError_();
      });
    }), new Bc({
      source: new Mf(e),
      opacity: this.opacity,
      minZoom: this.minRenderingLevel,
      maxZoom: this.maxRenderingLevel
    });
  }
}
class W1 extends qa {
  static get className() {
    return "TileDebugOpenlayersImpl";
  }
  // eslint-disable-next-line class-methods-use-this
  getOLLayer() {
    return new Ws({
      source: new xf()
    });
  }
  // eslint-disable-next-line class-methods-use-this,no-unused-vars
  updateStyle(t, e) {
  }
  // eslint-disable-next-line class-methods-use-this,no-unused-vars
  updateTiles(t) {
  }
}
class Xw extends Sn {
  /**
   * @param  map
   * @param  options
   */
  constructor(e, s) {
    super(e, s);
    h(this, "format");
    h(this, "tileSize");
    this.format = s.format, this.tileSize = s.tileSize;
  }
  static get className() {
    return "TmsOpenlayersImpl";
  }
  getOLLayer() {
    const e = {
      tileUrlFunction: (r) => {
        const n = this.url.replace(/\/$/, ""), a = (1 << r[0]) - r[2] - 1;
        return `${n}/${r[0]}/${r[1]}/${a}.${this.format}`;
      },
      tileSize: this.tileSize,
      minZoom: this.minLevel,
      maxZoom: this.maxLevel,
      wrapX: !1
    };
    fi.contains(this.url) ? e.crossOrigin = "use-credentials" : gi(this.url) || (e.crossOrigin = "anonymous"), this.tilingSchema === it.GEOGRAPHIC && (e.projection = "EPSG:4326"), this.headers && (e.tileLoadFunction = Ya(this.headers));
    const s = {
      source: new Ef(e),
      opacity: this.opacity,
      minZoom: this.minRenderingLevel,
      maxZoom: this.maxRenderingLevel
    };
    return this.extent && this.extent.isValid() && (s.extent = this.extent.getCoordinatesInProjection(W)), new Ws(s);
  }
}
class Zw extends qa {
  constructor(e, s) {
    super(e, s);
    h(this, "tileProvider");
    h(this, "source");
    h(this, "tileSize");
    h(this, "minLevel");
    h(this, "maxLevel");
    h(this, "extent");
    h(this, "declutter");
    this.tileProvider = s.tileProvider, this.tileSize = s.tileSize, this.minLevel = s.minLevel, this.maxLevel = s.maxLevel, this.extent = s.extent, this.declutter = s.declutter;
  }
  static get className() {
    return "VectorTileOpenlayersImpl";
  }
  getOLLayer() {
    this.source = new Of({
      minZoom: 0,
      maxZoom: 26,
      tileSize: this.tileSize,
      tileLoadFunction: (a) => {
        this.tileProvider.getFeaturesForTile(a.tileCoord[1], a.tileCoord[2], a.tileCoord[0], this.headers).then((o) => {
          o.length > 0 ? a.setFeatures(o) : (a.setFeatures([]), a.setState(Rc.EMPTY));
        }).catch((o) => {
          this.getLogger().error(o.message);
        });
      },
      // url needs to be set for the tileLoadFunction to work.
      url: "/{z}/{x}/{y}"
    });
    const e = this.extent && this.extent.isValid() ? this.extent.getCoordinatesInProjection(W) : void 0, s = this.minLevel ? this.minLevel : void 0, r = this.maxLevel ? this.maxLevel + 1 : void 0;
    return new bf({
      visible: !1,
      source: this.source,
      renderBuffer: 200,
      renderMode: "hybrid",
      declutter: this.declutter,
      extent: e,
      minZoom: s,
      maxZoom: r
    });
  }
  /**
   * refreshes the openlayers Layer, which will redraw the scene, seems to magically work
   */
  updateTiles(e) {
    var s;
    e.length > 0 && ((s = this.olLayer) == null || s.changed());
  }
  // eslint-disable-next-line no-unused-vars
  updateStyle(e, s) {
    var r;
    this.initialized && ((r = this.olLayer) == null || r.changed());
  }
  setVisibility(e) {
    this.initialized && this.olLayer.setVisible(e);
  }
  destroy() {
    this.source && (this.source.clear(), this.source = null), this.tileProvider = null, super.destroy();
  }
}
class Jw extends Sn {
  constructor(e, s) {
    super(e, s);
    h(this, "parameters");
    h(this, "version");
    h(this, "tileSize");
    h(this, "singleImage2d");
    this.parameters = s.parameters, this.version = s.version, this.tileSize = s.tileSize, this.singleImage2d = s.singleImage2d;
  }
  static get className() {
    return "WmsOpenlayersImpl";
  }
  getOLLayer() {
    return this.singleImage2d ? new Bc({
      extent: this.extent.getCoordinatesInProjection(W),
      visible: !1,
      source: gw({
        url: this.url,
        parameters: this.parameters,
        tilingSchema: this.tilingSchema,
        version: this.version,
        headers: this.headers
      }),
      opacity: this.opacity,
      minZoom: this.minRenderingLevel,
      maxZoom: this.maxRenderingLevel
    }) : new Ws({
      visible: !1,
      source: Ld({
        url: this.url,
        parameters: this.parameters,
        version: this.version,
        extent: this.extent,
        tileSize: this.tileSize,
        minLevel: this.minLevel,
        maxLevel: this.maxLevel,
        tilingSchema: this.tilingSchema,
        headers: this.headers
      }),
      opacity: this.opacity,
      minZoom: this.minRenderingLevel,
      maxZoom: this.maxRenderingLevel
    });
  }
}
class Kw extends Sn {
  constructor(e, s) {
    super(e, s);
    h(this, "layer");
    h(this, "style");
    h(this, "format");
    h(this, "tileMatrixSetID");
    h(this, "tileSize");
    h(this, "numberOfLevelZeroTilesX");
    h(this, "numberOfLevelZeroTilesY");
    h(this, "matrixIds");
    h(this, "openlayersOptions");
    this.layer = s.layer, this.style = s.style, this.format = s.format, this.tileMatrixSetID = s.tileMatrixSetID, this.tileSize = s.tileSize, this.numberOfLevelZeroTilesX = s.numberOfLevelZeroTilesX, this.numberOfLevelZeroTilesY = s.numberOfLevelZeroTilesY, this.matrixIds = s.matrixIds, this.openlayersOptions = s.openlayersOptions;
  }
  static get className() {
    return "WmtsOpenlayersImpl";
  }
  getOLLayer() {
    const e = this.tilingSchema === it.GEOGRAPHIC ? de : W, s = e.proj.getExtent();
    let r = ko(s) / this.tileSize[0];
    this.numberOfLevelZeroTilesX > 1 && (r /= this.numberOfLevelZeroTilesX), this.tilingSchema === it.GEOGRAPHIC && (r = ko(s) / (this.tileSize[0] * 2));
    const n = this.maxLevel + 1, a = new Array(n).fill(void 0).map((f, g) => r / 2 ** g), o = this.extent.getCoordinatesInProjection(e), l = {
      origin: Ga(s),
      extent: o,
      resolutions: a,
      matrixIds: this.matrixIds,
      tileSize: this.tileSize
    };
    if (this.numberOfLevelZeroTilesX > 1 || this.numberOfLevelZeroTilesY > 1) {
      const f = [];
      let g = this.numberOfLevelZeroTilesX, m = this.numberOfLevelZeroTilesY;
      for (let p = 0; p <= n; p++)
        f.push([g, m]), g *= 2, m *= 2;
      l.sizes = f;
    }
    const c = new Pf(l), d = this.url.indexOf("{") >= 0 ? "REST" : "KVP", u = {
      tileGrid: c,
      requestEncoding: d,
      layer: this.layer,
      style: this.style,
      format: this.format,
      matrixSet: this.tileMatrixSetID,
      url: this.url
    };
    return fi.contains(this.url) ? u.crossOrigin = "use-credentials" : gi(this.url) || (u.crossOrigin = "anonymous"), this.tilingSchema === it.GEOGRAPHIC && (u.projection = "EPSG:4326"), this.headers && (u.tileLoadFunction = Ya(this.headers)), Object.assign(u, this.openlayersOptions), new Ws({
      opacity: this.opacity,
      minZoom: this.minRenderingLevel,
      maxZoom: this.maxRenderingLevel,
      source: new Lf(u)
    });
  }
}
class Qr extends di {
  constructor(e) {
    super(e);
    /**
     * The default point size to fall back on, if no point size is given. Uses Cesium default of 1 if null.
     */
    h(this, "defaultPointSize");
    h(this, "_pointSize");
    h(this, "_supportedMaps", [B.className]);
    const s = Qr.getDefaultOptions();
    this.defaultPointSize = e.pointSize != null ? e.pointSize : s.pointSize, this._pointSize = this.defaultPointSize;
  }
  static get className() {
    return "PointCloudLayer";
  }
  static getDefaultOptions() {
    return {
      ...di.getDefaultOptions(),
      pointSize: void 0
    };
  }
  getStyleOrDefaultStyle(e, s) {
    return super.getStyleOrDefaultStyle(e, s || Bu);
  }
  get pointSize() {
    return this._pointSize;
  }
  set pointSize(e) {
    S(e, ie(je(Number, String))), this._pointSize = e, this.style.pointSize = e == null ? void 0 : e.toString();
  }
  async initialize() {
    await super.initialize(), this.pointSize = this._pointSize;
  }
  createImplementationsForMap(e) {
    return e instanceof B ? [
      new ns(e, this.getImplementationOptions())
    ] : [];
  }
  /**
   * Clears the style of this layer resets the point size to the defaultPointSize
   */
  clearStyle() {
    super.clearStyle(), this.pointSize = this.defaultPointSize;
  }
  /**
   * Sets a new declarative style. Cannot set a VectorLayer style on PointCloudLayer layers.
   */
  setStyle(e, s) {
    e instanceof ge ? this.getLogger().warning("trying to apply vector style to point cloud layer.") : super.setStyle(e, s);
  }
  toJSON() {
    const e = super.toJSON(), s = Qr.getDefaultOptions();
    return this.defaultPointSize !== s.pointSize && (e.pointSize = this.defaultPointSize), e;
  }
}
ke.registerClass(Qr.className, Qr);
class Oa extends Dt {
  constructor(e) {
    super(e);
    h(this, "credit");
    const s = Oa.getDefaultOptions();
    this.credit = e.credit || s.credit, this.extent.isValid() || (this.getLogger().warning(`layer ${this.name} was constructed with an invalid extent, defaulting to global extent`), this.extent = new be({
      projection: de.toJSON(),
      coordinates: [-180, -90, 180, 90]
    })), this._supportedMaps = [B.className, Pe.className];
  }
  static get className() {
    return "SingleImageLayer";
  }
  static getDefaultOptions() {
    return {
      ...Dt.getDefaultOptions(),
      credit: void 0
    };
  }
  getImplementationOptions() {
    return {
      ...super.getImplementationOptions(),
      credit: this.credit
    };
  }
  createImplementationsForMap(e) {
    return e instanceof B ? [new Ew(e, this.getImplementationOptions())] : e instanceof Pe ? [
      new Yw(e, this.getImplementationOptions())
    ] : [];
  }
  /**
   * sets the image extent
   * @param  extent
   */
  setExtent(e) {
    if (S(e, be), !e.isValid())
      throw new Error("Cannot set invalid extent");
    this.extent = e, this.forceRedraw();
  }
  toJSON() {
    const e = super.toJSON();
    return delete e.tilingSchema, this.credit && (e.credit = this.credit), e;
  }
}
ke.registerClass(Oa.className, Oa);
class en extends st {
  constructor(e) {
    super(e);
    h(this, "_supportedMaps", [B.className]);
    h(this, "requestVertexNormals");
    h(this, "requestWaterMask");
    const s = en.getDefaultOptions();
    this.requestVertexNormals = ce(e.requestVertexNormals, s.requestVertexNormals), this.requestWaterMask = ce(e.requestWaterMask, s.requestWaterMask);
  }
  static get className() {
    return "TerrainLayer";
  }
  static getDefaultOptions() {
    return {
      ...st.getDefaultOptions(),
      requestVertexNormals: !0,
      requestWaterMask: !1
    };
  }
  getImplementationOptions() {
    return {
      ...super.getImplementationOptions(),
      requestVertexNormals: this.requestVertexNormals,
      requestWaterMask: this.requestWaterMask
    };
  }
  createImplementationsForMap(e) {
    return e instanceof B ? [new Ow(e, this.getImplementationOptions())] : [];
  }
  /**
   * getHeight for coordinates
   * @param  coords - the height is added to the coordinates in place
   */
  async getHeightForWGS84Coordinates(e) {
    const s = await Ur(this.url, {
      requestVertexNormals: this.requestVertexNormals,
      requestWaterMask: this.requestWaterMask
    }, this.headers);
    return Qs(s, e, void 0, e);
  }
  toJSON() {
    const e = super.toJSON(), s = en.getDefaultOptions();
    return this.requestVertexNormals !== s.requestVertexNormals && (e.requestVertexNormals = this.requestVertexNormals), this.requestWaterMask !== s.requestWaterMask && (e.requestWaterMask = this.requestWaterMask), e;
  }
}
ke.registerClass(en.className, en);
function Qw(i, t) {
  return new Promise((e) => {
    var n;
    let s;
    const r = ((n = i.cesium3DTileset) == null ? void 0 : n.allTilesLoaded.addEventListener(() => {
      s && clearTimeout(s), r(), e();
    })) ?? (() => {
    });
    t != null && (s = setTimeout(() => {
      r(), e();
    }, t));
  });
}
async function Y1(i, t) {
  const e = i.getImplementations().filter((s) => s instanceof ns);
  !i.active || e.every((s) => {
    var r;
    return (r = s.cesium3DTileset) == null ? void 0 : r.tilesLoaded;
  }) || await Promise.all(e.map((s) => Qw(s, t)));
}
function X1(i, t) {
  return i.tilesLoaded ? Promise.resolve() : new Promise((e) => {
    let s;
    const r = i.tileLoadProgressEvent.addEventListener((n) => {
      n < 1 && (s && clearTimeout(s), r(), e());
    });
    t != null && (s = setTimeout(() => {
      r(), e();
    }, t));
  });
}
function Td(i, t, e, s, r, n = "en") {
  let a = i;
  if (r) {
    const o = Et.southwest(r), l = Et.northeast(r), c = b.toDegrees(o.longitude), d = b.toDegrees(o.latitude), u = b.toDegrees(l.longitude), f = b.toDegrees(l.latitude);
    a = a.replace(/\{minx\}/, String(c)).replace(/\{miny\}/, String(d)).replace(/\{maxx\}/, String(u)).replace(/\{maxy\}/, String(f));
  }
  return a = a.replace(/\{x\}/, String(t)).replace(/\{y\}/, String(e)).replace(/\{z\}/, String(s)).replace(/\{locale\}/, n), a;
}
class ba extends ut {
  constructor(e) {
    const s = ba.getDefaultOptions();
    super(e);
    h(this, "url");
    this.url = e.url || s.url;
  }
  static get className() {
    return "URLTemplateTileProvider";
  }
  static getDefaultOptions() {
    return {
      ...ut.getDefaultOptions(),
      url: ""
    };
  }
  get locale() {
    return super.locale;
  }
  /**
   * sets the locale and clears the Cache if the URL is a locale aware Object.
   */
  set locale(e) {
    this.locale !== e && (super.locale = e, this.url.includes("{locale}") && this.clearCache());
  }
  async loader(e, s, r, n) {
    const a = this.tilingScheme.tileXYToRectangle(e, s, r), o = Td(this.url, e, s, r, a, this.locale), l = qt(this.url, n), c = await ms(o, l), { features: d } = Hi(c, { dynamicStyle: !0 });
    return d;
  }
  toJSON() {
    const e = super.toJSON();
    return this.url && (e.url = this.url), e;
  }
}
Js.registerClass(ba.className, ba);
class Pa extends ut {
  constructor(e) {
    const s = Pa.getDefaultOptions();
    super(e);
    h(this, "url");
    h(this, "_MVTFormat", new If({ featureClass: ue }));
    this.url = e.url || s.url;
  }
  static get className() {
    return "MVTTileProvider";
  }
  static getDefaultOptions() {
    return {
      ...ut.getDefaultOptions(),
      url: ""
    };
  }
  get locale() {
    return super.locale;
  }
  /**
   * sets the locale and clears the Cache if the URL is a locale aware Object.
   */
  set locale(e) {
    this.locale !== e && (super.locale = e, this.url.includes("{locale}") && this.clearCache());
  }
  async loader(e, s, r, n) {
    const a = this.tilingScheme.tileXYToRectangle(e, s, r), o = Td(this.url, e, s, r, a, this.locale), l = Ul(a), c = cs(l), d = qt(this.url, n), u = await kS(o, d), f = this._MVTFormat.readFeatures(u), g = (l[2] - l[0]) / 4096, m = -((l[3] - l[1]) / 4096);
    return f.forEach((p) => {
      const v = p.getGeometry().getFlatCoordinates(), w = v.length;
      for (let C = 0; C < w; C++)
        C % 2 ? (v[C] = (v[C] - 2048) * m, v[C] += c[1]) : (v[C] = (v[C] - 2048) * g, v[C] += c[0]);
    }), f;
  }
  toJSON() {
    const e = super.toJSON();
    return this.url && (e.url = this.url), e;
  }
}
Js.registerClass(Pa.className, Pa);
class La extends ut {
  constructor(e) {
    const s = La.getDefaultOptions();
    super({ ...e, baseLevels: s.baseLevels });
    h(this, "url");
    this.url = e.url || s.url;
  }
  static get className() {
    return "StaticGeoJSONTileProvider";
  }
  static getDefaultOptions() {
    return {
      ...ut.getDefaultOptions(),
      url: "",
      baseLevels: [0]
    };
  }
  // eslint-disable-next-line no-unused-vars
  async loader(e, s, r, n) {
    const a = qt(this.url, n), o = await ms(this.url, a), { features: l } = Hi(o, { dynamicStyle: !0 });
    return l;
  }
  toJSON() {
    const e = super.toJSON();
    return delete e.baseLevels, this.url && (e.url = this.url), e;
  }
}
Js.registerClass(La.className, La);
class Ad extends ut {
  constructor(e) {
    const s = Ad.getDefaultOptions();
    super({ ...e, baseLevels: [0] });
    h(this, "_features");
    this._features = e.features || s.features;
  }
  static get className() {
    return "StaticFeatureTileProvider";
  }
  static getDefaultOptions() {
    return {
      ...ut.getDefaultOptions(),
      features: []
    };
  }
  // eslint-disable-next-line no-unused-vars
  loader(e, s, r, n) {
    return Promise.resolve(this._features);
  }
  toJSON() {
    const e = super.toJSON();
    return delete e.baseLevels, {
      ...structuredClone(e),
      features: this._features
    };
  }
  destroy() {
    this._features = [], super.destroy();
  }
}
class tn extends Dt {
  constructor(e) {
    const s = tn.getDefaultOptions();
    super({ tilingSchema: s.tilingSchema, ...e });
    h(this, "format");
    h(this, "tileSize");
    this._supportedMaps = [Pe.className, B.className], this.format = e.format || s.format, this.tileSize = Array.isArray(e.tileSize) ? e.tileSize.slice() : s.tileSize;
  }
  static get className() {
    return "TMSLayer";
  }
  static getDefaultOptions() {
    return {
      ...Dt.getDefaultOptions(),
      tilingSchema: it.MERCATOR,
      format: "jpeg",
      tileSize: [256, 256]
    };
  }
  getImplementationOptions() {
    return {
      ...super.getImplementationOptions(),
      format: this.format,
      tileSize: this.tileSize
    };
  }
  createImplementationsForMap(e) {
    return e instanceof Pe ? [new Xw(e, this.getImplementationOptions())] : e instanceof B ? [new bw(e, this.getImplementationOptions())] : [];
  }
  toJSON() {
    var r;
    const e = super.toJSON(), s = tn.getDefaultOptions();
    return this.tilingSchema !== s.tilingSchema ? e.tilingSchema = this.tilingSchema : delete e.tilingSchema, this.format !== s.format && (e.format = this.format), (this.tileSize[0] !== ((r = s == null ? void 0 : s.tileSize) == null ? void 0 : r[0]) || this.tileSize[1] !== s.tileSize[1]) && (e.tileSize = this.tileSize.slice()), e;
  }
}
ke.registerClass(tn.className, tn);
class eC extends es {
  constructor(e, s) {
    super(e, s);
    h(this, "_quadtreeProvider");
    h(this, "_quadtreePrimitive");
    h(this, "_primitiveCollection", new $t());
    this._quadtreeProvider = new jw(e, this._primitiveCollection, s), this._quadtreePrimitive = new Cg({
      tileProvider: this._quadtreeProvider
    }), this._primitiveCollection.add(this._quadtreePrimitive), this._primitiveCollection[J] = this.name, this._primitiveCollection.show = !1;
  }
  static get className() {
    return "VectorTileCesiumImpl";
  }
  updateTiles(e, s) {
    s || this._quadtreePrimitive.invalidateAllTiles();
  }
  async initialize() {
    this.initialized || this.map.addPrimitiveCollection(this._primitiveCollection), await super.initialize();
  }
  async activate() {
    return this._primitiveCollection.show = !0, super.activate();
  }
  deactivate() {
    this._primitiveCollection.show = !1, super.deactivate();
  }
  updateStyle(e, s) {
    this._quadtreeProvider.updateStyle(e), this._quadtreePrimitive.invalidateAllTiles();
  }
  updateSplitDirection(e) {
    this._quadtreeProvider.updateSplitDirection(e), this._quadtreePrimitive.invalidateAllTiles();
  }
  destroy() {
    this.isDestroyed || (this._quadtreeProvider.destroy(), this._quadtreePrimitive.invalidateAllTiles(), this.map.initialized ? this.map.removePrimitiveCollection(this._primitiveCollection) : this._primitiveCollection.destroy()), super.destroy();
  }
}
function cc(i, t, e) {
  const s = e.getId();
  let r = !1;
  i.hiddenObjects[s] ? (e[Ct] = !0, r = !0) : e[Ct] && (delete e[Ct], r = !0), i.highlightedObjects[s] ? (e[Ie] = i.highlightedObjects[s].style, r = !0) : e[Ie] && (delete e[Ie], r = !0), t != null && t.hiddenObjects[s] ? (e[Mt] = !0, r = !0) : e[Mt] && (delete e[Mt], r = !0), r && e.changed();
}
const tC = ["image", "primitive"];
class sn extends Li {
  /**
   * @param  options
   */
  constructor(e) {
    super(e);
    h(this, "highlightStyle");
    h(this, "_tileSize", [256, 256]);
    /**
     * at the moment only used for allowPicking, triggers a reload on change
     */
    h(this, "vectorProperties");
    h(this, "tileProvider");
    h(this, "_maxLevel");
    h(this, "_minLevel");
    h(this, "_declutter");
    h(this, "_featureVisibilityListeners", []);
    // eslint-disable-next-line class-methods-use-this
    h(this, "_tileLoadEventListener", () => {
    });
    // eslint-disable-next-line class-methods-use-this
    h(this, "_vectorPropertiesChangedListener", () => {
    });
    /**
     * zIndex for features with featureStyle // Do we maybe need a global counter ?
     */
    h(this, "_styleZIndex", 0);
    h(this, "_debug", !1);
    h(this, "_renderer");
    this._supportedMaps = [B.className, Pe.className];
    const s = sn.getDefaultOptions();
    this.highlightStyle = void 0, e.highlightStyle && (this.highlightStyle = e.highlightStyle instanceof ge ? e.highlightStyle : new ge(e.highlightStyle)), this.vectorProperties = new Gt({
      allowPicking: this.allowPicking,
      ...e.vectorProperties
    }), this.tileProvider = e.tileProvider instanceof ut ? e.tileProvider : ei(Js, e.tileProvider ?? { type: ut.className }), this.tileProvider && (this.tileProvider.locale = this.locale), this._maxLevel = ne(e.maxLevel, s.maxLevel), this._minLevel = ne(e.minLevel, s.minLevel), this._declutter = ce(e.declutter, s.declutter), this._debug = ce(e.debug, s.debug), this._renderer = G0(e.renderer, tC, s.renderer);
  }
  static get className() {
    return "VectorTileLayer";
  }
  static getDefaultOptions() {
    return {
      ...Li.getDefaultOptions(),
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      tileProvider: void 0,
      highlightStyle: void 0,
      vectorProperties: {},
      minLevel: void 0,
      maxLevel: void 0,
      declutter: !0,
      debug: !1,
      renderer: "image"
    };
  }
  /**
   * returns the currently set locale. Can be used to provide locale specific URLs.
   */
  get locale() {
    return super.locale;
  }
  set locale(e) {
    this.tileProvider && (this.tileProvider.locale = super.locale), super.locale = e;
  }
  async initialize() {
    this.initialized || (this._tileLoadEventListener = this.tileProvider.tileLoadedEvent.addEventListener((e) => this._handleTileLoaded(e)), this._vectorPropertiesChangedListener = this.vectorProperties.propertyChanged.addEventListener(() => {
      this.reload();
    }), this._renderer === "image" && (this.featureProvider = new ol(this.name, {
      // XXX this overwrites
      style: this.style,
      tileProvider: this.tileProvider,
      vectorProperties: this.vectorProperties
    }))), await super.initialize();
  }
  _getNextStyleZIndex() {
    return this._styleZIndex += 1, this._styleZIndex;
  }
  _handleTileLoaded({ rtree: e }) {
    e.all().map((s) => s.value).forEach((s) => {
      const r = s.getStyle();
      r && r instanceof K && r.setZIndex(this._getNextStyleZIndex()), s[J] = this.name, s.getStyleFunction = () => this._featureStyle.bind(this), this.tileProvider.trackFeaturesToTiles && this.globalHider && cc(this.featureVisibility, this.globalHider, s);
    });
  }
  setGlobalHider(e) {
    super.setGlobalHider(e), this._setupFeatureVisibilityHandlers();
  }
  /**
   * Sets up listeners for featureVisibility and global hider
   */
  _setupFeatureVisibilityHandlers() {
    this.tileProvider.trackFeaturesToTiles && (this._featureVisibilityListeners.forEach((e) => {
      e();
    }), this._featureVisibilityListeners = [
      this.featureVisibility.changed.addEventListener(({ action: e, ids: s }) => {
        const r = /* @__PURE__ */ new Set();
        s.forEach((n) => {
          const a = this.tileProvider.featureIdToTileIds.get(n);
          a && a.forEach((o) => {
            const c = this.tileProvider.rtreeCache.get(o).all().find((d) => d.value.getId() === n);
            if (c) {
              const d = c.value;
              r.add(o), e === fe.HIGHLIGHT ? d[Ie] = this.featureVisibility.highlightedObjects[n].style : e === fe.UNHIGHLIGHT ? delete d[Ie] : e === fe.HIDE ? d[Ct] = !0 : e === fe.SHOW && delete d[Ct], d.changed();
            }
          });
        }), this._updateTiles([...r], !0);
      })
    ], this.globalHider && this._featureVisibilityListeners.push(this.globalHider.changed.addEventListener(({ action: e, ids: s }) => {
      const r = /* @__PURE__ */ new Set();
      s.forEach((n) => {
        const a = this.tileProvider.featureIdToTileIds.get(n);
        a && a.forEach((o) => {
          const c = this.tileProvider.rtreeCache.get(o).all().find((d) => d.value.getId() === n);
          if (c) {
            const d = c.value;
            r.add(o), e === fe.HIDE ? d[Mt] = !0 : e === fe.SHOW && delete d[Mt], d.changed();
          }
        });
      }), this._updateTiles([...r], !0);
    })));
  }
  _updateTiles(e, s) {
    this.getImplementations().forEach((r) => {
      r.updateTiles(e, !!s);
    });
  }
  /**
   * rerenders the specified tiles
   * rendering happens async
   */
  updateTiles(e) {
    this._updateTiles(e);
  }
  /**
   * calculates the style the feature has to be rendered
   */
  _featureStyle(e, s) {
    let r;
    return e[Ct] || e[Mt] ? [] : (e[Ie] ? { style: r } = e[Ie] : this.style instanceof tt ? { style: r } = this.style : r = e.getStyle() || this.style.style, wa(r, e, s));
  }
  getImplementationOptions() {
    return {
      ...super.getImplementationOptions(),
      tileProvider: this.tileProvider,
      tileSize: this._tileSize,
      minLevel: this._minLevel,
      maxLevel: this._maxLevel,
      extent: this.extent ?? new be(),
      declutter: this._declutter,
      vectorProperties: this.vectorProperties,
      debug: this._debug
    };
  }
  createImplementationsForMap(e) {
    return e instanceof B ? [
      this._renderer === "image" ? new Aw(e, this.getImplementationOptions()) : new eC(e, this.getImplementationOptions())
    ] : e instanceof Pe ? [
      new Zw(e, this.getImplementationOptions())
    ] : [];
  }
  getStyleOrDefaultStyle(e, s) {
    return super.getStyleOrDefaultStyle(e, s || gs.clone());
  }
  async activate() {
    await super.activate(), this._setupFeatureVisibilityHandlers(), this.tileProvider.trackFeaturesToTiles && this.tileProvider.forEachFeature((e) => {
      cc(this.featureVisibility, this.globalHider, e);
    });
  }
  deactivate() {
    super.deactivate(), this._featureVisibilityListeners.forEach((e) => {
      e();
    });
  }
  destroy() {
    this._featureVisibilityListeners.forEach((e) => {
      e();
    }), super.destroy(), this._tileLoadEventListener(), this.featureProvider && this.featureProvider.destroy(), this.tileProvider && this.tileProvider.destroy(), this._vectorPropertiesChangedListener(), this.vectorProperties && this.vectorProperties.destroy();
  }
  toJSON() {
    const e = super.toJSON(), s = sn.getDefaultOptions();
    this._maxLevel !== s.maxLevel && (e.maxLevel = this._maxLevel), this._minLevel !== s.minLevel && (e.minLevel = this._minLevel);
    const r = this.vectorProperties.getVcsMeta();
    return Object.keys(r).length > 0 && (e.vectorProperties = r), this.tileProvider && (e.tileProvider = this.tileProvider.toJSON()), this._declutter !== s.declutter && (e.declutter = this._declutter), this._renderer !== s.renderer && (e.renderer = this._renderer), e;
  }
}
ke.registerClass(sn.className, sn);
class Ia extends ct {
  constructor(e) {
    var r;
    const s = new z(e.projection).toJSON();
    s.alias = [
      `http://www.opengis.net/gml/srs/epsg.xml#${(r = s.epsg.match(/\d+/)) == null ? void 0 : r[0]}`
    ];
    super({ ...e, projection: s });
    h(this, "featureType");
    h(this, "featureNS");
    h(this, "featurePrefix");
    h(this, "version");
    h(this, "getFeaturesOptions");
    h(this, "wfsFormat");
    h(this, "_dataFetchedPromise");
    this.featureType = Array.isArray(e.featureType) ? e.featureType : [e.featureType], this.featureNS = e.featureNS, this.featurePrefix = e.featurePrefix, this.getFeaturesOptions = e.getFeatureOptions || {}, this.version = e.version, this.wfsFormat = new Ho({
      featureNS: this.featureNS,
      featureType: this.featureType,
      version: this.version
    }), this._dataFetchedPromise = null;
  }
  static get className() {
    return "WFSLayer";
  }
  static getDefaultOptions() {
    return {
      ...ct.getDefaultOptions(),
      featureType: [],
      featureNS: "",
      featurePrefix: "",
      getFeatureOptions: {},
      version: void 0
    };
  }
  async initialize() {
    return this.initialized || await this.fetchData(), super.initialize();
  }
  async reload() {
    return this.wfsFormat = new Ho({
      featureNS: this.featureNS,
      featureType: this.featureType,
      version: this.version
    }), this._dataFetchedPromise && (this.removeAllFeatures(), this._dataFetchedPromise = null, await this.fetchData()), super.reload();
  }
  /**
   * Fetches the data for the layer. If data is already fetched returns a resolved Promise
   */
  fetchData() {
    if (this._dataFetchedPromise)
      return this._dataFetchedPromise;
    if (this.url != null) {
      const e = this.wfsFormat.writeGetFeature({
        featureNS: this.featureNS,
        featurePrefix: this.featurePrefix,
        featureTypes: this.featureType,
        srsName: this.projection.epsg,
        ...this.getFeaturesOptions
      }), s = new XMLSerializer().serializeToString(e), r = qt(this.url, this.headers);
      return r.method = "POST", r.body = s, r.headers = {
        ...r.headers,
        "Content-Type": "application/text+xml"
      }, this._dataFetchedPromise = vn(this.url, r).then((n) => n.text()).then((n) => this._parseWFSData(n)).catch((n) => (this.getLogger().info(`Could not send request for loading layer content (${String(n)})`), Promise.reject(n))), this._dataFetchedPromise;
    }
    return this.getLogger().warning("Could not load WFSLayer layer, no url is set"), Promise.reject(new Error("missing url in WFSLayer layer"));
  }
  _parseWFSData(e) {
    const s = this.wfsFormat.readFeatures(e);
    this.addFeatures(s);
  }
  toJSON() {
    const e = super.toJSON(), s = Ia.getDefaultOptions();
    return e.featureType = this.featureType.slice(), e.featureNS = this.featureNS, e.featurePrefix = this.featurePrefix, Object.keys(this.getFeaturesOptions).length > 0 && (e.getFeatureOptions = this.getFeaturesOptions), this.version !== s.version && (e.version = this.version), e;
  }
}
ke.registerClass(Ia.className, Ia);
class rn extends Dt {
  /**
   * @param  options
   */
  constructor(e) {
    super(e);
    h(this, "version");
    h(this, "parameters");
    h(this, "tileSize");
    h(this, "highResolution");
    h(this, "singleImage2d");
    h(this, "_featureInfoOptions");
    const s = rn.getDefaultOptions();
    if (this.version = e.version || s.version, this.parameters = {}, e.parameters) {
      let r = {};
      typeof e.parameters == "string" ? r = Object.fromEntries(new URLSearchParams(e.parameters)) : e.parameters instanceof Object && (r = e.parameters), Object.keys(r).forEach((n) => {
        this.parameters[n.toUpperCase()] = r[n];
      });
    }
    this.parameters.TRANSPARENT == null && (this.parameters.TRANSPARENT = !1), this.version && (this.parameters.VERSION = this.version), this.parameters.LAYERS = e.layers || s.layers, this.tileSize = e.tileSize || s.tileSize, this.highResolution = ce(e.highResolution, s.highResolution), this._featureInfoOptions = e.featureInfo || s.featureInfo, this._supportedMaps = [B.className, Pe.className], this.singleImage2d = ce(e.singleImage2d, s.singleImage2d);
  }
  static get className() {
    return "WMSLayer";
  }
  static getDefaultOptions() {
    return {
      ...Dt.getDefaultOptions(),
      version: "1.1.1",
      parameters: void 0,
      featureInfo: void 0,
      tileSize: [256, 256],
      highResolution: !1,
      layers: "",
      singleImage2d: !1
    };
  }
  initialize() {
    return this.initialized || this._setFeatureProvider(), super.initialize();
  }
  /**
   * Sets a FeatureProvider if provided with featureInfo options
   */
  _setFeatureProvider() {
    if (this._featureInfoOptions) {
      const e = {
        url: this.url,
        tilingSchema: this.tilingSchema,
        maxLevel: this.maxLevel,
        minLevel: this.minLevel,
        tileSize: this.tileSize,
        extent: this.extent,
        parameters: this.parameters,
        version: this.version,
        ...this._featureInfoOptions
      };
      this.featureProvider = new ys(this.name, e);
    }
  }
  async reload() {
    return this.featureProvider && this._featureInfoOptions && (this.featureProvider.destroy(), this._setFeatureProvider()), super.reload();
  }
  getImplementationOptions() {
    return {
      ...super.getImplementationOptions(),
      version: this.version,
      parameters: this.parameters,
      highResolution: this.highResolution,
      tileSize: this.tileSize,
      singleImage2d: this.singleImage2d
    };
  }
  createImplementationsForMap(e) {
    return e instanceof B ? [new Dw(e, this.getImplementationOptions())] : e instanceof Pe ? [new Jw(e, this.getImplementationOptions())] : [];
  }
  /**
   * Sets the layers to request from the WmsLayer
   * @param  layers - a layer name or an array of layer names
   */
  async setLayers(e) {
    S(e, je(String, [String]));
    const s = Array.isArray(e) ? e : [e];
    this.parameters.LAYERS = s.join(","), await this.forceRedraw();
  }
  /**
   * Returns the currently active layers
   */
  getLayers() {
    return this.parameters.LAYERS ? this.parameters.LAYERS.split(",") : [];
  }
  toJSON() {
    var n, a, o;
    const e = super.toJSON(), s = rn.getDefaultOptions();
    this.parameters.LAYERS && (e.layers = this.parameters.LAYERS), this.version !== s.version && (e.version = this.version);
    const r = { ...this.parameters };
    if (delete r.VERSION, delete r.LAYERS, r.TRANSPARENT === !1 && delete r.TRANSPARENT, Object.keys(r).length > 0 && (e.parameters = r), this.version !== s.version && (e.version = this.version), this.highResolution !== s.highResolution && (e.highResolution = this.highResolution), (this.tileSize[0] !== ((n = s == null ? void 0 : s.tileSize) == null ? void 0 : n[0]) || this.tileSize[1] !== s.tileSize[1]) && (e.tileSize = this.tileSize.slice()), this.singleImage2d !== s.singleImage2d && (e.singleImage2d = this.singleImage2d), this.featureProvider && this.featureProvider instanceof ys) {
      const l = this.featureProvider.toJSON();
      (this.tileSize[0] === ((a = l == null ? void 0 : l.tileSize) == null ? void 0 : a[0]) || this.tileSize[1] === ((o = l == null ? void 0 : l.tileSize) == null ? void 0 : o[1])) && delete l.tileSize, Object.entries(this.parameters).every(([c, d]) => {
        var u;
        return ((u = l == null ? void 0 : l.parameters) == null ? void 0 : u[c]) === d;
      }) && delete l.parameters, l.extent && new be(l.extent).equals(this.extent) && delete l.extent, this.url === l.url && delete l.url, this.tilingSchema === l.tilingSchema && delete l.tilingSchema, this.version === l.version && delete l.version, this.minLevel === l.minLevel && delete l.minLevel, this.maxLevel === l.maxLevel && delete l.maxLevel, e.featureInfo = l;
    } else this._featureInfoOptions && (e.featureInfo = this._featureInfoOptions);
    return e;
  }
}
ke.registerClass(rn.className, rn);
function iC(i, t, e) {
  if (i.length > 0) {
    if (i.length === t + 1)
      return i;
    he("WmtsCesiumImpl").log("matrixIds must have the same length as maxLevel");
  }
  return new Array(t + 1).fill(void 0).map((s, r) => `${e}${r}`);
}
class nn extends Dt {
  constructor(e) {
    const s = nn.getDefaultOptions();
    super({ tilingSchema: s.tilingSchema, ...e });
    h(this, "numberOfLevelZeroTilesX");
    h(this, "numberOfLevelZeroTilesY");
    h(this, "layer");
    h(this, "wmtsStyle");
    h(this, "format");
    h(this, "tileMatrixPrefix");
    h(this, "tileMatrixSetID");
    h(this, "openlayersOptions");
    h(this, "matrixIds");
    h(this, "tileSize");
    this._supportedMaps = [Pe.className, B.className], this.numberOfLevelZeroTilesX = ne(e.numberOfLevelZeroTilesX, s.numberOfLevelZeroTilesX), this.numberOfLevelZeroTilesY = ne(e.numberOfLevelZeroTilesY, s.numberOfLevelZeroTilesY), this.layer = e.layer || s.layer, this.wmtsStyle = e.wmtsStyle || s.wmtsStyle, this.format = e.format || s.format, this.tileMatrixPrefix = e.tileMatrixPrefix || s.tileMatrixPrefix, this.tileMatrixSetID = e.tileMatrixSetID || s.tileMatrixSetID, this.openlayersOptions = e.openlayersOptions || s.openlayersOptions || {}, this.matrixIds = Array.isArray(e.matrixIds) ? e.matrixIds : s.matrixIds, this.tileSize = e.tileSize || s.tileSize;
  }
  static get className() {
    return "WMTSLayer";
  }
  static getDefaultOptions() {
    return {
      ...Dt.getDefaultOptions(),
      tilingSchema: it.MERCATOR,
      numberOfLevelZeroTilesX: 1,
      numberOfLevelZeroTilesY: 1,
      layer: "",
      wmtsStyle: "",
      format: "",
      tileMatrixPrefix: "",
      tileMatrixSetID: "",
      openlayersOptions: {},
      matrixIds: [],
      tileSize: [256, 256]
    };
  }
  getImplementationOptions() {
    return {
      ...super.getImplementationOptions(),
      layer: this.layer,
      style: this.wmtsStyle,
      format: this.format,
      tileMatrixSetID: this.tileMatrixSetID,
      tileSize: this.tileSize,
      numberOfLevelZeroTilesX: this.numberOfLevelZeroTilesX,
      numberOfLevelZeroTilesY: this.numberOfLevelZeroTilesY,
      matrixIds: iC(this.matrixIds, this.maxLevel, this.tileMatrixPrefix),
      openlayersOptions: this.openlayersOptions
    };
  }
  createImplementationsForMap(e) {
    return e instanceof Pe ? [new Kw(e, this.getImplementationOptions())] : e instanceof B ? [new Nw(e, this.getImplementationOptions())] : [];
  }
  toJSON() {
    var r;
    const e = super.toJSON(), s = nn.getDefaultOptions();
    return this.tilingSchema !== s.tilingSchema ? e.tilingSchema = this.tilingSchema : delete e.tilingSchema, this.numberOfLevelZeroTilesX !== s.numberOfLevelZeroTilesX && (e.numberOfLevelZeroTilesX = this.numberOfLevelZeroTilesX), this.numberOfLevelZeroTilesY !== s.numberOfLevelZeroTilesY && (e.numberOfLevelZeroTilesY = this.numberOfLevelZeroTilesY), this.layer !== s.layer && (e.layer = this.layer), this.wmtsStyle !== s.wmtsStyle && (e.wmtsStyle = this.wmtsStyle), this.format !== s.format && (e.format = this.format), this.tileMatrixPrefix !== s.tileMatrixPrefix && (e.tileMatrixPrefix = this.tileMatrixPrefix), this.tileMatrixSetID !== s.tileMatrixSetID && (e.tileMatrixSetID = this.tileMatrixSetID), Object.keys(this.openlayersOptions).length > 0 && (e.openlayersOptions = { ...this.openlayersOptions }), this.matrixIds.length > 0 && (e.matrixIds = this.matrixIds.slice()), (this.tileSize[0] !== ((r = s == null ? void 0 : s.tileSize) == null ? void 0 : r[0]) || this.tileSize[1] !== s.tileSize[1]) && (e.tileSize = this.tileSize.slice()), e;
  }
}
ke.registerClass(nn.className, nn);
function To() {
  return he("ClippingObject");
}
const zn = Symbol("ClippingObjectGlobe");
class Hn {
  constructor(t = {}) {
    h(this, "id", Xe());
    /**
     * The current layerNames. Use add/removeimport("@vcmap/core").Layer to manipulate.
     */
    h(this, "layerNames");
    /**
     * Key is a semantic identifier, eg. layerName or layerName-entitiyId, depending on the target. Targets
     * represent Cesium Object which support the clippingPlanes API
     */
    h(this, "targets", /* @__PURE__ */ new Map());
    /**
     * The current entities and their respective layerNames. Use add/removeEntity to manipulate
     */
    h(this, "entities");
    h(this, "_clippingPlaneCollection");
    h(this, "_terrain");
    h(this, "_local");
    /**
     * Event, raised on a change of targets
     */
    h(this, "targetsUpdated", new L());
    /**
     * Event, raised on changes to the clippingPlaneCollection property
     */
    h(this, "clippingPlaneUpdated", new L());
    h(this, "_cachedLayers", /* @__PURE__ */ new Set());
    h(this, "_activeMap", null);
    h(this, "_layerCollection", null);
    this.layerNames = t.layerNames || [], this.entities = t.entities || [], this._clippingPlaneCollection = t.clippingPlaneCollection, this._terrain = ce(t.terrain, !1), this._local = ce(t.local, !1);
  }
  /**
   * The current Cesium.ClippingPlaneCollection. To update the collection, set this property to the new definition.
   */
  get clippingPlaneCollection() {
    return this._clippingPlaneCollection;
  }
  set clippingPlaneCollection(t) {
    this._clippingPlaneCollection = t, this.clippingPlaneUpdated.raiseEvent();
  }
  /**
   * Flag to indicate whether the globe/terrain is part of the targets.
   */
  get terrain() {
    return this._terrain;
  }
  set terrain(t) {
    S(t, Boolean), this._terrain !== t && (this._terrain = t, this.handleMapChanged(this._activeMap));
  }
  /**
   * Flag to indicate, whether this ClippingObject represents coordinates in a local frame. If false,
   * Plane coordiantes are assumed to be in ECEF or have an appropriate model matrix
   * applied to the Cesium.ClippingPlaneCollection.
   */
  get local() {
    return this._local;
  }
  set local(t) {
    S(t, Boolean), this._local !== t && (this._local = t, this.clippingPlaneUpdated.raiseEvent());
  }
  setLayerCollection(t) {
    if (S(t, Ei), this._layerCollection && this._layerCollection !== t)
      throw new Error("layerCollection has already been set");
    this._layerCollection = t, [...this._layerCollection].forEach((e) => {
      this.handleLayerChanged(e);
    });
  }
  handleLayerChanged(t) {
    const e = this._activeMap;
    if (e instanceof B) {
      if (this.layerNames.includes(t.name))
        if (t.active) {
          const s = e.getVisualizationsForLayer(t), r = s ? [...s].filter((n) => n instanceof na) : [];
          if (r.length > 0)
            r.forEach((n) => {
              this.layerNames.includes(t.name) && t.active && (this.targets.set(t.name, n), this.targetsUpdated.raiseEvent());
            });
          else {
            const n = this.layerNames.indexOf(t.name);
            To().warning(`layer ${t.name} cannot have a ClippingObject applied`), this.layerNames.splice(n, 1);
          }
        } else this.targets.has(t.name) && (this.targets.delete(t.name), this.targetsUpdated.raiseEvent());
      else if (this.entities.find((s) => s.layerName === t.name)) {
        let s = !1;
        const r = e.getVisualizationsForLayer(t), n = r ? [...r][0] : null;
        if (!n) {
          const a = this.layerNames.indexOf(t.name);
          To().warning(`layer ${t.name} cannot have a ClippingObject applied`), this.layerNames.splice(a, 1);
          return;
        }
        this.entities.filter((a) => a.layerName === t.name).forEach((a) => {
          const o = `${a.layerName}-${a.entityId}`;
          if (t.active) {
            const l = n.entities.getById(a.entityId);
            if (l)
              this.targets.set(o, l), s = !0;
            else {
              const c = this.entities.indexOf(a);
              To().warning(`could not find entity with id ${a.entityId} in layer ${a.layerName}`), this.entities.splice(c, 1);
            }
          } else this.targets.has(o) && (this.targets.delete(o), s = !0);
        }), s && this.targetsUpdated.raiseEvent();
      }
    } else this.layerNames.includes(t.name) && (t instanceof Wi || t instanceof di) && (t.active ? this._cachedLayers.add(t) : this._cachedLayers.has(t) && this._cachedLayers.delete(t));
  }
  handleMapChanged(t) {
    if (this.targets.forEach((e, s) => {
      e.isDestroyed && e.isDestroyed() && this.targets.delete(s);
    }), t instanceof B) {
      const { globe: e } = t.getScene();
      let s = !1;
      this._terrain && this.targets.get(zn) !== e ? (this.targets.set(zn, e), s = !0) : !this._terrain && this.targets.has(zn) && (this.targets.delete(zn), s = !0), s && this.targetsUpdated.raiseEvent(), this._cachedLayers.size > 0 && (this._cachedLayers.forEach((r) => {
        this.handleLayerChanged(r);
      }), this._cachedLayers.clear());
    }
    this._activeMap = t;
  }
  /**
   * add a layer name to the ClippingObject's layerNames array
   * @param  layerName
   */
  addLayer(t) {
    if (S(t, String), !this.layerNames.includes(t)) {
      this.layerNames.push(t);
      const e = this._layerCollection ? this._layerCollection.getByKey(t) : null;
      e && e.active && this.handleLayerChanged(e);
    }
  }
  /**
   * removes a layer from the ClippingObject's layerNames array
   * @param  layerName
   */
  removeLayer(t) {
    S(t, String);
    const e = this.layerNames.indexOf(t);
    e > -1 && this.layerNames.splice(e, 1), this.targets.has(t) && (this.targets.delete(t), this.targetsUpdated.raiseEvent());
  }
  /**
   * add an entity to the ClippingObject's entities array
   * @param  layerName
   * @param  entityId
   */
  addEntity(t, e) {
    if (S(t, String), S(e, String), !this.entities.find((s) => s.layerName === t && s.entityId === e)) {
      this.entities.push({ layerName: t, entityId: e });
      const s = this._layerCollection ? this._layerCollection.getByKey(t) : null;
      s && s.active && this.handleLayerChanged(s);
    }
  }
  /**
   * remove entity from the ClippingObject's entities array
   * @param  layerName
   * @param  entityId
   */
  removeEntity(t, e) {
    S(t, String), S(e, String);
    const s = this.entities.findIndex((n) => n.layerName === t && n.entityId === e);
    s > -1 && this.entities.splice(s, 1);
    const r = `${t}-${e}`;
    this.targets.has(r) && (this.targets.delete(r), this.targetsUpdated.raiseEvent());
  }
}
function uc(i, t) {
  const e = _.subtract(i, t, new _());
  _.normalize(e, e);
  const s = oe.fromPointNormal(i, e);
  return Rr.fromPlane(s);
}
function sC(i) {
  const t = [], e = i.map((s) => wt(s));
  for (let s = 0; s < e.length - 1; s++) {
    const r = s + 1, n = new _();
    _.cross(e[r], e[s], n), _.normalize(n, n);
    const a = new oe(n, 0);
    Number.isNaN(a.distance) || t.push(Rr.fromPlane(a));
  }
  return t;
}
function dc(i, t, e = {}) {
  const s = [], r = wi.fromGeometry(i.getGeometry());
  let n = Number.isFinite(r.minZ) ? r.minZ : 0, a = Number.isFinite(r.maxZ) ? r.maxZ : 0;
  const o = i.get("olcs_extrudedHeight");
  o && (a += o, i.get("olcs_skirt") && (n -= i.get("olcs_skirt"))), n === a && (a += 1);
  const [l, c] = z.mercatorToWgs84(t[0]), d = _.fromDegrees(l, c, n), u = _.fromDegrees(l, c, a);
  return e.createBottomPlane && s.push(uc(d, u)), o && e.createTopPlane && s.push(uc(u, d)), s;
}
function rC(i) {
  const t = [], e = i.map((n) => wt(n)), s = new _();
  _.cross(e[0], e[1], s), _.normalize(s, s);
  function r(n) {
    const a = _.add(n, s, new _()), o = new _();
    _.cross(n, a, o), _.normalize(o, o);
    const l = new oe(o, 0);
    t.push(Rr.fromPlane(l));
  }
  return r(e[0]), _.negate(s, s), r(e[1]), t;
}
function Z1(i, t = {}, e = void 0) {
  S(i, ue), S(t, Object), S(e, tu(G));
  const s = [], r = i.getGeometry(), n = r.getType();
  if (n === "Point")
    s.push(...dc(i, [r.getCoordinates()], t));
  else {
    const a = Wt(r);
    if (a.length < 2 || a[0][0] === a[1][0] && a[0][1] === a[1][1])
      return null;
    n === "Polygon" ? (il(a), bv(a)) : n === "LineString" && a.length === 2 && t.createEndingPlanes && s.push(...rC(a)), t.createVerticalPlanes && s.push(...sC(a)), i.get("olcs_altitudeMode") === "absolute" && (t.createBottomPlane || t.createTopPlane) && s.push(...dc(i, a, t));
  }
  return e && s.forEach((a) => {
    const o = oe.transform(a, e);
    a.normal = o.normal, a.distance = o.distance;
  }), t.reverse && s.forEach((a) => {
    _.negate(a.normal, a.normal), a.distance *= -1;
  }), new Nr({
    planes: s,
    unionClippingRegions: t.reverse
  });
}
function Lr(i, t, e, s) {
  S(i, Nr), S(t, Nr), t.length > 0 && t.removeAll();
  for (let r = 0; r < i.length; r++) {
    const n = i.get(r);
    if (e && s) {
      const a = oe.getPointDistance(n, s), o = oe.transform(n, e);
      o.distance = a, t.add(Rr.fromPlane(o));
    } else
      t.add(Rr.clone(n));
  }
  return t.modelMatrix = i.modelMatrix.clone(), t.unionClippingRegions = i.unionClippingRegions, t.edgeColor = i.edgeColor.clone(), t.edgeWidth = i.edgeWidth, t;
}
function Za(i) {
  i.isDestroyed && i.isDestroyed() || (i instanceof Ji ? i.model && (i.model.clippingPlanes ? i.model.clippingPlanes.getValue().removeAll() : i.model.clippingPlanes = new eu(new Nr())) : i.clippingPlanes ? i.clippingPlanes.removeAll() : i.clippingPlanes = new Nr());
}
function nC(i, t, e) {
  if (Za(i), e)
    Lr(t, i.clippingPlanes);
  else if (!t.modelMatrix.equals(G.IDENTITY))
    Lr(t, i.clippingPlanes), i.clippingPlanes.modelMatrix = G.multiply(G.inverse(i.clippingPlanesOriginMatrix, i.clippingPlanes.modelMatrix), t.modelMatrix, i.clippingPlanes.modelMatrix);
  else {
    const s = G.getMatrix3(G.inverse(i.clippingPlanesOriginMatrix, new G()), new Q()), r = G.fromRotationTranslation(s, new _());
    Lr(t, i.clippingPlanes, r, i.boundingSphere.center);
  }
}
function aC(i, t) {
  Za(i), Lr(t, i.clippingPlanes);
}
function oC(i, t, e) {
  if (i.model) {
    Za(i);
    const s = i.model.clippingPlanes.getValue();
    if (Lr(t, s), !e) {
      const r = i.computeModelMatrix(Yc.now());
      G.inverseTransformation(r, s.modelMatrix), t.modelMatrix.equals(G.IDENTITY) || G.multiply(s.modelMatrix, t.modelMatrix, s.modelMatrix);
    }
  }
}
function fc(i, t, e) {
  i instanceof na ? nC(i, t, e) : i instanceof Mg ? aC(i, t) : oC(i, t, e);
}
function J1(i, t, e = !1, s = 25, r = 0) {
  S(i, [Number]), S(e, Boolean), S(s, Number);
  let n;
  if (e) {
    const o = Vn(i, -s, t.heading + r), l = Vn(i, s, t.heading + r);
    n = new xt([
      [o[0], o[1], i[2] - s],
      [l[0], l[1], i[2] - s]
    ], "XYZ");
  } else {
    n = new ht([[]], "XYZ");
    let o = 2 * Math.PI - Math.PI / 4 + r;
    const l = [...new Array(4)].map(() => {
      const c = Vn(i, s, o);
      return o -= Math.PI / 2, [c[0], c[1], i[2]];
    });
    n.setCoordinates([l]);
  }
  const a = new ue({ geometry: n });
  return a.set("olcs_altitudeMode", "absolute"), e && a.set("olcs_extrudedHeight", s * 2), n.transform(de.proj, W.proj), a;
}
function K1(i, t = !1) {
  return S(i, ie(ue)), S(t, Boolean), (i ? i.getGeometry().getType() === "LineString" : !1) ? {
    createBottomPlane: !t,
    createTopPlane: !t,
    createEndingPlanes: !t,
    createVerticalPlanes: !0
  } : {
    createVerticalPlanes: !t,
    createBottomPlane: !0
  };
}
class lC {
  constructor(t) {
    h(this, "_defaultClippingObjects", /* @__PURE__ */ new Set());
    h(this, "_exclusiveClippingObjects", null);
    h(this, "_targetsMap", /* @__PURE__ */ new Map());
    h(this, "_listenersMap", /* @__PURE__ */ new Map());
    h(this, "_exclusiveRemovedCb", null);
    h(this, "initialized", !1);
    h(this, "_updateSuspended", !1);
    h(this, "_dirty", !1);
    h(this, "_layerCollection");
    h(this, "_activeMap", null);
    h(this, "_layerChangedListener");
    this._layerCollection = t, this._layerChangedListener = this._layerCollection.stateChanged.addEventListener((e) => {
      this._layerChanged(e);
    });
  }
  static get className() {
    return "ClippingObjectManager";
  }
  /**
   * Suspend updates, changes to managed [ClippingObjects] will not trigger a reset of targets or plane definitions
   */
  get suspendUpdate() {
    return this._updateSuspended;
  }
  set suspendUpdate(t) {
    S(t, Boolean), this._updateSuspended = t, !this._updateSuspended && this._dirty && (this._dirty = !1, this._update());
  }
  _layerChanged(t) {
    this.suspendUpdate = !0, this._defaultClippingObjects.forEach((e) => {
      e.handleLayerChanged(t);
    }), this._exclusiveClippingObjects && this._exclusiveClippingObjects.forEach((e) => {
      e.handleLayerChanged(t);
    }), this.suspendUpdate = !1;
  }
  mapActivated(t) {
    this.suspendUpdate = !0, this._defaultClippingObjects.forEach((e) => {
      e.handleMapChanged(t);
    }), this._exclusiveClippingObjects && this._exclusiveClippingObjects.forEach((e) => {
      e.handleMapChanged(t);
    }), this.suspendUpdate = !1, this._activeMap = t;
  }
  /**
   * Add a default [ClippingObject] to the manager. The order in which objects are added, determines their priority.
   * In case two objects have the same target, the one added last is applied. Should the last added object be removed,
   * the first one is re-applied. An object may not be added if is already part of the manager, use [hasClippingObject]
   * to test.
   */
  addClippingObject(t) {
    if (S(t, Hn), this.hasClippingObject(t))
      throw new Error("ClippingObject already managed, remove it first");
    this._activeMap instanceof B && t.handleMapChanged(this._activeMap), t.setLayerCollection(this._layerCollection), this._defaultClippingObjects.add(t), this._listenersMap.set(t, [
      t.targetsUpdated.addEventListener(this._update.bind(this)),
      t.clippingPlaneUpdated.addEventListener(this._clippingPlaneUpdated.bind(this, t))
    ]), this._update();
  }
  /**
   * Remove a default [ClippingObject] instance from the manager.
   */
  removeClippingObject(t) {
    S(t, Hn), this._defaultClippingObjects.has(t) && (this._defaultClippingObjects.delete(t), this._listenersMap.get(t).forEach((e) => {
      e();
    }), this._listenersMap.delete(t), this._update());
  }
  /**
   * Test if a  is part of managers context
   */
  hasClippingObject(t) {
    return S(t, Hn), this._defaultClippingObjects.has(t) || !!(this._exclusiveClippingObjects && this._exclusiveClippingObjects.includes(t));
  }
  /**
   * Sets an Array of [ClippingObjects] to be added to the managers context. Exclusive objects
   * are intended for [ClippingObjects] which can be directly manipulated by the user. They
   * are always applied last and will overwrite any managed default [ClippingObject] with the same targets.
   * The manager will only allow a single context (eg. one widget/plugin) for exclusive objects. Should the current context be switched or cleared, the provided
   * callback is called to inform the setting context of its removal.
   * @throws ClippingObjects is already managed
   */
  setExclusiveClippingObjects(t, e) {
    if (S(t, [Hn]), S(e, Function), t.find((s) => this._defaultClippingObjects.has(s)))
      throw new Error("Some ClippingObjects are already managed, remove them first");
    this._clearExclusiveClippingObjects(), this._exclusiveRemovedCb = e, this._exclusiveClippingObjects = t, this._exclusiveClippingObjects.forEach((s) => {
      this._activeMap instanceof B && s.handleMapChanged(this._activeMap), s.setLayerCollection(this._layerCollection), this._listenersMap.set(s, [
        s.targetsUpdated.addEventListener(this._update.bind(this)),
        s.clippingPlaneUpdated.addEventListener(this._clippingPlaneUpdated.bind(this, s))
      ]);
    }), this._update();
  }
  _clearExclusiveClippingObjects(t) {
    this._exclusiveClippingObjects && (this._exclusiveClippingObjects.forEach((e) => {
      this._listenersMap.get(e).forEach((s) => {
        s();
      }), this._listenersMap.delete(e);
    }), this._exclusiveClippingObjects = null), !t && this._exclusiveRemovedCb && this._exclusiveRemovedCb(), this._exclusiveRemovedCb = null;
  }
  /**
   * Clears the exclusive set of [ClippingObject]. If called with the silent flag, the
   * removed callback is not called (eg. when removing exclusive clipping objects from the same context).
   * @param  silent
   */
  clearExclusiveClippingObjects(t) {
    this._clearExclusiveClippingObjects(t), this._update();
  }
  _update() {
    if (this._updateSuspended) {
      this._dirty = !0;
      return;
    }
    const t = new Set(this._targetsMap.keys()), e = (s) => {
      s.targets.forEach((r) => {
        r.isDestroyed && r.isDestroyed() || (this._targetsMap.set(r, s), t.delete(r));
      });
    };
    this._targetsMap.clear(), this._defaultClippingObjects.forEach(e), this._exclusiveClippingObjects && this._exclusiveClippingObjects.forEach(e), t.forEach((s) => {
      Za(s);
    }), this._targetsMap.forEach((s, r) => {
      s.clippingPlaneCollection && fc(r, s.clippingPlaneCollection, s.local);
    });
  }
  _clippingPlaneUpdated(t) {
    this._targetsMap.forEach((e, s) => {
      e === t && t.clippingPlaneCollection && fc(s, t.clippingPlaneCollection);
    });
  }
  destroy() {
    this._listenersMap.forEach((t) => {
      t.forEach((e) => {
        e();
      });
    }), this._layerChangedListener(), this._listenersMap.clear(), this._targetsMap.clear(), this._defaultClippingObjects.clear(), this._exclusiveClippingObjects = null;
  }
}
var Jt;
(function(i) {
  i.LOW = "low", i.MEDIUM = "medium", i.HIGH = "high";
})(Jt || (Jt = {}));
class Ta {
  constructor(t) {
    h(this, "_app");
    h(this, "_layerSettingsCache");
    h(this, "_viewModelSettings");
    h(this, "_currentQualityLevel");
    h(this, "_listeners");
    /**
     * An event raised when the current quality level has been changed
     */
    h(this, "qualityLevelChanged", new L());
    this._app = t, this._layerSettingsCache = [], this._viewModelSettings = Ta.getDefaultOptions(), this._currentQualityLevel = void 0, this._listeners = [
      this._app.maps.mapActivated.addEventListener(() => {
        this._app.maps.activeMap instanceof B && !this.currentQualityLevel && (hs() ? this.setLevel(this._viewModelSettings.startingMobileQualityLevel) : this.setLevel(this._viewModelSettings.startingQualityLevel));
      }),
      this._app.layers.stateChanged.addEventListener((e) => {
        e.active && this._app.maps.activeMap instanceof B && this._setLayerQuality(e.name);
      }),
      this._app.layers.removed.addEventListener((e) => {
        const s = this._layerSettingsCache.findIndex((r) => r.layerName === e.name);
        s > -1 && this._layerSettingsCache.splice(s, 1);
      })
    ];
  }
  static get className() {
    return "DisplayQuality";
  }
  static getDefaultOptions() {
    return {
      startingQualityLevel: Jt.MEDIUM,
      startingMobileQualityLevel: Jt.LOW,
      low: {
        sse: 4,
        fxaa: !1,
        fogEnabled: !0,
        fogDensity: 9e-4,
        fogScreenSpaceErrorFactor: 6,
        resolutionScale: 0.9,
        layerSSEFactor: 2,
        msaa: 1
      },
      medium: {
        sse: 2.333,
        fxaa: !1,
        fogEnabled: !0,
        fogDensity: 5e-4,
        fogScreenSpaceErrorFactor: 4,
        resolutionScale: 1,
        layerSSEFactor: 1.1,
        msaa: 1
      },
      high: {
        sse: 4 / 3,
        fxaa: !0,
        fogEnabled: !1,
        fogDensity: 0,
        fogScreenSpaceErrorFactor: 0,
        resolutionScale: 1,
        layerSSEFactor: 0.5,
        msaa: 4
      }
    };
  }
  /**
   * The starting quality level
   */
  get startingQualityLevel() {
    return this._viewModelSettings.startingQualityLevel;
  }
  /**
   * The current quality level
   */
  get currentQualityLevel() {
    return this._currentQualityLevel;
  }
  /**
   * The current quality view model
   * @private
   */
  get _viewModel() {
    if (this._currentQualityLevel)
      return this._viewModelSettings[this._currentQualityLevel];
  }
  /**
   * Update the display quality options
   * @param options
   * @param silent
   */
  updateOptions(t, e) {
    S(t, Object);
    const s = Object.fromEntries(Object.entries(t).filter(([, n]) => n != null).map(([n, a]) => n === Jt.LOW || n === Jt.MEDIUM || n === Jt.HIGH ? [
      n,
      Object.fromEntries(Object.entries(a).filter(([o, l]) => o === "msaa" ? [1, 2, 4, 8].includes(l) : l != null))
    ] : [n, a])), r = Ta.getDefaultOptions();
    this._viewModelSettings = {
      ...r,
      ...s,
      low: { ...r.low, ...s.low },
      medium: { ...r.medium, ...s.medium },
      high: { ...r.high, ...s.high }
    }, e || (this.currentQualityLevel ? this.setLevel(this.currentQualityLevel) : hs() ? this.setLevel(this._viewModelSettings.startingMobileQualityLevel) : this.setLevel(this._viewModelSettings.startingQualityLevel));
  }
  /**
   * Set display quality level for 3D map and layers
   * @param level
   */
  setLevel(t) {
    if (S(t, je(Jt.LOW, Jt.MEDIUM, Jt.HIGH)), !(this._app.maps.activeMap instanceof B)) {
      this._currentQualityLevel = void 0, this._viewModelSettings.startingQualityLevel = t, this._viewModelSettings.startingMobileQualityLevel = t;
      return;
    }
    const e = this._currentQualityLevel;
    this._currentQualityLevel = t, [...this._app.layers].filter((r) => r.active && (r instanceof di || r instanceof Wi)).forEach((r) => {
      this._setLayerQuality(r.name);
    });
    const s = this._app.maps.activeMap.getCesiumWidget();
    s && this._viewModel && (s.scene.globe.maximumScreenSpaceError = this._viewModel.sse, s.scene.postProcessStages && (s.scene.postProcessStages.fxaa.enabled = this._viewModel.fxaa), s.resolutionScale = this._viewModel.resolutionScale, s.scene.fog.enabled = this._viewModel.fogEnabled, s.scene.fog.density = this._viewModel.fogDensity, s.scene.fog.screenSpaceErrorFactor = this._viewModel.fogScreenSpaceErrorFactor, this._viewModel.msaa && (s.scene.msaaSamples = this._viewModel.msaa)), this._currentQualityLevel !== e && this.qualityLevelChanged.raiseEvent();
  }
  /**
   * Set layer quality
   * @param layerName
   * @private
   */
  _setLayerQuality(t) {
    S(t, String);
    const e = this._app.layers.getByKey(t);
    if ((e instanceof di || e instanceof Wi) && e.active) {
      let s = this._layerSettingsCache.find((n) => n.layerName === t), r;
      s || (r = hs() ? e.screenSpaceErrorMobile : e.screenSpaceError, r && (s = {
        layerName: e.name,
        defaultSse: r
      }, this._layerSettingsCache.push(s))), s && this._viewModel && e.setMaximumScreenSpaceError(s.defaultSse * this._viewModel.layerSSEFactor);
    }
  }
  /**
   * Destroys the display quality, clearing its event listeners
   */
  destroy() {
    this._listeners.forEach((t) => {
      t();
    }), this.qualityLevelChanged.destroy();
  }
}
const Yl = Symbol("alreadySnapped");
var $s;
(function(i) {
  i.CREATE = "create", i.EDIT_GEOMETRY = "editGeometry", i.EDIT_FEATURES = "editFeatures", i.SELECT = "selectFeatures";
})($s || ($s = {}));
function Xl(i) {
  const t = new ct({
    projection: W.toJSON(),
    vectorProperties: {
      altitudeMode: "clampToGround",
      eyeOffset: [0, 0, -5],
      primitiveOptions: {
        type: Tt.SPHERE,
        geometryOptions: {
          radius: 4
        },
        depthFailColor: "rgba(255,255,255,0.47)"
      },
      modelAutoScale: !0
    },
    isDynamic: !0,
    zIndex: Cv,
    style: {
      image: {
        radius: 5,
        fill: {
          color: "rgba(255,255,255,0.47)"
        },
        stroke: {
          width: 1,
          color: "#000000"
        }
      }
    }
  });
  return $l(t), i.add(t), t.activate(), t;
}
function Ja(i, t) {
  const e = new Cs(), s = new L(), r = i.addExclusiveInteraction(e, () => {
    s.raiseEvent();
  }, void 0, t), n = i.featureInteraction.active;
  return i.featureInteraction.setActive(P.CLICKMOVE | P.DRAGEVENTS), {
    interactionChain: e,
    destroy() {
      r(), s.destroy(), e.destroy(), i.featureInteraction.setActive(n);
    },
    removed: s
  };
}
var Le;
(function(i) {
  i.Point = "Point", i.Circle = "Circle", i.LineString = "LineString", i.Polygon = "Polygon", i.BBox = "BBox";
})(Le || (Le = {}));
function Dd(i) {
  const t = i.maps.eventHandler.featureInteraction.pickPosition;
  return i.maps.eventHandler.featureInteraction.pickPosition = P.CLICKMOVE | P.DRAGEVENTS, () => {
    i.maps.eventHandler.featureInteraction.pickPosition = t;
  };
}
class hC extends ae {
  constructor() {
    super(P.CLICKMOVE | P.DBLCLICK, F.NONE | F.CTRL);
    h(this, "_geometry", null);
    h(this, "_coordinates", []);
    h(this, "_lastCoordinate", null);
    h(this, "finished", new L());
    h(this, "created", new L());
    this.setActive();
  }
  /**
   * Sets the coordiantes on the geometry
   * @private
   */
  _setCoordinates() {
    this._geometry && this._geometry.setCoordinates(this._coordinates);
  }
  pipe(e) {
    return e.type & P.CLICKMOVE && this._geometry && (this._lastCoordinate.splice(0, e.positionOrPixel.length, ...e.positionOrPixel), this._setCoordinates()), e.type & P.CLICK && (this._geometry ? (this._lastCoordinate = [...this._lastCoordinate], this._coordinates.push(this._lastCoordinate)) : (this._geometry = new xt([e.positionOrPixel]), e.map instanceof Ae ? this._geometry[ze] = !0 : this._geometry[hi] = !0, this.created.raiseEvent(this._geometry), this._coordinates = [e.positionOrPixel.slice()], this._lastCoordinate = this._coordinates[0].slice(), this._coordinates.push(this._lastCoordinate))), e.type & P.DBLCLICK && this.finish(), Promise.resolve(e);
  }
  /**
   * Finish the current creation. Calls finish and sets the interaction to be inactive
   */
  finish() {
    this.active !== P.NONE && (this._coordinates.pop(), this._setCoordinates(), this.setActive(!1), this.finished.raiseEvent(this._geometry));
  }
  destroy() {
    this._geometry = null, this._coordinates = [], this.finished.destroy(), this.created.destroy(), super.destroy();
  }
}
class cC extends ae {
  constructor() {
    super(P.CLICKMOVE | P.DBLCLICK);
    h(this, "_geometry", null);
    h(this, "_coordinates", []);
    h(this, "_lastCoordinate", null);
    h(this, "finished", new L());
    h(this, "created", new L());
    this.setActive();
  }
  /**
   * Sets the geometry coordinates based on the interactions coordinates
   */
  _setCoordinates() {
    this._geometry && this._geometry.setCoordinates(this._coordinates);
  }
  pipe(e) {
    return e.type & P.CLICKMOVE && this._geometry && (this._lastCoordinate.splice(0, e.positionOrPixel.length, ...e.positionOrPixel), this._setCoordinates()), e.type & P.CLICK && (this._geometry ? this.finish() : (this._geometry = new bt(e.positionOrPixel, 20), this._geometry[br] = e.map instanceof Ae, e.map instanceof Ae ? this._geometry[ze] = !0 : this._geometry[hi] = !0, this.created.raiseEvent(this._geometry), this._coordinates = this._geometry.getCoordinates(), this._lastCoordinate = this._coordinates[1])), e.type & P.DBLCLICK && this.finish(), Promise.resolve(e);
  }
  /**
   * Finish the current creation. Calls finish and sets the interaction to be inactive
   */
  finish() {
    this.active !== P.NONE && (this._setCoordinates(), this.setActive(!1), this.finished.raiseEvent(this._geometry));
  }
  destroy() {
    this._geometry = null, this._coordinates = [], this.finished.destroy(), this.created.destroy(), super.destroy();
  }
}
const gc = 1e-6;
class uC extends ae {
  constructor() {
    super(P.CLICKMOVE | P.DBLCLICK);
    h(this, "_geometry", null);
    h(this, "_origin", null);
    h(this, "_lastCoordinate", null);
    h(this, "_is3D", !1);
    h(this, "finished", new L());
    h(this, "created", new L());
    this.setActive();
  }
  /**
   * Sets the coordinates given the last coordinate and the current origin
   * @private
   */
  _setCoordinates() {
    if (this._geometry && this._origin && this._lastCoordinate) {
      const e = this._origin[0] >= this._lastCoordinate[0], s = this._origin[1] >= this._lastCoordinate[1];
      this._origin[0] === this._lastCoordinate[0] && (this._lastCoordinate[0] += gc), this._origin[1] === this._lastCoordinate[1] && (this._lastCoordinate[1] += gc), this._is3D && (this._lastCoordinate[2] = this._origin[2]);
      let r, n;
      e && s || !e && !s ? (r = [this._lastCoordinate[0], this._origin[1]], n = [this._origin[0], this._lastCoordinate[1]]) : (r = [this._origin[0], this._lastCoordinate[1]], n = [this._lastCoordinate[0], this._origin[1]]), this._is3D && (r.push(this._origin[2]), n.push(this._origin[2])), this._geometry.setCoordinates([
        [this._origin, r, this._lastCoordinate, n]
      ]);
    }
  }
  pipe(e) {
    return e.type & P.CLICKMOVE && this._geometry && (this._lastCoordinate.splice(0, e.positionOrPixel.length, ...e.positionOrPixel), this._setCoordinates()), e.type & P.CLICK && (this._geometry ? this.finish() : (this._geometry = new ht([[e.positionOrPixel.slice()]]), this._geometry.set("_vcsGeomType", Le.BBox), this._is3D = !vt(this._geometry.getLayout()), e.map instanceof Ae ? this._geometry[ze] = !0 : this._geometry[hi] = !0, this.created.raiseEvent(this._geometry), this._origin = e.positionOrPixel.slice(), this._lastCoordinate = this._origin.slice())), e.type & P.DBLCLICK && this.finish(), Promise.resolve(e);
  }
  /**
   * Finish the current creation. Calls finish and sets the interaction to be inactive
   */
  finish() {
    this.active !== P.NONE && (this._setCoordinates(), this.setActive(!1), this.finished.raiseEvent(this._geometry));
  }
  destroy() {
    this._geometry = null, this.finished.destroy(), this.created.destroy(), super.destroy();
  }
}
class dC extends ae {
  constructor() {
    super(P.CLICK);
    h(this, "_geometry", null);
    h(this, "finished", new L());
    h(this, "created", new L());
    this.setActive();
  }
  pipe(e) {
    return this._geometry = new Ve(e.positionOrPixel), e.map instanceof Ae ? this._geometry[ze] = !0 : this._geometry[hi] = !0, this.created.raiseEvent(this._geometry), this.finish(), Promise.resolve(e);
  }
  /**
   * Finish the current creation. Calls finish and sets the interaction to be inactive
   */
  finish() {
    this.active !== P.NONE && (this.setActive(!1), this.finished.raiseEvent(this._geometry));
  }
  destroy() {
    this.finished.destroy(), this.created.destroy(), super.destroy();
  }
}
const Aa = Symbol("validityPlaceholder");
class fC extends ae {
  constructor() {
    super(P.CLICKMOVE | P.DBLCLICK, F.NONE | F.CTRL);
    h(this, "_geometry", null);
    h(this, "_coordinates", []);
    h(this, "_lastCoordinate", null);
    /**
     * This coordinate is added together with the first click to ensure a valid geometry
     * so the user has feedback. On the second click, this coordinate gets sliced to no longer be in
     * sync with the last coordinate.
     */
    h(this, "_validityPlaceHolder", null);
    h(this, "finished", new L());
    h(this, "created", new L());
    this.setActive();
  }
  /**
   * Sets the coordiantes on the geometry
   * @private
   */
  _setCoordinates() {
    this._geometry && this._geometry.setCoordinates([this._coordinates]);
  }
  pipe(e) {
    return e.type & P.CLICKMOVE && this._geometry && (this._lastCoordinate.splice(0, e.positionOrPixel.length, ...e.positionOrPixel), this._setCoordinates()), e.type & P.CLICK && (this._geometry ? this._validityPlaceHolder ? (this._lastCoordinate = [...this._lastCoordinate], this._coordinates.splice(2, 1, this._lastCoordinate), this._validityPlaceHolder = null, this._geometry[Aa] = !1) : (this._lastCoordinate = [...this._lastCoordinate], this._coordinates.push(this._lastCoordinate)) : (this._geometry = new ht([[e.positionOrPixel.slice()]]), e.map instanceof Ae ? this._geometry[ze] = !0 : this._geometry[hi] = !0, this._geometry[Aa] = !0, this.created.raiseEvent(this._geometry), this._coordinates = [e.positionOrPixel.slice()], this._lastCoordinate = [...e.positionOrPixel], this._validityPlaceHolder = e.positionOrPixel.slice(), this._coordinates.push(this._lastCoordinate), this._coordinates.push(this._validityPlaceHolder))), e.type & P.DBLCLICK && this.finish(), Promise.resolve(e);
  }
  /**
   * Finish the current creation. Calls finish and sets the interaction to be inactive
   */
  finish() {
    this.active !== P.NONE && (this._coordinates.pop(), this._validityPlaceHolder && this._coordinates.pop(), this._setCoordinates(), this.setActive(!1), this.finished.raiseEvent(this._geometry));
  }
  destroy() {
    this._geometry = null, this._coordinates = [], this.finished.destroy(), this.created.destroy(), super.destroy();
  }
}
async function gC(i, t) {
  const e = i.getViewpointSync();
  if (!e)
    return;
  const s = e.clone();
  s.heading = 0, s.pitch = -90, e && !e.equals(s) && (t.fixedNorthOrientation && (e.heading = 0), e.pitch = -90, e.animate = !0, e.duration = 1, e.groundPosition && (e.cameraPosition = null), await i.gotoViewpoint(e));
}
class Zl extends jt {
  constructor() {
    super();
    h(this, "_activeMap", null);
    h(this, "_target", null);
    /**
     * if the active map is removed the last viewpoint is cached for the next mapActivation.
     */
    h(this, "_cachedViewpoint", null);
    /**
     * The map pointer event handler. The EventHandler is shared amongst all maps within the collection.
     */
    h(this, "eventHandler", new ww());
    /**
     * Collection of layers shared amongst the maps within this collection,
     * layers will be rendered if supported on the currently active map.
     */
    h(this, "_layerCollection", new Ei());
    /**
     * Called, if a map fails to initialize. The map causing the error will be removed from the collection.
     */
    h(this, "initializeError", new L());
    /**
     * Called, when a map (typically an oblique map) cannot show the current viewpoint. Is passed
     * the map which cannot show the current viewpoint.
     */
    h(this, "fallbackMapActivated", new L());
    /**
     * Called, when a map is activated. Is passed the activated map.
     */
    h(this, "mapActivated", new L());
    /**
     * Manages the clipping object for the maps in this collection.
     */
    h(this, "clippingObjectManager");
    h(this, "_mapPointerListeners", []);
    h(this, "_splitPosition", 0.5);
    /**
     * Event raised when the maps split position changes. It passed the position as its only argument.
     */
    h(this, "splitPositionChanged", new L());
    h(this, "_postRender", new L());
    // eslint-disable-next-line class-methods-use-this
    h(this, "_postRenderListener", () => {
    });
    /** Callback function that is passed when calling requestExclusiveMapControls and called when exclusive map controls are forcefully removed. */
    // eslint-disable-next-line class-methods-use-this
    h(this, "_exclusiveMapControlsRemoved", () => {
    });
    this.clippingObjectManager = new lC(this._layerCollection);
  }
  /**
   * Creates a MapCollection from an iterable of maps, such as an Array.
   */
  static from(e) {
    const s = new Zl();
    if (e)
      for (const r of e)
        s.add(r);
    return s;
  }
  /**
   * The currently active map
   */
  get activeMap() {
    return this._activeMap;
  }
  /**
   * The currently set HTML element in which to render the maps
   */
  get target() {
    return this._target;
  }
  /**
   * The current layer collection
   */
  get layerCollection() {
    return this._layerCollection;
  }
  /**
   * Set the layer collection for these maps.
   */
  set layerCollection(e) {
    S(e, Ei), this._layerCollection = e, this._array.forEach((s) => {
      s.layerCollection = this._layerCollection;
    });
  }
  /**
   * The current splitPosition
   */
  get splitPosition() {
    return this._splitPosition;
  }
  /**
   * Set the splitPosition for these maps.
   */
  set splitPosition(e) {
    if (S(e, Number), e < 0 || e > 1)
      throw new Error("Position must be between 0 and 1");
    Math.abs(this._splitPosition - e) > 1e-4 && (this._splitPosition = e, this._array.forEach((s) => {
      s.splitPosition = this._splitPosition;
    }), this.splitPositionChanged.raiseEvent(e));
  }
  /**
   * Raised on the active maps post render event
   */
  get postRender() {
    return this._postRender;
  }
  /**
   * Adds a map to the collection. This will set the collections target
   * and the collections  on the map.
   * It will add map event listeners and pass them to the event handler of this collection.
   */
  add(e) {
    const s = super.add(e);
    return s !== null && (this._mapPointerListeners.push(e.pointerInteractionEvent.addEventListener(this.eventHandler.handleMapEvent.bind(this.eventHandler))), e.layerCollection = this._layerCollection, e.setTarget(this._target)), s;
  }
  _remove(e) {
    if (this._activeMap === e) {
      if (this._postRenderListener(), this._postRenderListener = () => {
      }, this._cachedViewpoint = e.getViewpointSync(), this._target) {
        const s = this._activeMap.className;
        this._target.classList.remove(s);
      }
      this._activeMap = null;
    }
    return this.has(e) && (e.setTarget(null), e.layerCollection = new Ei()), super._remove(e);
  }
  _setActiveMapCSSClass() {
    if (this._target && this._activeMap) {
      const e = this._activeMap.className;
      this._target.classList.add(e);
    }
  }
  /**
   * Set the target for these maps.
   */
  setTarget(e) {
    S(e, ie(je(String, HTMLElement))), this._target = typeof e == "string" ? document.getElementById(e) : e, this._array.forEach((s) => {
      s.setTarget(this._target);
    }), this._setActiveMapCSSClass();
  }
  _getFallbackMap(e) {
    const { fallbackMap: s } = e;
    if (s) {
      const r = this.getByKey(s);
      if (r && r !== e)
        return r;
      he().warning(`the fallback map with the name: ${s} is missconfigured`);
    }
    return null;
  }
  _getFallbackMapOrDefault(e) {
    return this._getFallbackMap(e) || this.getByType("OpenlayersMap")[0] || this._array[0];
  }
  /**
   * Sets the active map. This will 1. get the current viewpoint of an acitve map (if one is set) 2.
   * determine that the map to be activated can show this viewpoint or has no fallback map set and 3.
   * activates the map 4. calls gotoViewpoint with the previous maps viewpoint
   */
  async setActiveMap(e) {
    const s = this.getByKey(e);
    if (!s)
      return he("MapCollection").warning(`could not find map with name ${e}`), Promise.resolve();
    this._activeMap && this._activeMap.className === "CesiumMap" && s.className === "OpenlayersMap" && await gC(this._activeMap, s);
    try {
      await s.initialize();
    } catch (o) {
      he("MapCollection").error(String(o)), this.remove(s);
      const l = this._getFallbackMapOrDefault(s);
      if (this.initializeError.raiseEvent({
        map: s,
        error: o
      }), !s.fallbackMap && s.fallbackToCurrentMap && this._activeMap)
        return this.fallbackMapActivated.raiseEvent(s), Promise.resolve();
      if (l)
        return this.fallbackMapActivated.raiseEvent(s), this.setActiveMap(l.name);
      throw new Error("cannot activate a single map");
    }
    let r;
    if (this._activeMap || this._cachedViewpoint) {
      if (this._activeMap === s)
        return s.activate();
      if (r = this._activeMap ? await this._activeMap.getViewpoint() : this._cachedViewpoint, !await s.canShowViewpoint(r)) {
        const l = this._getFallbackMap(s);
        if (l)
          return this.fallbackMapActivated.raiseEvent(s), this.setActiveMap(l.name);
        if (s.fallbackToCurrentMap && this._activeMap)
          return this.fallbackMapActivated.raiseEvent(s), Promise.resolve();
      }
      if (this._cachedViewpoint = null, this._activeMap && (this._activeMap.deactivate(), this._target)) {
        const l = this._activeMap.className;
        this._target.classList.remove(l);
      }
    }
    const n = this._activeMap;
    this._activeMap = s, await this._activeMap.activate(), this._setActiveMapCSSClass(), r && await this._activeMap.gotoViewpoint(r);
    const a = {
      apiCalls: !!(n != null && n.movementApiCallsDisabled),
      keyEvents: !!(n != null && n.movementKeyEventsDisabled),
      pointerEvents: !!(n != null && n.movementPointerEventsDisabled)
    };
    return s.disableMovement(a), n == null || n.disableMovement(!1), this.clippingObjectManager.mapActivated(s), this._postRenderListener(), this._postRenderListener = this._activeMap.postRender.addEventListener((o) => {
      this.postRender.raiseEvent(o);
    }), this.mapActivated.raiseEvent(s), Promise.resolve();
  }
  /**
   * Returns all maps of a specified type
   */
  getByType(e) {
    return this._array.filter((s) => s.className === e);
  }
  /**
   * Manages the disabling of map navigation controls. By calling this function the map navigation controls passed in the options are disabled. The remove function passed by the previous caller is executed.
   * @param options - which of the movement controls should be disabled.
   * @param removed - the callback for when the interaction is forcefully removed.
   * @returns function to reset map controls.
   */
  requestExclusiveMapControls(e, s) {
    return this._exclusiveMapControlsRemoved(), this._activeMap && this._activeMap.disableMovement(e), this._exclusiveMapControlsRemoved = s, () => {
      s === this._exclusiveMapControlsRemoved && (this._exclusiveMapControlsRemoved = () => {
      }, this._activeMap && this._activeMap.disableMovement(!1));
    };
  }
  destroy() {
    super.destroy(), [...this._layerCollection].forEach((e) => {
      e.destroy();
    }), this._layerCollection.destroy(), this.eventHandler.destroy(), this.mapActivated.destroy(), this.clippingObjectManager.destroy(), this.splitPositionChanged.destroy(), this.fallbackMapActivated.destroy(), this.initializeError.destroy(), this._mapPointerListeners.forEach((e) => {
      e();
    }), this._mapPointerListeners = [], this._target = null;
  }
}
function mC() {
  return navigator.language ? navigator.language.substring(0, 2) : "en";
}
function pC(i, t) {
  const e = _i(new jt("id"), i);
  return e.added.addEventListener(({ id: s }) => {
    t.hideObjects([s]);
  }), e.replaced.addEventListener(({ new: s }) => {
    t.showObjects([s.id]);
  }), e.removed.addEventListener(({ id: s }) => {
    t.showObjects([s]);
  }), e;
}
function Q1(i) {
  const t = i.toJSON();
  return t.loop != null && t.loop, t.interpolation != null && t.interpolation, t.multiplier != null && t.multiplier, {
    type: "FeatureCollection",
    features: t.anchors ?? [],
    vcsMeta: {
      version: xi,
      flightOptions: t
    }
  };
}
function Nd(i) {
  const { loop: t, anchors: e } = i, s = [...e], r = t ? e.size + 1 : e.size, n = new Array(r), a = new Array(r), o = new Array(r);
  if (s.forEach((d, u) => {
    if (n[u] = _.fromDegrees(d.coordinate[0], d.coordinate[1], d.coordinate[2]), a[u] = ta.fromHeadingPitchRoll(us.fromDegrees(d.heading, d.pitch, d.roll)), u > 0) {
      let f = s[u - 1].duration;
      f || (f = _.distance(n[u - 1], n[u]) / 300 || 1), o[u] = o[u - 1] + f;
    } else
      o[u] = 0;
  }), t) {
    n[r - 1] = _.fromDegrees(s[0].coordinate[0], s[0].coordinate[1], s[0].coordinate[2]), a[r - 1] = ta.fromHeadingPitchRoll(us.fromDegrees(s[0].heading, s[0].pitch, s[0].roll));
    let d = s[r - 2].duration;
    d || (d = _.distance(n[r - 2], n[r - 1]) / 300 || 1), o[r - 1] = o[r - 2] + d;
  }
  const l = i.interpolation === "spline" ? new $c({ times: o, points: n }) : new xg({ times: o, points: n }), c = new Eg({ times: o, points: a });
  return {
    destinationSpline: l,
    quaternionSpline: c,
    times: o
  };
}
function Rd(i) {
  const t = [];
  if (i.interpolation === "spline") {
    const { destinationSpline: e, times: s } = Nd(i), r = new ee(), n = (l) => {
      ee.fromCartesian(e.evaluate(l), void 0, r), t.push([
        b.toDegrees(r.longitude),
        b.toDegrees(r.latitude),
        r.height
      ]);
    }, a = s[s.length - 1], o = a / 0.2 > 500 ? a / 500 : 0.2;
    for (let l = 0; l < a; l += o)
      n(l);
    n(a);
  } else {
    for (const e of i.anchors)
      t.push(e.coordinate);
    i.loop && t.push(t[0]);
  }
  return t;
}
function eM(i) {
  return {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        geometry: {
          type: "LineString",
          coordinates: Rd(i)
        },
        properties: {}
      }
    ]
  };
}
function yC(i) {
  const t = i.vcsMeta && i.vcsMeta.flightOptions ? i.vcsMeta.flightOptions : {};
  return t.anchors = i.features, t;
}
const Fd = {
  name: String,
  coordinate: [Number],
  heading: Number,
  pitch: Number,
  roll: Number,
  duration: Number,
  title: ie(String)
};
function _C(i) {
  return ws(i, Fd) && i.coordinate.length === 3;
}
function Gd(i) {
  S(i, Fd);
  const t = new L(), { name: e } = i;
  let { title: s, heading: r, pitch: n, roll: a, coordinate: o, duration: l } = i;
  return o = o.slice(), {
    get changed() {
      return t;
    },
    get name() {
      return e;
    },
    get coordinate() {
      return o;
    },
    set coordinate(c) {
      S(c, [Number]), S(c.length, 3), Tf(o, c) || (o = c.slice(), t.raiseEvent());
    },
    get heading() {
      return r;
    },
    set heading(c) {
      S(c, Number), r !== c && (r = c, t.raiseEvent());
    },
    get pitch() {
      return n;
    },
    set pitch(c) {
      S(c, Number), n !== c && (n = c, t.raiseEvent());
    },
    get roll() {
      return a;
    },
    set roll(c) {
      S(c, Number), a !== c && (a = c, t.raiseEvent());
    },
    get duration() {
      return l;
    },
    set duration(c) {
      S(c, Number), l !== c && (l = c, t.raiseEvent());
    },
    get title() {
      return s;
    },
    set title(c) {
      S(c, ie(String)), s !== c && (s = c, t.raiseEvent());
    },
    destroy() {
      t.destroy();
    }
  };
}
function tM(i) {
  if (i.cameraPosition)
    return Gd({
      ...i,
      coordinate: i.cameraPosition,
      duration: i.duration ?? 1,
      title: i.properties.title
    });
}
function mc(i) {
  const t = {
    ...i.properties,
    name: i.id ? String(i.id) : Xe(),
    coordinate: i.geometry.coordinates
  };
  if (_C(t))
    return Gd(t);
}
function iM(i) {
  return new It({
    name: i.name,
    cameraPosition: i.coordinate.slice(),
    heading: i.heading,
    pitch: i.pitch,
    roll: i.roll,
    duration: i.duration,
    properties: {
      title: i.title
    }
  });
}
function vC(i) {
  const t = {
    heading: i.heading,
    pitch: i.pitch,
    roll: i.roll,
    duration: i.duration
  };
  return i.title && (t.title = i.title), {
    type: "Feature",
    id: i.name,
    geometry: {
      type: "Point",
      coordinates: i.coordinate.slice()
    },
    properties: t
  };
}
class qs extends Ut {
  constructor(e) {
    super(e);
    h(this, "anchors");
    h(this, "_multiplier");
    h(this, "_loop");
    h(this, "_interpolation");
    /**
     * Raised when anchors are added, removed, moved or changed
     */
    h(this, "anchorsChanged", new L());
    /**
     * Raised when multiplier, loop or interpolation changes.
     */
    h(this, "propertyChanged", new L());
    h(this, "_url");
    h(this, "_readyPromise", null);
    h(this, "_anchorListeners", /* @__PURE__ */ new Map());
    const s = qs.getDefaultOptions(), r = (e.anchors ?? s.anchors).map(mc).filter((n) => !!n);
    this.anchors = Ui.from(r), this._multiplier = k(e.multiplier, s.multiplier), this._loop = ce(e.loop, s.loop), this._interpolation = e.interpolation || s.interpolation, this.anchorsChanged = new L(), this._url = e.url;
  }
  static get className() {
    return "FlightInstance";
  }
  static getDefaultOptions() {
    return {
      multiplier: 1,
      loop: !1,
      interpolation: "spline",
      anchors: []
    };
  }
  get initialized() {
    return !!this._readyPromise;
  }
  get multiplier() {
    return this._multiplier;
  }
  set multiplier(e) {
    S(e, Number), this._multiplier !== e && (this._multiplier = e, this.propertyChanged.raiseEvent("multiplier"));
  }
  /**
   * Whether this flight represents a circular flight path or not
   */
  get loop() {
    return this._loop;
  }
  set loop(e) {
    S(e, Boolean), this._loop !== e && (this._loop = e, this.propertyChanged.raiseEvent("loop"));
  }
  get interpolation() {
    return this._interpolation;
  }
  set interpolation(e) {
    S(e, je("linear", "spline")), this._interpolation !== e && (this._interpolation = e, this.propertyChanged.raiseEvent("interpolation"));
  }
  initialize() {
    if (!this._readyPromise) {
      this._url ? this._readyPromise = ms(this._url).then((e) => {
        const s = yC(e);
        (s.anchors ?? []).map(mc).filter((r) => !!r).forEach((r) => this.anchors.add(r)), this._multiplier = s.multiplier ?? this._multiplier, this._loop = s.loop ?? this._loop, this._interpolation = s.interpolation ?? this._interpolation;
      }) : this._readyPromise = Promise.resolve();
      for (const e of this.anchors)
        this._anchorListeners.set(e.name, e.changed.addEventListener(() => {
          this.anchorsChanged.raiseEvent();
        }));
      this.anchors.added.addEventListener((e) => {
        this._anchorListeners.set(e.name, e.changed.addEventListener(() => {
          this.anchorsChanged.raiseEvent();
        })), this.anchorsChanged.raiseEvent();
      }), this.anchors.removed.addEventListener((e) => {
        var s;
        (s = this._anchorListeners.get(e.name)) == null || s(), this._anchorListeners.delete(e.name), this.anchorsChanged.raiseEvent();
      }), this.anchors.moved.addEventListener(() => {
        this.anchorsChanged.raiseEvent();
      });
    }
    return this._readyPromise;
  }
  /**
   * checks if this flightInstance is valid. To be valid, a flight must have at least 2 anchors.
   * @returns
   */
  isValid() {
    return this.anchors.size >= 2;
  }
  /**
   * returns an options object for this flight. if this flight was configured via an URL, only the url will be configured.
   * @returns
   */
  toJSON() {
    const e = super.toJSON();
    if (this._url)
      return e.url = this._url, e;
    const s = qs.getDefaultOptions();
    return this._multiplier !== s.multiplier && (e.multiplier = this._multiplier), this._loop !== s.loop && (e.loop = this._loop), this._interpolation !== s.interpolation && (e.interpolation = this._interpolation), this.anchors.size > 0 && (e.anchors = [...this.anchors].map(vC)), e;
  }
  destroy() {
    this.anchorsChanged.destroy(), yi(this.anchors), this._anchorListeners.clear(), super.destroy();
  }
}
function SC() {
  let i = 0, t = 0, e = 0, s = [];
  return {
    get startTime() {
      return t;
    },
    get endTime() {
      return e;
    },
    get currentTime() {
      return i;
    },
    get times() {
      return s;
    },
    currentSystemTime: void 0,
    changed: new L(),
    setCurrentTime(r) {
      return i = r, this.changed.raiseEvent(this), this.currentTime;
    },
    reset() {
      i = 0, t = 0, e = 0, s = [], this.changed.raiseEvent(this);
    },
    setTimes(r) {
      s = r.slice(), e = s[s.length - 1], this.changed.raiseEvent(this);
    },
    destroy() {
      this.changed.destroy();
    }
  };
}
async function wC(i, t) {
  S(i, qs), S(t, kd);
  let e = t.maps.activeMap instanceof B ? t.maps.activeMap : t.maps.getByType(B.className)[0];
  if (!e)
    throw new Error("Cannot start a flight player without a cesium map");
  await i.initialize();
  const s = SC();
  let r = "stopped";
  const n = new L(), a = (E) => {
    r = E, n.raiseEvent(r);
  };
  let o, l, c, d, u;
  const f = () => {
    r !== "stopped" && (c && (c(), c = void 0), d && (d(), d = void 0), a("stopped"), s.currentSystemTime = void 0, s.setCurrentTime(0));
  }, g = () => {
    if (!i.isValid())
      f(), s.reset();
    else {
      const E = Nd(i);
      ({ destinationSpline: o, quaternionSpline: l } = E);
      const { times: I } = E;
      s.setTimes(I);
    }
  };
  g();
  const m = [
    i.anchorsChanged.addEventListener(g),
    i.propertyChanged.addEventListener((E) => {
      (E === "interpolation" || E === "loop") && g();
    }),
    t.maps.mapActivated.addEventListener(() => {
      f(), t.maps.activeMap instanceof B && (e = t.maps.activeMap);
    })
  ], p = (E) => {
    if (o && l)
      return {
        destination: o.evaluate(E),
        orientation: us.fromQuaternion(l.evaluate(E))
      };
    he("FlightPlayer").error("cannot evaluate spline");
  }, y = (E) => {
    const I = Date.now() / 1e3;
    s.currentSystemTime || (s.currentSystemTime = I);
    const R = I - s.currentSystemTime;
    if (s.currentSystemTime = I, r === "paused") {
      d && (d(), d = void 0);
      return;
    }
    if (s.setCurrentTime(s.currentTime + R * i.multiplier), s.currentTime > s.endTime)
      if (i.loop && s.endTime > 0)
        for (; s.currentTime > s.endTime; )
          s.setCurrentTime(s.currentTime - s.endTime);
      else
        f();
    else if (s.currentTime < s.startTime)
      if (i.loop)
        s.setCurrentTime(s.endTime + s.currentTime);
      else {
        s.setCurrentTime(s.startTime);
        return;
      }
    const D = p(s.currentTime);
    D && E.camera.setView(D), r === "playing" && !d && (d = t.maps.requestExclusiveMapControls({ apiCalls: !0, keyEvents: !0, pointerEvents: !0 }, f));
  }, v = () => {
    if (!i.isValid()) {
      he("FlightPlayer").error(`cannot play invalid flight ${i.name}`);
      return;
    }
    if (r === "playing")
      return;
    if (!(t.maps.activeMap instanceof B)) {
      he("FlightPlayer").warning("cannot play without a cesium map active");
      return;
    }
    if (r === "paused") {
      a("playing");
      return;
    }
    c && (c(), c = void 0), d && (d(), d = void 0);
    const E = e.getScene();
    E && (c = E.postRender.addEventListener(y), s.currentSystemTime = void 0, a("playing"));
  }, w = (E) => {
    var I;
    if (!i.isValid()) {
      he("FlightPlayer").error(`cannot goToTime of invalid flight ${i.name}`);
      return;
    }
    if (E > s.endTime) {
      he("FlightPlayer").warning(`time: ${E} out of range`);
      return;
    }
    if (s.currentSystemTime = void 0, s.setCurrentTime(E), r !== "playing") {
      const R = p(s.currentTime);
      R && ((I = e.getScene()) == null || I.camera.setView(R));
    }
  }, C = new L(), x = () => {
    c && (c(), c = void 0), d && (d(), d = void 0), u != null && clearTimeout(u), m.forEach((E) => {
      E();
    }), s.destroy(), n.destroy(), C.raiseEvent(), C.destroy();
  };
  return m.push(t.flights.removed.addEventListener((E) => {
    E === i && x();
  }), t.flights.added.addEventListener((E) => {
    E.name === i.name && x();
  })), {
    get flightInstanceName() {
      return i.name;
    },
    get clock() {
      return s;
    },
    get state() {
      return r;
    },
    get stateChanged() {
      return n;
    },
    get destroyed() {
      return C;
    },
    play: v,
    stop: f,
    pause() {
      r === "playing" && a("paused");
    },
    goToTime: w,
    /**
     * forwards the currentTime to the next anchor
     */
    forward() {
      const E = s.currentTime, I = s.times.find((R) => R > E) || s.times[s.times.length - 1];
      w(I);
    },
    /**
     * resets the currentTime to the previous anchor
     */
    backward() {
      const E = s.currentTime;
      let I = s.times.findIndex((D) => D >= E) - 1;
      u != null && (I -= 1, clearTimeout(u)), I < 0 && (I = 0);
      const R = s.times[I];
      w(R), u = window.setTimeout(() => {
        u = void 0;
      }, 700);
    },
    destroy: x
  };
}
class CC extends jt {
  constructor(e) {
    super();
    h(this, "_app");
    h(this, "_player");
    h(this, "playerChanged");
    h(this, "_playerDestroyedListener");
    this._app = e, this._player = void 0, this.playerChanged = new L(), this._playerDestroyedListener = () => {
    };
  }
  get player() {
    return this._player;
  }
  remove(e) {
    var s;
    ((s = this._player) == null ? void 0 : s.flightInstanceName) === e.name && (this._player.stop(), this._player.destroy()), super.remove(e);
  }
  /**
   * Creates a FlightPlayer for a flight instance, if not already existing for provided instance
   * @param flight
   */
  async setPlayerForFlight(e) {
    var s;
    return ((s = this._player) == null ? void 0 : s.flightInstanceName) === e.name ? this._player : (this._player && (this._playerDestroyedListener(), this._player.stop(), this._player.destroy()), this._player = await wC(e, this._app), this.playerChanged.raiseEvent(this._player), this._playerDestroyedListener = this._player.destroyed.addEventListener(() => {
      this._player = void 0, this.playerChanged.raiseEvent(void 0);
    }), this._player);
  }
  destroy() {
    this._player && (this._player.stop(), this._player.destroy(), this._player = void 0), this.playerChanged.destroy(), this._playerDestroyedListener(), super.destroy();
  }
}
function hr() {
  return he("init");
}
const Da = /* @__PURE__ */ new Map(), MC = "_defaultDynamicModule";
class kd {
  /**
   * @param  options
   */
  constructor(t = {}) {
    h(this, "_id");
    h(this, "name");
    h(this, "description");
    h(this, "properties");
    h(this, "_defaultDynamicModule");
    h(this, "_dynamicModule");
    h(this, "_dynamicModuleIdChanged");
    /**
     * represents the current Locale.
     */
    h(this, "_locale");
    /**
     * fires if the current Locale changes.
     */
    h(this, "_localeChanged");
    h(this, "_mapClassRegistry");
    h(this, "_maps");
    h(this, "_layerClassRegistry");
    h(this, "_layers");
    h(this, "_obliqueCollections");
    h(this, "_viewpoints");
    h(this, "_styleClassRegistry");
    h(this, "_styles");
    h(this, "_modules");
    h(this, "_hiddenObjects");
    h(this, "_flights");
    h(this, "_categoryClassRegistry");
    h(this, "_categories");
    h(this, "_displayQuality");
    h(this, "_destroyed");
    h(this, "_moduleMutationChain");
    h(this, "_categoryItemClassRegistry");
    h(this, "_tileProviderClassRegistry");
    h(this, "_featureProviderClassRegistry");
    this._id = (t == null ? void 0 : t._id) || Xe(), this.name = t.name ?? this._id, this.description = t.description, this.properties = t.properties, this._defaultDynamicModule = new al({ _id: MC }), this._dynamicModule = this._defaultDynamicModule;
    const e = () => this._dynamicModule._id;
    this._dynamicModuleIdChanged = new L(), this._locale = mC(), this._localeChanged = new L(), this._mapClassRegistry = new pi(Ks), this._maps = _i(new Zl(), e, void 0, dv.bind(null, this), ci), this._layerClassRegistry = new pi(ke), this._layers = _i(this._maps.layerCollection, e, mv.bind(null, this), gv.bind(null, this), st, pv), this._layers.locale = this.locale, this._obliqueCollections = _i(new jt(), e, void 0, (s) => new ps(s), ps), this._viewpoints = _i(new jt(), e, void 0, fv, It), this._styleClassRegistry = new pi(mn), this._styles = _i(new jt(), e, void 0, (s) => ei(this._styleClassRegistry, s), li), this._modules = new Ui("_id"), this._modules.add(this._dynamicModule), this._hiddenObjects = pC(e, this._layers.globalHider), this._flights = _i(new CC(this), e, void 0, (s) => new qs(s)), this._categoryClassRegistry = new pi(Iu), this._categories = new uw(this), this._displayQuality = new Ta(this), this._destroyed = new L(), this._moduleMutationChain = { running: !1, items: [] }, this._categoryItemClassRegistry = new pi(new Qi()), this._tileProviderClassRegistry = new pi(Js), this._featureProviderClassRegistry = new pi(Ll), Da.set(this._id, this);
  }
  get id() {
    return this._id;
  }
  get locale() {
    return this._locale;
  }
  /**
   * sets the locale of the vcsApp and the linked layerCollection.
   * This will trigger the localeChanged Event.
   * @param  value new locale with 2 letters
   */
  set locale(t) {
    if (S(t, String), t.length !== 2) {
      hr().warning('Provide a valid locale, for example "en", "de" with max. 2 letters');
      return;
    }
    this._locale !== t && (this._locale = t, this.layers.locale = t, this._localeChanged.raiseEvent(t));
  }
  get localeChanged() {
    return this._localeChanged;
  }
  get maps() {
    return this._maps;
  }
  get layers() {
    return this._layers;
  }
  get obliqueCollections() {
    return this._obliqueCollections;
  }
  get viewpoints() {
    return this._viewpoints;
  }
  get styles() {
    return this._styles;
  }
  get categories() {
    return this._categories;
  }
  get hiddenObject() {
    return this._hiddenObjects;
  }
  get flights() {
    return this._flights;
  }
  get displayQuality() {
    return this._displayQuality;
  }
  get destroyed() {
    return this._destroyed;
  }
  get modules() {
    return [...this._modules];
  }
  get moduleAdded() {
    return this._modules.added;
  }
  get moduleRemoved() {
    return this._modules.removed;
  }
  get dynamicModuleId() {
    return this._dynamicModule._id;
  }
  get dynamicModuleIdChanged() {
    return this._dynamicModuleIdChanged;
  }
  get mapClassRegistry() {
    return this._mapClassRegistry;
  }
  get layerClassRegistry() {
    return this._layerClassRegistry;
  }
  get styleClassRegistry() {
    return this._styleClassRegistry;
  }
  get categoryClassRegistry() {
    return this._categoryClassRegistry;
  }
  get categoryItemClassRegistry() {
    return this._categoryItemClassRegistry;
  }
  get tileProviderClassRegistry() {
    return this._tileProviderClassRegistry;
  }
  get featureProviderClassRegistry() {
    return this._featureProviderClassRegistry;
  }
  getModuleById(t) {
    return this._modules.getByKey(t);
  }
  async _parseModule(t) {
    const { config: e } = t;
    e.projection && b0(e.projection), await this._styles.parseItems(e.styles, t._id), await this._layers.parseItems(e.layers, t._id), await this._obliqueCollections.parseItems(e.obliqueCollections, t._id), await this._viewpoints.parseItems(e.viewpoints, t._id), await this._maps.parseItems(e.maps, t._id), await this._hiddenObjects.parseItems(e.hiddenObjects, t._id), await this._flights.parseItems(e.flights, t._id), Array.isArray(e.categories) && await Promise.all(e.categories.map(async ({ name: s, items: r }) => {
      await this._categories.parseCategoryItems(s, r, t._id);
    }));
  }
  async _setModuleState(t) {
    const { config: e } = t;
    if ([...this._layers].filter((s) => s[Je] === t._id).forEach((s) => {
      s.activeOnStartup && s.activate().catch((r) => {
        hr().error(`Failed to activate active on startup layer ${s.name}`), hr().error(String(r));
      });
    }), e.startingObliqueCollectionName) {
      const s = this._obliqueCollections.getByKey(e.startingObliqueCollectionName);
      s && await Promise.all([...this._maps].filter((r) => r instanceof Ae).map((r) => r.setCollection(s)));
    }
    if (e.startingMapName ? await this._maps.setActiveMap(e.startingMapName) : !this._maps.activeMap && this._maps.size > 0 && await this._maps.setActiveMap([...this._maps][0].name), e.startingViewpointName && this._maps.activeMap) {
      const s = this._viewpoints.getByKey(e.startingViewpointName);
      s && await this._maps.activeMap.gotoViewpoint(s);
    }
  }
  /**
   * When adding multiple modules, adding of previous modules are awaited.
   * If an invalid module is added an error is thrown and already added items of invalid module are removed.
   * @param module
   */
  async addModule(t) {
    S(t, al);
    const e = async () => {
      try {
        if (this._modules.hasKey(t._id)) {
          hr().info(`module with id ${t._id} already loaded`);
          return;
        }
        await this._parseModule(t), await this._setModuleState(t), this._modules.add(t);
      } catch (s) {
        throw await this._removeModule(t._id), s;
      }
    };
    return new Promise((s, r) => {
      this._moduleMutationChain.items.push({
        moduleId: t._id,
        mutation: e,
        resolve: s,
        reject: r
      }), this._startModuleMutationChain();
    });
  }
  _startModuleMutationChain() {
    if (!this._moduleMutationChain.running) {
      const t = this._moduleMutationChain.items.shift();
      if (t)
        try {
          this._moduleMutationChain.running = !0, t.mutation().then(() => t.resolve()).catch((e) => t.reject(e)).finally(() => {
            this._moduleMutationChain.running = !1, this._startModuleMutationChain();
          });
        } catch (e) {
          t.reject(e), this._moduleMutationChain.running = !1, this._startModuleMutationChain();
        }
    }
  }
  serializeModule(t) {
    if (S(t, String), !this._modules.hasKey(t))
      throw new Error("VcsModule is not managed by this app, call add(module) before");
    const e = this._modules.getByKey(t).toJSON();
    return e.maps = this._maps.serializeModule(t), e.layers = this._layers.serializeModule(t), e.obliqueCollections = this._obliqueCollections.serializeModule(t), e.viewpoints = this._viewpoints.serializeModule(t), e.styles = this._styles.serializeModule(t), e.hiddenObjects = this._hiddenObjects.serializeModule(t), e.flights = this._flights.serializeModule(t), e.categories = [...this._categories].map((s) => s.serializeModule(t)).filter((s) => !!s), e;
  }
  /**
   * sets the given module as the dynamic
   * @param  module
   */
  setDynamicModule(t) {
    if (!this._modules.has(t))
      throw new Error("VcsModule is not managed by this app, call add(module) before");
    this._dynamicModule !== t && (this._dynamicModule = t, this.dynamicModuleIdChanged.raiseEvent(this.dynamicModuleId));
  }
  /**
   * resets the dynamic VcsModule to the "defaultDynamicModule"
   */
  resetDynamicModule() {
    this.setDynamicModule(this._defaultDynamicModule);
  }
  async _removeModule(t) {
    await Promise.all([
      this._maps.removeModule(t),
      this._layers.removeModule(t),
      this._viewpoints.removeModule(t),
      this._styles.removeModule(t),
      this._obliqueCollections.removeModule(t),
      this._hiddenObjects.removeModule(t),
      this._flights.removeModule(t)
    ]);
  }
  async removeModule(t) {
    const e = async () => {
      const s = this._modules.getByKey(t);
      if (!s) {
        hr().info(`module with id ${t} has already been removed`);
        return;
      }
      await this._removeModule(t), this._modules.remove(s);
    };
    return new Promise((s, r) => {
      this._moduleMutationChain.items.push({
        moduleId: t,
        mutation: e,
        resolve: s,
        reject: r
      }), this._startModuleMutationChain();
    });
  }
  /**
   * Destroys the app and all its collections, their content and ui managers.
   */
  destroy() {
    this._moduleMutationChain.running = !1, this._moduleMutationChain.items.splice(0), Object.defineProperty(this, "_moduleMutationChain", {
      get() {
        throw new Error("VcsApp was destroyed");
      }
    }), Da.delete(this._id), yi(this._maps), yi(this._layers), yi(this._obliqueCollections), yi(this._viewpoints), yi(this._styles), yi(this._categories), this._modules.destroy(), this._hiddenObjects.destroy(), this._mapClassRegistry.destroy(), this._layerClassRegistry.destroy(), this._styleClassRegistry.destroy(), this._categoryClassRegistry.destroy(), this._categoryItemClassRegistry.destroy(), this._tileProviderClassRegistry.destroy(), this._featureProviderClassRegistry.destroy(), this._displayQuality.destroy(), this.destroyed.raiseEvent(), this.destroyed.destroy(), this.localeChanged.destroy(), this.dynamicModuleIdChanged.destroy();
  }
}
function sM(i) {
  return Da.get(i);
}
window.vcs = window.vcs || {};
window.vcs.apps = Da;
window.vcs.createModuleFromConfig = (i) => new al(i);
function zd(i) {
  if (!i)
    return !1;
  const t = i.getType();
  return t === "LineString" ? Gl(i) : t === "Polygon" ? Ku(i) : t === "Point" ? nd(i) : t === "Circle" ? td(i) : !1;
}
const Jl = Symbol("Vertex"), wn = Symbol("VertexIndex"), Te = Symbol("Handler"), Oi = Symbol("MouseOver"), Kl = [
  "olcs_altitudeMode",
  "olcs_groundLevel",
  "olcs_heightAboveGround"
], pc = [
  "altitudeMode",
  "groundLevel",
  "heightAboveGround"
];
function yc(i, t, e) {
  i[t] = e;
}
function Hd(i, t, e) {
  return pc.forEach((s) => {
    yc(i.vectorProperties, s, t.vectorProperties[s]);
  }), t.vectorProperties.propertyChanged.addEventListener((s) => {
    pc.forEach((r) => {
      s.includes(r) && (yc(i.vectorProperties, r, t.vectorProperties[r]), r === "altitudeMode" && (e == null || e()));
    });
  });
}
function tr(i) {
  const t = {};
  return Kl.forEach((e) => {
    const s = i.get(e);
    s != null && (t[e] = s);
  }), t;
}
function ir(i, t, e) {
  const s = new Ve(i);
  s[ze] = !0;
  const r = new ue({
    geometry: s,
    ...t
  });
  return r[Jl] = !0, r[wn] = e, r[_n] = !0, r[pe] = !0, r;
}
function Cn(i) {
  return i instanceof ue && !!i[Jl];
}
function Mn(i) {
  let t = !1;
  const e = new Array(i.length * 3);
  i.forEach((r, n) => {
    const a = r.getGeometry().getCoordinates();
    t = t || a.length === 2, e[n * 3] = a[0], e[n * 3 + 1] = a[1], e[n * 3 + 2] = a[2];
  });
  const s = new Array(i.length);
  for (let r = 0; r < i.length; r++) {
    const n = [e[r * 3], e[r * 3 + 1]];
    t || (n[2] = e[r * 3 + 2]), s[r] = n;
  }
  return {
    coordinates: s,
    layout: t ? "XY" : "XYZ"
  };
}
let Me = new H(), Kt = new H(), Ao = new H(), ot = new _(), De = new _(), Do = new _();
function an(i, t, e) {
  Me = H.fromElements(t[0] - i[0], t[1] - i[1], Me), Me.equals(H.ZERO) && (Me = H.fromElements(1, 1, Me)), Me = H.normalize(Me, Me), Kt = H.fromElements(e[0] - i[0], e[1] - i[1], Kt);
  const s = H.dot(Me, Kt);
  return Me = H.multiplyByScalar(Me, s, Me), [
    Me.x + i[0],
    Me.y + i[1],
    e[2]
  ];
}
function xC(i, t, e, s) {
  ot = _.fromElements(t[0] - i[0], t[1] - i[1], t[2] - i[2], ot), De = _.fromElements(e[0] - i[0], e[1] - i[1], e[2] - i[2], De), Do = _.fromElements(e[0] - t[0], e[1] - t[1], e[2] - e[2], Do);
  const r = _.magnitude(ot);
  return r < _.magnitude(De) || r < _.magnitude(Do) ? !1 : (ot = _.normalize(ot, ot), De = _.normalize(De, De), ot.equalsEpsilon(De, s || b.EPSILON5));
}
function EC(i, t, e, s) {
  Me = H.fromElements(t[0] - i[0], t[1] - i[1], Me), Kt = H.fromElements(e[0] - i[0], e[1] - i[1], Kt), Ao = H.fromElements(e[0] - t[0], e[1] - t[1], Ao);
  const r = H.magnitude(Me);
  return r < H.magnitude(Kt) || r < H.magnitude(Ao) ? !1 : (Me = H.normalize(Me, Me), Kt = H.normalize(Kt, Kt), Me.equalsEpsilon(Kt, s || b.EPSILON5));
}
function Bd(i, t) {
  return ot = wt(i, ot), De = t.globe.ellipsoid.geodeticSurfaceNormal(ot, De), De = _.cross(t.camera.rightWC, De, De), De = _.normalize(De, De), oe.fromPointNormal(ot, De);
}
function rM(i, t) {
  return ot = wt(i, ot), De = t.globe.ellipsoid.geodeticSurfaceNormal(ot, De), oe.fromPointNormal(ot, De);
}
function Qt(i, t, e) {
  const s = t.getPickRay(e, new Xc()), r = Og.rayPlane(s, i);
  return r ? ee.fromCartesian(r) : ee.ZERO;
}
async function nM(i, t) {
  if (he("editor helpers").deprecate("drapeGeometryOnTerrain", "drapeGeometryOnTerrain is deprecated and will be removed in 6.1. Use drapeGeometryOnSurface instead."), t instanceof B) {
    const e = i.getCoordinates(), s = Wt(i, e);
    await t.getHeightFromTerrain(s), i.setCoordinates(e, "XYZ");
  }
}
async function aM(i, t) {
  if (he("editor helpers").deprecate("placeGeometryOnTerrain", "place geometry on terrain is deprecated and will be removed in 6.1. Use placeGeometryOnSurface instead."), t instanceof B) {
    const e = i.getCoordinates(), s = Wt(i, e);
    await t.getHeightFromTerrain(s);
    let r = 1 / 0;
    s.forEach((n) => {
      r > n[2] && (r = n[2]);
    }), s.forEach((n) => {
      n[2] = r;
    }), i.setCoordinates(e, "XYZ");
  }
}
const OC = `<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19">
  <g id="pen">
    <path d=" M 14.744 18.702 L 12.814 16.772 L 16.773 12.814 L 18.703 14.744 C 19.099 15.159 19.099 15.812 18.703 16.228 L 16.228 18.702 C 15.813 19.097 15.16 19.097 14.744 18.702 Z  M 3.959 0.002 L 15.635 11.679 L 11.678 15.637 L 0 3.962 L 0 0.002 L 3.959 0.002 Z " fill="rgb(0,0,0)"/>
    <path d=" M 0.75 0.846 L 3.641 0.846 L 14.532 11.768 L 11.641 14.659 L 0.75 3.581 L 0.75 0.846 Z " fill="rgb(255,255,255)"/>
    <path d=" M 16.75 14.018 L 18.242 15.511 L 15.414 18.339 L 13.881 16.805 L 16.75 14.018 Z " fill="rgb(255,255,255)"/>
  </g>
</svg>`, _t = {
  // TODO these can now be designed custom. IE11 no linger required
  auto: "auto",
  scaleNESW: "nesw-resize",
  scaleNWSE: "nwse-resize",
  rotate: "crosshair",
  translate: "move",
  select: "pointer",
  edit: `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(OC)}"), pointer`,
  // fa pencil
  translateVertex: "move",
  // fa-stack pointer-move
  removeVertex: "no-drop",
  // fa-stack pencil-minus
  insertVertex: "cell",
  // fa-stack pencil-plus
  addToSelection: "cell",
  // fa-stack pointer-black
  removeFromSelection: "not-allowed"
};
class bC extends ae {
  constructor(e) {
    super(P.MOVE, (e ? F.NONE : F.NONE | F.SHIFT) | F.CTRL);
    h(this, "_currentVertex", null);
    h(this, "cursorStyle");
    this.setActive();
  }
  pipe(e) {
    var s;
    return Cn(e.feature) ? this._currentVertex = e.feature : this._currentVertex = null, !this.cursorStyle && ((s = e.map) != null && s.target) && (this.cursorStyle = e.map.target.style), this._evaluate(e.key), Promise.resolve(e);
  }
  modifierChanged(e) {
    this._evaluate(e);
  }
  setActive(e) {
    super.setActive(e), this.reset();
  }
  /**
   * Reset the cursorStyle to auto
   */
  reset() {
    this.cursorStyle && this.cursorStyle.cursor && (this.cursorStyle.cursor = _t.auto);
  }
  _evaluate(e) {
    var s;
    this.cursorStyle && (this._currentVertex ? (e === F.SHIFT ? this.cursorStyle.cursor = _t.removeVertex : this.cursorStyle.cursor = _t.translateVertex, this.cursorStyle[Oi] = this.id) : ((s = this.cursorStyle) == null ? void 0 : s[Oi]) === this.id && (this.cursorStyle.cursor = _t.auto, delete this.cursorStyle[Oi]));
  }
  destroy() {
    this.reset(), super.destroy();
  }
}
const Ka = ["orthogonal", "parallel", "vertex", "edge"];
let No = new H(), Xt = new H();
const PC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABkCAYAAAA2VDb+AAACmElEQVR4Xu2a3zHFQBjFz60AFeDNGypABcaTVzqgAlSADuiACuiADtCBDpgzk525Yyb5cpNNzibOvt652f1+3/n+bbIA8IP6tWj4bRY/0UADsAIcArUEnANmkemCGHcSdBJ0EnQSrCPgKuAqMHMCngU8DHka9DjsVtitsFtht8JuhWsIeBaYeScMt8Juhd0KuxV2K+xWuJ7ANoDPOZfCqAzSdgJ4AvAK4HluMNoA+GszYdxXQCbPowuAZDRBXE49RPoASCAeANxMFUQOAAnEXaWISYVFTgA0nInyBMD3VCjkBpCqBiG8TwHCEACS3ecAmB+KXhGAfQCHAM4A7HawhOXyosP/RvtLBGD5RoggrgEcrHi6opWwCoBkdxcQxULoAiCBoLRvW6qBVeGoxMTYBwBtpxrYEa61AFEkhL4AaPdWBaFNkuRgxQmzmJUDAI1Zr5qgNhDYNjOZFrFyAVgFAkOB5bWIe4acAFI4sAOMcgLzBrtF+coNgAbtVeEQQWBV4OwgXUMAoEGM8avAsiIS4lAAaDsN3AwgMBdIh6YhAbBHeAkAyGeFIQHQdia74wYI8jAYGgAT4lugAlYDgpKsoQG0yQWP1bg9WwBRRWBjtCGxHhjl+wDOCh+BgQQguUccIwRoO0td05wga4rGAhBVA75g4bX66GssAFEekPUDEQCOrjnWDoDThgd9qW6QIwA5jC/6GQYQfCVWtPdyHM4KsAKavxPMobKin8EQKOaGVkFq+d2fYn/5ngYgd4H4AFaA2AHy7a0AuQvEB7ACxA6Qb28FyF0gPoAVIHaAfHsrQO4C8QGsALED5NtbAXIXiA9gBYgdIN/eCpC7QHwAK0DsAPn2VoDcBeIDWAFiB8i3twLkLhAf4N8r4Bch+4Nf5+N6mQAAAABJRU5ErkJggg==";
let Ro;
function LC() {
  return Ro || (Ro = new K({
    image: new ni({
      src: PC,
      scale: 0.25,
      anchor: [0.5, 1]
    })
  })), Ro;
}
const IC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAALEwAACxMBAJqcGAAAAd1JREFUeJzt00EKwkAQRcFEPGyOpKfVE/iyiDIzWLVv+DS8bQMAAAAAAAAAAAAAAAAAAAAAAAAAAID/so8esIDj4v3jKys+m33f0gRy7nXx/tc/nn3f0m6jB8DMBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBAEAkEgEAQCQSAQBAJBIBDuowcs4Dl6wInZ9wEAAAAAAAAAAAAAAAAAAAAAAAAAAAALeQNcNQZTV+qErgAAAABJRU5ErkJggg==";
let Fo;
function TC() {
  return Fo || (Fo = new K({
    image: new ni({
      src: IC,
      scale: 0.1,
      anchor: [0.5, 1]
    })
  })), Fo;
}
let Go;
function AC() {
  return Go || (Go = new K({
    image: new Us({
      radius: 6,
      points: 4,
      fill: new et({
        color: [255, 255, 255, 0.4]
      }),
      stroke: new Be({
        color: ya,
        width: 1
      })
    })
  })), Go;
}
const Ft = b.toRadians(5);
function DC(i, t, e) {
  No = H.fromElements(t[0] - i[0], t[1] - i[1], No);
  const s = lh.fromArray([0, 1, -1, 0]);
  Xt = lh.multiplyByVector(s, No, Xt), Xt = H.normalize(Xt, Xt), Xt = H.multiplyByScalar(Xt, 1e-4, Xt);
  const r = [
    Xt.x + t[0],
    Xt.y + t[1],
    e[2]
  ];
  return an(t, r, e);
}
function NC(i, t, e) {
  const s = an(i, t, e), r = DC(i, t, e), n = oi(s, e), a = oi(r, e);
  return n > a ? r : s;
}
function RC(i, t, e) {
  let s = e + b.PI_OVER_TWO;
  s = s > b.TWO_PI ? s - b.TWO_PI : s;
  const r = [
    i[0] + 100 * Math.cos(s),
    i[1] - 100 * Math.sin(s),
    i[2]
  ];
  return an(i, r, t);
}
function FC(i, t, e, s) {
  const r = bi(t, i), n = bi(e, t), a = Math.abs(n - r);
  if (a < Ft || // 5
  a > b.PI_OVER_TWO - Ft && a < b.PI_OVER_TWO + Ft || // 90 +/- 5
  a > b.PI - Ft && a < b.PI + Ft || // 180 +/- 5
  a > b.THREE_PI_OVER_TWO - Ft && a < b.THREE_PI_OVER_TWO + Ft || // 280 +/- 5
  a > b.TWO_PI - Ft)
    return {
      type: "orthogonal",
      snapped: NC(e, t, i),
      otherVertexIndex: s
    };
}
function GC(i, t, e, s) {
  const r = bi(t, i), n = e.length;
  for (let a = 0; a < n; a++) {
    const o = e[a];
    if (o >= 0) {
      const l = Math.abs(o - r);
      if (l < Ft || // 5
      l > b.PI - Ft && l < b.PI + Ft || // 180 +/- 5
      l > b.TWO_PI - Ft)
        return {
          type: "parallel",
          snapped: RC(t, i, o),
          otherVertexIndex: s,
          parallelIndex: a
        };
    }
  }
}
function ki(i, t, e, s, r, n, a = !0, o = !0, l = Y.CLAMP_TO_GROUND) {
  let c = a ? FC(i, t, e, r) : void 0;
  !c && o && (c = GC(i, t, s, r));
  const d = i.length === 2 || Ot(l) ? oi : Ou;
  if (c != null && c.snapped && d(c.snapped, i) <= n)
    return c;
}
function Ql(i, t, e, s = !0, r = !0, n = Y.CLAMP_TO_GROUND) {
  let a = 1 / 0, o;
  const l = t.length === 2 || Ot(n) ? oi : Ou;
  return s && i.forEach((c) => {
    const d = c.getFlatCoordinates(), u = c.getStride(), { length: f } = d;
    for (let g = 0; g < f; g += u) {
      const m = [d[g], d[g + 1]];
      u > 2 && (m[2] = d[g + 2]);
      const p = l(m, t);
      p < a && p <= e && (a = p, o ? (o.type = "vertex", o.snapped = m) : o = {
        type: "vertex",
        snapped: m
      });
    }
  }), !o && r && (a = 1 / 0, i.forEach((c) => {
    const d = c.getClosestPoint(t), u = l(d, t);
    u < a && u <= e && (a = u, o ? (o.type = "edge", o.snapped = d) : o = {
      type: "edge",
      snapped: d
    });
  })), o;
}
function eh(i, t, e) {
  const s = i.map((r) => {
    let n;
    if ((r == null ? void 0 : r.type) === "orthogonal" && r.otherVertexIndex > -1)
      n = new Fe({
        geometry: new Ve(t[r.otherVertexIndex])
      }), n.setStyle(LC);
    else if ((r == null ? void 0 : r.type) === "parallel" && r.parallelIndex > -1) {
      const { parallelIndex: a } = r, o = a !== t.length - 1 ? a + 1 : 0, l = Va(t[a], t[o]);
      n = new Fe({
        geometry: new Ve(l)
      }), n.setStyle(TC());
    } else (r == null ? void 0 : r.type) === "vertex" ? (n = new Fe({
      geometry: new Ve(r.snapped),
      olcs_allowPicking: !1,
      olcs_primitiveOptions: {
        type: Tt.BOX,
        geometryOptions: {
          minimum: [-3, -3, -3],
          maximum: [3, 3, 3]
        },
        depthFailColor: "rgba(150,147,147,0.47)"
      },
      olcs_modelAutoScale: !0
    }), n.setStyle(AC())) : (r == null ? void 0 : r.type) === "edge" && (n = new Fe({
      geometry: new Ve(r.snapped),
      olcs_allowPicking: !1,
      olcs_primitiveOptions: {
        type: Tt.SPHERE,
        geometryOptions: {
          radius: 3
        },
        depthFailColor: "rgba(150,147,147,0.47)"
      },
      olcs_modelAutoScale: !0
    }));
    if (n) {
      const a = n.getGeometry();
      a[ze] = !0, a[hi] = !0, n[_n] = !0;
    }
    return n;
  }).filter((r) => !!r);
  return ui(e.vectorProperties.altitudeMode) && s.forEach((r) => {
    r.set("olcs_altitudeMode", "absolute");
  }), e.addFeatures(s), () => {
    e.removeFeaturesById(s.map((r) => r.getId()));
  };
}
function Vd(i, t, e) {
  var n, a;
  const s = (n = i[0]) == null ? void 0 : n.snapped, r = (a = i[1]) == null ? void 0 : a.snapped;
  if (s && r && (i[0].type === "orthogonal" || i[0].type === "parallel") && (i[1].type === "orthogonal" || i[1].type === "parallel")) {
    const o = t[i[0].otherVertexIndex], l = t[i[1].otherVertexIndex];
    if (o && l) {
      const c = I0([s, o], [r, l]);
      if (c && oi(c, s) <= e)
        return [c[0], c[1], s[2]];
    }
  }
  if (r)
    return r;
  if (s)
    return s;
}
function kC(i) {
  const t = i.length - 2;
  if (t > 0) {
    const e = new Array(t);
    for (let s = 0; s < t; s++)
      e[s] = bi(i[s], i[s + 1]);
    return e;
  }
  return [];
}
class zC extends ae {
  constructor(e, s = [...Ka]) {
    super(P.CLICKMOVE | P.DBLCLICK, F.NONE | F.CTRL);
    h(this, "_coordinates", []);
    h(this, "_bearings", []);
    h(this, "_scratchLayer");
    h(this, "_isPolygon", !1);
    h(this, "_coordinatesDirty", !1);
    h(this, "_geometryLister");
    h(this, "_removeFeatures");
    h(this, "_snappingGeometry");
    h(this, "_snapToVertex", !0);
    h(this, "_snapToEdge", !0);
    h(this, "_snapOrthogonal", !0);
    h(this, "_snapParallel", !0);
    this._scratchLayer = e, this.snapTo = s;
  }
  get snapTo() {
    const e = [];
    return this._snapToVertex && e.push("vertex"), this._snapToEdge && e.push("edge"), this._snapOrthogonal && e.push("orthogonal"), this._snapParallel && e.push("parallel"), e;
  }
  set snapTo(e) {
    this._snapToVertex = e.includes("vertex"), this._snapToEdge = e.includes("edge"), this._snapOrthogonal = e.includes("orthogonal"), this._snapParallel = e.includes("parallel");
  }
  _setCoordinates(e) {
    this._coordinates = e, this._bearings = kC(this._coordinates), this._coordinates.length > 2 && (this._snappingGeometry = new xt(this._coordinates.slice(0, this._coordinates.length - 1)));
  }
  setGeometry(e) {
    var n;
    (n = this._geometryLister) == null || n.call(this), this._snappingGeometry = void 0;
    let s;
    e instanceof ht ? (this._isPolygon = !0, s = () => {
      e[Aa] || this._setCoordinates(e.getCoordinates()[0]);
    }) : (this._isPolygon = !1, s = () => {
      this._setCoordinates(e.getCoordinates());
    }), s();
    const r = e.on("change", () => {
      this._coordinatesDirty && (s(), this._coordinatesDirty = !1);
    });
    this._geometryLister = () => {
      le(r);
    };
  }
  pipe(e) {
    var s, r, n;
    if ((s = this._removeFeatures) == null || s.call(this), e.type === P.CLICK && ((r = e.chainEnded) == null || r.addEventListener(() => {
      this._coordinatesDirty = !0;
    })), !e[Yl] && e.key !== F.CTRL && this._coordinates.length >= 3) {
      const a = new Array(2), o = (e.map.getCurrentResolution(e.positionOrPixel) * 12) ** 2;
      if (this._snappingGeometry && (a[0] = Ql([this._snappingGeometry], e.positionOrPixel, o, this._snapToVertex, this._snapToEdge, this._scratchLayer.vectorProperties.altitudeMode)), !a[0] && (this._snapOrthogonal || this._snapParallel) && (a[0] = ki(e.positionOrPixel, this._coordinates.at(-2), this._coordinates.at(-3), this._bearings, this._coordinates.length - 2, o, this._snapOrthogonal, this._snapParallel, this._scratchLayer.vectorProperties.altitudeMode), this._isPolygon)) {
        const c = ((n = a[0]) == null ? void 0 : n.snapped) ?? e.positionOrPixel;
        a[1] = ki(c, this._coordinates.at(0), this._coordinates.at(1), this._bearings, 0, o, this._snapOrthogonal, this._snapParallel, this._scratchLayer.vectorProperties.altitudeMode);
      }
      const l = Vd(a, this._coordinates, o);
      l && (e.positionOrPixel.length > l.length ? l[2] = e.positionOrPixel[2] : e.positionOrPixel.length < l.length && l.pop(), e.positionOrPixel = l, this._removeFeatures = eh(a, this._coordinates, this._scratchLayer));
    }
    return Promise.resolve(e);
  }
  destroy() {
    var e, s;
    (e = this._geometryLister) == null || e.call(this), (s = this._removeFeatures) == null || s.call(this), super.destroy();
  }
}
class jd extends ae {
  constructor(e, s, r, n = ["vertex", "edge"], a = P.CLICKMOVE | P.DBLCLICK) {
    super(a, F.NONE | F.CTRL);
    h(this, "layers");
    h(this, "_scratchLayer");
    h(this, "_removeFeatures");
    h(this, "_filter");
    h(this, "_snapToVertex", !0);
    h(this, "_snapToEdge", !0);
    this.layers = e, this._scratchLayer = s, this._filter = r, this.snapTo = n;
  }
  get snapTo() {
    const e = [];
    return this._snapToVertex && e.push("vertex"), this._snapToEdge && e.push("edge"), e;
  }
  set snapTo(e) {
    this._snapToVertex = e.includes("vertex"), this._snapToEdge = e.includes("edge");
  }
  pipe(e) {
    var s;
    if ((s = this._removeFeatures) == null || s.call(this), e.key !== F.CTRL) {
      const r = e.positionOrPixel, n = e.map.getCurrentResolution(r) * 12, a = n ** 2, o = e.map instanceof Ae, l = this.layers.flatMap((d) => {
        let u;
        return o ? u = d.getImplementationsForMap(e.map)[0].getOLLayer().getSource() : u = d.getSource(), u.getFeaturesInExtent([
          r[0] - n,
          r[1] - n,
          r[0] + n,
          r[1] + n
        ]);
      }).filter((d) => {
        const u = d[$r] ?? d;
        return this._filter(u);
      }).map((d) => d.getGeometry()), c = Ql(l, r, a, this._snapToVertex, this._snapToEdge, this._scratchLayer.vectorProperties.altitudeMode);
      if (c) {
        const d = c.snapped;
        r.length > d.length ? d[2] = r[2] : r.length < d.length && d.pop(), e.positionOrPixel = d, e[Yl] = !0, this._removeFeatures = eh([c], [c.snapped], this._scratchLayer);
      }
    }
    return Promise.resolve(e);
  }
  destroy() {
    var e;
    (e = this._removeFeatures) == null || e.call(this), this.layers = [], super.destroy();
  }
}
function HC(i, t) {
  if (i instanceof bt)
    return [i.getCoordinates()];
  const e = i.getFlatCoordinates();
  let s, r = !1;
  i instanceof ht ? (r = !0, s = i.getEnds()[0]) : s = e.length;
  const n = i.getStride(), a = i.getLayout();
  if (e.length < n * 2)
    return [];
  let o = Math.round(t * n);
  if (t === -1 && (o = s - n), e.length < o + n)
    return [];
  const l = t === 0 ? n : o - n;
  let c;
  r && !i[Aa] ? o === 0 ? c = s - n : o + n === s ? c = 0 : c = o + n : o > 0 && o + n < s && (c = o + n);
  const d = vt(a) ? (f) => [e[f], e[f + 1]] : (f) => [e[f], e[f + 1], e[f + 2]], u = [
    [d(o), d(l)]
  ];
  return c != null && e.length >= c + n && u.push([
    d(o),
    d(c)
  ]), u;
}
function BC(i, t, e) {
  const s = i.map((r) => {
    const n = Va(r[0], r[1]), a = new Fe({
      geometry: new Ve(n)
    }), o = e ? A0(r[0], r[1]) : T0(r[0], r[1]);
    return a.setStyle(new K({
      text: new on({
        text: `${o.toFixed(2)} m`,
        font: "16px Helvetica, sans-serif"
      })
    })), a[pe] = !0, a;
  });
  return t.addFeatures(s), () => {
    t.removeFeaturesById(s.map((r) => r.getId())), s.splice(0);
  };
}
function VC(i, t) {
  const e = new Fe({
    geometry: new xt(i)
  });
  e[pe] = !0;
  const s = [e];
  return t.addFeatures(s), () => {
    t.removeFeaturesById(s.map((r) => r.getId())), s.splice(0);
  };
}
class xn extends ae {
  constructor(e, s) {
    super(s ? P.MOVE : P.DRAGEVENTS, F.CTRL | F.NONE);
    h(this, "_scratchLayer");
    h(this, "_geometry");
    h(this, "_isCircle", !1);
    // eslint-disable-next-line class-methods-use-this
    h(this, "_removeLabels", () => {
    });
    // eslint-disable-next-line class-methods-use-this
    h(this, "_vectorPropertiesListener", () => {
    });
    h(this, "_is3D", !1);
    h(this, "creation");
    this._scratchLayer = e, this._is3D = e.vectorProperties.altitudeMode === Y.NONE, this._vectorPropertiesListener = e.vectorProperties.propertyChanged.addEventListener(() => {
      this._is3D = e.vectorProperties.altitudeMode === Y.NONE;
    }), this.creation = s;
  }
  pipe(e) {
    if (this._removeLabels(), this._geometry) {
      let s;
      if (this.creation ? s = -1 : Cn(e.feature) && (s = e.feature[wn]), s != null) {
        const r = HC(this._geometry, s);
        let n = BC(r, this._scratchLayer, this._is3D);
        if (this._isCircle) {
          const a = n, o = VC(r[0], this._scratchLayer);
          n = () => {
            a(), o();
          };
        }
        this._removeLabels = n;
      }
    }
    return Promise.resolve(e);
  }
  setGeometry(e) {
    this._geometry = e, this._isCircle = e instanceof bt;
  }
  destroy() {
    this._removeLabels(), this._vectorPropertiesListener(), super.destroy();
  }
}
function jC(i) {
  let t;
  if (i === Le.Polygon)
    t = new fC();
  else if (i === Le.Point)
    t = new dC();
  else if (i === Le.LineString)
    t = new hC();
  else if (i === Le.BBox)
    t = new uC();
  else if (i === Le.Circle)
    t = new cC();
  else
    throw new Error(`Unexpected geometry tpye ${i}`);
  return t;
}
function oM(i, t, e, s, r) {
  var Z, Ce;
  S(i, kd), S(t, ct), S(e, aa(Le));
  let n = ((Z = r == null ? void 0 : r.snapTo) == null ? void 0 : Z.slice()) ?? Ka.slice();
  const a = !(r != null && r.hideSegmentLength), { interactionChain: o, removed: l, destroy: c } = Ja(i.maps.eventHandler), d = Xl(i.layers), u = new L(), f = new L(), g = new L();
  let m = !1, p = null, y = null, v = null, w = null, C = null, x = ((Ce = r == null ? void 0 : r.initialSnapToLayers) == null ? void 0 : Ce.slice()) ?? [
    t
  ], E = !1, I = s;
  const R = Dd(i), D = () => {
    const $ = y ?? new Fe({ olcs_altitudeMode: I });
    d.vectorProperties.altitudeMode = t.vectorProperties.getAltitudeMode($);
  }, X = Hd(d, t, () => {
    I || D();
  });
  D();
  let te = () => {
  }, j = [];
  const N = () => {
    te(), p && (o.removeInteraction(p), p.destroy(), p = null), v && (o.removeInteraction(v), v.destroy(), v = null), w && (o.removeInteraction(w), w.destroy(), w = null), C && (o.removeInteraction(C), C.destroy(), C = null), j.forEach(($) => {
      $();
    }), j = [];
  }, rt = () => {
    N(), p = jC(e), w = new jd(x, d, ($) => y !== $, n), (e === Le.Polygon || e === Le.LineString) && (v = new zC(d, n)), a && (e === Le.Polygon || e === Le.LineString || e === Le.BBox || e === Le.Circle) && (C = new xn(d, !0)), j = [
      p.created.addEventListener(($) => {
        E && (i.maps.activeMap.switchEnabled = !1), y = new Fe({ geometry: $ }), y[pe] = !0, I && y.set("olcs_altitudeMode", I), y.set("olcs_allowPicking", !1);
        const _e = y.on("propertychange", (dt) => {
          dt.key === "olcs_altitudeMode" && D();
        });
        te = () => {
          le(_e);
        }, t.addFeatures([y]), u.raiseEvent(y), v && v.setGeometry($), C && C.setGeometry($);
      }),
      p.finished.addEventListener(($) => {
        E && (i.maps.activeMap.switchEnabled = !0), y && (delete y[pe], y.set("olcs_allowPicking", !0), (!$ || y.getGeometry() !== $ || !zd($)) && (t.removeFeaturesById([
          y.getId()
        ]), y = null), te()), D(), f.raiseEvent(y), y = null, m || rt();
      })
    ], o.addInteraction(w), v && o.addInteraction(v), o.addInteraction(p), C && o.addInteraction(C);
  };
  rt();
  const Nt = () => {
    p && p.finish(), rt();
  };
  let Ai = () => {
  };
  const Ms = () => {
    var _e;
    Ai();
    const { activeMap: $ } = i.maps;
    E = $ instanceof Ae, E ? Ai = ((_e = $.imageChanged) == null ? void 0 : _e.addEventListener(Nt)) ?? (() => {
    }) : Ai = () => {
    };
  }, bn = i.maps.mapActivated.addEventListener(() => {
    Ms(), Nt();
  });
  Ms(), i.maps.target && (i.maps.target.style.cursor = _t.edit);
  const V = () => {
    m = !0, i.layers.remove(d), d.destroy(), i.maps.target && (i.maps.target.style.cursor = _t.auto), bn(), Ai(), p && p.finish(), N(), c(), te(), X(), R(), g.raiseEvent(), g.destroy(), u.destroy();
  };
  return l.addEventListener(V), {
    type: $s.CREATE,
    geometryType: e,
    get featureAltitudeMode() {
      return I;
    },
    set featureAltitudeMode($) {
      I !== $ && (I = $, y ? I ? y.set("olcs_altitudeMode", I) : y.unset("olcs_altitudeMode") : D());
    },
    get snapToLayers() {
      return x.slice();
    },
    set snapToLayers($) {
      x = $.slice(), w && (w.layers = x);
    },
    get snapTo() {
      return n.slice();
    },
    set snapTo($) {
      n = $.slice(), w && (w.snapTo = n), v && (v.snapTo = n);
    },
    featureCreated: u,
    creationFinished: f,
    stopped: g,
    finish: () => {
      p && p.finish();
    },
    stop: V
  };
}
var M;
(function(i) {
  i.X = "X", i.Y = "Y", i.Z = "Z", i.XY = "XY", i.XZ = "XZ", i.YZ = "YZ", i.XYZ = "XYZ", i.NONE = "NONE";
})(M || (M = {}));
var me;
(function(i) {
  i.TRANSLATE = "translate", i.ROTATE = "rotate", i.SCALE = "scale", i.EXTRUDE = "extrude";
})(me || (me = {}));
const En = U.GRAY.withAlpha(0.5);
function Na(i) {
  return i === M.X || i === M.Y || i === M.Z;
}
function Ra(i) {
  return i === M.XY || i === M.XZ || i === M.YZ;
}
function $C(i) {
  return i === M.XYZ;
}
function Sr(i) {
  if (i[Te]) {
    const t = new Fe();
    t[Te] = i[Te], i.olFeature = t;
  }
}
function Kn(i) {
  return {
    appearance: new ra({
      material: At.fromType("Color", {
        color: i
      })
    }),
    depthFailAppearance: new ra({
      material: At.fromType("Color", {
        color: U.divideByScalar(i, 1.5, new U()).withAlpha(0.2)
      })
    })
  };
}
function Qa(i) {
  return {
    appearance: new ia({
      flat: !0,
      material: At.fromType("Color", {
        color: i
      })
    }),
    depthFailAppearance: new ia({
      flat: !0,
      material: At.fromType("Color", {
        color: U.divideByScalar(i, 1.5, new U()).withAlpha(0.2)
      })
    })
  };
}
function cr(i, t, e = !1) {
  let s, r;
  i === M.Z ? (s = U.BLUE, r = Q.IDENTITY.clone()) : i === M.X ? (s = U.RED, r = Q.multiply(Q.fromRotationY(Math.PI / 2), Q.fromRotationX(Math.PI / 2), new Q())) : (s = U.GREEN, r = Q.fromRotationY(Math.PI / 2)), s = e ? En : s;
  const n = new St({
    allowPicking: !e,
    asynchronous: !1,
    geometryInstances: [
      new Ze({
        geometry: new jc({
          radii: new _(0.5, 0.5, 0.5),
          innerRadii: new _(0.45, 0.45, 0.45),
          minimumCone: b.toRadians(88),
          maximumCone: b.toRadians(92)
        })
      })
    ],
    ...Qa(s)
  });
  let a = G.multiplyByMatrix3(t, r, new G());
  return Object.defineProperty(n, "modelMatrix", {
    set(o) {
      G.equals(o, a) || (a = G.multiplyByMatrix3(o, r, a));
    },
    get() {
      return a;
    }
  }), e || (n[Te] = i), Sr(n), n;
}
function qC(i) {
  i[0] > 180 ? i[0] -= 360 : i[0] < -180 && (i[0] += 360), i[1] > 90 ? (i[1] = 90 - (i[1] - 90), i[0] < 180 ? i[0] += 180 : i[1] -= 180) : i[1] < -90 && (i[1] = -90 + (i[1] + 90), i[0] < 180 ? i[0] += 180 : i[1] -= 180);
}
function _c(i, t) {
  return [-15, -5, 0, 5, 15].map((s) => {
    const r = i.slice();
    return t === M.X ? r[0] += s : r[1] += s, qC(r), r;
  });
}
function UC(i, t) {
  const e = [], s = z.mercatorToWgs84(t);
  (i === M.X || i === M.XY || i === M.XZ || i === M.XYZ) && e.push(new St({
    asynchronous: !1,
    geometryInstances: [
      new Ze({
        geometry: new ls({
          positions: _.fromDegreesArrayHeights(_c(s, M.X).flat()),
          width: 1,
          arcType: sa.RHUMB
        })
      })
    ],
    ...Kn(U.RED.withAlpha(0.5))
  })), (i === M.Y || i === M.XY || i === M.YZ || i === M.XYZ) && e.push(new St({
    asynchronous: !1,
    geometryInstances: [
      new Ze({
        geometry: new ls({
          positions: _.fromDegreesArrayHeights(_c(s, M.Y).flat()),
          width: 1,
          arcType: sa.RHUMB
        })
      })
    ],
    ...Kn(U.GREEN.withAlpha(0.5))
  })), (i === M.Z || i === M.XZ || i === M.YZ || i === M.XYZ) && e.push(new St({
    asynchronous: !1,
    geometryInstances: [
      new Ze({
        geometry: new ls({
          positions: _.fromDegreesArrayHeights([
            s[0],
            s[1],
            (t[2] ?? 0) - 5e5,
            s[0],
            s[1],
            t[2],
            s[0],
            s[1],
            (t[2] ?? 0) + 5e5
          ]),
          width: 1
        })
      })
    ],
    ...Kn(U.BLUE.withAlpha(0.5))
  }));
  const r = new $t();
  return e.forEach((n) => {
    r.add(n);
  }), r;
}
function WC(i) {
  let t;
  return (e, s) => {
    t && (i.remove(t), t = void 0), e !== M.NONE && (t = UC(e, s), i.add(t));
  };
}
function YC(i, t, e, s, r) {
  const n = new St({
    allowPicking: r,
    asynchronous: !1,
    geometryInstances: [
      new Ze({
        geometry: i
      })
    ],
    ...Qa(t)
  });
  let a = G.multiply(e, s, new G());
  return Object.defineProperty(n, "modelMatrix", {
    set(o) {
      G.equals(o, a) || (a = G.multiply(o, s, a));
    },
    get() {
      return a;
    }
  }), n;
}
function Zt(i, t, e, s = !1) {
  let r, n, a;
  i === M.X ? (r = new _(1, b.EPSILON8, 0), n = U.RED, a = G.fromRotationTranslation(Q.fromRotationY(Math.PI / 2), new _(1, 0, 0))) : i === M.Y ? (r = new _(b.EPSILON8, 1, 0), n = U.GREEN, a = G.fromRotationTranslation(Q.multiply(Q.fromRotationY(Math.PI / 2), Q.fromRotationX(-(Math.PI / 2)), new Q()), new _(0, 1, 0))) : (r = new _(b.EPSILON8, b.EPSILON8, 1), n = U.BLUE, a = G.fromRotationTranslation(Q.IDENTITY.clone(), new _(0, 0, 1))), n = s ? En : n;
  const o = e === me.SCALE ? new pl({
    minimum: new _(-0.1, -0.1, -0.1),
    maximum: new _(0.1, 0.1, 0.1)
  }) : new Vc({
    length: 0.2,
    topRadius: 0,
    bottomRadius: 0.06
  }), l = [
    new St({
      allowPicking: !s,
      asynchronous: !1,
      geometryInstances: [
        new Ze({
          geometry: new ls({
            positions: [
              new _(b.EPSILON8, b.EPSILON8, 0),
              r
            ],
            width: 5,
            arcType: sa.NONE
          })
        })
      ],
      ...Kn(n),
      modelMatrix: t
    }),
    YC(o, n, t, a, !s)
  ];
  return s || l.forEach((c) => {
    c[Te] = i;
  }), l;
}
function is(i, t, e = !1) {
  let s, r;
  i === M.XY ? (s = [
    new _(0.2, 0.2, 0),
    new _(0.4, 0.2, 0),
    new _(0.4, 0.4, 0),
    new _(0.2, 0.4, 0)
  ], r = U.BLUE) : i === M.XZ ? (s = [
    new _(0.2, 1e-7, 0.2),
    new _(0.4, 1e-7, 0.2),
    new _(0.4, 1e-7, 0.4),
    new _(0.2, 1e-7, 0.4)
  ], r = U.GREEN) : (s = [
    new _(1e-7, 0.2, 0.2),
    new _(1e-7, 0.4, 0.2),
    new _(1e-7, 0.4, 0.4),
    new _(1e-7, 0.2, 0.4)
  ], r = U.RED), r = e ? En : r;
  const n = new St({
    allowPicking: !e,
    asynchronous: !1,
    geometryInstances: [
      new Ze({
        geometry: new bg({
          polygonHierarchy: new jo(s)
        })
      })
    ],
    ...Qa(r),
    modelMatrix: t
  });
  return e || (n[Te] = i), n;
}
function hl(i, t = !1) {
  const e = t ? En : U.GAINSBORO, s = new St({
    allowPicking: !t,
    asynchronous: !1,
    geometryInstances: [
      new Ze({
        geometry: new pl({
          minimum: new _(0.2, 0.2, 0.2),
          maximum: new _(0.4, 0.4, 0.4)
        })
      })
    ],
    ...Qa(e),
    modelMatrix: i
  });
  return t || (s[Te] = M.XYZ), s;
}
function XC(i) {
  let t;
  return (e, s, r) => {
    t && (i.remove(t), t = void 0), e !== M.NONE && (t = new $t(), Na(e) ? Zt(e, s, r, !0).forEach((n) => {
      t.add(n);
    }) : Ra(e) ? t.add(is(e, s, !0)) : $C(e) && t.add(hl(s, !0)), i.add(t));
  };
}
function ZC(i, t) {
  const e = new $t(), s = G.fromTranslation(_.fromDegrees(0, 0, 0)), r = [];
  if (t === me.TRANSLATE) {
    const g = [
      ...Zt(M.X, s, t),
      ...Zt(M.Y, s, t),
      is(M.XY, s)
    ];
    r.push(...Zt(M.Z, s, t), is(M.XZ, s), is(M.YZ, s)), g.push(...r), g.forEach((m) => {
      Sr(m), e.add(m);
    });
  } else if (t === me.ROTATE)
    r.push(cr(M.X, s), cr(M.Y, s)), r.forEach((g) => {
      e.add(g);
    }), e.add(cr(M.Z, s));
  else if (t === me.SCALE) {
    const g = [
      ...Zt(M.X, s, t),
      ...Zt(M.Y, s, t)
    ];
    r.push(...Zt(M.Z, s, t), hl(s)), g.push(...r), g.forEach((m) => {
      Sr(m), e.add(m);
    });
  } else t === me.EXTRUDE && Zt(M.Z, s, t).forEach((g) => {
    Sr(g), e.add(g);
  });
  const n = i.getScene();
  let a = [0, 0, 0], o = 1;
  const l = n.postRender.addEventListener(() => {
    if (!(a[0] === 0 && a[1] === 0 && a[2] === 0)) {
      const g = i.getCurrentResolution(a) * 60;
      if (g !== o) {
        G.setScale(s, new _(g, g, g), s);
        for (let m = 0; m < e.length; m++)
          e.get(m).modelMatrix = s;
      }
      o = g;
    }
  });
  let c = M.NONE;
  const d = WC(e), u = XC(e);
  let f = !1;
  return {
    get show() {
      return e.show;
    },
    set show(g) {
      e.show = g, g && !n.primitives.contains(e) && n.primitives.add(e);
    },
    get showAxis() {
      return c;
    },
    set showAxis(g) {
      c = g, d(g, a.slice()), u(g, s.clone(), t);
    },
    get greyOutZ() {
      return f;
    },
    set greyOutZ(g) {
      g !== f && (f = g, r.forEach((m) => {
        e.remove(m);
      }), r.splice(0), t === me.TRANSLATE ? r.push(...Zt(M.Z, s, t, g), is(M.XZ, s, g), is(M.YZ, s, g)) : t === me.ROTATE ? g || r.push(cr(M.X, s, g), cr(M.Y, s, g)) : t === me.SCALE && (g ? r.push(is(M.XY, s)) : r.push(...Zt(M.Z, s, t, g), hl(s))), r.forEach((m) => {
        Sr(m), e.add(m);
      }));
    },
    setCenter(g) {
      a = g.slice(), ji.headingPitchRollToFixedFrame(wt(a), new us(0, 0, 0), void 0, void 0, s), G.multiplyByUniformScale(s, o, s);
      for (let m = 0; m < e.length; m++)
        e.get(m).modelMatrix = s;
    },
    destroy() {
      l(), d(M.NONE, a), u(M.NONE, s.clone(), t), n.primitives.contains(e) && n.primitives.remove(e);
    }
  };
}
function vc(i, t, e) {
  return t === M.X ? [
    [e[0], i[1]],
    [i[0], i[1]],
    [e[2], i[1]]
  ] : [
    [i[0], e[1]],
    [i[0], i[1]],
    [i[0], e[3]]
  ];
}
function JC(i, t) {
  let e;
  const s = W.proj.getExtent();
  return (r, n) => {
    if (e && (i.removeFeaturesById(e), e = void 0), r !== M.NONE) {
      const a = [];
      if (r === M.X || r === M.XY) {
        const o = new Fe({
          geometry: new xt(vc(n, M.X, s))
        });
        o.setStyle(new K({
          stroke: new Be({
            color: U.RED.withAlpha(0.5).toCssColorString(),
            width: 1
          })
        })), a.push(o);
      }
      if (r === M.Y || r === M.XY) {
        const o = new Fe({
          geometry: new xt(vc(n, M.Y, s))
        });
        o.setStyle(new K({
          stroke: new Be({
            color: U.GREEN.withAlpha(0.5).toCssColorString(),
            width: 1
          })
        })), a.push(o);
      }
      a.forEach((o) => {
        const l = o.getGeometry();
        l[ze] = !0, o[_n] = !0;
      }), e = i.addFeatures(a);
    }
  };
}
function cl(i, t, e) {
  let s, r, n = 0;
  i === M.X ? (s = U.RED.toCssColorString(), r = [
    [0, 0],
    [1, 0]
  ], n = Math.PI / 2) : (s = U.GREEN.toCssColorString(), r = [
    [0, 0],
    [0, 1]
  ]), s = e ?? s;
  let a;
  t === me.TRANSLATE ? a = '<svg height="13" width="13" xmlns="http://www.w3.org/2000/svg"><polygon points="0,13 13,13 6,0" style="fill:white;" /></svg>' : a = '<svg height="13" width="13" xmlns="http://www.w3.org/2000/svg"><polygon points="0,0 13,0 13,13 0,13" style="fill:white" /></svg>', a = `data:image/svg+xml,${encodeURIComponent(a)}`;
  const o = [
    new Fe({
      geometry: new Ve(r[1].slice()),
      axis: i
    }),
    new Fe({
      geometry: new xt(r),
      axis: i
    })
  ];
  return o[0].setStyle(new K({
    image: new ni({
      src: a,
      anchor: [0.5, 1],
      color: s,
      rotation: n
    })
  })), o[1].setStyle(new K({ stroke: new Be({ color: s, width: 4 }) })), o;
}
function $d(i) {
  const t = new Fe({
    geometry: new ht([
      [
        [0.2, 0.2],
        [0.2, 0.4],
        [0.4, 0.4],
        [0.4, 0.2],
        [0.2, 0.2]
      ]
    ]),
    axis: M.XY
  }), e = i ?? U.BLUE.toCssColorString();
  return t.setStyle(new K({ fill: new et({ color: e }) })), t;
}
function KC(i) {
  let t;
  const e = En.toCssColorString();
  return (s, r, n, a) => {
    if (t && (i.removeFeaturesById(t), t = void 0), s !== M.NONE) {
      let o = [];
      Na(s) ? o = cl(s, r, e) : Ra(s) && (o = [$d(e)]), o.forEach((l) => {
        l.getGeometry().applyTransform((c, d, u = 2) => {
          const f = c.length;
          for (let g = 0; g < f; g += u)
            d[g] = c[g] * a + n[0], d[g + 1] = c[g + 1] * a + n[1];
          return d;
        });
      }), t = i.addFeatures(o);
    }
  };
}
function QC(i, t, e) {
  let s = [0, 0], r = 1, n = [];
  e === me.TRANSLATE || e === me.SCALE ? n = [
    ...cl(M.X, e),
    ...cl(M.Y, e),
    $d()
  ] : e === me.ROTATE && (n = [
    new Fe({
      geometry: new bt([0, 0, 0], 0.5),
      axis: M.Z
    })
  ], n[0].setStyle(new K({
    stroke: new Be({ color: U.BLUE.toCssColorString(), width: 2 })
  }))), n.forEach((u) => {
    const f = u.getGeometry();
    f[ze] = !0, u[_n] = !0, u[Te] = u.get("axis");
  });
  const a = i.olMap.on("postrender", () => {
    if (!(s[0] === 0 && s[1] === 0)) {
      const u = i.getCurrentResolution(s) * 60, f = u / r;
      f !== 1 && n.forEach((g) => {
        g.getGeometry().applyTransform((m, p, y = 2) => {
          const v = m.length;
          for (let w = 0; w < v; w += y)
            p[w] = (m[w] - s[0]) * f + s[0], p[w + 1] = (m[w + 1] - s[1]) * f + s[1];
          return p;
        });
      }), r = u;
    }
  });
  let o = M.NONE;
  const l = JC(t), c = KC(t);
  let d = !1;
  return {
    get show() {
      return d;
    },
    set show(u) {
      u !== d && (d = u, u ? t.addFeatures(n) : t.removeFeaturesById(n.map((f) => f.getId())));
    },
    get showAxis() {
      return o;
    },
    set showAxis(u) {
      o = u, l(u, s), c(u, e, s, r);
    },
    greyOutZ: !1,
    setCenter(u) {
      const f = u[0] - s[0], g = u[1] - s[1];
      n.forEach((m) => {
        m.getGeometry().applyTransform((p, y, v = 2) => {
          const w = p.length;
          for (let C = 0; C < w; C += v)
            y[C] = p[C] + f, y[C + 1] = p[C + 1] + g, v > 2 && (y[C + 2] = p[C + 2]);
          return y;
        });
      }), s = u.slice();
    },
    destroy() {
      le(a), l(M.NONE, s), c(M.NONE, e, s, r), t.removeFeaturesById(n.map((u) => u.getId()).filter((u) => u));
    }
  };
}
function e1(i, t, e) {
  var l;
  const s = new wi();
  let r = !1, n = t !== me.TRANSLATE, a;
  return e.forEach((c) => {
    const d = c.getGeometry();
    s.extendWithGeometry(d), r = r || vt(d.getLayout());
    const u = i.vectorProperties.getAltitudeMode(c);
    if (a !== !1) {
      const f = ui(u);
      a = f, r = r || f;
    }
    r = r || Ot(u), n = n || vt(d.getLayout()) || Ot(u) || ui(u) && i.vectorProperties.getHeightAboveGround(c) != null || Nl(u) && i.vectorProperties.getGroundLevel(c) != null;
  }), e.length === 1 && (t === me.ROTATE || t === me.SCALE) && ((l = e[0].getGeometry()) == null ? void 0 : l.getType()) === "Point" && i.vectorProperties.renderAs(e[0]) !== "geometry" && (n = !1), {
    center: s.getCenter(),
    calculateHeight: r,
    greyOutZ: n,
    offsetHeight: !!a
  };
}
function t1(i) {
  const t = zs();
  return i.forEach((e) => {
    const s = e[kt] ?? e.getGeometry();
    Ar(t, s.getExtent());
  }), {
    center: [...cs(t)],
    calculateHeight: !1,
    greyOutZ: !1,
    offsetHeight: !1
  };
}
function i1(i, t, e, s) {
  let r, n = [0, 0, 0], a, o = null;
  const l = (c) => {
    if (c.length > 0) {
      const { center: u, calculateHeight: f, greyOutZ: g, offsetHeight: m } = a(c);
      if (n = u, r.greyOutZ = g, (!o || !f) && (r.show = !0, r.setCenter(n)), o && f) {
        const p = o.getScene().getHeight(fn(n), Y.CLAMP_TO_GROUND);
        p && (m ? n[2] += p : n[2] = p), r.show = !0, r.setCenter(n);
      }
    } else
      r.show = !1;
  };
  return i instanceof B ? (r = ZC(i, s), a = e1.bind(null, t, s), o = i) : i instanceof qr && (r = QC(i, e, s), a = t1), {
    get showing() {
      return r.show;
    },
    get center() {
      return n.slice();
    },
    get showAxis() {
      return r.showAxis;
    },
    set showAxis(c) {
      r.showAxis = c;
    },
    translate(c, d, u) {
      n[0] += c, n[1] += d, n[2] += u, r.setCenter(n);
    },
    setFeatures: l,
    destroy() {
      r.destroy(), e.removeAllFeatures();
    }
  };
}
function s1(i) {
  const t = i.olMap.getInteractions().getArray().find((e) => e instanceof Af);
  return t ? (t.setActive(!1), () => {
    t.setActive(!0);
  }) : () => {
  };
}
function r1(i) {
  function t(r) {
    return Array.isArray(r) ? r.slice() : typeof r == "object" ? { ...r } : r;
  }
  const e = {}, { screenSpaceCameraController: s } = i.getScene();
  return [
    "lookEventTypes",
    "tiltEventTypes",
    "rotateEventTypes"
  ].forEach((r) => {
    s != null && (e[r] = t(s[r]));
  }), s.lookEventTypes = void 0, s.tiltEventTypes = void 0, s.rotateEventTypes = void 0, () => {
    s.lookEventTypes = e.lookEventTypes, s.tiltEventTypes = e.tiltEventTypes, s.rotateEventTypes = e.rotateEventTypes;
  };
}
class qd extends ae {
  constructor() {
    super(P.MOVE, F.ALL);
    // eslint-disable-next-line class-methods-use-this
    h(this, "_clear", () => {
    });
    this.setActive();
  }
  pipe(e) {
    return this.reset(), e.feature && (e.feature[Jl] || e.feature[Te]) && (e.map.className === "CesiumMap" ? this._clear = r1(e.map) : this._clear = s1(e.map)), Promise.resolve(e);
  }
  reset() {
    this._clear(), this._clear = () => {
    };
  }
  destroy() {
    this.reset();
  }
}
class n1 extends ae {
  constructor(e) {
    super(P.DRAGEVENTS);
    h(this, "_transformationHandler");
    /**
     * Event raised if the handlers are dragged. The resulting array is of type [dx, dy, dz] where all numbers
     * are considered to be deltas to the previous event (where 0 means no translating).
     */
    h(this, "translated", new L());
    h(this, "_getTranslateEvent", null);
    this._transformationHandler = e;
  }
  pipe(e) {
    var s;
    if (this._getTranslateEvent)
      this.translated.raiseEvent(this._getTranslateEvent(e.positionOrPixel, e.windowPosition)), e.type === P.DRAGEND && (this._getTranslateEvent = null, this._transformationHandler.showAxis = M.NONE);
    else if (e.type === P.DRAGSTART && ((s = e == null ? void 0 : e.feature) != null && s[Te])) {
      const r = e.feature[Te];
      r !== M.NONE && (this._transformationHandler.showAxis = r, e.map instanceof B ? Na(r) ? this._getTranslateEvent = this._dragAlongAxis3D(r, e) : Ra(r) && (this._getTranslateEvent = this._dragAlongPlane3D(r, e)) : Na(r) ? this._getTranslateEvent = this._dragAlongAxis2D(r, e) : Ra(r) && (this._getTranslateEvent = this._dragAlongPlane2D(r, e)));
    }
    return Promise.resolve(e);
  }
  _dragAlongAxis3D(e, s) {
    const r = s.map.getScene();
    if (e !== M.Z) {
      const n = wt(this._transformationHandler.center);
      let a = oe.clone(oe.ORIGIN_XY_PLANE);
      a = oe.transform(a, ji.eastNorthUpToFixedFrame(n), a);
      let o = Qt(a, r.camera, s.windowPosition), l = z.wgs84ToMercator(ss(o));
      return (c, d) => {
        o = Qt(a, r.camera, d);
        const u = z.wgs84ToMercator(ss(o)), f = e === M.X ? [u[0] - l[0], 0, 0] : [0, u[1] - l[1], 0];
        return l = u, f;
      };
    } else {
      const n = Bd(this._transformationHandler.center.slice(), r);
      let a = Qt(n, r.camera, s.windowPosition).height;
      return (o, l) => {
        const c = Qt(n, r.camera, l).height, d = [0, 0, c - a];
        return a = c, d;
      };
    }
  }
  _dragAlongPlane3D(e, s) {
    const r = s.map.getScene(), n = wt(this._transformationHandler.center);
    let a;
    e === M.YZ ? a = oe.clone(oe.ORIGIN_YZ_PLANE) : e === M.XZ ? a = oe.clone(oe.ORIGIN_ZX_PLANE) : a = oe.clone(oe.ORIGIN_XY_PLANE), a = oe.transform(a, ji.eastNorthUpToFixedFrame(n), a);
    let o = Qt(a, r.camera, s.windowPosition), l = z.wgs84ToMercator(ss(o));
    return (c, d) => {
      o = Qt(a, r.camera, d);
      const u = z.wgs84ToMercator(ss(o)), f = [
        u[0] - l[0],
        u[1] - l[1],
        u[2] - l[2]
      ];
      return l = u, f;
    };
  }
  _dragAlongAxis2D(e, s) {
    const r = this._transformationHandler.center.slice(), n = W.proj.getExtent(), a = e === M.X ? [n[0], r[1], r[2]] : [r[0], n[1], r[2]];
    let o = an(r, a, s.positionOrPixel);
    return (l) => {
      const c = an(r, a, l), d = e === M.X ? [c[0] - o[0], 0, 0] : [0, c[1] - o[1], 0];
      return o = c, d;
    };
  }
  // eslint-disable-next-line class-methods-use-this
  _dragAlongPlane2D(e, s) {
    let r = s.positionOrPixel.slice();
    return (n) => {
      const a = [
        n[0] - r[0],
        n[1] - r[1],
        0
      ];
      return r = n.slice(), a;
    };
  }
  destroy() {
    this._transformationHandler = null, this.translated.destroy();
  }
}
function a1(i, t, e) {
  return i.x * t.y - i.y * t.x > 0 ? e : e * -1;
}
function Sc(i, t, e) {
  let s = i(t.positionOrPixel, t.windowPosition);
  return (r, n) => {
    const a = i(r, n), o = a1(s, a, H.angleBetween(s, a));
    return s = a, { angle: o, axis: e };
  };
}
class o1 extends ae {
  constructor(e) {
    super(P.DRAGEVENTS);
    h(this, "_transformationHandler");
    /**
     * The event raised, if the rings are dragged. Event is raised with the angle delta to the last event in radians.
     */
    h(this, "rotated", new L());
    h(this, "_getRotationEvent", null);
    this._transformationHandler = e;
  }
  pipe(e) {
    var s;
    if (this._getRotationEvent)
      this.rotated.raiseEvent(this._getRotationEvent(e.positionOrPixel, e.windowPosition)), e.type === P.DRAGEND && (this._getRotationEvent = null);
    else if (e.type === P.DRAGSTART && ((s = e == null ? void 0 : e.feature) != null && s[Te])) {
      const r = e.feature[Te];
      r !== M.NONE && (e.map instanceof B ? this._getRotationEvent = this._dragAlongPlane3D(r, e) : this._getRotationEvent = this._dragAlongPlane2D(r, e));
    }
    return Promise.resolve(e);
  }
  _dragAlongPlane3D(e, s) {
    const r = s.map.getScene(), n = wt(this._transformationHandler.center);
    let a;
    return e === M.X ? a = oe.clone(oe.ORIGIN_YZ_PLANE) : e === M.Y ? a = oe.clone(oe.ORIGIN_ZX_PLANE) : a = oe.clone(oe.ORIGIN_XY_PLANE), a = oe.transform(a, ji.eastNorthUpToFixedFrame(n), a), Sc((o, l) => {
      const c = Qt(a, r.camera, l), d = z.wgs84ToMercator(ss(c)), u = this._transformationHandler.center;
      return d[0] = u[0] - d[0], d[1] = u[1] - d[1], d[2] = u[2] - d[2], e === M.Z ? H.fromArray(d) : e === M.X ? new H(d[1], d[2]) : new H(d[0], d[2]);
    }, s, e);
  }
  _dragAlongPlane2D(e, s) {
    return Sc((r) => {
      const n = r.slice(), { center: a } = this._transformationHandler;
      return n[0] = a[0] - n[0], n[1] = a[1] - n[1], n[2] = a[2] - n[2], H.fromArray(n);
    }, s, e);
  }
  destroy() {
    this._transformationHandler = null, this.rotated.destroy();
  }
}
function wc(i, t, e, s) {
  const { center: r } = e;
  let n = !1, a = !1, o = !1;
  const l = (u, f) => {
    const g = i(u, f), m = g[0] - r[0], p = g[1] - r[1];
    let y = g[2] - r[2];
    y = Number.isFinite(y) ? y : 0;
    let v;
    return s === M.X ? v = Math.abs(m) : s === M.Y ? v = Math.abs(p) : s === M.Z ? v = Math.abs(y) : s === M.XYZ ? v = Eu(r, g) : v = Pi(r, g), { distance: v, dx: m, dy: p, dz: y };
  }, { distance: c } = l(t.positionOrPixel, t.windowPosition);
  let d = c;
  return (u, f) => {
    const { distance: g, dx: m, dy: p, dz: y } = l(u, f), v = g / d, w = m < 0, C = p < 0, x = y < 0;
    let E = v, I = v, R = v;
    return w !== n && (n = w, E *= -1), C !== a && (a = C, I *= -1), x !== o && (o = x, R *= -1), d = g, s === M.X ? [E, 1, 1] : s === M.Y ? [1, I, 1] : s === M.XY ? [E, I, 1] : s === M.XYZ ? [E, I, R] : s === M.Z ? [1, 1, R] : [1, 1, 1];
  };
}
class l1 extends ae {
  constructor(e) {
    super(P.DRAGEVENTS);
    h(this, "_transformationHandler");
    /**
     * Event raised if the handlers are dragged. The resulting array is of type [sx, sy, sz] where all numbers
     * are considered to be deltas to the previous event (where 1 means no scaling).
     */
    h(this, "scaled", new L());
    h(this, "_getScaleEvent", null);
    this._transformationHandler = e;
  }
  pipe(e) {
    var s;
    if (this._getScaleEvent)
      this.scaled.raiseEvent(this._getScaleEvent(e.positionOrPixel, e.windowPosition)), e.type === P.DRAGEND && (this._getScaleEvent = null, this._transformationHandler.showAxis = M.NONE);
    else if (e.type === P.DRAGSTART && ((s = e == null ? void 0 : e.feature) != null && s[Te])) {
      const r = e.feature[Te];
      r !== M.NONE && (this._transformationHandler.showAxis = r, e.map instanceof B ? this._getScaleEvent = this._dragAlongPlane3D(r, e) : this._getScaleEvent = this._dragAlongPlane2D(r, e));
    }
    return Promise.resolve(e);
  }
  _dragAlongPlane3D(e, s) {
    const r = s.map.getScene(), n = wt(this._transformationHandler.center);
    let a = oe.clone(e === M.Z ? oe.ORIGIN_ZX_PLANE : oe.ORIGIN_XY_PLANE);
    return a = oe.transform(a, ji.eastNorthUpToFixedFrame(n), a), wc((o, l) => {
      const c = Qt(a, r.camera, l);
      return z.wgs84ToMercator(ss(c));
    }, s, this._transformationHandler, e);
  }
  _dragAlongPlane2D(e, s) {
    return wc((r) => r.slice(), s, this._transformationHandler, e);
  }
  destroy() {
    this._transformationHandler = null, this.scaled.destroy();
  }
}
class h1 extends ae {
  constructor(e) {
    super(P.DRAGEVENTS);
    h(this, "_transformationHandler");
    h(this, "_getExtrudeEvent", null);
    /**
     * Event raised with the extrusion delta to the last event fired.
     */
    h(this, "extruded", new L());
    this._transformationHandler = e;
  }
  pipe(e) {
    var s;
    if (this._getExtrudeEvent)
      this.extruded.raiseEvent(this._getExtrudeEvent(e.positionOrPixel, e.windowPosition)), e.type === P.DRAGEND && (this._getExtrudeEvent = null, this._transformationHandler.showAxis = M.NONE);
    else if (e.type === P.DRAGSTART && ((s = e == null ? void 0 : e.feature) != null && s[Te])) {
      const r = e.feature[Te];
      if (r === M.Z) {
        const n = e.map.getScene();
        this._transformationHandler.showAxis = r;
        const a = Bd(this._transformationHandler.center.slice(), n);
        let o = Qt(a, n.camera, e.windowPosition).height;
        this._getExtrudeEvent = (l, c) => {
          const d = Qt(a, n.camera, c).height, u = d - o;
          return o = d, u;
        };
      }
    }
    return Promise.resolve(e);
  }
  destroy() {
    this._transformationHandler = null, this.extruded.destroy();
  }
}
class c1 extends ae {
  /**
   * @param  selectedFeatures Reference to the selected features.
   */
  constructor(e) {
    super(P.DRAGSTART | P.MOVE);
    h(this, "_featureSelection");
    this._featureSelection = e;
  }
  pipe(e) {
    if (e.feature && this._featureSelection.length > 0 && !e.feature[Te] && e.map instanceof B) {
      const n = e.map.getScene().drillPick(e.windowPosition, void 0, 10, 10).find((a) => {
        var o, l;
        return (l = (o = a == null ? void 0 : a.primitive) == null ? void 0 : o.olFeature) == null ? void 0 : l[Te];
      });
      n && (e.feature = n.primitive.olFeature);
    }
    return Promise.resolve(e);
  }
}
class u1 extends ae {
  constructor() {
    super(P.MOVE, F.NONE);
    h(this, "_currentHandler", null);
    h(this, "cursorStyle");
    this.setActive();
  }
  pipe(e) {
    var s;
    return e.feature && e.feature[Te] ? this._currentHandler = e.feature : this._currentHandler = null, !this.cursorStyle && ((s = e.map) != null && s.target) && (this.cursorStyle = e.map.target.style), this._evaluate(), Promise.resolve(e);
  }
  setActive(e) {
    super.setActive(e), this.reset();
  }
  /**
   * Reset the cursorStyle to auto
   */
  reset() {
    this.cursorStyle && this.cursorStyle.cursor && (this.cursorStyle.cursor = _t.auto, this.cursorStyle = void 0);
  }
  _evaluate() {
    var e;
    this.cursorStyle && (this._currentHandler ? (this.cursorStyle.cursor = _t.translate, this.cursorStyle[Oi] = this.id) : ((e = this.cursorStyle) == null ? void 0 : e[Oi]) === this.id && (this.cursorStyle.cursor = _t.auto, delete this.cursorStyle[Oi]));
  }
  destroy() {
    this.reset(), super.destroy();
  }
}
function d1(i) {
  return new Promise((t) => {
    setTimeout(t, i);
  });
}
class f1 extends ae {
  constructor() {
    super(P.CLICK, F.NONE, Ne.RIGHT);
    h(this, "rightClicked", new L());
    h(this, "eventChainFinished", new L());
  }
  async pipe(e) {
    var s;
    return this.rightClicked.raiseEvent(), (s = e.chainEnded) == null || s.addEventListener(() => {
      this.eventChainFinished.raiseEvent();
    }), await d1(0), e;
  }
  destroy() {
    this.rightClicked.destroy(), this.eventChainFinished.destroy(), super.destroy();
  }
}
function g1(i, t, e) {
  const s = i.getId();
  t.has(s) || t.set(s, i.get("olcs_allowPicking")), e !== F.CTRL && i.set("olcs_allowPicking", !1);
}
function Cc(i, t) {
  const e = t.get(i.getId());
  e != null ? i.set("olcs_allowPicking", e) : i.unset("olcs_allowPicking");
}
function m1(i, t) {
  const e = i.getId(), s = !!i[pe];
  t.set(e, s), i[pe] = !0;
}
function Mc(i, t) {
  const e = i.getId();
  t.get(e) || delete i[pe], t.delete(e);
}
function lM(i, t, e, s = me.TRANSLATE) {
  const r = new L(), n = [], a = /* @__PURE__ */ new Map();
  let o;
  const l = i.maps.eventHandler.modifierChanged.addEventListener((V) => {
    o = V;
    const Z = o === F.CTRL;
    n.forEach((Ce) => {
      Ce.set("olcs_allowPicking", Z);
    });
  }), c = new f1();
  c.rightClicked.addEventListener(() => {
    n.forEach((V) => {
      V.set("olcs_allowPicking", !0);
    });
  }), c.eventChainFinished.addEventListener(() => {
    const V = o === F.CTRL;
    n.forEach((Z) => {
      Z.set("olcs_allowPicking", V);
    });
  });
  const d = Xl(i.layers), { interactionChain: u, removed: f, destroy: g } = Ja(i.maps.eventHandler, e), { exclusiveInteractionId: m } = i.maps.eventHandler, p = i.maps.eventHandler.addExclusiveInteraction(c, () => f.raiseEvent(), 0, m), y = new u1();
  u.addInteraction(y), u.addInteraction(new c1(n));
  const v = new qd();
  u.addInteraction(v);
  let w = s, C = () => {
  }, x;
  const E = (V, Z, Ce) => {
    var $;
    ($ = x == null ? void 0 : x.translate) == null || $.call(x, V, Z, Ce), n.forEach((_e) => {
      (_e[kt] ?? _e.getGeometry()).applyTransform((mi, xs, Es = 2) => {
        const Jd = mi.length;
        for (let Di = 0; Di < Jd; Di += Es)
          xs[Di] = mi[Di] + V, xs[Di + 1] = mi[Di + 1] + Z, Es > 2 && (xs[Di + 2] = mi[Di + 2] + Ce);
        return xs;
      });
    });
  }, I = (V, Z = M.Z) => {
    var Ce;
    if (n.length === 1 && ((Ce = n[0].getGeometry()) == null ? void 0 : Ce.getType()) === "Point" && t.vectorProperties.renderAs(n[0]) !== "geometry") {
      if (Z === M.Z) {
        const $ = t.vectorProperties.getModelHeading(n[0]);
        n[0].set("olcs_modelHeading", $ - b.toDegrees(V));
      } else if (Z === M.X) {
        const $ = t.vectorProperties.getModelPitch(n[0]);
        n[0].set("olcs_modelPitch", $ - b.toDegrees(V));
      } else if (Z === M.Y) {
        const $ = t.vectorProperties.getModelRoll(n[0]);
        n[0].set("olcs_modelRoll", $ - b.toDegrees(V));
      }
    } else {
      let $ = x == null ? void 0 : x.center;
      if (!$) {
        const _e = zs();
        n.forEach((dt) => {
          Ar(_e, dt.getGeometry().getExtent());
        }), Vo(_e) || ($ = cs(_e));
      }
      n.forEach((_e) => {
        (_e[kt] ?? _e.getGeometry()).rotate(V, $);
      });
    }
  }, R = (V, Z, Ce) => {
    var $;
    if (n.length === 1 && (($ = n[0].getGeometry()) == null ? void 0 : $.getType()) === "Point" && t.vectorProperties.renderAs(n[0]) !== "geometry") {
      const _e = n[0], dt = t.vectorProperties.getModelScaleX(_e), mi = t.vectorProperties.getModelScaleY(_e), xs = t.vectorProperties.getModelScaleZ(_e);
      n[0].set("olcs_modelScaleX", dt * V), n[0].set("olcs_modelScaleY", mi * Z);
      let Es = Ce;
      Es == null && (Es = V === Z ? V : 1), n[0].set("olcs_modelScaleZ", xs * Es);
    } else {
      let _e = x == null ? void 0 : x.center;
      if (!_e) {
        const dt = zs();
        n.forEach((mi) => {
          Ar(dt, mi.getGeometry().getExtent());
        }), Vo(dt) || (_e = cs(dt));
      }
      n.forEach((dt) => {
        (dt[kt] ?? dt.getGeometry()).scale(V, Z, _e);
      });
    }
  }, D = () => {
    C(), x = i1(i.maps.activeMap, t, d, w), x.setFeatures(n);
    let V;
    if (w === me.TRANSLATE)
      V = new n1(x), V.translated.addEventListener(([Z, Ce, $]) => {
        E(Z, Ce, $);
      });
    else if (w === me.EXTRUDE)
      V = new h1(x), V.extruded.addEventListener((Z) => {
        n.forEach((Ce) => {
          let $ = Ce.get("olcs_extrudedHeight") ?? 0;
          $ += Z, Ce.set("olcs_extrudedHeight", $);
        });
      });
    else if (w === me.ROTATE)
      V = new o1(x), V.rotated.addEventListener(({ angle: Z, axis: Ce }) => {
        I(Z, Ce);
      });
    else if (w === me.SCALE)
      V = new l1(x), V.scaled.addEventListener(([Z, Ce, $]) => {
        R(Z, Ce, $);
      });
    else
      throw new Error(`Unknown transformation mode ${String(w)}`);
    u.addInteraction(V), C = () => {
      u.removeInteraction(V), V.destroy(), x == null || x.destroy(), x = void 0;
    };
  }, X = new L(), te = (V) => {
    V !== w && (V === me.EXTRUDE && !(i.maps.activeMap instanceof B) ? he("EditFeaturesSession").warning("Cannot set extrude mode if map is not a CesiumMap") : (w = V, D(), X.raiseEvent(w)));
  };
  let j = () => {
  };
  const N = (V) => {
    var Z;
    j(), V instanceof Ae ? j = ((Z = V.imageChanged) == null ? void 0 : Z.addEventListener(() => {
      D();
    })) ?? (() => {
    }) : j = () => {
    }, w === me.EXTRUDE && !(V instanceof B) ? te(me.TRANSLATE) : D();
  }, rt = i.maps.mapActivated.addEventListener(N);
  N(i.maps.activeMap);
  let Nt = [];
  const Ai = () => {
    le(Nt), Nt = n.map((V) => V.on("propertychange", ({ key: Z }) => {
      Kl.includes(Z) && (x == null || x.setFeatures(n));
    }));
  }, Ms = /* @__PURE__ */ new Map(), bn = () => {
    C(), g(), j(), rt(), l(), le(Nt), n.forEach((V) => {
      Cc(V, a), Mc(V, Ms);
    }), a.clear(), i.layers.remove(d), d.destroy(), X.destroy(), p(), c.destroy(), r.raiseEvent(), r.destroy();
  };
  return f.addEventListener(bn), {
    type: $s.EDIT_FEATURES,
    stopped: r,
    stop: bn,
    get mode() {
      return w;
    },
    modeChanged: X,
    setMode: te,
    rotate: I,
    translate: E,
    scale: R,
    setFeatures(V) {
      n.forEach((Z) => {
        Cc(Z, a), Mc(Z, Ms);
      }), n.length = 0, n.push(...V), n.forEach((Z) => {
        g1(Z, a, o), m1(Z, Ms);
      }), Ai(), x == null || x.setFeatures(V);
    },
    get features() {
      return n.slice();
    }
  };
}
class On extends ae {
  constructor(e) {
    super(P.DRAGEVENTS, F.NONE | F.CTRL);
    h(this, "vertexChanged", new L());
    h(this, "_vertex", null);
    h(this, "_feature");
    this._feature = e, this.setActive();
  }
  pipe(e) {
    return this._vertex ? (this._vertex.getGeometry().setCoordinates(e.positionOrPixel), this.vertexChanged.raiseEvent(this._vertex), e.type & P.DRAGEND && (this._vertex.unset("olcs_allowPicking"), this._feature.unset("olcs_allowPicking"), this._vertex.setStyle(void 0), this._vertex = null)) : e.type & P.DRAGSTART && Cn(e.feature) && (this._vertex = e.feature, this._vertex.set("olcs_allowPicking", !1), this._feature.set("olcs_allowPicking", !1), this._vertex.setStyle(Z0)), Promise.resolve(e);
  }
  destroy() {
    this.vertexChanged.destroy(), super.destroy();
  }
}
class Ud extends ae {
  constructor() {
    super(P.CLICK, F.SHIFT);
    h(this, "vertexRemoved", new L());
    this.setActive();
  }
  pipe(e) {
    return Cn(e.feature) && this.vertexRemoved.raiseEvent(e.feature), Promise.resolve(e);
  }
  destroy() {
    this.vertexRemoved.destroy(), super.destroy();
  }
}
class Wd extends ae {
  /**
   * @param  feature
   * @param  geometry
   */
  constructor(e, s, r) {
    super(P.CLICK, F.NONE);
    h(this, "vertexInserted", new L());
    h(this, "_feature");
    h(this, "_geometry");
    h(this, "_isLinearRing");
    h(this, "_vectorProperties");
    this._feature = e, this._geometry = s, this._vectorProperties = r, this._isLinearRing = this._geometry instanceof Df, this.setActive();
  }
  pipe(e) {
    if (e.feature === this._feature) {
      const s = this._geometry.getCoordinates(), r = e.positionOrPixel, n = this._geometry.getClosestPoint(r);
      this._isLinearRing && s.push(s[0]);
      const a = oi(n, r), o = vt(this._geometry.getLayout()) || Ot(this._vectorProperties.getAltitudeMode(this._feature));
      if (a < (e.map.getCurrentResolution(r) * 5) ** 2) {
        const l = s.length - 1;
        let c = 0;
        for (c; c < l && !(o ? EC(s[c], s[c + 1], n) : xC(s[c], s[c + 1], n)); c++)
          ;
        let d = c + 1;
        this._isLinearRing && d === s.length && (d = 0), this.vertexInserted.raiseEvent({
          vertex: ir(n, tr(this._feature), -1),
          index: d
        });
      }
    }
    return Promise.resolve(e);
  }
  destroy() {
    this.vertexInserted.destroy(), super.destroy();
  }
}
function p1(i, t) {
  const e = t ? i.length : i.length - 1;
  if (e > 0) {
    const s = new Array(e);
    for (let r = 0; r < e; r++)
      r === i.length - 1 ? s[r] = bi(i[r], i[0]) : s[r] = bi(i[r], i[r + 1]);
    return s;
  }
  return [];
}
class Yd extends ae {
  constructor(e, s, r = [...Ka]) {
    super(P.DRAGEVENTS, F.NONE | F.CTRL);
    h(this, "_coordinates", []);
    h(this, "_bearings", []);
    h(this, "_scratchLayer");
    h(this, "_isPolygon", !1);
    h(this, "_getCoordinates");
    h(this, "_removeFeatures");
    h(this, "_lastCoordinate");
    h(this, "_snappingGeometry");
    h(this, "_snapToVertex", !0);
    h(this, "_snapToEdge", !0);
    h(this, "_snapOrthogonal", !0);
    h(this, "_snapParallel", !0);
    this._scratchLayer = e, s instanceof ht ? (this._isPolygon = !0, this._getCoordinates = () => s.getCoordinates()[0]) : (this._isPolygon = !1, this._getCoordinates = () => s.getCoordinates()), this.snapTo = r;
  }
  get snapTo() {
    const e = [];
    return this._snapToVertex && e.push("vertex"), this._snapToEdge && e.push("edge"), this._snapOrthogonal && e.push("orthogonal"), this._snapParallel && e.push("parallel"), e;
  }
  set snapTo(e) {
    this._snapToVertex = e.includes("vertex"), this._snapToEdge = e.includes("edge"), this._snapOrthogonal = e.includes("orthogonal"), this._snapParallel = e.includes("parallel");
  }
  _setCoordinates(e) {
    if (this._coordinates = this._getCoordinates(), this._bearings = p1(this._coordinates, this._isPolygon), this._coordinates.length > 2)
      if (this._isPolygon) {
        const s = [
          ...this._coordinates.slice(0, e),
          ...this._coordinates.slice(e + 1)
        ];
        s.push(s[0]), this._snappingGeometry = new xt(s);
      } else
        this._snappingGeometry = new Fa([
          this._coordinates.slice(0, e),
          this._coordinates.slice(e + 1)
        ]);
  }
  pipe(e) {
    var s, r;
    if ((s = this._removeFeatures) == null || s.call(this), e[Yl])
      return this._lastCoordinate = void 0, this._snappingGeometry = void 0, Promise.resolve(e);
    if (e.type === P.DRAGEND && this._lastCoordinate)
      e.positionOrPixel = this._lastCoordinate, this._lastCoordinate = void 0;
    else if (e.key !== F.CTRL && Cn(e.feature)) {
      const n = e.feature[wn];
      e.type === P.DRAGSTART && this._setCoordinates(n);
      const a = new Array(2), o = (e.map.getCurrentResolution(e.positionOrPixel) * 12) ** 2, l = e.positionOrPixel;
      if (this._snappingGeometry && (a[0] = Ql([this._snappingGeometry], e.positionOrPixel, o, this._snapToVertex, this._snapToEdge, this._scratchLayer.vectorProperties.altitudeMode)), !a[0] && (this._snapOrthogonal || this._snapParallel)) {
        const d = this._bearings.map((u, f) => f === n || f === n - 1 || this._isPolygon && n === 0 && f === this._bearings.length - 1 ? -1 : u);
        if (n > 1 ? a[0] = ki(l, this._coordinates[n - 1], this._coordinates[n - 2], d, n - 1, o, this._snapOrthogonal, this._snapParallel, this._scratchLayer.vectorProperties.altitudeMode) : this._isPolygon && (n === 1 ? a[0] = ki(l, this._coordinates[n - 1], this._coordinates.at(-1), d, n - 1, o, this._snapOrthogonal, this._snapParallel, this._scratchLayer.vectorProperties.altitudeMode) : a[0] = ki(l, this._coordinates.at(-1), this._coordinates.at(-2), d, this._coordinates.length - 1, o, this._snapOrthogonal, this._snapParallel, this._scratchLayer.vectorProperties.altitudeMode)), this._coordinates.length > 2) {
          const u = ((r = a[0]) == null ? void 0 : r.snapped) ?? l;
          n < this._coordinates.length - 2 ? a[1] = ki(u, this._coordinates[n + 1], this._coordinates[n + 2], d, n + 1, o, this._snapOrthogonal, this._snapParallel) : this._isPolygon && (n === this._coordinates.length - 1 ? a[1] = ki(u, this._coordinates[0], this._coordinates[1], d, 0, o, this._snapOrthogonal, this._snapParallel) : a[1] = ki(u, this._coordinates.at(-1), this._coordinates[0], d, this._coordinates.length - 1, o, this._snapOrthogonal, this._snapParallel));
        }
      }
      const c = Vd(a, this._coordinates, o);
      c ? (l.length > c.length ? c[2] = e.positionOrPixel[2] : l.length < c.length && c.pop(), e.positionOrPixel = c, this._removeFeatures = eh(a, this._coordinates, this._scratchLayer), this._lastCoordinate = e.positionOrPixel) : this._lastCoordinate = void 0;
    }
    return Promise.resolve(e);
  }
  destroy() {
    var e;
    (e = this._removeFeatures) == null || e.call(this), super.destroy();
  }
}
function y1(i, t, e, s, r) {
  const n = i[kt] ?? i.getGeometry(), a = tr(i), o = n.getCoordinates().map((g, m) => ir(g, a, m));
  t.addFeatures(o);
  const l = () => {
    const { coordinates: g, layout: m } = Mn(o);
    n.setCoordinates(g, m);
  }, c = new On(i);
  c.vertexChanged.addEventListener(l);
  const d = new Yd(t, n, r), u = [
    d,
    c
  ];
  if (!s.hideSegmentLength) {
    const g = new xn(t, !1);
    g.setGeometry(n), u.push(g);
  }
  if (!s.denyInsertion) {
    const g = new Wd(i, n, e);
    g.vertexInserted.addEventListener(({ vertex: m, index: p }) => {
      t.addFeatures([m]), o.splice(p, 0, m), o.forEach((y, v) => {
        y[wn] = v;
      }), l();
    }), u.push(g);
  }
  if (!s.denyRemoval) {
    const g = new Ud();
    g.vertexRemoved.addEventListener((m) => {
      t.removeFeaturesById([m.getId()]);
      const p = o.indexOf(m);
      p > -1 && (o.splice(p, 1), l());
    }), u.push(g);
  }
  const f = new Cs(u);
  return {
    interactionChain: f,
    setSnapTo(g) {
      d.snapTo = g;
    },
    destroy: () => {
      t.removeFeaturesById(o.map((g) => g.getId())), f.destroy();
    }
  };
}
function _1(i, t, e) {
  const s = i[kt] ?? i.getGeometry(), r = tr(i), n = s.getCoordinates().map((u, f) => ir(u, r, f));
  t.addFeatures(n);
  const a = new On(i);
  let o = !1;
  a.vertexChanged.addEventListener((u) => {
    if (o = !0, n.indexOf(u) === 1) {
      const f = s.getCoordinates();
      f[1] = u.getGeometry().getCoordinates();
      const g = Pi(f[0], f[1]);
      s.setRadius(g);
    } else {
      const { coordinates: f, layout: g } = Mn([
        u
      ]);
      s.setCenterAndRadius(f[0], s.getRadius(), g), n[1].getGeometry().setCoordinates(s.getCoordinates()[1], g);
    }
    o = !1;
  });
  const l = s.on("change", () => {
    o || s.getCoordinates().forEach((u, f) => {
      n[f].getGeometry().setCoordinates(u);
    });
  }), c = [a];
  if (!e.hideSegmentLength) {
    const u = new xn(t, !1);
    u.setGeometry(s), c.push(u);
  }
  const d = new Cs(c);
  return {
    interactionChain: d,
    destroy: () => {
      t.removeFeaturesById(n.map((u) => u.getId())), d.destroy(), le(l);
    }
  };
}
function v1(i, t, e) {
  const s = i[kt] ?? i.getGeometry(), r = tr(i), n = s.getCoordinates()[0].map((u, f) => ir(u, r, f));
  t.addFeatures(n);
  let a = !1;
  const o = new On(i);
  o.vertexChanged.addEventListener((u) => {
    const f = n.indexOf(u), g = Yn(f + 2, 4), m = Yn(f + 1, 4), p = Yn(f - 1, 4), y = n[g].getGeometry().getCoordinates(), v = u.getGeometry().getCoordinates();
    let w = !1;
    y[0] === v[0] && (v[0] += 1e-8, w = !0), y[1] === v[1] && (v[1] += 1e-8, w = !0), w && u.getGeometry().setCoordinates(v);
    const C = (I) => {
      const R = n[I].getGeometry(), D = R.getCoordinates();
      D[0] === y[0] ? D[1] = v[1] : D[0] = v[0], R.setCoordinates(D);
    };
    C(m), C(p), a = !0;
    const { coordinates: x, layout: E } = Mn(n);
    s.setCoordinates([x], E), a = !1;
  });
  const l = s.on("change", () => {
    if (!a) {
      const u = s.getLayout();
      s.getCoordinates()[0].forEach((f, g) => {
        n[g].getGeometry().setCoordinates(f, u);
      });
    }
  }), c = [o];
  if (!e.hideSegmentLength) {
    const u = new xn(t, !1);
    u.setGeometry(s), c.push(u);
  }
  const d = new Cs(c);
  return {
    interactionChain: d,
    destroy: () => {
      t.removeFeaturesById(n.map((u) => u.getId())), d.destroy(), le(l);
    }
  };
}
function S1(i, t, e, s, r) {
  const n = i[kt] ?? i.getGeometry(), a = n.getLinearRing(0), o = tr(i), l = a.getCoordinates().map((m, p) => ir(m, o, p));
  t.addFeatures(l);
  const c = () => {
    const { coordinates: m, layout: p } = Mn(l);
    a.setCoordinates(m, p), n.setCoordinates([m], p);
  }, d = new On(i);
  d.vertexChanged.addEventListener(c);
  const u = new Yd(t, n, r), f = [
    u,
    d
  ];
  if (!s.hideSegmentLength) {
    const m = new xn(t, !1);
    m.setGeometry(n), f.push(m);
  }
  if (!s.denyInsertion) {
    const m = new Wd(i, a, e);
    m.vertexInserted.addEventListener(({ vertex: p, index: y }) => {
      t.addFeatures([p]), l.splice(y, 0, p), l.forEach((v, w) => {
        v[wn] = w;
      }), c();
    }), f.push(m);
  }
  if (!s.denyRemoval) {
    const m = new Ud();
    m.vertexRemoved.addEventListener((p) => {
      t.removeFeaturesById([p.getId()]);
      const y = l.indexOf(p);
      y > -1 && (l.splice(y, 1), c());
    }), f.push(m);
  }
  const g = new Cs(f);
  return {
    interactionChain: g,
    setSnapTo(m) {
      u.snapTo = m;
    },
    destroy: () => {
      t.removeFeaturesById(l.map((m) => m.getId())), g.destroy();
    }
  };
}
function w1(i, t, e) {
  const s = i[kt] ?? i.getGeometry(), r = tr(i), n = ir(s.getCoordinates(), r, 0), a = [i.getId()];
  e.featureVisibility.hideObjects(a), n[pe] = !0, t.addFeatures([n]);
  const o = new On(i);
  let l = !1;
  o.vertexChanged.addEventListener(() => {
    l = !0;
    const { coordinates: u, layout: f } = Mn([
      n
    ]);
    s.setCoordinates(u[0], f), l = !1;
  });
  const c = s.on("change", () => {
    l || n.getGeometry().setCoordinates(s.getCoordinates(), s.getLayout());
  }), d = new Cs([o]);
  return {
    interactionChain: d,
    destroy: () => {
      d.destroy(), t.removeFeaturesById([n.getId()]), e.featureVisibility.showObjects(a), le(c);
    }
  };
}
function hM(i, t, e, s = {}) {
  var X, te;
  const { interactionChain: r, removed: n, destroy: a } = Ja(i.maps.eventHandler, e), o = Xl(i.layers), l = new qd();
  r.addInteraction(l);
  const c = new bC(s.denyRemoval);
  r.addInteraction(c);
  const d = new L();
  let u = null, f = null, g = null, m = ((X = s == null ? void 0 : s.initialSnapToLayers) == null ? void 0 : X.slice()) ?? [t], p = ((te = s == null ? void 0 : s.snapTo) == null ? void 0 : te.slice()) ?? [...Ka];
  const y = Dd(i), v = () => {
    o.vectorProperties.altitudeMode = f ? t.vectorProperties.getAltitudeMode(f) : t.vectorProperties.altitudeMode;
  };
  v();
  const w = Hd(o, t, v), C = () => {
    u && (r.removeInteraction(u.interactionChain), u.destroy(), u = null, g = null), f && (delete f[pe], zd(f.getGeometry()) || t.removeFeaturesById([f.getId()])), f = null, v();
  };
  let x;
  function E(j) {
    if (C(), x && le(x), j) {
      x = j.on("propertychange", ({ key: Nt }) => {
        Kl.includes(Nt) && E(j);
      }), f = j, f[pe] = !0;
      const N = j[kt] ?? j.getGeometry(), rt = N.getType();
      o.vectorProperties.altitudeMode = t.vectorProperties.getAltitudeMode(j), rt === Le.Polygon ? N.get("_vcsGeomType") === Le.BBox ? u = v1(j, o, s) : N.getLinearRingCount() === 1 && (u = S1(j, o, t.vectorProperties, s, p)) : rt === Le.LineString ? u = y1(j, o, t.vectorProperties, s, p) : rt === Le.Point ? u = w1(j, o, t) : rt === Le.Circle && (u = _1(j, o, s)), u ? (g = new jd(m, o, (Nt) => Nt !== j, p, P.DRAGEVENTS), u.interactionChain.addInteraction(g, 0), r.addInteraction(u.interactionChain), v()) : (he("EditGeometrySession").warning(`Geometry of type ${rt} is currently not supported`), f[pe] = !1, f = null);
    }
  }
  const I = () => {
    l.reset(), c.reset(), E();
  }, R = i.maps.mapActivated.addEventListener(I);
  I();
  const D = () => {
    i.layers.remove(o), o.destroy(), x && le(x), R(), l.reset(), c.reset(), C(), a(), w(), y(), d.raiseEvent(), d.destroy();
  };
  return n.addEventListener(D), {
    type: $s.EDIT_GEOMETRY,
    stopped: d,
    stop: D,
    setFeature(j) {
      E(j);
    },
    get feature() {
      return f;
    },
    get snapTo() {
      return p.slice();
    },
    set snapTo(j) {
      var N;
      p = j.slice(), g && (g.snapTo = p), (N = u == null ? void 0 : u.setSnapTo) == null || N.call(u, p);
    },
    get snapToLayers() {
      return m.slice();
    },
    set snapToLayers(j) {
      m = j.slice(), g && (g.layers = m);
    }
  };
}
class Xd extends ae {
  constructor(e) {
    super(P.CLICK, F.NONE | F.CTRL);
    h(this, "_layer");
    h(this, "_selectedFeatures", /* @__PURE__ */ new Map());
    /**
     * Event raised when the feature selection changes. Will be called with an array of features or an empty array, when no feature is selected
     */
    h(this, "featuresChanged", new L());
    this._layer = e, this.setActive();
  }
  get selected() {
    return [...this._selectedFeatures.values()];
  }
  /**
   * Checks if a feature with a spicific id is selected.
   */
  hasFeatureId(e) {
    return this._selectedFeatures.has(e);
  }
  async pipe(e) {
    return e.feature && e.feature[J] === this._layer.name ? e.key & F.CTRL ? (e.stopPropagation = !0, await this._modifySelectionSet(e.feature)) : (!this._selectedFeatures.has(e.feature.getId()) || this._selectedFeatures.has(e.feature.getId()) && this._selectedFeatures.size > 1) && (e.stopPropagation = !0, await this.setSelected([e.feature])) : e.key & F.CTRL || this.clear(), e;
  }
  async setSelected(e) {
    this._selectedFeatures.clear();
    const s = Array.isArray(e) ? e : [e];
    (await Promise.all(s.map((n) => n[Zr] ? this._layer.switchStaticFeatureToDynamic(n.getId()) : n))).forEach((n) => {
      this._selectedFeatures.set(n.getId(), n);
    }), this.featuresChanged.raiseEvent(this.selected);
  }
  async _modifySelectionSet(e) {
    const s = e.getId();
    if (this._selectedFeatures.has(s))
      this._selectedFeatures.delete(s);
    else {
      let r = e;
      e[Zr] && (r = await this._layer.switchStaticFeatureToDynamic(s)), this._selectedFeatures.set(s, r);
    }
    this.featuresChanged.raiseEvent(this.selected);
  }
  /**
   * Clears the interaction, removing all features and calling the featureChange event with an empty array
   */
  clear() {
    this._selectedFeatures.size > 0 && (this._selectedFeatures.clear(), this.featuresChanged.raiseEvent([]));
  }
  destroy() {
    this._selectedFeatures.clear(), this.featuresChanged.destroy(), super.destroy();
  }
}
class Zd extends ae {
  constructor(e) {
    super(P.CLICK, F.NONE);
    h(this, "_layer");
    h(this, "_selectedFeature", null);
    /**
     * Event called when the feature changes. Called with null if the selection is cleared.
     */
    h(this, "featureChanged", new L());
    this._layer = e, this.setActive();
  }
  get selected() {
    return this._selectedFeature ? [this._selectedFeature] : [];
  }
  async pipe(e) {
    return e.feature && e.feature[J] === this._layer.name ? this._selectedFeature && e.feature.getId() === this._selectedFeature.getId() || (e.stopPropagation = !0, await this.setSelected(e.feature)) : this.clear(), e;
  }
  /**
   * Selects the given feature. if passed in a tiled feature store feature, it will be converted. Do not pass in uneditable features (feature which do not
   * belong to the layer for which this interaction was created)
   */
  async setSelected(e) {
    let s = Array.isArray(e) ? e[0] : e;
    e[Zr] && (s = await this._layer.switchStaticFeatureToDynamic(s.getId())), this._selectedFeature = s, this.featureChanged.raiseEvent(this._selectedFeature);
  }
  /**
   * Checks if a feature with a spicific id is selected.
   */
  hasFeatureId(e) {
    var s;
    return ((s = this._selectedFeature) == null ? void 0 : s.getId()) === e;
  }
  /**
   * Clears the current selection, if there is one.
   */
  clear() {
    this._selectedFeature && (this._selectedFeature = null, this.featureChanged.raiseEvent(null));
  }
  destroy() {
    this._selectedFeature = null, this.featureChanged.destroy(), super.destroy();
  }
}
var Ci;
(function(i) {
  i.SINGLE = "single", i.MULTI = "multi";
})(Ci || (Ci = {}));
class C1 extends ae {
  constructor(e, s) {
    let r, n;
    if (s instanceof Zd)
      r = F.NONE, n = Ci.SINGLE;
    else if (s instanceof Xd)
      r = F.NONE | F.CTRL, n = Ci.MULTI;
    else
      throw new Error("This interaction is not supported");
    super(P.MOVE, r);
    h(this, "_selectFeatureInteraction");
    h(this, "selectionMode");
    /**
     * The feature that is currently hovered and belongs to the layer with the layerName.
     */
    h(this, "_currentFeature", null);
    /**
     * The layer name to react to
     */
    h(this, "layerName");
    h(this, "cursorStyle");
    this._selectFeatureInteraction = s, this.selectionMode = n, this.layerName = e;
  }
  pipe(e) {
    var s;
    return e.feature && e.feature[J] === this.layerName ? this._currentFeature = e.feature : this._currentFeature = null, !this.cursorStyle && ((s = e.map) != null && s.target) && (this.cursorStyle = e.map.target.style), this._evaluate(e.key), Promise.resolve(e);
  }
  modifierChanged(e) {
    this._evaluate(e);
  }
  setActive(e) {
    super.setActive(e), this.reset();
  }
  reset() {
    this.cursorStyle && this.cursorStyle.cursor && (this.cursorStyle.cursor = _t.auto, this.cursorStyle = void 0);
  }
  _evaluate(e) {
    var s;
    if (this.cursorStyle)
      if (this._currentFeature) {
        const r = this.selectionMode === Ci.MULTI && e & F.CTRL, n = this._selectFeatureInteraction.hasFeatureId(this._currentFeature.getId());
        r ? this.cursorStyle.cursor = n ? _t.removeFromSelection : _t.addToSelection : this.cursorStyle.cursor = _t.select, this.cursorStyle[Oi] = this.id;
      } else ((s = this.cursorStyle) == null ? void 0 : s[Oi]) === this.id && (this.cursorStyle.cursor = _t.auto, delete this.cursorStyle[Oi]);
  }
  destroy() {
    this.reset(), super.destroy();
  }
}
function M1(i, t) {
  const e = /* @__PURE__ */ new Map(), s = (r) => {
    const n = new Set(r.map((l) => (l[pe] = !0, l.getId()))), a = [];
    n.forEach((l) => {
      e.has(l) || a.push(l);
    });
    const o = [];
    e.forEach((l, c) => {
      n.has(c) || o.push(c);
    }), i.featureVisibility.unHighlight(o), i.featureVisibility.highlight(Object.fromEntries(a.map((l) => [l, t]))), i.getFeaturesById(o).forEach((l) => delete l[pe]), e.clear(), r.forEach((l) => e.set(l.getId(), l));
  };
  return {
    get highlightedFeatures() {
      return [...e.values()];
    },
    update(r) {
      const n = r.filter((a) => a[J] === i.name);
      s(n);
    },
    destroy() {
      if (e.size > 0) {
        const r = [...e.keys()];
        i.featureVisibility.unHighlight(r), i.getFeaturesById(r).forEach((n) => delete n[pe]), e.clear();
      }
    }
  };
}
function x1() {
  const i = new pn({ color: "rgba(76,175,80,0.2)" }), t = new Be({ color: "#4CAF50", width: 2 });
  return new K({
    fill: i,
    stroke: t,
    image: new Vi({
      fill: i,
      stroke: t,
      radius: 14
    })
  });
}
function cM(i, t, e, s = Ci.MULTI, r = x1()) {
  const n = new L(), a = new L(), o = new L();
  let l = null, c = null, d, u = null;
  const { interactionChain: f, removed: g, destroy: m } = Ja(i.maps.eventHandler, e), p = M1(t, r);
  let y = [];
  function v() {
    l && (l && (f.removeInteraction(l), l.destroy(), l = null), c && (f.removeInteraction(c), c.destroy(), c = null)), y.forEach((R) => {
      R();
    }), y = [];
  }
  function w(R) {
    if (R === d)
      return;
    if (v(), R === Ci.SINGLE)
      l = new Zd(t), y.push(l.featureChanged.addEventListener((X) => {
        const te = X ? [X] : [];
        p.update(te), o.raiseEvent(te), u && (u.switchEnabled = !X);
      }));
    else if (R === Ci.MULTI)
      l = new Xd(t), y.push(l.featuresChanged.addEventListener((X) => {
        p.update(X), o.raiseEvent(X), u && (u.switchEnabled = X.length === 0);
      }));
    else
      throw new Error(`Unknown selection mode ${String(R)}`);
    const { highlightedFeatures: D } = p;
    D && l.setSelected(D), d = R, f.addInteraction(l), c = new C1(t.name, l), f.addInteraction(c);
  }
  w(s);
  let C = () => {
  };
  const x = (R) => {
    var D;
    C(), R instanceof Ae ? (l == null || l.clear(), C = ((D = R.imageChanged) == null ? void 0 : D.addEventListener(() => {
      l == null || l.clear();
    })) ?? (() => {
    }), u = R) : (u && (l == null || l.clear()), u = null, C = () => {
    });
  }, E = i.maps.mapActivated.addEventListener(x);
  x(i.maps.activeMap);
  const I = () => {
    v(), m(), p.destroy(), E(), C(), u && (u.switchEnabled = !0), n.raiseEvent(), n.destroy(), a.destroy(), o.destroy();
  };
  return g.addEventListener(I), {
    type: $s.SELECT,
    stopped: n,
    stop: I,
    setCurrentFeatures(R) {
      return (l == null ? void 0 : l.setSelected(R)) ?? Promise.resolve();
    },
    get currentFeatures() {
      return (l == null ? void 0 : l.selected) ?? [];
    },
    get firstFeature() {
      return (l == null ? void 0 : l.selected[0]) ?? null;
    },
    get mode() {
      return d;
    },
    setMode(R) {
      S(R, aa(Ci)), w(R), a.raiseEvent(d);
    },
    modeChanged: a,
    featuresChanged: o,
    clearSelection() {
      l == null || l.clear();
    }
  };
}
const Bn = Symbol("flightVisualization");
async function uM(i, t) {
  if (S(i, qs), i[Bn])
    return i[Bn];
  await i.initialize();
  let e = zs();
  const s = new $t();
  s.show = !1;
  const r = new ct({
    projection: de.toJSON(),
    name: `flightLayer-${i.name}`,
    style: {
      type: tt.className,
      declarativeStyle: {
        // eslint-disable-next-line no-template-curly-in-string
        labelText: "${title}",
        image: "false",
        color: 'color("#333333")',
        strokeWidth: "2"
      }
    },
    vectorProperties: {
      altitudeMode: "absolute"
    }
  });
  $l(r);
  let n;
  const [a] = t.maps.getByType(B.className);
  a && (n = a.getScene(), n && !n.primitives.contains(s) && n.primitives.add(s)), t.layers.add(r);
  const o = () => {
    r.removeAllFeatures(), s.removeAll();
    const f = [];
    for (const m of i.anchors) {
      if (n) {
        const p = new Zc(n);
        p.frustum.far = 200, p.frustum.near = 10, p.setView({
          destination: _.fromDegrees(m.coordinate[0], m.coordinate[1], m.coordinate[2]),
          orientation: us.fromDegrees(m.heading, m.pitch, m.roll)
        }), s.add(new cv({ camera: p, allowPicking: !1 }));
      }
      f.push(new ue({
        geometry: new Ve(m.coordinate, "XYZ"),
        title: m.title ?? m.name,
        duration: m.duration
      }));
    }
    if (i.isValid()) {
      const m = Rd(i), p = new ue({
        geometry: new xt(m, "XYZ")
      });
      p.setId("flightPathGeom"), f.push(p);
    }
    r.addFeatures(f);
    const g = r.getSource().getExtent();
    e = Ol(g, g, 2);
  };
  o();
  const l = [
    i.anchorsChanged.addEventListener(o),
    i.propertyChanged.addEventListener((f) => {
      (f === "loop" || f === "interpolation") && o();
    })
  ], c = new L(), d = () => {
    r.deactivate(), t.layers.remove(r), r.destroy(), n && n.primitives.contains(s) && n.primitives.remove(s), l.forEach((f) => {
      f();
    }), c.raiseEvent(), c.destroy(), delete i[Bn];
  };
  l.push(t.flights.removed.addEventListener((f) => {
    f === i && d();
  }), t.flights.added.addEventListener((f) => {
    f.name === i.name && d();
  }));
  const u = {
    get state() {
      return r.state;
    },
    get stateChanged() {
      return r.stateChanged;
    },
    get destroyed() {
      return c;
    },
    async activate() {
      await r.activate(), s.show = !0;
    },
    deactivate() {
      r.deactivate(), s.show = !1;
    },
    destroy: d,
    async zoomToExtent() {
      var g;
      if (!i.isValid() || Vo(e))
        return;
      const f = It.createViewpointFromExtent(e);
      f && await ((g = t.maps.activeMap) == null ? void 0 : g.gotoViewpoint(f));
    }
  };
  return i[Bn] = u, u;
}
export {
  js as AbstractFeatureProvider,
  ae as AbstractInteraction,
  mr as AltitudeModeCesium,
  ud as ArcStyle,
  gt as ArrowEnd,
  Wa as ArrowStyle,
  M as AxisAndPlanes,
  qr as BaseOLMap,
  Yr as CameraLimiter,
  Pr as CameraLimiterMode,
  Bi as Category,
  uw as CategoryCollection,
  B as CesiumMap,
  ns as CesiumTilesetCesiumImpl,
  di as CesiumTilesetLayer,
  Qi as ClassRegistry,
  pr as ClassificationTypeCesium,
  Hn as ClippingObject,
  lC as ClippingObjectManager,
  U1 as ClusterContext,
  jt as Collection,
  ql as CoordinateAtPixel,
  uC as CreateBBoxInteraction,
  cC as CreateCircleInteraction,
  hC as CreateLineStringInteraction,
  dC as CreatePointInteraction,
  fC as CreatePolygonInteraction,
  zC as CreationSnapping,
  Ea as CzmlLayer,
  Mw as DataSourceCesiumImpl,
  xa as DataSourceLayer,
  Se as DataState,
  tt as DeclarativeStyleItem,
  QS as DefaultObliqueCollection,
  Ta as DisplayQuality,
  Jt as DisplayQualityLevel,
  u1 as EditFeaturesMouseOverInteraction,
  bC as EditGeometryMouseOverInteraction,
  c1 as EnsureHandlerSelectionInteraction,
  ww as EventHandler,
  P as EventType,
  wv as ExclusiveManager,
  be as Extent,
  wi as Extent3D,
  h1 as ExtrudeInteraction,
  _w as FeatureAtPixelInteraction,
  Li as FeatureLayer,
  vw as FeatureProviderInteraction,
  Wi as FeatureStoreLayer,
  qw as FeatureStoreLayerChanges,
  $a as FeatureVisibility,
  fe as FeatureVisibilityAction,
  CC as FlightCollection,
  qs as FlightInstance,
  Jr as GeoJSONLayer,
  Le as GeometryType,
  el as GlobalHider,
  Ui as IndexedCollection,
  Wd as InsertVertexInteraction,
  Cs as InteractionChain,
  st as Layer,
  Ei as LayerCollection,
  es as LayerImplementation,
  NS as LayerObliqueImpl,
  qa as LayerOpenlayersImpl,
  jd as LayerSnapping,
  ve as LayerState,
  Pa as MVTTileProvider,
  Zl as MapCollection,
  qd as MapInteractionController,
  Ht as MapState,
  pn as ModelFill,
  F as ModificationKeyType,
  ps as ObliqueCollection,
  Qh as ObliqueDataSet,
  Bl as ObliqueImage,
  Zn as ObliqueImageMeta,
  Ae as ObliqueMap,
  BS as ObliqueProvider,
  HS as ObliqueView,
  Oe as ObliqueViewDirection,
  _a as OlcsGeometryType,
  xw as OpenStreetMapCesiumImpl,
  Kr as OpenStreetMapLayer,
  Ww as OpenStreetMapOpenlayersImpl,
  Pe as OpenlayersMap,
  pi as OverrideClassRegistry,
  ma as PatternType,
  Qr as PointCloudLayer,
  at as PointerEventType,
  Ne as PointerKeyType,
  Tt as PrimitiveOptionsType,
  z as Projection,
  Dt as RasterLayer,
  er as RasterLayerCesiumImpl,
  Sn as RasterLayerOpenlayersImpl,
  Ud as RemoveVertexInteraction,
  o1 as RotateInteraction,
  l1 as ScaleInteraction,
  xn as SegmentLengthInteraction,
  C1 as SelectFeatureMouseOverInteraction,
  Xd as SelectMultiFeatureInteraction,
  Zd as SelectSingleFeatureInteraction,
  Ci as SelectionMode,
  $s as SessionType,
  Ew as SingleImageCesiumImpl,
  Oa as SingleImageLayer,
  Yw as SingleImageOpenlayersImpl,
  Ad as StaticFeatureTileProvider,
  La as StaticGeoJSONTileProvider,
  li as StyleItem,
  tn as TMSLayer,
  Ow as TerrainCesiumImpl,
  en as TerrainLayer,
  W1 as TileDebugOpenlayersImpl,
  ut as TileProvider,
  ol as TileProviderFeatureProvider,
  it as TilingScheme,
  bw as TmsCesiumImpl,
  Xw as TmsOpenlayersImpl,
  me as TransformationMode,
  n1 as TranslateInteraction,
  On as TranslateVertexInteraction,
  Yd as TranslationSnapping,
  ba as URLTemplateTileProvider,
  kd as VcsApp,
  cv as VcsCameraPrimitive,
  Gw as VcsChildTile,
  zw as VcsDebugTile,
  L as VcsEvent,
  ci as VcsMap,
  al as VcsModule,
  Hw as VcsNoDataTile,
  Ut as VcsObject,
  jw as VcsQuadtreeTileProvider,
  He as VcsTileState,
  _s as VcsTileType,
  Bw as VcsVectorTile,
  bS as VectorCesiumImpl,
  zl as VectorContext,
  ct as VectorLayer,
  wd as VectorObliqueImpl,
  ju as VectorOpenlayersImpl,
  Gt as VectorProperties,
  Aw as VectorRasterTileCesiumImpl,
  ge as VectorStyleItem,
  Tw as VectorTileImageryProvider,
  sn as VectorTileLayer,
  Zw as VectorTileOpenlayersImpl,
  It as Viewpoint,
  Ia as WFSLayer,
  ys as WMSFeatureProvider,
  rn as WMSLayer,
  nn as WMTSLayer,
  Dw as WmsCesiumImpl,
  Jw as WmsOpenlayersImpl,
  Nw as WmtsCesiumImpl,
  Kw as WmtsOpenlayersImpl,
  br as actuallyIsCircle,
  Yl as alreadySnapped,
  ze as alreadyTransformedToImage,
  hi as alreadyTransformedToMercator,
  mc as anchorFromGeojsonFeature,
  tM as anchorFromViewpoint,
  vC as anchorToGeojsonFeature,
  iM as anchorToViewpoint,
  co as angleEqualsEpsilon,
  ya as blackColor,
  fw as calculateMinLevel,
  Pi as cartesian2DDistance,
  oi as cartesian2DDistanceSquared,
  Eu as cartesian3DDistance,
  Ou as cartesian3DDistanceSquared,
  I1 as cartesianToMercator,
  ss as cartographicToWgs84,
  Iu as categoryClassRegistry,
  Fi as cesiumColorToColor,
  Gi as cesiumTilesetLastUpdated,
  Yh as checkLineIntersection,
  $u as circleFromCenterRadius,
  Za as clearClippingPlanes,
  D1 as colorInCanvas,
  Y0 as combineFont,
  pd as convert,
  qu as convertGeometryToPolygon,
  P1 as coordinateAtDistance,
  Dh as coordinateEqualsEpsilon,
  Lr as copyClippingPlanesToCollection,
  QC as create2DHandlers,
  ZC as create3DHandlers,
  B1 as createAbsoluteFeature,
  Bd as createCameraVerticalPlane,
  gS as createClassificationPrimitiveItem,
  J1 as createClippingFeature,
  Z1 as createClippingPlaneCollection,
  wC as createFlightPlayer,
  uM as createFlightVisualization,
  vS as createGroundLinePrimitiveItem,
  pS as createGroundPrimitiveItem,
  pC as createHiddenObjectsCollection,
  rM as createHorizontalPlane,
  _S as createLinePrimitiveItem,
  yS as createOutlinePrimitiveItem,
  W0 as createPattern,
  mS as createSolidPrimitiveItem,
  pe as createSync,
  i1 as createTransformationHandler,
  ir as createVertex,
  _t as cursorMap,
  Bu as defaultDeclarativeStyle,
  MC as defaultDynamicModuleId,
  k1 as defaultExtrudedHeightCondition,
  gs as defaultVectorStyle,
  gv as deserializeLayer,
  dv as deserializeMap,
  fv as deserializeViewpoint,
  yi as destroyCollection,
  mC as detectBrowserLocale,
  _n as doNotTransform,
  Wu as drapeGeometryOnSurface,
  nM as drapeGeometryOnTerrain,
  A0 as ecef3DDistance,
  Vu as embedIconsInStyle,
  G1 as emptyColor,
  Z0 as emptyStyle,
  il as enforceEndingVertex,
  bv as enforceRightHand,
  Q1 as exportFlightAsGeoJson,
  eM as exportFlightPathAsGeoJson,
  ti as featureArcStruct,
  yn as featureExists,
  Io as featureFromOptions,
  Ll as featureProviderClassRegistry,
  Bt as featureStoreStateSymbol,
  Pv as from2Dto3DLayout,
  z1 as from3Dto2DLayout,
  ev as fromCesiumColor,
  Is as fvLastUpdated,
  zd as geometryIsValid,
  ar as getAltitudeModeOptions,
  ki as getAngleSnapResult,
  nS as getArcGeometryFactory,
  sS as getArrowHeadPrimitives,
  Qv as getBillboardOptions,
  Iw as getCanvasFromFeatures,
  Rn as getCartesian3Options,
  bi as getCartesianBearing,
  L0 as getCartesianPitch,
  Qt as getCartographicFromPlane,
  ri as getCesiumColor,
  SS as getCesiumGeometriesOptions,
  Wv as getCircleGeometryFactory,
  Av as getClampOrigin,
  Dn as getClassificationTypeOptions,
  K1 as getClippingOptions,
  an as getClosestPointOn2DLine,
  Mn as getCoordinatesAndLayoutFromVertices,
  F1 as getCssStyleFromTextStyle,
  zt as getDefaultCondition,
  x1 as getDefaultHighlightStyle,
  P0 as getDefaultProjection,
  Ru as getDefaultVectorStyleItemOptions,
  V1 as getDirectionName,
  nw as getEPSGCodeFromGeojson,
  Id as getExtentFromTileset,
  Tv as getExtrusionHeightInfo,
  Tu as getFillFromOptions,
  pa as getFillOptions,
  Wt as getFlatCoordinateReferences,
  Ev as getFlatCoordinatesFromSimpleGeometry,
  Rd as getFlightPathCoordinatesFromInstance,
  yw as getFormat,
  Ql as getGeometrySnapResult,
  Qs as getHeightFromTerrainProvider,
  Rl as getHeightInfo,
  X0 as getImageStyleFromOptions,
  Nu as getImageStyleOptions,
  eS as getLabelOptions,
  pv as getLayerIndex,
  jh as getLineStringGeometryFactory,
  IS as getLongestSide,
  dd as getMaterialAppearance,
  Va as getMidPoint,
  Yu as getMinHeight,
  Jv as getModelOptions,
  Kv as getModelOrPointPrimitiveOptions,
  Nn as getNearFarValueOptions,
  ei as getObjectFromClassRegistry,
  iS as getPointPrimitives,
  Hv as getPolygonGeometryFactory,
  Xh as getPolygonizedGeometry,
  rd as getPrimitiveOptions,
  Iv as getRelativeEquivalent,
  Sd as getResolutionOptions,
  Fu as getShapeFromOptions,
  Vd as getSnappedCoordinateForResults,
  Nd as getSplineAndTimesForInstance,
  Jn as getStateFromStatesArray,
  zh as getStoreyHeights,
  Lv as getStoreyOptions,
  mt as getStringColor,
  Tl as getStrokeFromOptions,
  Br as getStrokeOptions,
  N1 as getStyleFromOptions,
  R1 as getStyleOptions,
  Sa as getStyleOrDefaultStyle,
  wa as getStylesArray,
  Ur as getTerrainProviderForUrl,
  Du as getTextFromOptions,
  Au as getTextOptions,
  ll as getTileHash,
  Ya as getTileLoadFunction,
  Rw as getTileWebMercatorExtent,
  Wl as getTileWgs84Extent,
  bd as getTilingScheme,
  Td as getURL,
  sM as getVcsAppById,
  Cd as getVersionFromImageJson,
  Eo as getViewDirectionFromViewpoint,
  Ld as getWMSSource,
  ad as getWgs84CoordinatesForPoint,
  TS as getZoom,
  Mt as globalHidden,
  yr as globalHiderLastUpdated,
  X1 as globeLoaded,
  En as greyedOutColor,
  Te as handlerSymbol,
  $1 as hasSameOrigin,
  q0 as hexToOlColor,
  Ct as hidden,
  Ie as highlighted,
  DS as imageGeometryToMercatorGeometry,
  L1 as initialBearingBetweenCoords,
  Na as is1DAxis,
  Ra as is2DAxis,
  vt as is2DLayout,
  Nl as isAbsoluteHeightReference,
  Ot as isClampedHeightReference,
  hs as isMobile,
  Ko as isOverrideCollection,
  dw as isProvidedFeature,
  ui as isRelativeHeightReference,
  gi as isSameOrigin,
  PS as isTerrainTileAvailable,
  Zr as isTiledFeature,
  Cn as isVertex,
  ke as layerClassRegistry,
  _i as makeOverrideCollection,
  Ks as mapClassRegistry,
  $l as markVolatile,
  Cv as maxZIndex,
  AS as mercatorGeometryToImageGeometry,
  W as mercatorProjection,
  Ma as mercatorResolutionsToLevel,
  wt as mercatorToCartesian,
  Ua as mercatorToCartesianTransformerForHeightInfo,
  Ol as mercatorToWgs84Transformer,
  Xu as mercatorToWgs84TransformerForHeightInfo,
  Je as moduleIdSymbol,
  Yn as modulo,
  Oi as mouseOverSymbol,
  kt as obliqueGeometry,
  _d as obliqueViewDirectionNames,
  U0 as olColorToCesiumColor,
  Ih as olColorToHex,
  $r as originalFeatureSymbol,
  Mi as originalStyle,
  go as parseCartesian3,
  We as parseColor,
  yC as parseFlightOptionsFromGeoJson,
  A1 as parseFont,
  Hi as parseGeoJSON,
  Kh as parseImageData,
  FS as parseImageMeta,
  GS as parseLegacyImageData,
  fo as parseNearFarScalar,
  Os as parseStoreyHeights,
  H1 as placeGeometryOnSurface,
  aM as placeGeometryOnTerrain,
  EC as pointOnLine2D,
  xC as pointOnLine3D,
  Hu as propertyEqualsEpsilon,
  Ul as rectangleToExtent,
  Gh as removeEndingVertex,
  Uu as removeEndingVertexFromGeometry,
  kS as requestArrayBuffer,
  ms as requestJson,
  vn as requestUrl,
  mv as serializeLayer,
  fc as setClippingPlanes,
  b0 as setDefaultProjectionOptions,
  Zh as setNewGeometry,
  yd as setReferenceForPicking,
  eh as setSnappingFeatures,
  vo as setSplitDirectionOnPrimitives,
  fS as setupClampedPrimitive,
  OS as setupScalingPrimitiveCollection,
  Xl as setupScratchLayer,
  Q0 as shapeCategory,
  Ka as snapTypes,
  Wh as sortRealWordEdgeCoordinates,
  T0 as spherical2Distance,
  oM as startCreateFeatureSession,
  lM as startEditFeaturesSession,
  hM as startEditGeometrySession,
  cM as startSelectFeaturesSession,
  mn as styleClassRegistry,
  iv as synchronizeFeatureVisibility,
  Dl as synchronizeFeatureVisibilityWithSource,
  Js as tileProviderClassRegistry,
  Y1 as tiledLayerLoaded,
  Lw as toContext,
  LS as transformCWIFC,
  Wr as transformFromImage,
  j1 as transformToImage,
  Mv as updateFeatureVisibility,
  xv as updateGlobalHider,
  aw as updateLegacyFeature,
  td as validateCircle,
  T1 as validateHexColor,
  Gl as validateLineString,
  nd as validatePoint,
  Ku as validatePolygon,
  Hh as validateStoreys,
  Aa as validityPlaceholder,
  J as vcsLayerName,
  xi as vcsMetaVersion,
  yt as vectorStyleSymbol,
  wn as vertexIndexSymbol,
  Jl as vertexSymbol,
  hw as volatileModuleId,
  de as wgs84Projection,
  fa as wgs84ToMercatorTransformer,
  Xn as whiteColor,
  q1 as writeGeoJSON,
  Xr as writeGeoJSONFeature,
  Sv as writeStyle
};
