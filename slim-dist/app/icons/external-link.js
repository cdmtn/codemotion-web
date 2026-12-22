import "../../external/defaults.js";
import { Icon } from "./icon-structure.js";
import { defineColor } from "./icon-helper.js";
const __tpl1__ = __template__([["svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 64 64"
}, ["path", {
  d: "M40 10a2 2 0 0 0 0 4h7.172L30.586 30.586a2 2 0 1 0 2.828 2.828L50 16.828V24a2 2 0 0 0 4 0V12a2 2 0 0 0-2-2zm-22 2c-3.309 0-6 2.691-6 6v28c0 3.309 2.691 6 6 6h28c3.309 0 6-2.691 6-6V34a2 2 0 0 0-4 0v12c0 1.103-.897 2-2 2H18c-1.103 0-2-.897-2-2V18c0-1.103.897-2 2-2h12a2 2 0 0 0 0-4z"
}]]]);
const _slimSpec0 = __type_spec__(__type_ref__("Icon", () => Icon));
export let ExternalLinkIcon;
try {
  ExternalLinkIcon = (() => {
    const ExternalLinkIcon = (props = {}) => __component__(() => {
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
      __typed_parameter__(props, _slimSpec0, null, "props", false, "function \"ExternalLinkIcon\": argument<0> \"props\" expected Icon, got ");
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
    ExternalLinkIcon.__component__ = true;
    ExternalLinkIcon.__module__ = import.meta.url;
    return ExternalLinkIcon;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJFeHRlcm5hbExpbmtJY29uIiwicHJvcHMiLCJfX2NvbXBvbmVudF9fIiwiX19tb3VudHNfXyIsIl9fY29ubmVjdHNfXyIsIl9fdW5tb3VudHNfXyIsIl9fZXhwb3NlZF9fIiwiX190YXJnZXRfXyIsIl9fbGlmZV9fIiwiX19rZXB0X18iLCJleHBvc2UiLCJhcGkiLCJPYmplY3QiLCJkZWZpbmVQcm9wZXJ0aWVzIiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9ycyIsInNwbGljZSIsImVsIiwib25Nb3VudCIsImZuIiwicHVzaCIsIm9uQ29ubmVjdCIsImNvbm5lY3QiLCJvblVubW91bnQiLCJ1bm1vdW50Iiwia2VlcEFsaXZlIiwia2VlcCIsIl9fdHlwZWRfcGFyYW1ldGVyX18iLCJfc2xpbVNwZWMwIiwiX19lbF9fIiwiX19yX18iLCJfX3RwbDFfXyIsIl9fbjFfXyIsIl9fY2hpbGRfXyIsIl9fYXR0cl9fIiwiX19zX18iLCJzaXplIiwiZGVmaW5lQ29sb3IiLCJjb2xvciIsIl9fdXBncmFkZV9fIiwiX19saWZlY3ljbGVfXyIsIl9fbW9kdWxlX18iLCJpbXBvcnQiLCJtZXRhIiwidXJsIiwiX19lcnJfXyIsIl9faGFuZGxlX3N5bmNfZXJyb3JfXyJdLCJzb3VyY2VzIjpbIkQ6L2Rldi9jb2RlbW90aW9uLXdlYi9hcHAvaWNvbnMvZXh0ZXJuYWwtbGluay5zbGltIl0sInNvdXJjZXNDb250ZW50IjpbInVzZSB7IEljb24gfSBmcm9tIFwiLi9pY29uLXN0cnVjdHVyZVwiXHJcbnVzZSB7IGRlZmluZUNvbG9yIH0gZnJvbSBcIi4vaWNvbi1oZWxwZXJcIlxyXG5cclxuZXhwb3J0IGNvbXBvbmVudCBFeHRlcm5hbExpbmtJY29uKHByb3BzOiBJY29uKSB7XHJcbiAgICByZXR1cm5cclxuICAgICAgICA8c3ZnIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiB2aWV3Qm94PVwiMCAwIDY0IDY0XCIgd2lkdGg9XCIke3Byb3BzLnNpemV9XCIgaGVpZ2h0PVwiJHtwcm9wcy5zaXplfVwiPlxyXG4gICAgICAgICAgICA8cGF0aCBkPVwiTTQwIDEwYTIgMiAwIDAgMCAwIDRoNy4xNzJMMzAuNTg2IDMwLjU4NmEyIDIgMCAxIDAgMi44MjggMi44MjhMNTAgMTYuODI4VjI0YTIgMiAwIDAgMCA0IDBWMTJhMiAyIDAgMCAwLTItMnptLTIyIDJjLTMuMzA5IDAtNiAyLjY5MS02IDZ2MjhjMCAzLjMwOSAyLjY5MSA2IDYgNmgyOGMzLjMwOSAwIDYtMi42OTEgNi02VjM0YTIgMiAwIDAgMC00IDB2MTJjMCAxLjEwMy0uODk3IDItMiAySDE4Yy0xLjEwMyAwLTItLjg5Ny0yLTJWMThjMC0xLjEwMy44OTctMiAyLTJoMTJhMiAyIDAgMCAwIDAtNHpcIiBmaWxsPVwiJHtkZWZpbmVDb2xvcihwcm9wcy5jb2xvcil9XCIvPlxyXG4gICAgICAgIDwvc3ZnPlxyXG59Il0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7RUFHaUJBLGdCQUFnQjtJQUFBLE1BQUFBLGdCQUFBLEdBQUFBLENBQUFDLEtBQUEsVUFBQUMsYUFBQTtNQUFBLE1BQUFDLFVBQUE7TUFBQSxNQUFBQyxZQUFBO01BQUEsTUFBQUMsWUFBQTtNQUFBLElBQUFDLFdBQUE7TUFBQSxJQUFBQyxVQUFBO01BQUEsSUFBQUMsUUFBQTtNQUFBLElBQUFDLFFBQUE7TUFBQSxNQUFBQyxNQUFBLEdBQUFDLEdBQUEsSUFBQUosVUFBQSxHQUFBSyxNQUFBLENBQUFDLGdCQUFBLENBQUFOLFVBQUEsRUFBQUssTUFBQSxDQUFBRSx5QkFBQSxDQUFBSCxHQUFBLEtBQUFSLFVBQUEsQ0FBQVksTUFBQSxDQUFBVCxXQUFBLE9BQUFVLEVBQUEsSUFBQUosTUFBQSxDQUFBQyxnQkFBQSxDQUFBRyxFQUFBLEVBQUFKLE1BQUEsQ0FBQUUseUJBQUEsQ0FBQUgsR0FBQTtNQUFBLE1BQUFNLE9BQUEsR0FBQUMsRUFBQSxJQUFBWCxVQUFBLEdBQUFXLEVBQUEsQ0FBQVgsVUFBQSxJQUFBSixVQUFBLENBQUFnQixJQUFBLENBQUFELEVBQUE7TUFBQSxNQUFBRSxTQUFBLEdBQUFGLEVBQUEsSUFBQVYsUUFBQSxHQUFBQSxRQUFBLENBQUFhLE9BQUEsQ0FBQUgsRUFBQSxJQUFBZCxZQUFBLENBQUFlLElBQUEsQ0FBQUQsRUFBQTtNQUFBLE1BQUFJLFNBQUEsR0FBQUosRUFBQSxJQUFBVixRQUFBLEdBQUFBLFFBQUEsQ0FBQWUsT0FBQSxDQUFBTCxFQUFBLElBQUFiLFlBQUEsQ0FBQWMsSUFBQSxDQUFBRCxFQUFBO01BQUEsTUFBQU0sU0FBQSxHQUFBQSxDQUFBLEtBQUFoQixRQUFBLEdBQUFBLFFBQUEsQ0FBQWlCLElBQUEsS0FBQWhCLFFBQUE7TUFBQWlCLG1CQUFBLENBQUF6QixLQUFBLEVBQUEwQixVQUFBO01BQUEsTUFBQUMsTUFBQTtRQUFBLE1BQUFDLEtBQUEsR0FBQUMsUUFBQTtRQUFBLE1BQUFDLE1BQUEsR0FBQUMsU0FBQSxDQUFBSCxLQUFBO1FBQUFJLFFBQUEsQ0FBQUosS0FBQSxzQkFBQUssS0FBQSxDQUU0Q2pDLEtBQUssQ0FBQ2tDLElBQUk7UUFBQUYsUUFBQSxDQUFBSixLQUFBLHVCQUFBSyxLQUFBLENBQWFqQyxLQUFLLENBQUNrQyxJQUFJO1FBQUFGLFFBQUEsQ0FBQUYsTUFBQSxxQkFBQUcsS0FBQSxDQUMwTUUsV0FBVyxDQUFDbkMsS0FBSyxDQUFDb0MsS0FBSyxDQUFDO1FBQUEsT0FBQVIsS0FBQTtNQUFBO01BQUFTLFdBQUEsQ0FBQVYsTUFBQTtNQUFBckIsVUFBQSxHQUFBcUIsTUFBQTtNQUFBLFdBQUFWLEVBQUEsSUFBQWYsVUFBQSxDQUFBWSxNQUFBLEtBQUFHLEVBQUEsQ0FBQVUsTUFBQTtNQUFBcEIsUUFBQSxHQUFBK0IsYUFBQSxDQUFBWCxNQUFBLEVBQUF4QixZQUFBLEVBQUFDLFlBQUE7TUFBQSxJQUFBSSxRQUFBLEVBQUFELFFBQUEsQ0FBQWlCLElBQUE7TUFBQSxPQUFBRyxNQUFBO0lBQUEsR0FBQTNCLEtBQUE7SUFBQUQsZ0JBQUEsQ0FBQUUsYUFBQTtJQUFBRixnQkFBQSxDQUFBd0MsVUFBQSxHQUFBQyxNQUFBLENBQUFDLElBQUEsQ0FBQUMsR0FBQTtJQUFBLE9BQUEzQyxnQkFBQTtFQUFBO0FBQUEsU0FBQTRDLE9BQUE7RUFBQUMscUJBQUEsQ0FBQUQsT0FBQTtBQUFBIiwiaWdub3JlTGlzdCI6W119