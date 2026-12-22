import "../../external/defaults.js";
import { HeaderComponent } from "./components/header/header-component.js";
import { FooterComponent } from "./components/footer/footer-component.js";
import { DocsSidebarComponent } from "./components/docs-page/sidebar-component.js";
import { DocsContentComponent } from "./components/docs-page/content-component.js";
const __tpl1__ = __template__([["div", 0, "", ["div", {
  "class": "main"
}, "", ""]]]);
export let DocsPage;
try {
  DocsPage = (() => {
    const DocsPage = (__props__ = {}) => __component__(() => {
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
        const __n1__ = __child__(__r__, 0);
        const __n2__ = __next__(__n1__, 1);
        const __n3__ = __child__(__n2__, 0);
        const __n4__ = __next__(__n3__, 1);
        __insert__(__n1__, () => HeaderComponent());
        __insert__(__n3__, () => DocsSidebarComponent());
        __insert__(__n4__, () => DocsContentComponent(__props__.params));
        return __r__;
      })();
      __upgrade__(__el__);
      __target__ = __el__;
      for (const fn of __mounts__.splice(0)) fn(__el__);
      __life__ = __lifecycle__(__el__, __connects__, __unmounts__);
      if (__kept__) __life__.keep();
      return __el__;
    }, __props__);
    DocsPage.__component__ = true;
    DocsPage.__module__ = import.meta.url;
    return DocsPage;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJEb2NzUGFnZSIsIl9fcHJvcHNfXyIsIl9fY29tcG9uZW50X18iLCJfX21vdW50c19fIiwiX19jb25uZWN0c19fIiwiX191bm1vdW50c19fIiwiX19leHBvc2VkX18iLCJfX3RhcmdldF9fIiwiX19saWZlX18iLCJfX2tlcHRfXyIsImV4cG9zZSIsImFwaSIsIk9iamVjdCIsImRlZmluZVByb3BlcnRpZXMiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JzIiwic3BsaWNlIiwiZWwiLCJvbk1vdW50IiwiZm4iLCJwdXNoIiwib25Db25uZWN0IiwiY29ubmVjdCIsIm9uVW5tb3VudCIsInVubW91bnQiLCJrZWVwQWxpdmUiLCJrZWVwIiwiX19lbF9fIiwiX19yX18iLCJfX3RwbDFfXyIsIl9fbjFfXyIsIl9fY2hpbGRfXyIsIl9fbjJfXyIsIl9fbmV4dF9fIiwiX19uM19fIiwiX19uNF9fIiwiX19pbnNlcnRfXyIsIkhlYWRlckNvbXBvbmVudCIsIkRvY3NTaWRlYmFyQ29tcG9uZW50IiwiRG9jc0NvbnRlbnRDb21wb25lbnQiLCJwYXJhbXMiLCJfX3VwZ3JhZGVfXyIsIl9fbGlmZWN5Y2xlX18iLCJfX21vZHVsZV9fIiwiaW1wb3J0IiwibWV0YSIsInVybCIsIl9fZXJyX18iLCJfX2hhbmRsZV9zeW5jX2Vycm9yX18iXSwic291cmNlcyI6WyJEOi9kZXYvY29kZW1vdGlvbi13ZWIvYXBwL3BhZ2VzL2RvY3MtcGFnZS5zbGltIl0sInNvdXJjZXNDb250ZW50IjpbInVzZSB7IEhlYWRlckNvbXBvbmVudCB9IGZyb20gXCIuL2NvbXBvbmVudHMvaGVhZGVyL2hlYWRlci1jb21wb25lbnRcIlxyXG51c2UgeyBGb290ZXJDb21wb25lbnQgfSBmcm9tIFwiLi9jb21wb25lbnRzL2Zvb3Rlci9mb290ZXItY29tcG9uZW50XCJcclxuXHJcbnVzZSB7IERvY3NTaWRlYmFyQ29tcG9uZW50IH0gZnJvbSBcIi4vY29tcG9uZW50cy9kb2NzLXBhZ2Uvc2lkZWJhci1jb21wb25lbnRcIlxyXG51c2UgeyBEb2NzQ29udGVudENvbXBvbmVudCB9IGZyb20gXCIuL2NvbXBvbmVudHMvZG9jcy1wYWdlL2NvbnRlbnQtY29tcG9uZW50XCJcclxuXHJcbmV4cG9ydCBjb21wb25lbnQgRG9jc1BhZ2UoeyBwYXJhbXMgfSkge1xyXG4gICAgcmV0dXJuXHJcbiAgICAgICAgPGRpdj5cclxuICAgICAgICAgICAgJHtIZWFkZXJDb21wb25lbnQoKX1cclxuXHJcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtYWluXCI+XHJcbiAgICAgICAgICAgICAgICAke0RvY3NTaWRlYmFyQ29tcG9uZW50KCl9XHJcbiAgICAgICAgICAgICAgICAke0RvY3NDb250ZW50Q29tcG9uZW50KHBhcmFtcyl9XHJcbiAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwvZGl2PlxyXG59Il0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7O0VBTWlCQSxRQUFRO0lBQUEsTUFBQUEsUUFBQSxHQUFBQSxDQUFBQyxTQUFBLFVBQUFDLGFBQUE7TUFBQSxNQUFBQyxVQUFBO01BQUEsTUFBQUMsWUFBQTtNQUFBLE1BQUFDLFlBQUE7TUFBQSxJQUFBQyxXQUFBO01BQUEsSUFBQUMsVUFBQTtNQUFBLElBQUFDLFFBQUE7TUFBQSxJQUFBQyxRQUFBO01BQUEsTUFBQUMsTUFBQSxHQUFBQyxHQUFBLElBQUFKLFVBQUEsR0FBQUssTUFBQSxDQUFBQyxnQkFBQSxDQUFBTixVQUFBLEVBQUFLLE1BQUEsQ0FBQUUseUJBQUEsQ0FBQUgsR0FBQSxLQUFBUixVQUFBLENBQUFZLE1BQUEsQ0FBQVQsV0FBQSxPQUFBVSxFQUFBLElBQUFKLE1BQUEsQ0FBQUMsZ0JBQUEsQ0FBQUcsRUFBQSxFQUFBSixNQUFBLENBQUFFLHlCQUFBLENBQUFILEdBQUE7TUFBQSxNQUFBTSxPQUFBLEdBQUFDLEVBQUEsSUFBQVgsVUFBQSxHQUFBVyxFQUFBLENBQUFYLFVBQUEsSUFBQUosVUFBQSxDQUFBZ0IsSUFBQSxDQUFBRCxFQUFBO01BQUEsTUFBQUUsU0FBQSxHQUFBRixFQUFBLElBQUFWLFFBQUEsR0FBQUEsUUFBQSxDQUFBYSxPQUFBLENBQUFILEVBQUEsSUFBQWQsWUFBQSxDQUFBZSxJQUFBLENBQUFELEVBQUE7TUFBQSxNQUFBSSxTQUFBLEdBQUFKLEVBQUEsSUFBQVYsUUFBQSxHQUFBQSxRQUFBLENBQUFlLE9BQUEsQ0FBQUwsRUFBQSxJQUFBYixZQUFBLENBQUFjLElBQUEsQ0FBQUQsRUFBQTtNQUFBLE1BQUFNLFNBQUEsR0FBQUEsQ0FBQSxLQUFBaEIsUUFBQSxHQUFBQSxRQUFBLENBQUFpQixJQUFBLEtBQUFoQixRQUFBO01BQUEsTUFBQWlCLE1BQUE7UUFBQSxNQUFBQyxLQUFBLEdBQUFDLFFBQUE7UUFBQSxNQUFBQyxNQUFBLEdBQUFDLFNBQUEsQ0FBQUgsS0FBQTtRQUFBLE1BQUFJLE1BQUEsR0FBQUMsUUFBQSxDQUFBSCxNQUFBO1FBQUEsTUFBQUksTUFBQSxHQUFBSCxTQUFBLENBQUFDLE1BQUE7UUFBQSxNQUFBRyxNQUFBLEdBQUFGLFFBQUEsQ0FBQUMsTUFBQTtRQUFBRSxVQUFBLENBQUFOLE1BQUEsUUFHWE8sZUFBZSxDQUFDLENBQUM7UUFBQUQsVUFBQSxDQUFBRixNQUFBLFFBR2JJLG9CQUFvQixDQUFDLENBQUM7UUFBQUYsVUFBQSxDQUFBRCxNQUFBLFFBQ3RCSSxvQkFBb0IsQ0FBQXJDLFNBQUEsQ0FBQXNDLE1BQU8sQ0FBQztRQUFBLE9BQUFaLEtBQUE7TUFBQTtNQUFBYSxXQUFBLENBQUFkLE1BQUE7TUFBQW5CLFVBQUEsR0FBQW1CLE1BQUE7TUFBQSxXQUFBUixFQUFBLElBQUFmLFVBQUEsQ0FBQVksTUFBQSxLQUFBRyxFQUFBLENBQUFRLE1BQUE7TUFBQWxCLFFBQUEsR0FBQWlDLGFBQUEsQ0FBQWYsTUFBQSxFQUFBdEIsWUFBQSxFQUFBQyxZQUFBO01BQUEsSUFBQUksUUFBQSxFQUFBRCxRQUFBLENBQUFpQixJQUFBO01BQUEsT0FBQUMsTUFBQTtJQUFBLEdBQUF6QixTQUFBO0lBQUFELFFBQUEsQ0FBQUUsYUFBQTtJQUFBRixRQUFBLENBQUEwQyxVQUFBLEdBQUFDLE1BQUEsQ0FBQUMsSUFBQSxDQUFBQyxHQUFBO0lBQUEsT0FBQTdDLFFBQUE7RUFBQTtBQUFBLFNBQUE4QyxPQUFBO0VBQUFDLHFCQUFBLENBQUFELE9BQUE7QUFBQSIsImlnbm9yZUxpc3QiOltdfQ==