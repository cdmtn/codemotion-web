import "../../external/defaults.js";
import { HeaderComponent } from "./components/header/header-component.js";
import { DLHeroComponent } from "./components/dl-page/hero-component.js";
import { FooterComponent } from "./components/footer/footer-component.js";
import { initScrollbar } from "../src/scrollbar.js";
const __tpl1__ = __template__([["div", 0, "", ["div", {
  "class": "main"
}, ""], ""]]);
export let DLPage;
try {
  DLPage = (() => {
    const DLPage = () => __component__(() => {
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
      onMount(async () => {
        await initScrollbar();
      });
      const __el__ = (() => {
        const __r__ = __tpl1__();
        const __n1__ = __child__(__r__, 0);
        const __n2__ = __next__(__n1__, 1);
        const __n3__ = __child__(__n2__, 0);
        const __n4__ = __next__(__n2__, 1);
        __insert__(__n1__, () => HeaderComponent());
        __insert__(__n3__, () => DLHeroComponent());
        __insert__(__n4__, () => FooterComponent());
        return __r__;
      })();
      __upgrade__(__el__);
      __target__ = __el__;
      for (const fn of __mounts__.splice(0)) fn(__el__);
      __life__ = __lifecycle__(__el__, __connects__, __unmounts__);
      if (__kept__) __life__.keep();
      return __el__;
    });
    DLPage.__component__ = true;
    DLPage.__module__ = import.meta.url;
    return DLPage;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJETFBhZ2UiLCJfX2NvbXBvbmVudF9fIiwiX19tb3VudHNfXyIsIl9fY29ubmVjdHNfXyIsIl9fdW5tb3VudHNfXyIsIl9fZXhwb3NlZF9fIiwiX190YXJnZXRfXyIsIl9fbGlmZV9fIiwiX19rZXB0X18iLCJleHBvc2UiLCJhcGkiLCJPYmplY3QiLCJkZWZpbmVQcm9wZXJ0aWVzIiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9ycyIsInNwbGljZSIsImVsIiwib25Nb3VudCIsImZuIiwicHVzaCIsIm9uQ29ubmVjdCIsImNvbm5lY3QiLCJvblVubW91bnQiLCJ1bm1vdW50Iiwia2VlcEFsaXZlIiwia2VlcCIsImluaXRTY3JvbGxiYXIiLCJfX2VsX18iLCJfX3JfXyIsIl9fdHBsMV9fIiwiX19uMV9fIiwiX19jaGlsZF9fIiwiX19uMl9fIiwiX19uZXh0X18iLCJfX24zX18iLCJfX240X18iLCJfX2luc2VydF9fIiwiSGVhZGVyQ29tcG9uZW50IiwiRExIZXJvQ29tcG9uZW50IiwiRm9vdGVyQ29tcG9uZW50IiwiX191cGdyYWRlX18iLCJfX2xpZmVjeWNsZV9fIiwiX19tb2R1bGVfXyIsImltcG9ydCIsIm1ldGEiLCJ1cmwiLCJfX2Vycl9fIiwiX19oYW5kbGVfc3luY19lcnJvcl9fIl0sInNvdXJjZXMiOlsiRDovZGV2L2NvZGVtb3Rpb24td2ViL2FwcC9wYWdlcy9kbC1wYWdlLnNsaW0iXSwic291cmNlc0NvbnRlbnQiOlsidXNlIHsgSGVhZGVyQ29tcG9uZW50IH0gZnJvbSBcIi4vY29tcG9uZW50cy9oZWFkZXIvaGVhZGVyLWNvbXBvbmVudFwiXHJcbnVzZSB7IERMSGVyb0NvbXBvbmVudCB9IGZyb20gXCIuL2NvbXBvbmVudHMvZGwtcGFnZS9oZXJvLWNvbXBvbmVudFwiXHJcbnVzZSB7IEZvb3RlckNvbXBvbmVudCB9IGZyb20gXCIuL2NvbXBvbmVudHMvZm9vdGVyL2Zvb3Rlci1jb21wb25lbnRcIlxyXG5cclxudXNlIHsgaW5pdFNjcm9sbGJhciB9IGZyb20gXCIuLi9zcmMvc2Nyb2xsYmFyXCJcclxuXHJcbmV4cG9ydCBjb21wb25lbnQgRExQYWdlKCkge1xyXG4gICAgb25Nb3VudChhc3luYyAoKSA9PiB7XHJcbiAgICAgICAgYXdhaXQgaW5pdFNjcm9sbGJhcigpXHJcbiAgICB9KVxyXG5cclxuICAgIHJldHVyblxyXG4gICAgICAgIDxkaXY+XHJcbiAgICAgICAgICAgICR7SGVhZGVyQ29tcG9uZW50KCl9XHJcblxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWFpblwiPlxyXG4gICAgICAgICAgICAgICAgJHtETEhlcm9Db21wb25lbnQoKX1cclxuICAgICAgICAgICAgPC9kaXY+XHJcblxyXG4gICAgICAgICAgICAke0Zvb3RlckNvbXBvbmVudCgpfVxyXG4gICAgICAgIDwvZGl2PlxyXG59Il0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7O0VBTWlCQSxNQUFNO0lBQUEsTUFBQUEsTUFBQSxHQUFBQSxDQUFBLEtBQUFDLGFBQUE7TUFBQSxNQUFBQyxVQUFBO01BQUEsTUFBQUMsWUFBQTtNQUFBLE1BQUFDLFlBQUE7TUFBQSxJQUFBQyxXQUFBO01BQUEsSUFBQUMsVUFBQTtNQUFBLElBQUFDLFFBQUE7TUFBQSxJQUFBQyxRQUFBO01BQUEsTUFBQUMsTUFBQSxHQUFBQyxHQUFBLElBQUFKLFVBQUEsR0FBQUssTUFBQSxDQUFBQyxnQkFBQSxDQUFBTixVQUFBLEVBQUFLLE1BQUEsQ0FBQUUseUJBQUEsQ0FBQUgsR0FBQSxLQUFBUixVQUFBLENBQUFZLE1BQUEsQ0FBQVQsV0FBQSxPQUFBVSxFQUFBLElBQUFKLE1BQUEsQ0FBQUMsZ0JBQUEsQ0FBQUcsRUFBQSxFQUFBSixNQUFBLENBQUFFLHlCQUFBLENBQUFILEdBQUE7TUFBQSxNQUFBTSxPQUFBLEdBQUFDLEVBQUEsSUFBQVgsVUFBQSxHQUFBVyxFQUFBLENBQUFYLFVBQUEsSUFBQUosVUFBQSxDQUFBZ0IsSUFBQSxDQUFBRCxFQUFBO01BQUEsTUFBQUUsU0FBQSxHQUFBRixFQUFBLElBQUFWLFFBQUEsR0FBQUEsUUFBQSxDQUFBYSxPQUFBLENBQUFILEVBQUEsSUFBQWQsWUFBQSxDQUFBZSxJQUFBLENBQUFELEVBQUE7TUFBQSxNQUFBSSxTQUFBLEdBQUFKLEVBQUEsSUFBQVYsUUFBQSxHQUFBQSxRQUFBLENBQUFlLE9BQUEsQ0FBQUwsRUFBQSxJQUFBYixZQUFBLENBQUFjLElBQUEsQ0FBQUQsRUFBQTtNQUFBLE1BQUFNLFNBQUEsR0FBQUEsQ0FBQSxLQUFBaEIsUUFBQSxHQUFBQSxRQUFBLENBQUFpQixJQUFBLEtBQUFoQixRQUFBO01BQ25CUSxPQUFPLENBQUMsWUFBWTtRQUNoQixNQUFNUyxhQUFhLENBQUMsQ0FBQztNQUN6QixDQUFDLENBQUM7TUFBQSxNQUFBQyxNQUFBO1FBQUEsTUFBQUMsS0FBQSxHQUFBQyxRQUFBO1FBQUEsTUFBQUMsTUFBQSxHQUFBQyxTQUFBLENBQUFILEtBQUE7UUFBQSxNQUFBSSxNQUFBLEdBQUFDLFFBQUEsQ0FBQUgsTUFBQTtRQUFBLE1BQUFJLE1BQUEsR0FBQUgsU0FBQSxDQUFBQyxNQUFBO1FBQUEsTUFBQUcsTUFBQSxHQUFBRixRQUFBLENBQUFELE1BQUE7UUFBQUksVUFBQSxDQUFBTixNQUFBLFFBSVFPLGVBQWUsQ0FBQyxDQUFDO1FBQUFELFVBQUEsQ0FBQUYsTUFBQSxRQUdiSSxlQUFlLENBQUMsQ0FBQztRQUFBRixVQUFBLENBQUFELE1BQUEsUUFHckJJLGVBQWUsQ0FBQyxDQUFDO1FBQUEsT0FBQVgsS0FBQTtNQUFBO01BQUFZLFdBQUEsQ0FBQWIsTUFBQTtNQUFBcEIsVUFBQSxHQUFBb0IsTUFBQTtNQUFBLFdBQUFULEVBQUEsSUFBQWYsVUFBQSxDQUFBWSxNQUFBLEtBQUFHLEVBQUEsQ0FBQVMsTUFBQTtNQUFBbkIsUUFBQSxHQUFBaUMsYUFBQSxDQUFBZCxNQUFBLEVBQUF2QixZQUFBLEVBQUFDLFlBQUE7TUFBQSxJQUFBSSxRQUFBLEVBQUFELFFBQUEsQ0FBQWlCLElBQUE7TUFBQSxPQUFBRSxNQUFBO0lBQUE7SUFBQTFCLE1BQUEsQ0FBQUMsYUFBQTtJQUFBRCxNQUFBLENBQUF5QyxVQUFBLEdBQUFDLE1BQUEsQ0FBQUMsSUFBQSxDQUFBQyxHQUFBO0lBQUEsT0FBQTVDLE1BQUE7RUFBQTtBQUFBLFNBQUE2QyxPQUFBO0VBQUFDLHFCQUFBLENBQUFELE9BQUE7QUFBQSIsImlnbm9yZUxpc3QiOltdfQ==