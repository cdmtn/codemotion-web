import "../../external/defaults.js";
import { Icon } from "./icon-structure.js";
import { defineColor } from "./icon-helper.js";
const __tpl1__ = __template__([["svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24"
}, ["path", {
  d: "M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11"
}]]]);
const _slimSpec0 = __type_spec__(__type_ref__("Icon", () => Icon));
export let AppleIcon;
try {
  AppleIcon = (() => {
    const AppleIcon = (props = {}) => __component__(() => {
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
      __typed_parameter__(props, _slimSpec0, null, "props", false, "function \"AppleIcon\": argument<0> \"props\" expected Icon, got ");
      const __el__ = (() => {
        const __r__ = __tpl1__();
        const __n1__ = __child__(__r__, 0);
        __attr__(__r__, "width", () => "" + __s__(props.size));
        __attr__(__r__, "height", () => "" + __s__(props.size));
        __attr__(__n1__, "fill", () => "" + __s__(defineColor(props.color)));
        return __r__;
      })();
      __upgrade__(__el__);
      __target__ = __el__;
      for (const fn of __mounts__.splice(0)) fn(__el__);
      __life__ = __lifecycle__(__el__, __connects__, __unmounts__);
      if (__kept__) __life__.keep();
      return __el__;
    }, props);
    AppleIcon.__component__ = true;
    AppleIcon.__module__ = import.meta.url;
    return AppleIcon;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJBcHBsZUljb24iLCJwcm9wcyIsIl9fY29tcG9uZW50X18iLCJfX21vdW50c19fIiwiX19jb25uZWN0c19fIiwiX191bm1vdW50c19fIiwiX19leHBvc2VkX18iLCJfX3RhcmdldF9fIiwiX19saWZlX18iLCJfX2tlcHRfXyIsImV4cG9zZSIsImFwaSIsIk9iamVjdCIsImRlZmluZVByb3BlcnRpZXMiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JzIiwic3BsaWNlIiwiZWwiLCJvbk1vdW50IiwiZm4iLCJwdXNoIiwib25Db25uZWN0IiwiY29ubmVjdCIsIm9uVW5tb3VudCIsInVubW91bnQiLCJrZWVwQWxpdmUiLCJrZWVwIiwiX190eXBlZF9wYXJhbWV0ZXJfXyIsIl9zbGltU3BlYzAiLCJfX2VsX18iLCJfX3JfXyIsIl9fdHBsMV9fIiwiX19uMV9fIiwiX19jaGlsZF9fIiwiX19hdHRyX18iLCJfX3NfXyIsInNpemUiLCJkZWZpbmVDb2xvciIsImNvbG9yIiwiX191cGdyYWRlX18iLCJfX2xpZmVjeWNsZV9fIiwiX19tb2R1bGVfXyIsImltcG9ydCIsIm1ldGEiLCJ1cmwiLCJfX2Vycl9fIiwiX19oYW5kbGVfc3luY19lcnJvcl9fIl0sInNvdXJjZXMiOlsiRDovZGV2L2NvZGVtb3Rpb24td2ViL2FwcC9pY29ucy9hcHBsZS5zbGltIl0sInNvdXJjZXNDb250ZW50IjpbInVzZSB7IEljb24gfSBmcm9tIFwiLi9pY29uLXN0cnVjdHVyZVwiXHJcbnVzZSB7IGRlZmluZUNvbG9yIH0gZnJvbSBcIi4vaWNvbi1oZWxwZXJcIlxyXG5cclxuZXhwb3J0IGNvbXBvbmVudCBBcHBsZUljb24ocHJvcHM6IEljb24pIHtcclxuICAgIHJldHVybiBcclxuICAgICAgICA8c3ZnIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgd2lkdGg9XCIke3Byb3BzLnNpemV9XCIgaGVpZ2h0PVwiJHtwcm9wcy5zaXplfVwiPlxyXG4gICAgICAgICAgICA8cGF0aCBmaWxsPVwiJHtkZWZpbmVDb2xvcihwcm9wcy5jb2xvcil9XCIgZD1cIk0xOC43MSAxOS41Yy0uODMgMS4yNC0xLjcxIDIuNDUtMy4wNSAyLjQ3LTEuMzQuMDMtMS43Ny0uNzktMy4yOS0uNzktMS41MyAwLTIgLjc3LTMuMjcuODItMS4zMS4wNS0yLjMtMS4zMi0zLjE0LTIuNTNDNC4yNSAxNyAyLjk0IDEyLjQ1IDQuNyA5LjM5Yy44Ny0xLjUyIDIuNDMtMi40OCA0LjEyLTIuNTEgMS4yOC0uMDIgMi41Ljg3IDMuMjkuODcuNzggMCAyLjI2LTEuMDcgMy44MS0uOTEuNjUuMDMgMi40Ny4yNiAzLjY0IDEuOTgtLjA5LjA2LTIuMTcgMS4yOC0yLjE1IDMuODEuMDMgMy4wMiAyLjY1IDQuMDMgMi42OCA0LjA0LS4wMy4wNy0uNDIgMS40NC0xLjM4IDIuODNNMTMgMy41Yy43My0uODMgMS45NC0xLjQ2IDIuOTQtMS41LjEzIDEuMTctLjM0IDIuMzUtMS4wNCAzLjE5LS42OS44NS0xLjgzIDEuNTEtMi45NSAxLjQyLS4xNS0xLjE1LjQxLTIuMzUgMS4wNS0zLjExXCIvPlxyXG4gICAgICAgIDwvc3ZnPlxyXG59Il0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7RUFHaUJBLFNBQVM7SUFBQSxNQUFBQSxTQUFBLEdBQUFBLENBQUFDLEtBQUEsVUFBQUMsYUFBQTtNQUFBLE1BQUFDLFVBQUE7TUFBQSxNQUFBQyxZQUFBO01BQUEsTUFBQUMsWUFBQTtNQUFBLElBQUFDLFdBQUE7TUFBQSxJQUFBQyxVQUFBO01BQUEsSUFBQUMsUUFBQTtNQUFBLElBQUFDLFFBQUE7TUFBQSxNQUFBQyxNQUFBLEdBQUFDLEdBQUEsSUFBQUosVUFBQSxHQUFBSyxNQUFBLENBQUFDLGdCQUFBLENBQUFOLFVBQUEsRUFBQUssTUFBQSxDQUFBRSx5QkFBQSxDQUFBSCxHQUFBLEtBQUFSLFVBQUEsQ0FBQVksTUFBQSxDQUFBVCxXQUFBLE9BQUFVLEVBQUEsSUFBQUosTUFBQSxDQUFBQyxnQkFBQSxDQUFBRyxFQUFBLEVBQUFKLE1BQUEsQ0FBQUUseUJBQUEsQ0FBQUgsR0FBQTtNQUFBLE1BQUFNLE9BQUEsR0FBQUMsRUFBQSxJQUFBWCxVQUFBLEdBQUFXLEVBQUEsQ0FBQVgsVUFBQSxJQUFBSixVQUFBLENBQUFnQixJQUFBLENBQUFELEVBQUE7TUFBQSxNQUFBRSxTQUFBLEdBQUFGLEVBQUEsSUFBQVYsUUFBQSxHQUFBQSxRQUFBLENBQUFhLE9BQUEsQ0FBQUgsRUFBQSxJQUFBZCxZQUFBLENBQUFlLElBQUEsQ0FBQUQsRUFBQTtNQUFBLE1BQUFJLFNBQUEsR0FBQUosRUFBQSxJQUFBVixRQUFBLEdBQUFBLFFBQUEsQ0FBQWUsT0FBQSxDQUFBTCxFQUFBLElBQUFiLFlBQUEsQ0FBQWMsSUFBQSxDQUFBRCxFQUFBO01BQUEsTUFBQU0sU0FBQSxHQUFBQSxDQUFBLEtBQUFoQixRQUFBLEdBQUFBLFFBQUEsQ0FBQWlCLElBQUEsS0FBQWhCLFFBQUE7TUFBQWlCLG1CQUFBLENBQUF6QixLQUFBLEVBQUEwQixVQUFBO01BQUEsTUFBQUMsTUFBQTtRQUFBLE1BQUFDLEtBQUEsR0FBQUMsUUFBQTtRQUFBLE1BQUFDLE1BQUEsR0FBQUMsU0FBQSxDQUFBSCxLQUFBO1FBQUFJLFFBQUEsQ0FBQUosS0FBQSxzQkFBQUssS0FBQSxDQUVtRGpDLEtBQUssQ0FBQ2tDLElBQUk7UUFBQUYsUUFBQSxDQUFBSixLQUFBLHVCQUFBSyxLQUFBLENBQWFqQyxLQUFLLENBQUNrQyxJQUFJO1FBQUFGLFFBQUEsQ0FBQUYsTUFBQSxxQkFBQUcsS0FBQSxDQUNwRkUsV0FBVyxDQUFDbkMsS0FBSyxDQUFDb0MsS0FBSyxDQUFDO1FBQUEsT0FBQVIsS0FBQTtNQUFBO01BQUFTLFdBQUEsQ0FBQVYsTUFBQTtNQUFBckIsVUFBQSxHQUFBcUIsTUFBQTtNQUFBLFdBQUFWLEVBQUEsSUFBQWYsVUFBQSxDQUFBWSxNQUFBLEtBQUFHLEVBQUEsQ0FBQVUsTUFBQTtNQUFBcEIsUUFBQSxHQUFBK0IsYUFBQSxDQUFBWCxNQUFBLEVBQUF4QixZQUFBLEVBQUFDLFlBQUE7TUFBQSxJQUFBSSxRQUFBLEVBQUFELFFBQUEsQ0FBQWlCLElBQUE7TUFBQSxPQUFBRyxNQUFBO0lBQUEsR0FBQTNCLEtBQUE7SUFBQUQsU0FBQSxDQUFBRSxhQUFBO0lBQUFGLFNBQUEsQ0FBQXdDLFVBQUEsR0FBQUMsTUFBQSxDQUFBQyxJQUFBLENBQUFDLEdBQUE7SUFBQSxPQUFBM0MsU0FBQTtFQUFBO0FBQUEsU0FBQTRDLE9BQUE7RUFBQUMscUJBQUEsQ0FBQUQsT0FBQTtBQUFBIiwiaWdub3JlTGlzdCI6W119