import "../../../../external/defaults.js";
import { AnimationSet } from "../../tools/animations/set.js";
const __tpl1__ = __template__([["div", {
  "class": "wdy-card"
}, "", ["div", {
  "class": "wdy-card__title"
}, ""], ["div", {
  "class": "wdy-card__description"
}, ""]]]);
const __tpl2__ = __template__([["div", {
  "class": "wdy-cards"
}, ""]]);
let _slimSpec0;
export let WDYCardStruct;
export let WDYCardsComponent;
try {
  WDYCardStruct = __def_struct__("WDYCardStruct", {
    "icon": "any",
    "title": "string",
    "description": "string"
  }, {
    "icon": __type_spec__(__type_ref__("any")),
    "title": __type_spec__(__type_ref__("string")),
    "description": __type_spec__(__type_ref__("string"))
  }, {});
  WDYCardsComponent = (() => {
    const WDYCardsComponent = (props = {}) => __component__(() => {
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
      __typed_parameter__(props, _slimSpec0 || (_slimSpec0 = __type_spec__(__type_ref__("WDYCardStruct[]", () => WDYCardStruct))), null, "props", false, "function \"WDYCardsComponent\": argument<0> \"props\" expected WDYCardStruct[], got ");
      onMount(el => {
        el.querySelectorAll(".wdy-card").forEach((e, index) => {
          const delay = index == 0 ? 0 : index * 200;
          new AnimationSet({
            waitForUserScroll: true,
            el: e,
            duration: 500,
            smooth: true,
            delay: delay
          }).fadeIn().slideIn();
        });
      });
      const __el__ = (() => {
        const __r__ = __tpl2__();
        const __n1__ = __child__(__r__, 0);
        __list__(__n1__, () => props, item => {
          const icon = __computed__(() => item.v.icon);
          const title = __computed__(() => item.v.title);
          const description = __computed__(() => item.v.description);
          return (() => {
            const __r__ = __tpl1__();
            const __n1__ = __child__(__r__, 0);
            const __n2__ = __next__(__n1__, 1);
            const __n3__ = __child__(__n2__, 0);
            const __n4__ = __next__(__n2__, 1);
            const __n5__ = __child__(__n4__, 0);
            __insert__(__n1__, () => icon.v({
              size: 150
            }));
            __insert__(__n3__, () => title.v);
            __insert__(__n5__, () => description.v);
            return __r__;
          })();
        });
        return __r__;
      })();
      __upgrade__(__el__);
      __target__ = __el__;
      for (const fn of __mounts__.splice(0)) fn(__el__);
      __life__ = __lifecycle__(__el__, __connects__, __unmounts__);
      if (__kept__) __life__.keep();
      return __el__;
    }, props);
    WDYCardsComponent.__component__ = true;
    WDYCardsComponent.__module__ = import.meta.url;
    return WDYCardsComponent;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJXRFlDYXJkU3RydWN0IiwiX19kZWZfc3RydWN0X18iLCJfX3R5cGVfc3BlY19fIiwiX190eXBlX3JlZl9fIiwiV0RZQ2FyZHNDb21wb25lbnQiLCJwcm9wcyIsIl9fY29tcG9uZW50X18iLCJfX21vdW50c19fIiwiX19jb25uZWN0c19fIiwiX191bm1vdW50c19fIiwiX19leHBvc2VkX18iLCJfX3RhcmdldF9fIiwiX19saWZlX18iLCJfX2tlcHRfXyIsImV4cG9zZSIsImFwaSIsIk9iamVjdCIsImRlZmluZVByb3BlcnRpZXMiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JzIiwic3BsaWNlIiwiZWwiLCJvbk1vdW50IiwiZm4iLCJwdXNoIiwib25Db25uZWN0IiwiY29ubmVjdCIsIm9uVW5tb3VudCIsInVubW91bnQiLCJrZWVwQWxpdmUiLCJrZWVwIiwiX190eXBlZF9wYXJhbWV0ZXJfXyIsIl9zbGltU3BlYzAiLCJxdWVyeVNlbGVjdG9yQWxsIiwiZm9yRWFjaCIsImUiLCJpbmRleCIsImRlbGF5IiwiQW5pbWF0aW9uU2V0Iiwid2FpdEZvclVzZXJTY3JvbGwiLCJkdXJhdGlvbiIsInNtb290aCIsImZhZGVJbiIsInNsaWRlSW4iLCJfX2VsX18iLCJfX3JfXyIsIl9fdHBsMl9fIiwiX19uMV9fIiwiX19jaGlsZF9fIiwiX19saXN0X18iLCJpdGVtIiwiaWNvbiIsIl9fY29tcHV0ZWRfXyIsInYiLCJ0aXRsZSIsImRlc2NyaXB0aW9uIiwiX190cGwxX18iLCJfX24yX18iLCJfX25leHRfXyIsIl9fbjNfXyIsIl9fbjRfXyIsIl9fbjVfXyIsIl9faW5zZXJ0X18iLCJzaXplIiwiX191cGdyYWRlX18iLCJfX2xpZmVjeWNsZV9fIiwiX19tb2R1bGVfXyIsImltcG9ydCIsIm1ldGEiLCJ1cmwiLCJfX2Vycl9fIiwiX19oYW5kbGVfc3luY19lcnJvcl9fIl0sInNvdXJjZXMiOlsiRDovZGV2L2NvZGVtb3Rpb24td2ViL2FwcC9wYWdlcy9jb21wb25lbnRzL3dkeS93ZHktY2FyZHMtY29tcG9uZW50LnNsaW0iXSwic291cmNlc0NvbnRlbnQiOlsidXNlIHsgQW5pbWF0aW9uU2V0IH0gZnJvbSBcIi4uLy4uL3Rvb2xzL2FuaW1hdGlvbnMvc2V0XCJcclxuXHJcbmV4cG9ydCBzdHJ1Y3QgV0RZQ2FyZFN0cnVjdCB7XHJcbiAgICBpY29uOiBhbnlcclxuICAgIHRpdGxlOiBzdHJpbmdcclxuICAgIGRlc2NyaXB0aW9uOiBzdHJpbmdcclxufVxyXG5cclxuZXhwb3J0IGNvbXBvbmVudCBXRFlDYXJkc0NvbXBvbmVudChwcm9wczogV0RZQ2FyZFN0cnVjdFtdKSB7XHJcbiAgICBvbk1vdW50KChlbCkgPT4ge1xyXG4gICAgICAgIGVsLnF1ZXJ5U2VsZWN0b3JBbGwoXCIud2R5LWNhcmRcIikuZm9yRWFjaCgoZSwgaW5kZXgpID0+IHtcclxuICAgICAgICAgICAgY29uc3QgZGVsYXkgPSBpbmRleCA9PSAwID8gMCA6IGluZGV4ICogMjAwXHJcblxyXG4gICAgICAgICAgICBuZXcgQW5pbWF0aW9uU2V0KHsgd2FpdEZvclVzZXJTY3JvbGw6IHRydWUsIGVsOiBlLCBkdXJhdGlvbjogNTAwLCBzbW9vdGg6IHRydWUsIGRlbGF5OiBkZWxheSB9KVxyXG4gICAgICAgICAgICAgICAgLmZhZGVJbigpXHJcbiAgICAgICAgICAgICAgICAuc2xpZGVJbigpXHJcbiAgICAgICAgfSlcclxuICAgIH0pXHJcbiAgICByZXR1cm5cclxuICAgICAgICA8ZGl2IGNsYXNzPVwid2R5LWNhcmRzXCI+XHJcbiAgICAgICAgICAgICR7cHJvcHMubWFwKGl0ZW0gPT4ge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgaWNvbiA9IGl0ZW0uaWNvblxyXG4gICAgICAgICAgICAgICAgY29uc3QgdGl0bGUgPSBpdGVtLnRpdGxlXHJcbiAgICAgICAgICAgICAgICBjb25zdCBkZXNjcmlwdGlvbiA9IGl0ZW0uZGVzY3JpcHRpb25cclxuXHJcbiAgICAgICAgICAgICAgICByZXR1cm5cclxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwid2R5LWNhcmRcIj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgJHtpY29uKHsgc2l6ZTogMTUwIH0pfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiJl9fdGl0bGVcIj4ke3RpdGxlfTwvZGl2PlxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiJl9fZGVzY3JpcHRpb25cIj4ke2Rlc2NyaXB0aW9ufTwvZGl2PlxyXG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICB9KX1cclxuICAgICAgICA8L2Rpdj5cclxufSJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztFQUVjQSxhQUFhLEdBQXBCQyxjQUFBO0lBQUE7SUFBQTtJQUFBO0VBQUE7SUFBQSxRQUFBQyxhQUFBLENBQUFDLFlBQUE7SUFBQSxTQUFBRCxhQUFBLENBQUFDLFlBQUE7SUFBQSxlQUFBRCxhQUFBLENBQUFDLFlBQUE7RUFBQSxLQUlQLENBQUM7RUFFZ0JDLGlCQUFpQjtJQUFBLE1BQUFBLGlCQUFBLEdBQUFBLENBQUFDLEtBQUEsVUFBQUMsYUFBQTtNQUFBLE1BQUFDLFVBQUE7TUFBQSxNQUFBQyxZQUFBO01BQUEsTUFBQUMsWUFBQTtNQUFBLElBQUFDLFdBQUE7TUFBQSxJQUFBQyxVQUFBO01BQUEsSUFBQUMsUUFBQTtNQUFBLElBQUFDLFFBQUE7TUFBQSxNQUFBQyxNQUFBLEdBQUFDLEdBQUEsSUFBQUosVUFBQSxHQUFBSyxNQUFBLENBQUFDLGdCQUFBLENBQUFOLFVBQUEsRUFBQUssTUFBQSxDQUFBRSx5QkFBQSxDQUFBSCxHQUFBLEtBQUFSLFVBQUEsQ0FBQVksTUFBQSxDQUFBVCxXQUFBLE9BQUFVLEVBQUEsSUFBQUosTUFBQSxDQUFBQyxnQkFBQSxDQUFBRyxFQUFBLEVBQUFKLE1BQUEsQ0FBQUUseUJBQUEsQ0FBQUgsR0FBQTtNQUFBLE1BQUFNLE9BQUEsR0FBQUMsRUFBQSxJQUFBWCxVQUFBLEdBQUFXLEVBQUEsQ0FBQVgsVUFBQSxJQUFBSixVQUFBLENBQUFnQixJQUFBLENBQUFELEVBQUE7TUFBQSxNQUFBRSxTQUFBLEdBQUFGLEVBQUEsSUFBQVYsUUFBQSxHQUFBQSxRQUFBLENBQUFhLE9BQUEsQ0FBQUgsRUFBQSxJQUFBZCxZQUFBLENBQUFlLElBQUEsQ0FBQUQsRUFBQTtNQUFBLE1BQUFJLFNBQUEsR0FBQUosRUFBQSxJQUFBVixRQUFBLEdBQUFBLFFBQUEsQ0FBQWUsT0FBQSxDQUFBTCxFQUFBLElBQUFiLFlBQUEsQ0FBQWMsSUFBQSxDQUFBRCxFQUFBO01BQUEsTUFBQU0sU0FBQSxHQUFBQSxDQUFBLEtBQUFoQixRQUFBLEdBQUFBLFFBQUEsQ0FBQWlCLElBQUEsS0FBQWhCLFFBQUE7TUFBQWlCLG1CQUFBLENBQUF6QixLQUFBLEVBQUEwQixVQUFBLEtBQUFBLFVBQUEsR0FBQTdCLGFBQUEsQ0FBQUMsWUFBQSwwQkFBQUgsYUFBQTtNQUM5QnFCLE9BQU8sQ0FBRUQsRUFBRSxJQUFLO1FBQ1pBLEVBQUUsQ0FBQ1ksZ0JBQWdCLENBQUMsV0FBVyxDQUFDLENBQUNDLE9BQU8sQ0FBQyxDQUFDQyxDQUFDLEVBQUVDLEtBQUssS0FBSztVQUNuRCxNQUFNQyxLQUFLLEdBQUdELEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxHQUFHQSxLQUFLLEdBQUcsR0FBRztVQUUxQyxJQUFJRSxZQUFZLENBQUM7WUFBRUMsaUJBQWlCLEVBQUUsSUFBSTtZQUFFbEIsRUFBRSxFQUFFYyxDQUFDO1lBQUVLLFFBQVEsRUFBRSxHQUFHO1lBQUVDLE1BQU0sRUFBRSxJQUFJO1lBQUVKLEtBQUssRUFBRUE7VUFBTSxDQUFDLENBQUMsQ0FDMUZLLE1BQU0sQ0FBQyxDQUFDLENBQ1JDLE9BQU8sQ0FBQyxDQUFDO1FBQ2xCLENBQUMsQ0FBQztNQUNOLENBQUMsQ0FBQztNQUFBLE1BQUFDLE1BQUE7UUFBQSxNQUFBQyxLQUFBLEdBQUFDLFFBQUE7UUFBQSxNQUFBQyxNQUFBLEdBQUFDLFNBQUEsQ0FBQUgsS0FBQTtRQUFBSSxRQUFBLENBQUFGLE1BQUEsUUFHUXpDLEtBQUssRUFBSzRDLElBQUksSUFBSTtVQUNoQixNQUFNQyxJQUFJLEdBQUFDLFlBQUEsT0FBR0YsSUFBQSxDQUFBRyxDQUFBLENBQUtGLElBQUk7VUFDdEIsTUFBTUcsS0FBSyxHQUFBRixZQUFBLE9BQUdGLElBQUEsQ0FBQUcsQ0FBQSxDQUFLQyxLQUFLO1VBQ3hCLE1BQU1DLFdBQVcsR0FBQUgsWUFBQSxPQUFHRixJQUFBLENBQUFHLENBQUEsQ0FBS0UsV0FBVztVQUVwQztZQUFBLE1BQUFWLEtBQUEsR0FBQVcsUUFBQTtZQUFBLE1BQUFULE1BQUEsR0FBQUMsU0FBQSxDQUFBSCxLQUFBO1lBQUEsTUFBQVksTUFBQSxHQUFBQyxRQUFBLENBQUFYLE1BQUE7WUFBQSxNQUFBWSxNQUFBLEdBQUFYLFNBQUEsQ0FBQVMsTUFBQTtZQUFBLE1BQUFHLE1BQUEsR0FBQUYsUUFBQSxDQUFBRCxNQUFBO1lBQUEsTUFBQUksTUFBQSxHQUFBYixTQUFBLENBQUFZLE1BQUE7WUFBQUUsVUFBQSxDQUFBZixNQUFBLFFBRVVJLElBQUEsQ0FBQUUsQ0FBQSxDQUFLO2NBQUVVLElBQUksRUFBRTtZQUFJLENBQUMsQ0FBQztZQUFBRCxVQUFBLENBQUFILE1BQUEsUUFBQUwsS0FBQSxDQUFBRCxDQUFBO1lBQUFTLFVBQUEsQ0FBQUQsTUFBQSxRQUFBTixXQUFBLENBQUFGLENBQUE7WUFBQSxPQUFBUixLQUFBO1VBQUE7UUFJakMsQ0FBQztRQUFBLE9BQUFBLEtBQUE7TUFBQTtNQUFBbUIsV0FBQSxDQUFBcEIsTUFBQTtNQUFBaEMsVUFBQSxHQUFBZ0MsTUFBQTtNQUFBLFdBQUFyQixFQUFBLElBQUFmLFVBQUEsQ0FBQVksTUFBQSxLQUFBRyxFQUFBLENBQUFxQixNQUFBO01BQUEvQixRQUFBLEdBQUFvRCxhQUFBLENBQUFyQixNQUFBLEVBQUFuQyxZQUFBLEVBQUFDLFlBQUE7TUFBQSxJQUFBSSxRQUFBLEVBQUFELFFBQUEsQ0FBQWlCLElBQUE7TUFBQSxPQUFBYyxNQUFBO0lBQUEsR0FBQXRDLEtBQUE7SUFBQUQsaUJBQUEsQ0FBQUUsYUFBQTtJQUFBRixpQkFBQSxDQUFBNkQsVUFBQSxHQUFBQyxNQUFBLENBQUFDLElBQUEsQ0FBQUMsR0FBQTtJQUFBLE9BQUFoRSxpQkFBQTtFQUFBO0FBQUEsU0FBQWlFLE9BQUE7RUFBQUMscUJBQUEsQ0FBQUQsT0FBQTtBQUFBIiwiaWdub3JlTGlzdCI6W119