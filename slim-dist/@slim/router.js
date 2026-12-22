import "../external/core.js";
import { Router as RouterView, Link as LinkView, navigate as go, route as current, matchRoute as matchPath, onShow as whenShown, onHide as whenHidden, onLeave as whenLeaving, title as nameThePage, forget as dropPage, onVisit as whenVisited, head as setHead, navigating as isNavigating } from "../external/router.js";
const _slimSpec0 = __type_spec__(__type_ref__("string")),
  _slimSpec3 = __type_spec__(__type_ref__("Record<string, string>"), __type_ref__("null"), __type_ref__("undefined")),
  _slimSpec4 = __type_spec__(__type_ref__("() => undefined")),
  _slimSpec5 = __type_spec__(__type_ref__("(to: string) => bool | undefined")),
  _slimSpec6 = __type_spec__(__type_ref__("string"), __type_ref__("() => string")),
  _slimSpec7 = __type_spec__(__type_ref__("bool"));
let _slimSpec1, _slimSpec2;
export let RouteMatch;
export let PageProps;
export let LoadArgs;
export let RouteConfig;
export let HeadValues;
export let RouterProps;
export let LinkProps;
export let NavigateOptions;
export let Router;
export let Link;
export function navigate(to, options = {}) {
  typeof to === "string" || __typed_parameter__(to, _slimSpec0, null, "to", false, "function \"navigate\": argument<0> \"to\" expected string, got ");
  __typed_parameter__(options, _slimSpec1 || (_slimSpec1 = __type_spec__(__type_ref__("NavigateOptions", () => NavigateOptions))), null, "options", false, "function \"navigate\": argument<1> \"options\" expected NavigateOptions, got ");
  return go(to, options) != false;
}
export function route() {
  return __typed_return__(current(), _slimSpec2 || (_slimSpec2 = __type_spec__(__type_ref__("RouteMatch", () => RouteMatch))), "route");
}
export function matchRoute(pattern, path) {
  typeof pattern === "string" || __typed_parameter__(pattern, _slimSpec0, null, "pattern", false, "function \"matchRoute\": argument<0> \"pattern\" expected string, got ");
  typeof path === "string" || __typed_parameter__(path, _slimSpec0, null, "path", false, "function \"matchRoute\": argument<1> \"path\" expected string, got ");
  return __typed_return__(matchPath(pattern, path), _slimSpec3, "matchRoute");
}
export function onShow(fn) {
  __typed_parameter__(fn, _slimSpec4, null, "fn", false, "function \"onShow\": argument<0> \"fn\" expected () => undefined, got ");
  whenShown(fn);
}
export function onHide(fn) {
  __typed_parameter__(fn, _slimSpec4, null, "fn", false, "function \"onHide\": argument<0> \"fn\" expected () => undefined, got ");
  whenHidden(fn);
}
export function onLeave(fn) {
  __typed_parameter__(fn, _slimSpec5, null, "fn", false, "function \"onLeave\": argument<0> \"fn\" expected (to: string) => bool | undefined, got ");
  whenLeaving(fn);
}
export function title(value) {
  __typed_parameter__(value, _slimSpec6, null, "value", false, "function \"title\": argument<0> \"value\" expected string or () => string, got ");
  nameThePage(value);
}
export function head(value) {
  __typed_parameter__(value, __type_spec__(__type_ref__("HeadValues", () => HeadValues), __type_ref__("() => HeadValues", null, () => ({
    HeadValues
  }))), null, "value", false, "function \"head\": argument<0> \"value\" expected HeadValues or () => HeadValues, got ");
  setHead(value);
}
export function navigating() {
  return __typed_return__(isNavigating(), _slimSpec7, "navigating");
}
export function onVisit(fn) {
  __typed_parameter__(fn, __type_spec__(__type_ref__("(match: RouteMatch) => undefined", null, () => ({
    RouteMatch
  }))), null, "fn", false, "function \"onVisit\": argument<0> \"fn\" expected (match: RouteMatch) => undefined, got ");
  whenVisited(fn);
}
export function forget(path) {
  typeof path === "string" || __typed_parameter__(path, _slimSpec0, null, "path", false, "function \"forget\": argument<0> \"path\" expected string, got ");
  dropPage(path);
}
try {
  RouteMatch = __def_trait__("RouteMatch", {
    "path": "string",
    "query": "Record<string, string>",
    "params": "Record<string, string>",
    "*base": "string",
    "*hash": "string",
    "*pattern": "string | null",
    "*state": "any",
    "*data": "any",
    "*error": "any"
  }, {}, {});
  PageProps = __def_trait__("PageProps", {
    "params": "Record<string, string>",
    "query": "Record<string, string>",
    "path": "string",
    "hash": "string",
    "*data": "any",
    "*error": "any"
  }, {}, {});
  LoadArgs = __def_trait__("LoadArgs", {
    "params": "Record<string, string>",
    "query": "Record<string, string>",
    "path": "string",
    "state": "any",
    "*signal": "AbortSignal"
  }, {}, {});
  RouteConfig = __def_trait__("RouteConfig", {
    "page": "any",
    "*load": "(args: LoadArgs) => any"
  }, {}, {});
  HeadValues = __def_trait__("HeadValues", {
    "*title": "string",
    "*description": "string",
    "*meta": "Record<string, string>",
    "*link": "Record<string, string>"
  }, {}, {});
  RouterProps = __def_trait__("RouterProps", {
    "routes": "Record<string, any>",
    "*base": "string",
    "*url": "string",
    "*query": "string",
    "*intercept": "bool",
    "*ignore": "string",
    "*keep": "bool | string | string[]",
    "*max": "int",
    "*fallback": "any",
    "*guard": "(match: RouteMatch) => bool | string",
    "*keepBy": "(match: RouteMatch) => string"
  }, {}, {});
  LinkProps = __def_trait__("LinkProps", {
    "href": "string",
    "*active": "string",
    "*prefix": "bool",
    "*match": "string | string[]",
    "*replace": "bool",
    "*target": "string",
    "*class": "string",
    "*children": "any"
  }, {}, {});
  NavigateOptions = __def_trait__("NavigateOptions", {
    "*replace": "bool",
    "*reload": "bool",
    "*silent": "bool",
    "*scroll": "bool",
    "*force": "bool",
    "*state": "any"
  }, {}, {});
  Router = __typed_variable__(RouterView, __type_spec__(__type_ref__("(props: RouterProps) => any", null, () => ({
    RouterProps
  }))), null, "Router");
  Link = __typed_variable__(LinkView, __type_spec__(__type_ref__("(props: LinkProps) => any", null, () => ({
    LinkProps
  }))), null, "Link");
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJuYXZpZ2F0ZSIsInRvIiwib3B0aW9ucyIsIl9fdHlwZWRfcGFyYW1ldGVyX18iLCJfc2xpbVNwZWMwIiwiX3NsaW1TcGVjMSIsIl9fdHlwZV9zcGVjX18iLCJfX3R5cGVfcmVmX18iLCJOYXZpZ2F0ZU9wdGlvbnMiLCJnbyIsInJvdXRlIiwiX190eXBlZF9yZXR1cm5fXyIsImN1cnJlbnQiLCJfc2xpbVNwZWMyIiwiUm91dGVNYXRjaCIsIm1hdGNoUm91dGUiLCJwYXR0ZXJuIiwicGF0aCIsIm1hdGNoUGF0aCIsIl9zbGltU3BlYzMiLCJvblNob3ciLCJmbiIsIl9zbGltU3BlYzQiLCJ3aGVuU2hvd24iLCJvbkhpZGUiLCJ3aGVuSGlkZGVuIiwib25MZWF2ZSIsIl9zbGltU3BlYzUiLCJ3aGVuTGVhdmluZyIsInRpdGxlIiwidmFsdWUiLCJfc2xpbVNwZWM2IiwibmFtZVRoZVBhZ2UiLCJoZWFkIiwiSGVhZFZhbHVlcyIsInNldEhlYWQiLCJuYXZpZ2F0aW5nIiwiaXNOYXZpZ2F0aW5nIiwiX3NsaW1TcGVjNyIsIm9uVmlzaXQiLCJ3aGVuVmlzaXRlZCIsImZvcmdldCIsImRyb3BQYWdlIiwiX19kZWZfdHJhaXRfXyIsIlBhZ2VQcm9wcyIsIkxvYWRBcmdzIiwiUm91dGVDb25maWciLCJSb3V0ZXJQcm9wcyIsIkxpbmtQcm9wcyIsIlJvdXRlciIsIlJvdXRlclZpZXciLCJMaW5rIiwiTGlua1ZpZXciLCJfX2Vycl9fIiwiX19oYW5kbGVfc3luY19lcnJvcl9fIl0sInNvdXJjZXMiOlsiRDovZGV2L2NvZGVtb3Rpb24td2ViL25vZGVfbW9kdWxlcy9Ac2xpbS1sYW5nL2NvcmUvc3JjL2xpYi9yb3V0ZXIuc2xpbSJdLCJzb3VyY2VzQ29udGVudCI6WyJ1c2UgeyBSb3V0ZXIgYXMgUm91dGVyVmlldywgTGluayBhcyBMaW5rVmlldywgbmF2aWdhdGUgYXMgZ28sIHJvdXRlIGFzIGN1cnJlbnQsIG1hdGNoUm91dGUgYXMgbWF0Y2hQYXRoLCBvblNob3cgYXMgd2hlblNob3duLCBvbkhpZGUgYXMgd2hlbkhpZGRlbiwgb25MZWF2ZSBhcyB3aGVuTGVhdmluZywgdGl0bGUgYXMgbmFtZVRoZVBhZ2UsIGZvcmdldCBhcyBkcm9wUGFnZSwgb25WaXNpdCBhcyB3aGVuVmlzaXRlZCwgaGVhZCBhcyBzZXRIZWFkLCBuYXZpZ2F0aW5nIGFzIGlzTmF2aWdhdGluZyB9IGZyb20gXCIuLi9leHRlcm5hbC9yb3V0ZXIuanNcIlxyXG5cclxuZXhwb3J0IHRyYWl0IFJvdXRlTWF0Y2gge1xyXG4gICAgcGF0aDogc3RyaW5nXHJcbiAgICBxdWVyeTogUmVjb3JkPHN0cmluZywgc3RyaW5nPlxyXG4gICAgcGFyYW1zOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XHJcbiAgICBiYXNlPzogc3RyaW5nXHJcbiAgICBoYXNoPzogc3RyaW5nXHJcbiAgICBwYXR0ZXJuPzogc3RyaW5nIHwgbnVsbFxyXG4gICAgc3RhdGU/OiBhbnlcclxuICAgIGRhdGE/OiBhbnlcclxuICAgIGVycm9yPzogYW55XHJcbn1cclxuXHJcbmV4cG9ydCB0cmFpdCBQYWdlUHJvcHMge1xyXG4gICAgcGFyYW1zOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XHJcbiAgICBxdWVyeTogUmVjb3JkPHN0cmluZywgc3RyaW5nPlxyXG4gICAgcGF0aDogc3RyaW5nXHJcbiAgICBoYXNoOiBzdHJpbmdcclxuICAgIGRhdGE/OiBhbnlcclxuICAgIGVycm9yPzogYW55XHJcbn1cclxuXHJcbmV4cG9ydCB0cmFpdCBMb2FkQXJncyB7XHJcbiAgICBwYXJhbXM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cclxuICAgIHF1ZXJ5OiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XHJcbiAgICBwYXRoOiBzdHJpbmdcclxuICAgIHN0YXRlOiBhbnlcclxuICAgIHNpZ25hbD86IEFib3J0U2lnbmFsXHJcbn1cclxuXHJcbmV4cG9ydCB0cmFpdCBSb3V0ZUNvbmZpZyB7XHJcbiAgICBwYWdlOiBhbnlcclxuICAgIGxvYWQ/OiAoYXJnczogTG9hZEFyZ3MpID0+IGFueVxyXG59XHJcblxyXG5leHBvcnQgdHJhaXQgSGVhZFZhbHVlcyB7XHJcbiAgICB0aXRsZT86IHN0cmluZ1xyXG4gICAgZGVzY3JpcHRpb24/OiBzdHJpbmdcclxuICAgIG1ldGE/OiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XHJcbiAgICBsaW5rPzogUmVjb3JkPHN0cmluZywgc3RyaW5nPlxyXG59XHJcblxyXG5leHBvcnQgdHJhaXQgUm91dGVyUHJvcHMge1xyXG4gICAgcm91dGVzOiBSZWNvcmQ8c3RyaW5nLCBhbnk+XHJcbiAgICBiYXNlPzogc3RyaW5nXHJcbiAgICB1cmw/OiBzdHJpbmdcclxuICAgIHF1ZXJ5Pzogc3RyaW5nXHJcbiAgICBpbnRlcmNlcHQ/OiBib29sXHJcbiAgICBpZ25vcmU/OiBzdHJpbmdcclxuICAgIGtlZXA/OiBib29sIHwgc3RyaW5nIHwgc3RyaW5nW11cclxuICAgIG1heD86IGludFxyXG4gICAgZmFsbGJhY2s/OiBhbnlcclxuICAgIGd1YXJkPzogKG1hdGNoOiBSb3V0ZU1hdGNoKSA9PiBib29sIHwgc3RyaW5nXHJcbiAgICBrZWVwQnk/OiAobWF0Y2g6IFJvdXRlTWF0Y2gpID0+IHN0cmluZ1xyXG59XHJcblxyXG5leHBvcnQgdHJhaXQgTGlua1Byb3BzIHtcclxuICAgIGhyZWY6IHN0cmluZ1xyXG4gICAgYWN0aXZlPzogc3RyaW5nXHJcbiAgICBwcmVmaXg/OiBib29sXHJcbiAgICBtYXRjaD86IHN0cmluZyB8IHN0cmluZ1tdXHJcbiAgICByZXBsYWNlPzogYm9vbFxyXG4gICAgdGFyZ2V0Pzogc3RyaW5nXHJcbiAgICBjbGFzcz86IHN0cmluZ1xyXG4gICAgY2hpbGRyZW4/OiBhbnlcclxufVxyXG5cclxuZXhwb3J0IHRyYWl0IE5hdmlnYXRlT3B0aW9ucyB7XHJcbiAgICByZXBsYWNlPzogYm9vbFxyXG4gICAgcmVsb2FkPzogYm9vbFxyXG4gICAgc2lsZW50PzogYm9vbFxyXG4gICAgc2Nyb2xsPzogYm9vbFxyXG4gICAgZm9yY2U/OiBib29sXHJcbiAgICBzdGF0ZT86IGFueVxyXG59XHJcblxyXG5leHBvcnQgY29uc3QgUm91dGVyOiAocHJvcHM6IFJvdXRlclByb3BzKSA9PiBhbnkgPSBSb3V0ZXJWaWV3XHJcbmV4cG9ydCBjb25zdCBMaW5rOiAocHJvcHM6IExpbmtQcm9wcykgPT4gYW55ID0gTGlua1ZpZXdcclxuXHJcbmV4cG9ydCBmdW5jIG5hdmlnYXRlKHRvOiBzdHJpbmcsIG9wdGlvbnM6IE5hdmlnYXRlT3B0aW9ucyA9IHt9KSAtPiBib29sIHtcclxuICAgIHJldHVybiBnbyh0bywgb3B0aW9ucykgIT0gZmFsc2VcclxufVxyXG5cclxuZXhwb3J0IGZ1bmMgcm91dGUoKSAtPiBSb3V0ZU1hdGNoIHtcclxuICAgIHJldHVybiBjdXJyZW50KClcclxufVxyXG5cclxuZXhwb3J0IGZ1bmMgbWF0Y2hSb3V0ZShwYXR0ZXJuOiBzdHJpbmcsIHBhdGg6IHN0cmluZykgLT4gUmVjb3JkPHN0cmluZywgc3RyaW5nPj8ge1xyXG4gICAgcmV0dXJuIG1hdGNoUGF0aChwYXR0ZXJuLCBwYXRoKVxyXG59XHJcblxyXG5leHBvcnQgZnVuYyBvblNob3coZm46ICgpID0+IHZvaWQpIC0+IHZvaWQge1xyXG4gICAgd2hlblNob3duKGZuKVxyXG59XHJcblxyXG5leHBvcnQgZnVuYyBvbkhpZGUoZm46ICgpID0+IHZvaWQpIC0+IHZvaWQge1xyXG4gICAgd2hlbkhpZGRlbihmbilcclxufVxyXG5cclxuZXhwb3J0IGZ1bmMgb25MZWF2ZShmbjogKHRvOiBzdHJpbmcpID0+IGJvb2wgfCB2b2lkKSAtPiB2b2lkIHtcclxuICAgIHdoZW5MZWF2aW5nKGZuKVxyXG59XHJcblxyXG5leHBvcnQgZnVuYyB0aXRsZSh2YWx1ZTogc3RyaW5nIHwgKCgpID0+IHN0cmluZykpIC0+IHZvaWQge1xyXG4gICAgbmFtZVRoZVBhZ2UodmFsdWUpXHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jIGhlYWQodmFsdWU6IEhlYWRWYWx1ZXMgfCAoKCkgPT4gSGVhZFZhbHVlcykpIC0+IHZvaWQge1xyXG4gICAgc2V0SGVhZCh2YWx1ZSlcclxufVxyXG5cclxuZXhwb3J0IGZ1bmMgbmF2aWdhdGluZygpIC0+IGJvb2wge1xyXG4gICAgcmV0dXJuIGlzTmF2aWdhdGluZygpXHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jIG9uVmlzaXQoZm46IChtYXRjaDogUm91dGVNYXRjaCkgPT4gdm9pZCkgLT4gdm9pZCB7XHJcbiAgICB3aGVuVmlzaXRlZChmbilcclxufVxyXG5cclxuZXhwb3J0IGZ1bmMgZm9yZ2V0KHBhdGg6IHN0cmluZykgLT4gdm9pZCB7XHJcbiAgICBkcm9wUGFnZShwYXRoKVxyXG59XHJcbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQWdGQSxPQUFPLFNBQUtBLFFBQVFBLENBQUNDLEVBQVUsRUFBRUMsT0FBd0IsR0FBRyxDQUFDLENBQUMsRUFBVTtFQUFBLE9BQUFELEVBQUEsaUJBQUFFLG1CQUFBLENBQUFGLEVBQUEsRUFBQUcsVUFBQTtFQUFBRCxtQkFBQSxDQUFBRCxPQUFBLEVBQUFHLFVBQUEsS0FBQUEsVUFBQSxHQUFBQyxhQUFBLENBQUFDLFlBQUEsMEJBQUFDLGVBQUE7RUFDcEUsT0FBT0MsRUFBRSxDQUFDUixFQUFFLEVBQUVDLE9BQU8sQ0FBQyxJQUFJLEtBQUs7QUFDbkM7QUFFQSxPQUFPLFNBQUtRLEtBQUtBLENBQUEsRUFBaUI7RUFDOUIsT0FBQUMsZ0JBQUEsQ0FBT0MsT0FBTyxDQUFDLENBQUMsRUFBQUMsVUFBQSxLQUFBQSxVQUFBLEdBQUFQLGFBQUEsQ0FBQUMsWUFBQSxxQkFBQU8sVUFBQTtBQUNwQjtBQUVBLE9BQU8sU0FBS0MsVUFBVUEsQ0FBQ0MsT0FBZSxFQUFFQyxJQUFZLEVBQTZCO0VBQUEsT0FBQUQsT0FBQSxpQkFBQWIsbUJBQUEsQ0FBQWEsT0FBQSxFQUFBWixVQUFBO0VBQUEsT0FBQWEsSUFBQSxpQkFBQWQsbUJBQUEsQ0FBQWMsSUFBQSxFQUFBYixVQUFBO0VBQzdFLE9BQUFPLGdCQUFBLENBQU9PLFNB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