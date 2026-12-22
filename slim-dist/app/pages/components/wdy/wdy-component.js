import "../../../../external/defaults.js";
import { AnimationSet } from "../../tools/animations/set.js";
import { WDYCardsComponent } from "./wdy-cards-component.js";
import { GithubIcon } from "../../../icons/github.js";
import { WDYExtIcon } from "../../../icons/wdy-ext.js";
import { WDYOpenSourceIcon } from "../../../icons/wdy-opensource.js";
const __tpl1__ = __template__([["div", {
  "class": "wdy page"
}, ["div", {
  "class": "page-title"
}, "What Do You Think?"], ["div", {
  "class": "page-description"
}, "We're working to make the IDE's interface more and more user-friendly and to provide other solutions that make life easier for developers within our application"], ""]]);
export let WDYComponent;
try {
  WDYComponent = (() => {
    const WDYComponent = () => __component__(() => {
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
        new AnimationSet({
          el: el,
          smooth: true,
          waitForUserScroll: true
        }).fadeIn();
      });
      const __el__ = (() => {
        const __r__ = __tpl1__();
        const __n1__ = __child__(__r__, 2);
        __insert__(__n1__, () => WDYCardsComponent([{
          icon: WDYExtIcon,
          title: "A lightweight extension engine",
          description: "Want to create your own language highlighting? Want to create your own theme? Or maybe improve the UI? I'm trying to develop better functionality for simple extensions, where most issues are resolved through configuration and with almost no code"
        }, {
          icon: WDYOpenSourceIcon,
          title: "Open Source",
          description: "The project is completely open source, with no strings attached and no hidden catches. You can do whatever you want with the project, and thanks to the open community, you can propose any idea and submit any PR"
        }]));
        return __r__;
      })();
      __upgrade__(__el__);
      __target__ = __el__;
      for (const fn of __mounts__.splice(0)) fn(__el__);
      __life__ = __lifecycle__(__el__, __connects__, __unmounts__);
      if (__kept__) __life__.keep();
      return __el__;
    });
    WDYComponent.__component__ = true;
    WDYComponent.__module__ = import.meta.url;
    return WDYComponent;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJXRFlDb21wb25lbnQiLCJfX2NvbXBvbmVudF9fIiwiX19tb3VudHNfXyIsIl9fY29ubmVjdHNfXyIsIl9fdW5tb3VudHNfXyIsIl9fZXhwb3NlZF9fIiwiX190YXJnZXRfXyIsIl9fbGlmZV9fIiwiX19rZXB0X18iLCJleHBvc2UiLCJhcGkiLCJPYmplY3QiLCJkZWZpbmVQcm9wZXJ0aWVzIiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9ycyIsInNwbGljZSIsImVsIiwib25Nb3VudCIsImZuIiwicHVzaCIsIm9uQ29ubmVjdCIsImNvbm5lY3QiLCJvblVubW91bnQiLCJ1bm1vdW50Iiwia2VlcEFsaXZlIiwia2VlcCIsIkFuaW1hdGlvblNldCIsInNtb290aCIsIndhaXRGb3JVc2VyU2Nyb2xsIiwiZmFkZUluIiwiX19lbF9fIiwiX19yX18iLCJfX3RwbDFfXyIsIl9fbjFfXyIsIl9fY2hpbGRfXyIsIl9faW5zZXJ0X18iLCJXRFlDYXJkc0NvbXBvbmVudCIsImljb24iLCJXRFlFeHRJY29uIiwidGl0bGUiLCJkZXNjcmlwdGlvbiIsIldEWU9wZW5Tb3VyY2VJY29uIiwiX191cGdyYWRlX18iLCJfX2xpZmVjeWNsZV9fIiwiX19tb2R1bGVfXyIsImltcG9ydCIsIm1ldGEiLCJ1cmwiLCJfX2Vycl9fIiwiX19oYW5kbGVfc3luY19lcnJvcl9fIl0sInNvdXJjZXMiOlsiRDovZGV2L2NvZGVtb3Rpb24td2ViL2FwcC9wYWdlcy9jb21wb25lbnRzL3dkeS93ZHktY29tcG9uZW50LnNsaW0iXSwic291cmNlc0NvbnRlbnQiOlsidXNlIHsgQW5pbWF0aW9uU2V0IH0gZnJvbSBcIi4uLy4uL3Rvb2xzL2FuaW1hdGlvbnMvc2V0XCJcclxudXNlIHsgV0RZQ2FyZHNDb21wb25lbnQgfSBmcm9tIFwiLi93ZHktY2FyZHMtY29tcG9uZW50XCJcclxuXHJcbnVzZSB7IEdpdGh1Ykljb24gfSBmcm9tIFwiLi4vLi4vLi4vaWNvbnMvZ2l0aHViXCJcclxudXNlIHsgV0RZRXh0SWNvbiB9IGZyb20gXCIuLi8uLi8uLi9pY29ucy93ZHktZXh0XCJcclxudXNlIHsgV0RZT3BlblNvdXJjZUljb24gfSBmcm9tIFwiLi4vLi4vLi4vaWNvbnMvd2R5LW9wZW5zb3VyY2VcIlxyXG5cclxuZXhwb3J0IGNvbXBvbmVudCBXRFlDb21wb25lbnQoKSB7XHJcbiAgICBvbk1vdW50KChlbCkgPT4ge1xyXG4gICAgICAgIG5ldyBBbmltYXRpb25TZXQoeyBlbDogZWwsIHNtb290aDogdHJ1ZSwgd2FpdEZvclVzZXJTY3JvbGw6IHRydWUgfSlcclxuICAgICAgICAgICAgLmZhZGVJbigpXHJcbiAgICB9KVxyXG5cclxuICAgIHJldHVyblxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJ3ZHkgcGFnZVwiPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGFnZS10aXRsZVwiPldoYXQgRG8gWW91IFRoaW5rPzwvZGl2PlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGFnZS1kZXNjcmlwdGlvblwiPlxyXG4gICAgICAgICAgICAgICAgV2UncmUgd29ya2luZyB0byBtYWtlIHRoZSBJREUncyBpbnRlcmZhY2UgbW9yZSBhbmQgbW9yZSB1c2VyLWZyaWVuZGx5IFxyXG4gICAgICAgICAgICAgICAgYW5kIHRvIHByb3ZpZGUgb3RoZXIgc29sdXRpb25zIHRoYXQgbWFrZSBsaWZlIGVhc2llciBmb3IgZGV2ZWxvcGVycyB3aXRoaW4gb3VyIGFwcGxpY2F0aW9uXHJcbiAgICAgICAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgICAgICAgJHtXRFlDYXJkc0NvbXBvbmVudChbXHJcbiAgICAgICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICAgICAgaWNvbjogV0RZRXh0SWNvbixcclxuICAgICAgICAgICAgICAgICAgICB0aXRsZTogXCJBIGxpZ2h0d2VpZ2h0IGV4dGVuc2lvbiBlbmdpbmVcIixcclxuICAgICAgICAgICAgICAgICAgICBkZXNjcmlwdGlvbjogXCJXYW50IHRvIGNyZWF0ZSB5b3VyIG93biBsYW5ndWFnZSBoaWdobGlnaHRpbmc/IFdhbnQgdG8gY3JlYXRlIHlvdXIgb3duIHRoZW1lPyBPciBtYXliZSBpbXByb3ZlIHRoZSBVST8gSSdtIHRyeWluZyB0byBkZXZlbG9wIGJldHRlciBmdW5jdGlvbmFsaXR5IGZvciBzaW1wbGUgZXh0ZW5zaW9ucywgd2hlcmUgbW9zdCBpc3N1ZXMgYXJlIHJlc29sdmVkIHRocm91Z2ggY29uZmlndXJhdGlvbiBhbmQgd2l0aCBhbG1vc3Qgbm8gY29kZVwiXHJcbiAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgIGljb246IFdEWU9wZW5Tb3VyY2VJY29uLFxyXG4gICAgICAgICAgICAgICAgICAgIHRpdGxlOiBcIk9wZW4gU291cmNlXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHByb2plY3QgaXMgY29tcGxldGVseSBvcGVuIHNvdXJjZSwgd2l0aCBubyBzdHJpbmdzIGF0dGFjaGVkIGFuZCBubyBoaWRkZW4gY2F0Y2hlcy4gWW91IGNhbiBkbyB3aGF0ZXZlciB5b3Ugd2FudCB3aXRoIHRoZSBwcm9qZWN0LCBhbmQgdGhhbmtzIHRvIHRoZSBvcGVuIGNvbW11bml0eSwgeW91IGNhbiBwcm9wb3NlIGFueSBpZGVhIGFuZCBzdWJtaXQgYW55IFBSXCJcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgXSl9XHJcbiAgICAgICAgPC9kaXY+XHJcbn0iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7OztFQU9pQkEsWUFBWTtJQUFBLE1BQUFBLFlBQUEsR0FBQUEsQ0FBQSxLQUFBQyxhQUFBO01BQUEsTUFBQUMsVUFBQTtNQUFBLE1BQUFDLFlBQUE7TUFBQSxNQUFBQyxZQUFBO01BQUEsSUFBQUMsV0FBQTtNQUFBLElBQUFDLFVBQUE7TUFBQSxJQUFBQyxRQUFBO01BQUEsSUFBQUMsUUFBQTtNQUFBLE1BQUFDLE1BQUEsR0FBQUMsR0FBQSxJQUFBSixVQUFBLEdBQUFLLE1BQUEsQ0FBQUMsZ0JBQUEsQ0FBQU4sVUFBQSxFQUFBSyxNQUFBLENBQUFFLHlCQUFBLENBQUFILEdBQUEsS0FBQVIsVUFBQSxDQUFBWSxNQUFBLENBQUFULFdBQUEsT0FBQVUsRUFBQSxJQUFBSixNQUFBLENBQUFDLGdCQUFBLENBQUFHLEVBQUEsRUFBQUosTUFBQSxDQUFBRSx5QkFBQSxDQUFBSCxHQUFBO01BQUEsTUFBQU0sT0FBQSxHQUFBQyxFQUFBLElBQUFYLFVBQUEsR0FBQVcsRUFBQSxDQUFBWCxVQUFBLElBQUFKLFVBQUEsQ0FBQWdCLElBQUEsQ0FBQUQsRUFBQTtNQUFBLE1BQUFFLFNBQUEsR0FBQUYsRUFBQSxJQUFBVixRQUFBLEdBQUFBLFFBQUEsQ0FBQWEsT0FBQSxDQUFBSCxFQUFBLElBQUFkLFlBQUEsQ0FBQWUsSUFBQSxDQUFBRCxFQUFBO01BQUEsTUFBQUksU0FBQSxHQUFBSixFQUFBLElBQUFWLFFBQUEsR0FBQUEsUUFBQSxDQUFBZSxPQUFBLENBQUFMLEVBQUEsSUFBQWIsWUFBQSxDQUFBYyxJQUFBLENBQUFELEVBQUE7TUFBQSxNQUFBTSxTQUFBLEdBQUFBLENBQUEsS0FBQWhCLFFBQUEsR0FBQUEsUUFBQSxDQUFBaUIsSUFBQSxLQUFBaEIsUUFBQTtNQUN6QlEsT0FBTyxDQUFFRCxFQUFFLElBQUs7UUFDWixJQUFJVSxZQUFZLENBQUM7VUFBRVYsRUFBRSxFQUFFQSxFQUFFO1VBQUVXLE1BQU0sRUFBRSxJQUFJO1VBQUVDLGlCQUFpQixFQUFFO1FBQUssQ0FBQyxDQUFDLENBQzlEQyxNQUFNLENBQUMsQ0FBQztNQUNqQixDQUFDLENBQUM7TUFBQSxNQUFBQyxNQUFBO1FBQUEsTUFBQUMsS0FBQSxHQUFBQyxRQUFBO1FBQUEsTUFBQUMsTUFBQSxHQUFBQyxTQUFBLENBQUFILEtBQUE7UUFBQUksVUFBQSxDQUFBRixNQUFBLFFBVVFHLGlCQUFpQixDQUFDLENBQ2hCO1VBQ0lDLElBQUksRUFBRUMsVUFBVTtVQUNoQkMsS0FBSyxFQUFFLGdDQUFnQztVQUN2Q0MsV0FBVyxFQUFFO1FBQ2pCLENBQUMsRUFDRDtVQUNJSCxJQUFJLEVBQUVJLGlCQUFpQjtVQUN2QkYsS0FBSyxFQUFFLGFBQWE7VUFDcEJDLFdBQVcsRUFBRTtRQUNqQixDQUFDLENBQ0osQ0FBQztRQUFBLE9BQUFULEtBQUE7TUFBQTtNQUFBVyxXQUFBLENBQUFaLE1BQUE7TUFBQXZCLFVBQUEsR0FBQXVCLE1BQUE7TUFBQSxXQUFBWixFQUFBLElBQUFmLFVBQUEsQ0FBQVksTUFBQSxLQUFBRyxFQUFBLENBQUFZLE1BQUE7TUFBQXRCLFFBQUEsR0FBQW1DLGFBQUEsQ0FBQWIsTUFBQSxFQUFBMUIsWUFBQSxFQUFBQyxZQUFBO01BQUEsSUFBQUksUUFBQSxFQUFBRCxRQUFBLENBQUFpQixJQUFBO01BQUEsT0FBQUssTUFBQTtJQUFBO0lBQUE3QixZQUFBLENBQUFDLGFBQUE7SUFBQUQsWUFBQSxDQUFBMkMsVUFBQSxHQUFBQyxNQUFBLENBQUFDLElBQUEsQ0FBQUMsR0FBQTtJQUFBLE9BQUE5QyxZQUFBO0VBQUE7QUFBQSxTQUFBK0MsT0FBQTtFQUFBQyxxQkFBQSxDQUFBRCxPQUFBO0FBQUEiLCJpZ25vcmVMaXN0IjpbXX0=