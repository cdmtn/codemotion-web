import "../../../../external/defaults.js";
import { AnimationSet } from "../../tools/animations/set.js";
import { WindowsIcon } from "../../../icons/windows.js";
import { AppleIcon } from "../../../icons/apple.js";
import { LinuxIcon } from "../../../icons/linux.js";
import { winHrefHandle } from "../../tools/helpers.js";
import { pageData } from "../../../src/page-data.js";
const __tpl1__ = __template__([["div", 0, "", " ", ""]]);
const __tpl2__ = __template__([["div", {
  "class": "dl-hero__method-section"
}, ["div", {
  "class": "dl-hero__method-section__title"
}, ""], ["div", {
  "class": "btn-default"
}, "Download from GitHub"]]]);
const __tpl3__ = __template__([["div", {
  "class": "dl-hero__method-section"
}, ["div", {
  "class": "dl-hero__method-section__title"
}, "No releases for this platform"]]]);
const __tpl4__ = __template__([["div", {
  "class": "dl-hero page-fs"
}, ["div", {
  "class": "dl-hero__title"
}, "Download now"], ["div", {
  "class": "dl-hero__description"
}, "Download all releases at once from GitHub, covering all platforms"], ["div", {
  "class": "dl-hero__buttons"
}, ""], ["div", {
  "class": "dl-hero__method"
}, ["div", {
  "class": "dl-hero__method-title"
}, "", " ", ""], ""]]]);
export let DLHeroComponent;
try {
  DLHeroComponent = (() => {
    const DLHeroComponent = () => __component__(() => {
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
        const title = el.querySelector(".dl-hero__title");
        const desc = el.querySelector(".dl-hero__description");
        const buttons = el.querySelectorAll(".dl-hero__buttons .btn-default");
        const methodBox = el.querySelector(".dl-hero__method");
        new AnimationSet({
          el: title,
          smooth: true
        }).fadeIn().slideIn();
        new AnimationSet({
          el: desc,
          smooth: true,
          delay: 200
        }).fadeIn().slideIn();
        new AnimationSet({
          el: methodBox,
          smooth: true,
          delay: 500
        }).fadeIn().slideIn();
        buttons.forEach((b, index) => {
          new AnimationSet({
            el: b,
            smooth: true,
            delay: index * 150
          }).fadeIn();
        });
      });
      const releases = pageData("releases");
      const platforms = releases?.ok && releases.msg && releases.msg.platforms ? releases.msg.platforms : {
        windows: [],
        mac: [],
        linux: []
      };
      const methods = [{
        "id": 0,
        "name": "Windows",
        "icon": WindowsIcon,
        "releases": platforms.windows ?? []
      }, {
        "id": 1,
        "name": "MacOS",
        "icon": AppleIcon,
        "releases": platforms.mac ?? []
      }, {
        "id": 2,
        "name": "Linux",
        "icon": LinuxIcon,
        "releases": platforms.linux ?? []
      }];
      const method = __signal__(methods[0].id);
      const __el__ = (() => {
        const __r__ = __tpl4__();
        const __n1__ = __child__(__r__, 2);
        const __n2__ = __child__(__n1__, 0);
        const __n3__ = __next__(__n1__, 1);
        const __n4__ = __child__(__n3__, 0);
        const __n5__ = __child__(__n4__, 0);
        const __n6__ = __next__(__n5__, 2);
        const __n7__ = __next__(__n4__, 1);
        __list__(__n2__, () => methods, m => {
          return (() => {
            const __r__ = __tpl1__();
            const __f1__ = __field__(() => m.v.id);
            const __n2__ = __child__(__r__, 0);
            const __n3__ = __next__(__n2__, 2);
            __attr__(__r__, "class", () => "btn-default " + __s__(__is__(method, __f1__.v, false) ? "active" : ""));
            __on__(__r__, "click", () => method.v = m.v.id);
            __insert__(__n2__, () => __mut__(m, m.v.icon({
              size: 20,
              color: __is__(method, __f1__.v, false) ? "var(--body-color)" : "var(--text-color)"
            })));
            __insert__(__n3__, () => m.v.name);
            return __r__;
          })();
        });
        __insert__(__n5__, () => methods[method.v].icon({
          size: 15
        }));
        __insert__(__n6__, () => methods[method.v].name);
        __insert__(__n7__, __branch__(() => __sizeof__(methods[method.v].releases) > 0, () => methods[method.v].releases.map(r => {
          return (() => {
            const __r__ = __tpl2__();
            const __n1__ = __child__(__r__, 0);
            const __n2__ = __child__(__n1__, 0);
            const __n3__ = __next__(__n1__, 1);
            __insert__(__n2__, () => r.name);
            __on__(__n3__, "click", () => winHrefHandle(r.url));
            return __r__;
          })();
        }), () => __tpl3__()));
        return __r__;
      })();
      __upgrade__(__el__);
      __target__ = __el__;
      for (const fn of __mounts__.splice(0)) fn(__el__);
      __life__ = __lifecycle__(__el__, __connects__, __unmounts__);
      if (__kept__) __life__.keep();
      return __el__;
    });
    DLHeroComponent.__component__ = true;
    DLHeroComponent.__module__ = import.meta.url;
    return DLHeroComponent;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJETEhlcm9Db21wb25lbnQiLCJfX2NvbXBvbmVudF9fIiwiX19tb3VudHNfXyIsIl9fY29ubmVjdHNfXyIsIl9fdW5tb3VudHNfXyIsIl9fZXhwb3NlZF9fIiwiX190YXJnZXRfXyIsIl9fbGlmZV9fIiwiX19rZXB0X18iLCJleHBvc2UiLCJhcGkiLCJPYmplY3QiLCJkZWZpbmVQcm9wZXJ0aWVzIiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9ycyIsInNwbGljZSIsImVsIiwib25Nb3VudCIsImZuIiwicHVzaCIsIm9uQ29ubmVjdCIsImNvbm5lY3QiLCJvblVubW91bnQiLCJ1bm1vdW50Iiwia2VlcEFsaXZlIiwia2VlcCIsInRpdGxlIiwicXVlcnlTZWxlY3RvciIsImRlc2MiLCJidXR0b25zIiwicXVlcnlTZWxlY3RvckFsbCIsIm1ldGhvZEJveCIsIkFuaW1hdGlvblNldCIsInNtb290aCIsImZhZGVJbiIsInNsaWRlSW4iLCJkZWxheSIsImZvckVhY2giLCJiIiwiaW5kZXgiLCJyZWxlYXNlcyIsInBhZ2VEYXRhIiwicGxhdGZvcm1zIiwib2siLCJtc2ciLCJ3aW5kb3dzIiwibWFjIiwibGludXgiLCJtZXRob2RzIiwiV2luZG93c0ljb24iLCJBcHBsZUljb24iLCJMaW51eEljb24iLCJtZXRob2QiLCJfX3NpZ25hbF9fIiwiaWQiLCJfX2VsX18iLCJfX3JfXyIsIl9fdHBsNF9fIiwiX19uMV9fIiwiX19jaGlsZF9fIiwiX19uMl9fIiwiX19uM19fIiwiX19uZXh0X18iLCJfX240X18iLCJfX241X18iLCJfX242X18iLCJfX243X18iLCJfX2xpc3RfXyIsIm0iLCJfX3RwbDFfXyIsIl9fZjFfXyIsIl9fZmllbGRfXyIsInYiLCJfX2F0dHJfXyIsIl9fc19fIiwiX19pc19fIiwiX19vbl9fIiwiX19pbnNlcnRfXyIsIl9fbXV0X18iLCJpY29uIiwic2l6ZSIsImNvbG9yIiwibmFtZSIsIl9fYnJhbmNoX18iLCJfX3NpemVvZl9fIiwibWFwIiwiciIsIl9fdHBsMl9fIiwid2luSHJlZkhhbmRsZSIsInVybCIsIl9fdHBsM19fIiwiX191cGdyYWRlX18iLCJfX2xpZmVjeWNsZV9fIiwiX19tb2R1bGVfXyIsImltcG9ydCIsIm1ldGEiLCJfX2Vycl9fIiwiX19oYW5kbGVfc3luY19lcnJvcl9fIl0sInNvdXJjZXMiOlsiRDovZGV2L2NvZGVtb3Rpb24td2ViL2FwcC9wYWdlcy9jb21wb25lbnRzL2RsLXBhZ2UvaGVyby1jb21wb25lbnQuc2xpbSJdLCJzb3VyY2VzQ29udGVudCI6WyJ1c2UgeyBBbmltYXRpb25TZXQgfSBmcm9tIFwiLi4vLi4vdG9vbHMvYW5pbWF0aW9ucy9zZXRcIlxyXG5cclxudXNlIHsgV2luZG93c0ljb24gfSBmcm9tIFwiLi4vLi4vLi4vaWNvbnMvd2luZG93c1wiXHJcbnVzZSB7IEFwcGxlSWNvbiB9IGZyb20gXCIuLi8uLi8uLi9pY29ucy9hcHBsZVwiXHJcbnVzZSB7IExpbnV4SWNvbiB9IGZyb20gXCIuLi8uLi8uLi9pY29ucy9saW51eFwiXHJcblxyXG51c2UgeyB3aW5IcmVmSGFuZGxlIH0gZnJvbSBcIi4uLy4uL3Rvb2xzL2hlbHBlcnNcIlxyXG51c2UgeyBwYWdlRGF0YSB9IGZyb20gXCIuLi8uLi8uLi9zcmMvcGFnZS1kYXRhXCJcclxuXHJcbmV4cG9ydCBjb21wb25lbnQgRExIZXJvQ29tcG9uZW50KCkge1xyXG4gICAgb25Nb3VudCgoZWwpID0+IHtcclxuICAgICAgICBjb25zdCB0aXRsZSA9IGVsLnF1ZXJ5U2VsZWN0b3IoXCIuZGwtaGVyb19fdGl0bGVcIilcclxuICAgICAgICBjb25zdCBkZXNjID0gZWwucXVlcnlTZWxlY3RvcihcIi5kbC1oZXJvX19kZXNjcmlwdGlvblwiKVxyXG4gICAgICAgIGNvbnN0IGJ1dHRvbnMgPSBlbC5xdWVyeVNlbGVjdG9yQWxsKFwiLmRsLWhlcm9fX2J1dHRvbnMgLmJ0bi1kZWZhdWx0XCIpXHJcbiAgICAgICAgY29uc3QgbWV0aG9kQm94ID0gZWwucXVlcnlTZWxlY3RvcihcIi5kbC1oZXJvX19tZXRob2RcIilcclxuXHJcbiAgICAgICAgbmV3IEFuaW1hdGlvblNldCh7IGVsOiB0aXRsZSwgc21vb3RoOiB0cnVlIH0pXHJcbiAgICAgICAgICAgIC5mYWRlSW4oKVxyXG4gICAgICAgICAgICAuc2xpZGVJbigpXHJcbiAgICAgICAgbmV3IEFuaW1hdGlvblNldCh7IGVsOiBkZXNjLCBzbW9vdGg6IHRydWUsIGRlbGF5OiAyMDAgfSlcclxuICAgICAgICAgICAgLmZhZGVJbigpXHJcbiAgICAgICAgICAgIC5zbGlkZUluKClcclxuICAgICAgICBuZXcgQW5pbWF0aW9uU2V0KHsgZWw6IG1ldGhvZEJveCwgc21vb3RoOiB0cnVlLCBkZWxheTogNTAwIH0pXHJcbiAgICAgICAgICAgIC5mYWRlSW4oKVxyXG4gICAgICAgICAgICAuc2xpZGVJbigpXHJcblxyXG4gICAgICAgIGJ1dHRvbnMuZm9yRWFjaCgoYiwgaW5kZXgpID0+IHtcclxuICAgICAgICAgICAgbmV3IEFuaW1hdGlvblNldCh7IGVsOiBiLCBzbW9vdGg6IHRydWUsIGRlbGF5OiBpbmRleCAqIDE1MCB9KVxyXG4gICAgICAgICAgICAgICAgLmZhZGVJbigpXHJcbiAgICAgICAgfSlcclxuICAgIH0pXHJcblxyXG4gICAgY29uc3QgcmVsZWFzZXMgPSBwYWdlRGF0YShcInJlbGVhc2VzXCIpXHJcbiAgICBjb25zdCBwbGF0Zm9ybXMgPSAocmVsZWFzZXM/Lm9rICYmIHJlbGVhc2VzLm1zZyAmJiByZWxlYXNlcy5tc2cucGxhdGZvcm1zKVxyXG4gICAgICAgID8gcmVsZWFzZXMubXNnLnBsYXRmb3Jtc1xyXG4gICAgICAgIDogeyB3aW5kb3dzOiBbXSwgbWFjOiBbXSwgbGludXg6IFtdIH1cclxuXHJcbiAgICBjb25zdCBtZXRob2RzID0gW1xyXG4gICAgICAgIHtcclxuICAgICAgICAgICAgXCJpZFwiOiAwLFxyXG4gICAgICAgICAgICBcIm5hbWVcIjogXCJXaW5kb3dzXCIsXHJcbiAgICAgICAgICAgIFwiaWNvblwiOiBXaW5kb3dzSWNvbixcclxuICAgICAgICAgICAgXCJyZWxlYXNlc1wiOiBwbGF0Zm9ybXMud2luZG93cyA/PyBbXVxyXG4gICAgICAgIH0sXHJcbiAgICAgICAge1xyXG4gICAgICAgICAgICBcImlkXCI6IDEsXHJcbiAgICAgICAgICAgIFwibmFtZVwiOiBcIk1hY09TXCIsXHJcbiAgICAgICAgICAgIFwiaWNvblwiOiBBcHBsZUljb24sXHJcbiAgICAgICAgICAgIFwicmVsZWFzZXNcIjogcGxhdGZvcm1zLm1hYyA/PyBbXVxyXG4gICAgICAgIH0sXHJcbiAgICAgICAge1xyXG4gICAgICAgICAgICBcImlkXCI6IDIsXHJcbiAgICAgICAgICAgIFwibmFtZVwiOiBcIkxpbnV4XCIsXHJcbiAgICAgICAgICAgIFwiaWNvblwiOiBMaW51eEljb24sXHJcbiAgICAgICAgICAgIFwicmVsZWFzZXNcIjogcGxhdGZvcm1zLmxpbnV4ID8/IFtdXHJcbiAgICAgICAgfVxyXG4gICAgXVxyXG5cclxuICAgIHN0YXRlIG1ldGhvZCA9IG1ldGhvZHNbMF0uaWQ7XHJcbiAgICBcclxuICAgIHJldHVybiBcclxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGwtaGVybyBwYWdlLWZzXCI+XHJcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCImX190aXRsZVwiPkRvd25sb2FkIG5vdzwvZGl2PlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiJl9fZGVzY3JpcHRpb25cIj5Eb3dubG9hZCBhbGwgcmVsZWFzZXMgYXQgb25jZSBmcm9tIEdpdEh1YiwgY292ZXJpbmcgYWxsIHBsYXRmb3JtczwvZGl2PlxyXG5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiZfX2J1dHRvbnNcIj5cclxuICAgICAgICAgICAgICAgICR7bWV0aG9kcy5tYXAobSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIFxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYnRuLWRlZmF1bHQgJHttZXRob2QgPT0gbS5pZCA/IFwiYWN0aXZlXCIgOiBcIlwifVwiIG9uQ2xpY2s9XCIkeygpID0+IG1ldGhvZCA9IG0uaWR9XCI+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAke20uaWNvbih7IHNpemU6IDIwLCBjb2xvcjogbWV0aG9kID09IG0uaWQgPyBcInZhcigtLWJvZHktY29sb3IpXCI6IFwidmFyKC0tdGV4dC1jb2xvcilcIiB9KX0gJHttLm5hbWV9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgfSl9XHJcbiAgICAgICAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiZfX21ldGhvZFwiPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiYtdGl0bGVcIj4ke21ldGhvZHNbbWV0aG9kXS5pY29uKHsgc2l6ZTogMTUgfSl9ICR7bWV0aG9kc1ttZXRob2RdLm5hbWV9PC9kaXY+XHJcblxyXG4gICAgICAgICAgICAgICAgJHtzaXplb2YgbWV0aG9kc1ttZXRob2RdLnJlbGVhc2VzID4gMCA/IG1ldGhvZHNbbWV0aG9kXS5yZWxlYXNlcy5tYXAociA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCImLXNlY3Rpb25cIj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCImX190aXRsZVwiPiR7ci5uYW1lfTwvZGl2PlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJ0bi1kZWZhdWx0XCIgb25DbGljaz1cIiR7KCkgPT4gd2luSHJlZkhhbmRsZShyLnVybCl9XCI+RG93bmxvYWQgZnJvbSBHaXRIdWI8L2Rpdj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgICB9KSA6IFxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiJi1zZWN0aW9uXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiJl9fdGl0bGVcIj5ObyByZWxlYXNlcyBmb3IgdGhpcyBwbGF0Zm9ybTwvZGl2PlxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwvZGl2PlxyXG59Il0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztFQVNpQkEsZUFBZTtJQUFBLE1BQUFBLGVBQUEsR0FBQUEsQ0FBQSxLQUFBQyxhQUFBO01BQUEsTUFBQUMsVUFBQTtNQUFBLE1BQUFDLFlBQUE7TUFBQSxNQUFBQyxZQUFBO01BQUEsSUFBQUMsV0FBQTtNQUFBLElBQUFDLFVBQUE7TUFBQSxJQUFBQyxRQUFBO01BQUEsSUFBQUMsUUFBQTtNQUFBLE1BQUFDLE1BQUEsR0FBQUMsR0FBQSxJQUFBSixVQUFBLEdBQUFLLE1BQUEsQ0FBQUMsZ0JBQUEsQ0FBQU4sVUFBQSxFQUFBSyxNQUFBLENBQUFFLHlCQUFBLENBQUFILEdBQUEsS0FBQVIsVUFBQSxDQUFBWSxNQUFBLENBQUFULFdBQUEsT0FBQVUsRUFBQSxJQUFBSixNQUFBLENBQUFDLGdCQUFBLENBQUFHLEVBQUEsRUFBQUosTUFBQSxDQUFBRSx5QkFBQSxDQUFBSCxHQUFBO01BQUEsTUFBQU0sT0FBQSxHQUFBQyxFQUFBLElBQUFYLFVBQUEsR0FBQVcsRUFBQSxDQUFBWCxVQUFBLElBQUFKLFVBQUEsQ0FBQWdCLElBQUEsQ0FBQUQsRUFBQTtNQUFBLE1BQUFFLFNBQUEsR0FBQUYsRUFBQSxJQUFBVixRQUFBLEdBQUFBLFFBQUEsQ0FBQWEsT0FBQSxDQUFBSCxFQUFBLElBQUFkLFlBQUEsQ0FBQWUsSUFBQSxDQUFBRCxFQUFBO01BQUEsTUFBQUksU0FBQSxHQUFBSixFQUFBLElBQUFWLFFBQUEsR0FBQUEsUUFBQSxDQUFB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QUlzQmhCLE9BQU8sQ0FBQUksTUFBQSxDQUFBb0IsQ0FBQSxDQUFRLENBQUNPLElBQUksQ0FBQztVQUFFQyxJQUFJLEVBQUU7UUFBRyxDQUFDLENBQUM7UUFBQUgsVUFBQSxDQUFBWixNQUFBLFFBQUlqQixPQUFPLENBQUFJLE1BQUEsQ0FBQW9CLENBQUEsQ0FBUSxDQUFDVSxJQUFJO1FBQUFMLFVBQUEsQ0FBQVgsTUFBQSxFQUFBaUIsVUFBQSxPQUUvRUMsVUFBQSxDQUFPcEMsT0FBTyxDQUFBSSxNQUFBLENBQUFvQixDQUFBLENBQVEsQ0FBQ2hDLFFBQU8sQ0FBQyxHQUFHLENBQUMsUUFBR1EsT0FBTyxDQUFBSSxNQUFBLENBQUFvQixDQUFBLENBQVEsQ0FBQ2hDLFFBQVEsQ0FBQzZDLEdBQUcsQ0FBQ0MsQ0FBQyxJQUFJO1VBQ3RFO1lBQUEsTUFBQTlCLEtBQUEsR0FBQStCLFFBQUE7WUFBQSxNQUFBN0IsTUFBQSxHQUFBQyxTQUFBLENBQUFILEtBQUE7WUFBQSxNQUFBSSxNQUFBLEdBQUFELFNBQUEsQ0FBQUQsTUFBQTtZQUFBLE1BQUFHLE1BQUEsR0FBQUMsUUFBQSxDQUFBSixNQUFBO1lBQUFtQixVQUFBLENBQUFqQixNQUFBLFFBRWdDMEIsQ0FBQyxDQUFDSixJQUFJO1lBQUFOLE1BQUEsQ0FBQWYsTUFBQSxXQUNNLE1BQU0yQixhQUFhLENBQUNGLENBQUMsQ0FBQ0csR0FBRyxDQUFDO1lBQUEsT0FBQWpDLEtBQUE7VUFBQTtRQUUxRSxDQUFDLENBQUMsUUFBQWtDLFFBQUE7UUFBQSxPQUFBbEMsS0FBQTtNQUFBO01BQUFtQyxXQUFBLENBQUFwQyxNQUFBO01BQUFoRCxVQUFBLEdBQUFnRCxNQUFBO01BQUEsV0FBQXJDLEVBQUEsSUFBQWYsVUFBQSxDQUFBWSxNQUFBLEtBQUFHLEVBQUEsQ0FBQXFDLE1BQUE7TUFBQS9DLFFBQUEsR0FBQW9GLGFBQUEsQ0FBQXJDLE1BQUEsRUFBQW5ELFlBQUEsRUFBQUMsWUFBQTtNQUFBLElBQUFJLFFBQUEsRUFBQUQsUUFBQSxDQUFBaUIsSUFBQTtNQUFBLE9BQUE4QixNQUFBO0lBQUE7SUFBQXRELGVBQUEsQ0FBQUMsYUFBQTtJQUFBRCxlQUFBLENBQUE0RixVQUFBLEdBQUFDLE1BQUEsQ0FBQUMsSUFBQSxDQUFBTixHQUFBO0lBQUEsT0FBQXhGLGVBQUE7RUFBQTtBQUFBLFNBQUErRixPQUFBO0VBQUFDLHFCQUFBLENBQUFELE9BQUE7QUFBQSIsImlnbm9yZUxpc3QiOltdfQ==