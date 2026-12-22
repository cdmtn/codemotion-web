import "../../external/defaults.js";
import { Icon } from "./icon-structure.js";
import { defineColor } from "./icon-helper.js";
const __tpl1__ = __template__([["svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24"
}, ["path", {
  d: "M0 0h11.377v11.372H0Zm12.623 0H24v11.372H12.623ZM0 12.623h11.377V24H0Zm12.623 0H24V24H12.623"
}]]]);
const _slimSpec0 = __type_spec__(__type_ref__("Icon", () => Icon));
export let WindowsIcon;
try {
  WindowsIcon = (() => {
    const WindowsIcon = (props = {}) => __component__(() => {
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
      __typed_parameter__(props, _slimSpec0, null, "props", false, "function \"WindowsIcon\": argument<0> \"props\" expected Icon, got ");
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
    WindowsIcon.__component__ = true;
    WindowsIcon.__module__ = import.meta.url;
    return WindowsIcon;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJXaW5kb3dzSWNvbiIsInByb3BzIiwiX19jb21wb25lbnRfXyIsIl9fbW91bnRzX18iLCJfX2Nvbm5lY3RzX18iLCJfX3VubW91bnRzX18iLCJfX2V4cG9zZWRfXyIsIl9fdGFyZ2V0X18iLCJfX2xpZmVfXyIsIl9fa2VwdF9fIiwiZXhwb3NlIiwiYXBpIiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydGllcyIsImdldE93blByb3BlcnR5RGVzY3JpcHRvcnMiLCJzcGxpY2UiLCJlbCIsIm9uTW91bnQiLCJmbiIsInB1c2giLCJvbkNvbm5lY3QiLCJjb25uZWN0Iiwib25Vbm1vdW50IiwidW5tb3VudCIsImtlZXBBbGl2ZSIsImtlZXAiLCJfX3R5cGVkX3BhcmFtZXRlcl9fIiwiX3NsaW1TcGVjMCIsIl9fZWxfXyIsIl9fcl9fIiwiX190cGwxX18iLCJfX24xX18iLCJfX2NoaWxkX18iLCJfX2F0dHJfXyIsIl9fc19fIiwic2l6ZSIsImRlZmluZUNvbG9yIiwiY29sb3IiLCJfX3VwZ3JhZGVfXyIsIl9fbGlmZWN5Y2xlX18iLCJfX21vZHVsZV9fIiwiaW1wb3J0IiwibWV0YSIsInVybCIsIl9fZXJyX18iLCJfX2hhbmRsZV9zeW5jX2Vycm9yX18iXSwic291cmNlcyI6WyJEOi9kZXYvY29kZW1vdGlvbi13ZWIvYXBwL2ljb25zL3dpbmRvd3Muc2xpbSJdLCJzb3VyY2VzQ29udGVudCI6WyJ1c2UgeyBJY29uIH0gZnJvbSBcIi4vaWNvbi1zdHJ1Y3R1cmVcIlxyXG51c2UgeyBkZWZpbmVDb2xvciB9IGZyb20gXCIuL2ljb24taGVscGVyXCJcclxuXHJcbmV4cG9ydCBjb21wb25lbnQgV2luZG93c0ljb24ocHJvcHM6IEljb24pIHtcclxuICAgIHJldHVybiBcclxuICAgICAgICA8c3ZnIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgd2lkdGg9XCIke3Byb3BzLnNpemV9XCIgaGVpZ2h0PVwiJHtwcm9wcy5zaXplfVwiPlxyXG4gICAgICAgICAgICA8cGF0aCBmaWxsPVwiJHtkZWZpbmVDb2xvcihwcm9wcy5jb2xvcil9XCIgZD1cIk0wIDBoMTEuMzc3djExLjM3MkgwWm0xMi42MjMgMEgyNHYxMS4zNzJIMTIuNjIzWk0wIDEyLjYyM2gxMS4zNzdWMjRIMFptMTIuNjIzIDBIMjRWMjRIMTIuNjIzXCIvPlxyXG4gICAgICAgIDwvc3ZnPlxyXG59Il0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7RUFHaUJBLFdBQVc7SUFBQSxNQUFBQSxXQUFBLEdBQUFBLENBQUFDLEtBQUEsVUFBQUMsYUFBQTtNQUFBLE1BQUFDLFVBQUE7TUFBQSxNQUFBQyxZQUFBO01BQUEsTUFBQUMsWUFBQTtNQUFBLElBQUFDLFdBQUE7TUFBQSxJQUFBQyxVQUFBO01BQUEsSUFBQUMsUUFBQTtNQUFBLElBQUFDLFFBQUE7TUFBQSxNQUFBQyxNQUFBLEdBQUFDLEdBQUEsSUFBQUosVUFBQSxHQUFBSyxNQUFBLENBQUFDLGdCQUFBLENBQUFOLFVBQUEsRUFBQUssTUFBQSxDQUFBRSx5QkFBQSxDQUFBSCxHQUFBLEtBQUFSLFVBQUEsQ0FBQVksTUFBQSxDQUFBVCxXQUFBLE9BQUFVLEVBQUEsSUFBQUosTUFBQSxDQUFBQyxnQkFBQSxDQUFBRyxFQUFBLEVBQUFKLE1BQUEsQ0FBQUUseUJBQUEsQ0FBQUgsR0FBQTtNQUFBLE1BQUFNLE9BQUEsR0FBQUMsRUFBQSxJQUFBWCxVQUFBLEdBQUFXLEVBQUEsQ0FBQVgsVUFBQSxJQUFBSixVQUFBLENBQUFnQixJQUFBLENBQUFELEVBQUE7TUFBQSxNQUFBRSxTQUFBLEdBQUFGLEVBQUEsSUFBQVYsUUFBQSxHQUFBQSxRQUFBLENBQUFhLE9BQUEsQ0FBQUgsRUFBQSxJQUFBZCxZQUFBLENBQUFlLElBQUEsQ0FBQUQsRUFBQTtNQUFBLE1BQUFJLFNBQUEsR0FBQUosRUFBQSxJQUFBVixRQUFBLEdBQUFBLFFBQUEsQ0FBQWUsT0FBQSxDQUFBTCxFQUFBLElBQUFiLFlBQUEsQ0FBQWMsSUFBQSxDQUFBRCxFQUFBO01BQUEsTUFBQU0sU0FBQSxHQUFBQSxDQUFBLEtBQUFoQixRQUFBLEdBQUFBLFFBQUEsQ0FBQWlCLElBQUEsS0FBQWhCLFFBQUE7TUFBQWlCLG1CQUFBLENBQUF6QixLQUFBLEVBQUEwQixVQUFBO01BQUEsTUFBQUMsTUFBQTtRQUFBLE1BQUFDLEtBQUEsR0FBQUMsUUFBQTtRQUFBLE1BQUFDLE1BQUEsR0FBQUMsU0FBQSxDQUFBSCxLQUFBO1FBQUFJLFFBQUEsQ0FBQUosS0FBQSxzQkFBQUssS0FBQSxDQUVpRGpDLEtBQUssQ0FBQ2tDLElBQUk7UUFBQUYsUUFBQSxDQUFBSixLQUFBLHVCQUFBSyxLQUFBLENBQWFqQyxLQUFLLENBQUNrQyxJQUFJO1FBQUFGLFFBQUEsQ0FBQUYsTUFBQSxxQkFBQUcsS0FBQSxDQUNwRkUsV0FBVyxDQUFDbkMsS0FBSyxDQUFDb0MsS0FBSyxDQUFDO1FBQUEsT0FBQVIsS0FBQTtNQUFBO01BQUFTLFdBQUEsQ0FBQVYsTUFBQTtNQUFBckIsVUFBQSxHQUFBcUIsTUFBQTtNQUFBLFdBQUFWLEVBQUEsSUFBQWYsVUFBQSxDQUFBWSxNQUFBLEtBQUFHLEVBQUEsQ0FBQVUsTUFBQTtNQUFBcEIsUUFBQSxHQUFBK0IsYUFBQSxDQUFBWCxNQUFBLEVBQUF4QixZQUFBLEVBQUFDLFlBQUE7TUFBQSxJQUFBSSxRQUFBLEVBQUFELFFBQUEsQ0FBQWlCLElBQUE7TUFBQSxPQUFBRyxNQUFBO0lBQUEsR0FBQTNCLEtBQUE7SUFBQUQsV0FBQSxDQUFBRSxhQUFBO0lBQUFGLFdBQUEsQ0FBQXdDLFVBQUEsR0FBQUMsTUFBQSxDQUFBQyxJQUFBLENBQUFDLEdBQUE7SUFBQSxPQUFBM0MsV0FBQTtFQUFBO0FBQUEsU0FBQTRDLE9BQUE7RUFBQUMscUJBQUEsQ0FBQUQsT0FBQTtBQUFBIiwiaWdub3JlTGlzdCI6W119