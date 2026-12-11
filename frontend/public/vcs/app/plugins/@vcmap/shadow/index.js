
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
} await loadCss('data:text/css;base64,Lm51bWJlci1pbnB1dFtkYXRhLXYtYzIzMGFkMGZde21heC13aWR0aDpjYWxjKHZhcigtLXYtdmNzLWZvbnQtc2l6ZSkgKiAyLjUpfS52Y3MtaW5wdXQtd3JhcFtkYXRhLXYtYzIzMGFkMGZde2ZsZXg6MSAyIGF1dG99LnZjcy1sYWJlbC13cmFwW2RhdGEtdi1jMjMwYWQwZl17ZmxleC1iYXNpczphdXRvfVtkYXRhLXYtYzIzMGFkMGZdIC52Y3MtdGV4dC1maWVsZCBpbnB1dHt0ZXh0LWFsaWduOmNlbnRlcn0K');import { inject as q, ref as H, computed as T, onMounted as Q, openBlock as M, createBlock as b, unref as n, withCtx as p, createVNode as d, createTextVNode as S, toDisplayString as D, withKeys as J, reactive as K } from "../../../assets/vue.js";
import { VcsLabel as x, VcsTextField as U, VcsButton as V, VcsSlider as O, VcsDatePicker as X, WindowSlot as Z, ToolboxType as ee } from "../../../assets/ui.js";
import { CesiumMap as _ } from "../../../assets/core.js";
import { VContainer as te, VRow as E, VCol as g, VDivider as W, VIcon as ae, VTooltip as ne } from "../../../assets/vuetify.js";
import { JulianDate as s } from "../../../assets/cesium.js";
const w = "@vcmap/shadow", oe = "3.0.2", ie = "^6.0", f = {
  minutes: "minutes",
  hours: "hours",
  days: "days"
}, v = "shadow_tool_window_id";
function se(a, e, i) {
  a.maps.activeMap.setDefaultShadowMap();
  const u = a.maps.activeMap.getCesiumWidget(), { clock: t } = u, l = Object.assign(t.currentTime), { shadowMap: m } = a.maps.activeMap.getScene();
  m.enabled = !0, e && (t.currentTime = e);
  const c = a.maps.activeMap.shadowMapChanged.addEventListener(() => {
    i();
  });
  return { originalTime: l, shadowMap: m, destroy: () => {
    c();
  }, clock: t };
}
function le(a, e, i) {
  const u = a.maps.activeMap.getCesiumWidget();
  e && (e.enabled = !1);
  const t = u.clock.currentTime;
  return i && (u.clock.currentTime = i), { timeOnClose: t };
}
function B(a) {
  const e = Number(a);
  return Number.isInteger(e) && e <= 23 && e >= 0;
}
function P(a) {
  const e = Number(a);
  return Number.isInteger(e) && e <= 59 && e >= 0;
}
function re(a, e, i, u) {
  const l = ((/* @__PURE__ */ new Date()).getTime() - a.getTime()) / 1e3;
  if (u === f.hours) {
    const m = 1440 / i * l;
    return s.addMinutes(
      e,
      Math.ceil(m),
      new s()
    );
  } else if (u === f.days) {
    const m = 365 / i * l;
    return s.addDays(
      e,
      Math.ceil(m),
      new s()
    );
  }
  throw new Error("invalid time unit provided");
}
function de(a, e) {
  return s.compare(a, e) < 0;
}
function Y(a) {
  return s.toDate(a).getHours();
}
function z(a) {
  return s.toDate(a).getMinutes();
}
function ue(a) {
  return s.toDate(a).getHours() * 60 + s.toDate(a).getMinutes();
}
const ce = (a, e) => {
  const i = a.__vccOpts || a;
  for (const [u, t] of e)
    i[u] = t;
  return i;
}, me = {
  __name: "shadowTool",
  setup(a) {
    const e = q("vcsApp"), i = e.maps.activeMap.getCesiumWidget(), { clock: u } = i, { state: t } = e.plugins.getByKey(w), l = H(u.currentTime), m = (o) => {
      l.value = o, u.currentTime = o;
    };
    let c, y;
    const k = H(), C = T({
      get: () => s.toDate(l.value),
      set: (o) => {
        o.setHours(Y(l.value)), o.setMinutes(z(l.value)), m(s.fromDate(o));
      }
    }), F = T({
      get: () => {
        const o = String(Y(l.value));
        return o.length < 2 ? `0${o}` : o;
      },
      set: (o) => {
        const r = s.toDate(l.value);
        r.setHours(o), m(s.fromDate(r));
      }
    }), N = T({
      get: () => {
        let o = String(z(l.value));
        return o.length < 2 && (o = `0${o}`), o;
      },
      set: (o) => {
        const r = s.toDate(l.value);
        r.setMinutes(o), m(s.fromDate(r));
      }
    }), $ = T({
      get: () => ue(l.value),
      set: (o) => {
        const r = s.toDate(l.value);
        r.setHours(Math.floor(o / 60), Math.round(o % 60)), m(s.fromDate(r));
      }
    }), I = () => {
      t.animate = !1, t.endDate = null;
    };
    Q(() => {
      t.removeListener && t.removeListener(), t.removeListener = u.onTick.addEventListener((o) => {
        if (t.animate)
          if (de(l.value, t.endDate)) {
            const r = re(
              c,
              y,
              t.speed,
              t.timeUnit
            );
            m(r);
          } else
            I();
        else s.secondsDifference(
          o.currentTime,
          l.value
        ) >= 1 && m(o.currentTime);
      });
    });
    const j = () => {
      c = /* @__PURE__ */ new Date(), y = s.clone(l.value), t.animate = !0;
    }, G = () => {
      j(), t.timeUnit = f.hours;
      const o = s.addDays(
        l.value,
        1,
        new s()
      );
      t.endDate = t.endDate ?? o;
    }, R = () => {
      j(), t.timeUnit = f.days;
      const o = s.addDays(
        l.value,
        365,
        new s()
      );
      t.endDate = t.endDate ?? o;
    }, L = (o) => {
      const { value: r, id: h } = o.target;
      h === f.hours ? B(r) && (F.value = r) : h === f.minutes && P(r) && (N.value = r);
    };
    return (o, r) => (M(), b(n(te), { class: "px-2 py-2 main" }, {
      default: p(() => [
        d(n(E), { class: "d-flex flex-nowrap align-center justify-space-between" }, {
          default: p(() => [
            d(n(g), { class: "d-flex align-center justify-start vcs-label-wrap" }, {
              default: p(() => [
                d(n(x), { "html-for": "time-slider" }, {
                  default: p(() => [
                    S(
                      D(o.$t("shadow.time")),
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
            d(n(g), { class: "d-flex align-center justify-end vcs-input-wrap" }, {
              default: p(() => [
                d(n(U), {
                  class: "numberInput",
                  id: n(f).hours,
                  "model-value": F.value,
                  onBlur: L,
                  onKeyup: J(L, ["enter"]),
                  rules: [n(B)],
                  tooltip: "shadow.hoursFormat",
                  type: "number",
                  "hide-spin-buttons": !0,
                  "tooltip-position": "bottom",
                  disabled: n(t).animate
                }, null, 8, ["id", "model-value", "rules", "disabled"]),
                S(" : "),
                d(n(U), {
                  class: "number-input",
                  id: n(f).minutes,
                  "model-value": N.value,
                  onBlur: L,
                  onKeyup: J(L, ["enter"]),
                  rules: [n(P)],
                  tooltip: "shadow.minutesFormat",
                  type: "number",
                  "hide-spin-buttons": !0,
                  "tooltip-position": "bottom",
                  disabled: n(t).animate
                }, null, 8, ["id", "model-value", "rules", "disabled"]),
                n(t).animate ? (M(), b(n(V), {
                  key: 0,
                  icon: "mdi-pause-circle",
                  onClick: I,
                  tooltip: "shadow.pause",
                  class: "pl-1"
                })) : (M(), b(n(V), {
                  key: 1,
                  icon: "$vcsPlayCircle",
                  onClick: G,
                  tooltip: "shadow.animateDay",
                  small: "",
                  class: "pl-1"
                }))
              ]),
              _: 1
              /* STABLE */
            })
          ]),
          _: 1
          /* STABLE */
        }),
        d(n(O), {
          modelValue: $.value,
          "onUpdate:modelValue": r[0] || (r[0] = (h) => $.value = h),
          id: "time-slider",
          min: 0,
          max: 24 * 60 - 1,
          step: 0,
          disabled: n(t).animate
        }, null, 8, ["modelValue", "disabled"]),
        d(n(W)),
        d(n(E), { class: "d-flex flex-nowrap align-center justify-space-between" }, {
          default: p(() => [
            d(n(g), { class: "d-flex align-center vcs-label-wrap" }, {
              default: p(() => [
                d(n(x), { "html-for": "date" }, {
                  default: p(() => [
                    S(
                      D(o.$t("shadow.date")),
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
            d(n(g), { class: "d-flex v-col-5 align-center" }, {
              default: p(() => [
                d(n(X), {
                  modelValue: C.value,
                  "onUpdate:modelValue": r[1] || (r[1] = (h) => C.value = h),
                  disabled: n(t).animate
                }, null, 8, ["modelValue", "disabled"]),
                n(t).animate ? (M(), b(n(V), {
                  key: 0,
                  icon: "mdi-pause-circle",
                  onClick: I,
                  tooltip: "shadow.pause",
                  class: "pl-1"
                })) : (M(), b(n(V), {
                  key: 1,
                  icon: "$vcsPlayCircle",
                  onClick: R,
                  tooltip: "shadow.animateYear",
                  small: "",
                  class: "pl-1"
                }))
              ]),
              _: 1
              /* STABLE */
            })
          ]),
          _: 1
          /* STABLE */
        }),
        d(n(W)),
        d(n(E), {
          class: "d-flex",
          "no-gutters": ""
        }, {
          default: p(() => [
            d(n(g), { class: "d-flex justify-start align-center" }, {
              default: p(() => [
                d(n(x), { "html-for": "speed-slider" }, {
                  default: p(() => [
                    S(
                      D(o.$t("shadow.speed")),
                      1
                      /* TEXT */
                    )
                  ]),
                  _: 1
                  /* STABLE */
                }),
                d(
                  n(ae),
                  {
                    size: "x-small",
                    class: "px-3",
                    icon: "mdi-help-circle",
                    ref_key: "helpSpeedIcon",
                    ref: k
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ),
                d(n(ne), {
                  text: o.$t("shadow.speedTooltip"),
                  activator: k.value,
                  "max-width": 300,
                  location: "bottom"
                }, null, 8, ["text", "activator"])
              ]),
              _: 1
              /* STABLE */
            }),
            d(n(g), { class: "d-flex justify-end align-center" }, {
              default: p(() => [
                d(n(x), { class: "pr-0" }, {
                  default: p(() => [
                    S(
                      D(n(t).speed) + " " + D(o.$t("shadow.speedUnit")),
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
        d(n(O), {
          modelValue: n(t).speed,
          "onUpdate:modelValue": r[2] || (r[2] = (h) => n(t).speed = h),
          id: "speed-slider",
          step: 1,
          min: 1,
          max: 20,
          "show-ticks": "always",
          type: "number"
        }, null, 8, ["modelValue"])
      ]),
      _: 1
      /* STABLE */
    }));
  }
}, pe = /* @__PURE__ */ ce(me, [["__scopeId", "data-v-c230ad0f"]]);
function A(a) {
  return a != null && a.active ? a != null && a.background ? "shadow.toolState.open" : "shadow.toolState.deactivate" : "shadow.toolState.activate";
}
function fe(a, e) {
  const i = {
    id: v,
    component: pe,
    slot: Z.DYNAMIC_LEFT,
    state: {
      headerTitle: "shadow.shadow",
      headerIcon: "$vcsShadow",
      infoUrlCallback: a.getHelpUrlCallback("/tools/shadowTool.html")
    }
  };
  let u = () => {
  };
  const t = K({
    name: T(() => A(t)),
    title: "shadow.toolState.open",
    icon: "$vcsShadow",
    active: !1,
    background: !1,
    disabled: !1,
    callback() {
      if (t.active)
        t.background ? a.windowManager.add(i, w) : u(), t.background = !1;
      else if (a.maps.activeMap instanceof _) {
        const { originalTime: c, shadowMap: y, destroy: k, clock: C } = se(
          a,
          e.timeOnClose,
          u
        );
        e.destroyShadowMapChangedListener = k, e.shadowMap = y, e.clock = C, !e.originalTime && c && (e.originalTime = c), t.active = !0, a.windowManager.add(i, w);
      }
    }
  });
  u = () => {
    if (e.removeListener && (e.removeListener(), e.removeListener = null), e.destroyShadowMapChangedListener && (e.destroyShadowMapChangedListener(), e.destroyShadowMapChangedListener = null), a.windowManager.remove(i.id), a.maps.activeMap instanceof _) {
      const { timeOnClose: c } = le(
        a,
        e.shadowMap,
        e.originalTime
      );
      c && (e.timeOnClose = c);
    }
    e.shadowMap = null, t.active = !1;
  };
  const l = [
    a.windowManager.added.addEventListener(({ id: c }) => {
      c === i.id && (t.active = !0, t.background = !1, t.title = A(t));
    }),
    a.windowManager.removed.addEventListener(({ id: c }) => {
      c === i.id && (t.background = !0, t.title = A(t));
    })
  ];
  return { action: t, destroy: () => {
    e.removeListener && e.removeListener(), e.destroyShadowMapChangedListener && e.destroyShadowMapChangedListener(), a.maps.activeMap instanceof _ && u(), e.shadowMap && (e.shadowMap.enabled = !1), e.clock && (e.clock.currentTime = e.originalTime), l.forEach((c) => c());
  } };
}
function Me() {
  const a = K({
    originalTime: null,
    timeOnClose: null,
    animate: !1,
    speed: 10,
    timeUnit: f.days,
    endDate: null,
    removeListener: null,
    shadowMap: null,
    destroyShadowMapChangedListener: null,
    clock: null
  });
  return {
    get name() {
      return w;
    },
    get version() {
      return oe;
    },
    get mapVersion() {
      return ie;
    },
    state: a,
    /**
     * @param {import("@vcmap/ui").VcsUiApp} vcsUiApp
     * @returns {Promise<void>}
     */
    async initialize(e) {
      this._app = e;
      const { action: i, destroy: u } = fe(e, a);
      i.disabled = !(e.maps.activeMap instanceof _), this._destroyAction = u, this._mapChangedListener = e.maps.mapActivated.addEventListener(
        (t) => {
          t instanceof _ ? i.disabled = !1 : (this._app.windowManager.has(v) && this._app.windowManager.remove(v), i.disabled = !0);
        }
      ), e.toolboxManager.add(
        {
          id: v,
          type: ee.SINGLE,
          action: i
        },
        w
      );
    },
    toJSON() {
      return {};
    },
    getDefaultOptions() {
      return {};
    },
    getConfigEditors() {
      return [];
    },
    i18n: {
      en: {
        shadow: {
          shadow: "Simulate shadows",
          date: "Date",
          time: "Time",
          animateDay: "Animate shadow over a day",
          animateYear: "Animate shadow over a year",
          pause: "Pause",
          speed: "Animation time",
          speedUnit: "Second(s)",
          speedTooltip: "Determines the overall duration of the animation in seconds for an daily or annual loop",
          length: "Length",
          for: "for",
          hours: "hours",
          hoursFormat: "Hour of day (00 to 23)",
          minutesFormat: "Minutes of day (00 to 59)",
          days: "days",
          units: "units",
          toolState: {
            open: "Simulate shadows",
            activate: "Simulate shadows",
            deactivate: "Simulate shadows"
          }
        }
      },
      de: {
        shadow: {
          shadow: "Schatten simulieren",
          date: "Datum",
          time: "Uhrzeit",
          animateDay: "Schatten über einen Tag animieren",
          animateYear: "Schatten über ein Jahr animieren",
          pause: "Pause",
          speed: "Animationsdauer",
          speedUnit: "Sekunde(n)",
          speedTooltip: "Bestimmt die Animationsdauer in Sekunden für einen Jahres- bzw. Tagesdurchlauf",
          length: "Länge",
          for: "für",
          hours: "Stunden",
          hoursFormat: "Stunden (00 bis 23)",
          minutesFormat: "Minuten (00 bis 59)",
          days: "Tagen",
          units: "Maßeinheiten",
          toolState: {
            open: "Schatten simulieren",
            activate: "Schatten simulieren",
            deactivate: "Schatten simulieren"
          }
        }
      }
    },
    destroy() {
      a.removeListener && (a.removeListener(), a.removeListener = null), this._app && (this._app.toolboxManager.has(w) && this._app.toolboxManager.remove(w), this._app.windowManager.has(v) && this._app.windowManager.remove(v)), this._destroyAction && this._destroyAction(), this._mapChangedListener && this._mapChangedListener();
    }
  };
}
export {
  Me as default
};
