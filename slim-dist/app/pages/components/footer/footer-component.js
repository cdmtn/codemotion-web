import "../../../../external/defaults.js";
import { winHrefHandle } from "../../tools/helpers.js";
const __tpl1__ = __template__([["div", {
  "class": "footer"
}, ["div", {
  "class": "footer-section"
}, ["div", {
  "class": "footer-section__title"
}, "CodeMotion"], ["div", {
  "class": "footer-section__cr"
}, "2026"]], ["div", {
  "class": "footer-section"
}, ["div", {
  "class": "footer-section__link"
}, "GitHub"]]]]);
export let FooterComponent;
try {
  FooterComponent = (() => {
    const FooterComponent = () => __component__(() => {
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
      const __el__ = (() => {
        const __r__ = __tpl1__();
        const __n1__ = __child__(__r__, 1);
        const __n2__ = __child__(__n1__, 0);
        __on__(__n2__, "click", () => winHrefHandle("/github"));
        return __r__;
      })();
      __upgrade__(__el__);
      __target__ = __el__;
      for (const fn of __mounts__.splice(0)) fn(__el__);
      __life__ = __lifecycle__(__el__, __connects__, __unmounts__);
      if (__kept__) __life__.keep();
      return __el__;
    });
    FooterComponent.__component__ = true;
    FooterComponent.__module__ = import.meta.url;
    return FooterComponent;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJGb290ZXJDb21wb25lbnQiLCJfX2NvbXBvbmVudF9fIiwiX19tb3VudHNfXyIsIl9fY29ubmVjdHNfXyIsIl9fdW5tb3VudHNfXyIsIl9fZXhwb3NlZF9fIiwiX190YXJnZXRfXyIsIl9fbGlmZV9fIiwiX19rZXB0X18iLCJleHBvc2UiLCJhcGkiLCJPYmplY3QiLCJkZWZpbmVQcm9wZXJ0aWVzIiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9ycyIsInNwbGljZSIsImVsIiwib25Nb3VudCIsImZuIiwicHVzaCIsIm9uQ29ubmVjdCIsImNvbm5lY3QiLCJvblVubW91bnQiLCJ1bm1vdW50Iiwia2VlcEFsaXZlIiwia2VlcCIsIl9fZWxfXyIsIl9fcl9fIiwiX190cGwxX18iLCJfX24xX18iLCJfX2NoaWxkX18iLCJfX24yX18iLCJfX29uX18iLCJ3aW5IcmVmSGFuZGxlIiwiX191cGdyYWRlX18iLCJfX2xpZmVjeWNsZV9fIiwiX19tb2R1bGVfXyIsImltcG9ydCIsIm1ldGEiLCJ1cmwiLCJfX2Vycl9fIiwiX19oYW5kbGVfc3luY19lcnJvcl9fIl0sInNvdXJjZXMiOlsiRDovZGV2L2NvZGVtb3Rpb24td2ViL2FwcC9wYWdlcy9jb21wb25lbnRzL2Zvb3Rlci9mb290ZXItY29tcG9uZW50LnNsaW0iXSwic291cmNlc0NvbnRlbnQiOlsidXNlIHsgd2luSHJlZkhhbmRsZSB9IGZyb20gXCIuLi8uLi90b29scy9oZWxwZXJzXCJcclxuXHJcbmV4cG9ydCBjb21wb25lbnQgRm9vdGVyQ29tcG9uZW50KCkge1xyXG4gICAgcmV0dXJuIFxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJmb290ZXJcIj5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiYtc2VjdGlvblwiPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiZfX3RpdGxlXCI+Q29kZU1vdGlvbjwvZGl2PlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiZfX2NyXCI+MjAyNjwvZGl2PlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiYtc2VjdGlvblwiPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiZfX2xpbmtcIiBvbkNsaWNrPVwiJHsoKSA9PiB3aW5IcmVmSGFuZGxlKFwiL2dpdGh1YlwiKX1cIj5HaXRIdWI8L2Rpdj5cclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9kaXY+XHJcbn0iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0VBRWlCQSxlQUFlO0lBQUEsTUFBQUEsZUFBQSxHQUFBQSxDQUFBLEtBQUFDLGFBQUE7TUFBQSxNQUFBQyxVQUFBO01BQUEsTUFBQUMsWUFBQTtNQUFBLE1BQUFDLFlBQUE7TUFBQSxJQUFBQyxXQUFBO01BQUEsSUFBQUMsVUFBQTtNQUFBLElBQUFDLFFBQUE7TUFBQSxJQUFBQyxRQUFBO01BQUEsTUFBQUMsTUFBQSxHQUFBQyxHQUFBLElBQUFKLFVBQUEsR0FBQUssTUFBQSxDQUFBQyxnQkFBQSxDQUFBTixVQUFBLEVBQUFLLE1BQUEsQ0FBQUUseUJBQUEsQ0FBQUgsR0FBQSxLQUFBUixVQUFBLENBQUFZLE1BQUEsQ0FBQVQsV0FBQSxPQUFBVSxFQUFBLElBQUFKLE1BQUEsQ0FBQUMsZ0JBQUEsQ0FBQUcsRUFBQSxFQUFBSixNQUFBLENBQUFFLHlCQUFBLENBQUFILEdBQUE7TUFBQSxNQUFBTSxPQUFBLEdBQUFDLEVBQUEsSUFBQVgsVUFBQSxHQUFBVyxFQUFBLENBQUFYLFVBQUEsSUFBQUosVUFBQSxDQUFBZ0IsSUFBQSxDQUFBRCxFQUFBO01BQUEsTUFBQUUsU0FBQSxHQUFBRixFQUFBLElBQUFWLFFBQUEsR0FBQUEsUUFBQSxDQUFBYSxPQUFBLENBQUFILEVBQUEsSUFBQWQsWUFBQSxDQUFBZSxJQUFBLENBQUFELEVBQUE7TUFBQSxNQUFBSSxTQUFBLEdBQUFKLEVBQUEsSUFBQVYsUUFBQSxHQUFBQSxRQUFBLENBQUFlLE9BQUEsQ0FBQUwsRUFBQSxJQUFBYixZQUFBLENBQUFjLElBQUEsQ0FBQUQsRUFBQTtNQUFBLE1BQUFNLFNBQUEsR0FBQUEsQ0FBQSxLQUFBaEIsUUFBQSxHQUFBQSxRQUFBLENBQUFpQixJQUFBLEtBQUFoQixRQUFBO01BQUEsTUFBQWlCLE1BQUE7UUFBQSxNQUFBQyxLQUFBLEdBQUFDLFFBQUE7UUFBQSxNQUFBQyxNQUFBLEdBQUFDLFNBQUEsQ0FBQUgsS0FBQTtRQUFBLE1BQUFJLE1BQUEsR0FBQUQsU0FBQSxDQUFBRCxNQUFBO1FBQUFHLE1BQUEsQ0FBQUQsTUFBQSxXQVFnQixNQUFNRSxhQUFhLENBQUMsU0FBUyxDQUFDO1FBQUEsT0FBQU4sS0FBQTtNQUFBO01BQUFPLFdBQUEsQ0FBQVIsTUFBQTtNQUFBbkIsVUFBQSxHQUFBbUIsTUFBQTtNQUFBLFdBQUFSLEVBQUEsSUFBQWYsVUFBQSxDQUFBWSxNQUFBLEtBQUFHLEVBQUEsQ0FBQVEsTUFBQTtNQUFBbEIsUUFBQSxHQUFBMkIsYUFBQSxDQUFBVCxNQUFBLEVBQUF0QixZQUFBLEVBQUFDLFlBQUE7TUFBQSxJQUFBSSxRQUFBLEVBQUFELFFBQUEsQ0FBQWlCLElBQUE7TUFBQSxPQUFBQyxNQUFBO0lBQUE7SUFBQXpCLGVBQUEsQ0FBQUMsYUFBQTtJQUFBRCxlQUFBLENBQUFtQyxVQUFBLEdBQUFDLE1BQUEsQ0FBQUMsSUFBQSxDQUFBQyxHQUFBO0lBQUEsT0FBQXRDLGVBQUE7RUFBQTtBQUFBLFNBQUF1QyxPQUFBO0VBQUFDLHFCQUFBLENBQUFELE9BQUE7QUFBQSIsImlnbm9yZUxpc3QiOltdfQ==