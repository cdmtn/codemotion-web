import "../../external/defaults.js";
import { Router, navigate } from "../../@slim/router.js";
import { setVeil, runTransition, flashVeil } from "../src/transition.js";
import { MainPage } from "./main-page.js";
import { DLPage } from "./dl-page.js";
import { DocsPage } from "./docs-page.js";
const __tpl1__ = __template__([["div", {
  "class": "page-stack"
}, "", ["div", {
  "class": "page-veil"
}]]]);
let routes;
export let App;
try {
  routes = {
    "/download": DLPage,
    "/documentation/:name": DocsPage,
    "/documentation": DocsPage,
    "*": MainPage
  };
  App = (() => {
    const App = (props = {}) => __component__(() => {
      const __mounts__ = [];
      const __connects__ = [];
      const __unmounts__ = [];
      let __exposed__ = 0;
      let __target__ = null;
      let __life__ = null;
      let __kept__ = false;
      const expose = api => __target__ ? Object.defineProperties(__target__, Object.getOwnPropertyDescriptors(api)) : __mounts__.splice(__exposed__++, 0, el => Object.defineProperties(el, Object.getOwnPropertyDescriptors(api)));
      const onMount = fn => __target__ ? fn(__target__) : __mounts__.push(fn);
      const onConnect = fn => __life__ ? __life__.connect(fn) : __connects__.push(fn);
      const onUnmount = fn => __life__ ? __life__.unmount(fn) : __unmounts__.push(fn);
      const keepAlive = () => __life__ ? __life__.keep() : __kept__ = true;
      onMount(el => {
        if (typeof window === "undefined") return;
        setVeil(el.querySelector(".page-veil"));
        document.addEventListener("click", e => {
          const a = e.target.closest ? e.target.closest("a[href]") : null;
          if (!a) return;
          const href = a.getAttribute("href");
          if (!href || href.startsWith("#") || href.startsWith("http") || a.target == "_blank") return;
          if (href == location.pathname + location.search) return;
          e.preventDefault();
          runTransition(() => navigate(href));
        }, true);
        window.addEventListener("popstate", flashVeil);
      });
      const __el__ = (() => {
        const __r__ = __tpl1__();
        const __n1__ = __child__(__r__, 0);
        __insert__(__n1__, () => Router({
          routes: routes
        }));
        return __r__;
      })();
      __upgrade__(__el__);
      __target__ = __el__;
      for (const fn of __mounts__.splice(0)) fn(__el__);
      __life__ = __lifecycle__(__el__, __connects__, __unmounts__);
      if (__kept__) __life__.keep();
      return __el__;
    }, props);
    App.__component__ = true;
    App.__module__ = import.meta.url;
    return App;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJyb3V0ZXMiLCJETFBhZ2UiLCJEb2NzUGFnZSIsIk1haW5QYWdlIiwiQXBwIiwicHJvcHMiLCJfX2NvbXBvbmVudF9fIiwiX19tb3VudHNfXyIsIl9fY29ubmVjdHNfXyIsIl9fdW5tb3VudHNfXyIsIl9fZXhwb3NlZF9fIiwiX190YXJnZXRfXyIsIl9fbGlmZV9fIiwiX19rZXB0X18iLCJleHBvc2UiLCJhcGkiLCJPYmplY3QiLCJkZWZpbmVQcm9wZXJ0aWVzIiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9ycyIsInNwbGljZSIsImVsIiwib25Nb3VudCIsImZuIiwicHVzaCIsIm9uQ29ubmVjdCIsImNvbm5lY3QiLCJvblVubW91bnQiLCJ1bm1vdW50Iiwia2VlcEFsaXZlIiwia2VlcCIsIndpbmRvdyIsInNldFZlaWwiLCJxdWVyeVNlbGVjdG9yIiwiZG9jdW1lbnQiLCJhZGRFdmVudExpc3RlbmVyIiwiZSIsImEiLCJ0YXJnZXQiLCJjbG9zZXN0IiwiaHJlZiIsImdldEF0dHJpYnV0ZSIsInN0YXJ0c1dpdGgiLCJsb2NhdGlvbiIsInBhdGhuYW1lIiwic2VhcmNoIiwicHJldmVudERlZmF1bHQiLCJydW5UcmFuc2l0aW9uIiwibmF2aWdhdGUiLCJmbGFzaFZlaWwiLCJfX2VsX18iLCJfX3JfXyIsIl9fdHBsMV9fIiwiX19uMV9fIiwiX19jaGlsZF9fIiwiX19pbnNlcnRfXyIsIlJvdXRlciIsIl9fdXBncmFkZV9fIiwiX19saWZlY3ljbGVfXyIsIl9fbW9kdWxlX18iLCJpbXBvcnQiLCJtZXRhIiwidXJsIiwiX19lcnJfXyIsIl9faGFuZGxlX3N5bmNfZXJyb3JfXyJdLCJzb3VyY2VzIjpbIkQ6L2Rldi9jb2RlbW90aW9uLXdlYi9hcHAvcGFnZXMvYXBwLnNsaW0iXSwic291cmNlc0NvbnRlbnQiOlsidXNlIHsgUm91dGVyLCBuYXZpZ2F0ZSB9IGZyb20gQHNsaW0vcm91dGVyXHJcbnVzZSB7IHNldFZlaWwsIHJ1blRyYW5zaXRpb24sIGZsYXNoVmVpbCB9IGZyb20gXCIuLi9zcmMvdHJhbnNpdGlvblwiXHJcblxyXG51c2UgeyBNYWluUGFnZSB9IGZyb20gXCIuL21haW4tcGFnZVwiXHJcbnVzZSB7IERMUGFnZSB9IGZyb20gXCIuL2RsLXBhZ2VcIlxyXG51c2UgeyBEb2NzUGFnZSB9IGZyb20gXCIuL2RvY3MtcGFnZVwiXHJcblxyXG5jb25zdCByb3V0ZXMgPSB7XHJcbiAgICBcIi9kb3dubG9hZFwiOiBETFBhZ2UsXHJcbiAgICBcIi9kb2N1bWVudGF0aW9uLzpuYW1lXCI6IERvY3NQYWdlLFxyXG4gICAgXCIvZG9jdW1lbnRhdGlvblwiOiBEb2NzUGFnZSxcclxuICAgIFwiKlwiOiBNYWluUGFnZVxyXG59XHJcblxyXG5leHBvcnQgY29tcG9uZW50IEFwcChwcm9wcykge1xyXG4gICAgb25Nb3VudChlbCA9PiB7XHJcbiAgICAgICAgaWYgKHR5cGVvZiB3aW5kb3cgPT09IFwidW5kZWZpbmVkXCIpIHJldHVyblxyXG5cclxuICAgICAgICBzZXRWZWlsKGVsLnF1ZXJ5U2VsZWN0b3IoXCIucGFnZS12ZWlsXCIpKVxyXG5cclxuICAgICAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKGUpID0+IHtcclxuICAgICAgICAgICAgY29uc3QgYSA9IGUudGFyZ2V0LmNsb3Nlc3QgPyBlLnRhcmdldC5jbG9zZXN0KFwiYVtocmVmXVwiKSA6IG51bGxcclxuICAgICAgICAgICAgaWYgKCFhKSByZXR1cm5cclxuXHJcbiAgICAgICAgICAgIGNvbnN0IGhyZWYgPSBhLmdldEF0dHJpYnV0ZShcImhyZWZcIilcclxuICAgICAgICAgICAgaWYgKCFocmVmIHx8IGhyZWYuc3RhcnRzV2l0aChcIiNcIikgfHwgaHJlZi5zdGFydHNXaXRoKFwiaHR0cFwiKSB8fCBhLnRhcmdldCA9PSBcIl9ibGFua1wiKSByZXR1cm5cclxuICAgICAgICAgICAgaWYgKGhyZWYgPT0gbG9jYXRpb24ucGF0aG5hbWUgKyBsb2NhdGlvbi5zZWFyY2gpIHJldHVyblxyXG5cclxuICAgICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpXHJcbiAgICAgICAgICAgIHJ1blRyYW5zaXRpb24oKCkgPT4gbmF2aWdhdGUoaHJlZikpXHJcbiAgICAgICAgfSwgdHJ1ZSlcclxuXHJcbiAgICAgICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJwb3BzdGF0ZVwiLCBmbGFzaFZlaWwpXHJcbiAgICB9KVxyXG5cclxuICAgIHJldHVyblxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJwYWdlLXN0YWNrXCI+XHJcbiAgICAgICAgICAgIDxSb3V0ZXIgcm91dGVzPSR7cm91dGVzfSAvPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGFnZS12ZWlsXCI+PC9kaXY+XHJcbiAgICAgICAgPC9kaXY+XHJcbn0iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7O0VBT01BLE1BQU0sR0FBRztJQUNYLFdBQVcsRUFBRUMsTUFBTTtJQUNuQixzQkFBc0IsRUFBRUMsUUFBUTtJQUNoQyxnQkFBZ0IsRUFBRUEsUUFBUTtJQUMxQixHQUFHLEVBQUVDO0VBQ1QsQ0FBQztFQUVnQkMsR0FBRztJQUFBLE1BQUFBLEdBQUEsR0FBQUEsQ0FBQUMsS0FBQSxVQUFBQyxhQUFBO01BQUEsTUFBQUMsVUFBQTtNQUFBLE1BQUFDLFlBQUE7TUFBQSxNQUFBQyxZQUFBO01BQUEsSUFBQUMsV0FBQTtNQUFBLElBQUFDLFVBQUE7TUFBQSxJQUFBQyxRQUFBO01BQUEsSUFBQUMsUUFBQTtNQUFBLE1BQUFDLE1BQUEsR0FBQUMsR0FBQSxJQUFBSixVQUFBLEdBQUFLLE1BQUEsQ0FBQUMsZ0JBQUEsQ0FBQU4sVUFBQSxFQUFBSyxNQUFBLENBQUFFLHlCQUFBLENBQUFILEdBQUEsS0FBQVIsVUFBQSxDQUFBWSxNQUFBLENBQUFULFdBQUEsT0FBQVUsRUFBQSxJQUFBSixNQUFBLENBQUFDLGdCQUFBLENBQUFHLEVBQUEsRUFBQUosTUFBQSxDQUFBRSx5QkFBQSxDQUFBSCxHQUFBO01BQUEsTUFBQU0sT0FBQSxHQUFBQyxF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