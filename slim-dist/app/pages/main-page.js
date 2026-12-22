import "../../external/defaults.js";
import { HeaderComponent } from "./components/header/header-component.js";
import { HeroComponent } from "./components/hero/hero-component.js";
import { FeaturesComponent } from "./components/features/features-component.js";
import { WDYComponent } from "./components/wdy/wdy-component.js";
import { DLComponent } from "./components/dl/dl-component.js";
import { FooterComponent } from "./components/footer/footer-component.js";
import { initScrollbar } from "../src/scrollbar.js";
import { initRouting } from "../src/routing.js";
const __tpl1__ = __template__([["div", 0, "", ["div", {
  "class": "main"
}, "", ["div", {
  "class": "wrapper"
}, ""], ["div", {
  "class": "divider"
}], ["div", {
  "class": "wrapper"
}, ""], ["div", {
  "class": "divider"
}], ["div", {
  "class": "wrapper"
}, ""], ""]]]);
export let MainPage;
try {
  MainPage = (() => {
    const MainPage = (props = {}) => __component__(() => {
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
        initRouting();
      });
      const __el__ = (() => {
        const __r__ = __tpl1__();
        const __n1__ = __child__(__r__, 0);
        const __n2__ = __next__(__n1__, 1);
        const __n3__ = __child__(__n2__, 0);
        const __n4__ = __next__(__n3__, 1);
        const __n5__ = __child__(__n4__, 0);
        const __n6__ = __next__(__n4__, 2);
        const __n7__ = __child__(__n6__, 0);
        const __n8__ = __next__(__n6__, 2);
        const __n9__ = __child__(__n8__, 0);
        const __n10__ = __next__(__n8__, 1);
        __insert__(__n1__, () => HeaderComponent());
        __insert__(__n3__, () => HeroComponent());
        __insert__(__n5__, () => FeaturesComponent());
        __insert__(__n7__, () => WDYComponent());
        __insert__(__n9__, () => DLComponent());
        __insert__(__n10__, () => FooterComponent());
        return __r__;
      })();
      __upgrade__(__el__);
      __target__ = __el__;
      for (const fn of __mounts__.splice(0)) fn(__el__);
      __life__ = __lifecycle__(__el__, __connects__, __unmounts__);
      if (__kept__) __life__.keep();
      return __el__;
    }, props);
    MainPage.__component__ = true;
    MainPage.__module__ = import.meta.url;
    return MainPage;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJNYWluUGFnZSIsInByb3BzIiwiX19jb21wb25lbnRfXyIsIl9fbW91bnRzX18iLCJfX2Nvbm5lY3RzX18iLCJfX3VubW91bnRzX18iLCJfX2V4cG9zZWRfXyIsIl9fdGFyZ2V0X18iLCJfX2xpZmVfXyIsIl9fa2VwdF9fIiwiZXhwb3NlIiwiYXBpIiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydGllcyIsImdldE93blByb3BlcnR5RGVzY3JpcHRvcnMiLCJzcGxpY2UiLCJlbCIsIm9uTW91bnQiLCJmbiIsInB1c2giLCJvbkNvbm5lY3QiLCJjb25uZWN0Iiwib25Vbm1vdW50IiwidW5tb3VudCIsImtlZXBBbGl2ZSIsImtlZXAiLCJpbml0U2Nyb2xsYmFyIiwiaW5pdFJvdXRpbmciLCJfX2VsX18iLCJfX3JfXyIsIl9fdHBsMV9fIiwiX19uMV9fIiwiX19jaGlsZF9fIiwiX19uMl9fIiwiX19uZXh0X18iLCJfX24zX18iLCJfX240X18iLCJfX241X18iLCJfX242X18iLCJfX243X18iLCJfX244X18iLCJfX245X18iLCJfX24xMF9fIiwiX19pbnNlcnRfXyIsIkhlYWRlckNvbXBvbmVudCIsIkhlcm9Db21wb25lbnQiLCJGZWF0dXJlc0NvbXBvbmVudCIsIldEWUNvbXBvbmVudCIsIkRMQ29tcG9uZW50IiwiRm9vdGVyQ29tcG9uZW50IiwiX191cGdyYWRlX18iLCJfX2xpZmVjeWNsZV9fIiwiX19tb2R1bGVfXyIsImltcG9ydCIsIm1ldGEiLCJ1cmwiLCJfX2Vycl9fIiwiX19oYW5kbGVfc3luY19lcnJvcl9fIl0sInNvdXJjZXMiOlsiRDovZGV2L2NvZGVtb3Rpb24td2ViL2FwcC9wYWdlcy9tYWluLXBhZ2Uuc2xpbSJdLCJzb3VyY2VzQ29udGVudCI6WyJ1c2UgeyBIZWFkZXJDb21wb25lbnQgfSBmcm9tIFwiLi9jb21wb25lbnRzL2hlYWRlci9oZWFkZXItY29tcG9uZW50XCJcclxudXNlIHsgSGVyb0NvbXBvbmVudCB9IGZyb20gXCIuL2NvbXBvbmVudHMvaGVyby9oZXJvLWNvbXBvbmVudFwiXHJcbnVzZSB7IEZlYXR1cmVzQ29tcG9uZW50IH0gZnJvbSBcIi4vY29tcG9uZW50cy9mZWF0dXJlcy9mZWF0dXJlcy1jb21wb25lbnRcIlxyXG51c2UgeyBXRFlDb21wb25lbnQgfSBmcm9tIFwiLi9jb21wb25lbnRzL3dkeS93ZHktY29tcG9uZW50XCJcclxudXNlIHsgRExDb21wb25lbnQgfSBmcm9tIFwiLi9jb21wb25lbnRzL2RsL2RsLWNvbXBvbmVudFwiXHJcbnVzZSB7IEZvb3RlckNvbXBvbmVudCB9IGZyb20gXCIuL2NvbXBvbmVudHMvZm9vdGVyL2Zvb3Rlci1jb21wb25lbnRcIlxyXG5cclxudXNlIHsgaW5pdFNjcm9sbGJhciB9IGZyb20gXCIuLi9zcmMvc2Nyb2xsYmFyXCJcclxudXNlIHsgaW5pdFJvdXRpbmcgfSBmcm9tIFwiLi4vc3JjL3JvdXRpbmdcIlxyXG5cclxuZXhwb3J0IGNvbXBvbmVudCBNYWluUGFnZShwcm9wcykge1xyXG4gICAgb25Nb3VudChhc3luYyAoKSA9PiB7XHJcbiAgICAgICAgYXdhaXQgaW5pdFNjcm9sbGJhcigpXHJcbiAgICAgICAgaW5pdFJvdXRpbmcoKVxyXG4gICAgfSlcclxuXHJcbiAgICByZXR1cm5cclxuICAgICAgICA8ZGl2PlxyXG4gICAgICAgICAgICAke0hlYWRlckNvbXBvbmVudCgpfVxyXG5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1haW5cIj5cclxuICAgICAgICAgICAgICAgICR7SGVyb0NvbXBvbmVudCgpfVxyXG5cclxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3cmFwcGVyXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgJHtGZWF0dXJlc0NvbXBvbmVudCgpfVxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGl2aWRlclwiPjwvZGl2PlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIndyYXBwZXJcIj5cclxuICAgICAgICAgICAgICAgICAgICAke1dEWUNvbXBvbmVudCgpfVxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGl2aWRlclwiPjwvZGl2PlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIndyYXBwZXJcIj5cclxuICAgICAgICAgICAgICAgICAgICAke0RMQ29tcG9uZW50KCl9XHJcbiAgICAgICAgICAgICAgICA8L2Rpdj5cclxuXHJcbiAgICAgICAgICAgICAgICAke0Zvb3RlckNvbXBvbmVudCgpfVxyXG4gICAgICAgICAgICA8L2Rpdj4gICBcclxuICAgICAgICA8L2Rpdj5cclxufSJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0VBVWlCQSxRQUFRO0lBQUEsTUFBQUEsUUFBQSxHQUFBQSxDQUFBQyxLQUFBLFVBQUFDLGFBQUE7TUFBQSxNQUFBQyxVQUFBO01BQUEsTUFBQUMsWUFBQTtNQUFBLE1BQUFDLFlBQUE7TUFBQSxJQUFBQyxXQUFBO01BQUEsSUFBQUMsVUFBQTtNQUFBLElBQUFDLFFBQUE7TUFBQSxJQUFBQyxRQUFBO01BQUEsTUFBQUMsTUFBQSxHQUFBQyxHQUFBLElBQUFKLFVBQUEsR0FBQUssTUFBQSxDQUFBQyxnQkFBQSxDQUFBTixVQUFBLEVBQUFLLE1BQUEsQ0FBQUUseUJBQUEsQ0FBQUgsR0FBQSxLQUFBUixVQUFBLENBQUFZLE1BQUEsQ0FBQVQsV0FBQSxPQUFBVSxFQUFBLElBQUFKLE1BQUEsQ0FBQUMsZ0JBQUEsQ0FBQUcsRUFBQSxFQUFBSixNQUFBLENBQUFFLHlCQUFBLENBQUFILEdBQUE7TUFBQSxNQUFBTSxPQUFBLEdBQUFDLEVBQUEsSUFBQVgsVUFBQSxHQUFBVyxFQUFBLENBQUFYLFVBQUEsSUFBQUosVUFBQSxDQUFBZ0IsSUFBQSxDQUFBRCxFQUFBO01BQUEsTUFBQUUsU0FBQSxHQUFBRixFQUFBLElBQUFWLFFBQUEsR0FBQUEsUUFBQSxDQUFBYSxPQUFBLENBQUFILEVBQUEsSUFBQWQsWUFBQSxDQUFBZSxJQUFBLENBQUFELEVBQUE7TUFBQSxNQUFBSSxTQUFBLEdBQUFKLEVBQUEsSUFBQVYsUUFBQSxHQUFBQSxRQUFBLENBQUFlLE9BQUEsQ0FBQUwsRUFBQSxJQUFBYixZQUFBLENBQUFjLElBQUEsQ0FBQUQsRUFBQTtNQUFBLE1BQUFNLFNBQUEsR0FBQUEsQ0FBQSxLQUFBaEIsUUFBQSxHQUFBQSxRQUFBLENBQUFpQixJQUFBLEtBQUFoQixRQUFBO01BQ3JCUSxPQUFPLENBQUMsWUFBWTtRQUNoQixNQUFNUyxhQUFhLENBQUMsQ0FBQztRQUNyQkMsV0FBVyxDQUFDLENBQUM7TUFDakIsQ0FBQyxDQUFDO01BQUEsTUFBQUMsTUFBQTtRQUFBLE1BQUFDLEtBQUEsR0FBQUMsUUFBQTtRQUFBLE1BQUFDLE1BQUEsR0FBQUMsU0FBQSxDQUFBSCxLQUFBO1FBQUEsTUFBQUksTUFBQSxHQUFBQyxRQUFBLENBQUFILE1BQUE7UUFBQSxNQUFBSSxNQUFBLEdBQUFILFNBQUEsQ0FBQUMsTUFBQTtRQUFBLE1BQUFHLE1BQUEsR0FBQUYsUUFBQSxDQUFBQyxNQUFBO1FBQUEsTUFBQUUsTUFBQSxHQUFBTCxTQUFBLENBQUFJLE1BQUE7UUFBQSxNQUFBRSxNQUFBLEdBQUFKLFFBQUEsQ0FBQUUsTUFBQTtRQUFBLE1BQUFHLE1BQUEsR0FBQVAsU0FBQSxDQUFBTSxNQUFBO1FBQUEsTUFBQUUsTUFBQSxHQUFBTixRQUFBLENBQUFJLE1BQUE7UUFBQSxNQUFBRyxNQUFBLEdBQUFULFNBQUEsQ0FBQVEsTUFBQTtRQUFBLE1BQUFFLE9BQUEsR0FBQVIsUUFBQSxDQUFBTSxNQUFBO1FBQUFHLFVBQUEsQ0FBQVosTUFBQSxRQUlRYSxlQUFlLENBQUMsQ0FBQztRQUFBRCxVQUFBLENBQUFSLE1BQUEsUUFHYlUsYUFBYSxDQUFDLENBQUM7UUFBQUYsVUFBQSxDQUFBTixNQUFBLFFBR1hTLGlCQUFpQixDQUFDLENBQUM7UUFBQUgsVUFBQSxDQUFBSixNQUFBLFFBSW5CUSxZQUFZLENBQUMsQ0FBQztRQUFBSixVQUFBLENBQUFGLE1BQUEsUUFJZE8sV0FBVyxDQUFDLENBQUM7UUFBQUwsVUFBQSxDQUFBRCxPQUFBLFFBR2pCTyxlQUFlLENBQUMsQ0FBQztRQUFBLE9BQUFwQixLQUFBO01BQUE7TUFBQXFCLFdBQUEsQ0FBQXRCLE1BQUE7TUFBQXJCLFVBQUEsR0FBQXFCLE1BQUE7TUFBQSxXQUFBVixFQUFBLElBQUFmLFVBQUEsQ0FBQVksTUFBQSxLQUFBRyxFQUFBLENBQUFVLE1BQUE7TUFBQXBCLFFBQUEsR0FBQTJDLGFBQUEsQ0FBQXZCLE1BQUEsRUFBQXhCLFlBQUEsRUFBQUMsWUFBQTtNQUFBLElBQUFJLFFBQUEsRUFBQUQsUUFBQSxDQUFBaUIsSUFBQTtNQUFBLE9BQUFHLE1BQUE7SUFBQSxHQUFBM0IsS0FBQTtJQUFBRCxRQUFBLENBQUFFLGFBQUE7SUFBQUYsUUFBQSxDQUFBb0QsVUFBQSxHQUFBQyxNQUFBLENBQUFDLElBQUEsQ0FBQUMsR0FBQTtJQUFBLE9BQUF2RCxRQUFBO0VBQUE7QUFBQSxTQUFBd0QsT0FBQTtFQUFBQyxxQkFBQSxDQUFBRCxPQUFBO0FBQUEiLCJpZ25vcmVMaXN0IjpbXX0=