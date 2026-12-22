import "../../external/defaults.js";
import { Icon } from "./icon-structure.js";
import { defineColor } from "./icon-helper.js";
const __tpl1__ = __template__([["svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24"
}, ["path", {
  d: "M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2"
}]]]);
const _slimSpec0 = __type_spec__(__type_ref__("Icon", () => Icon));
export let GithubIcon;
try {
  GithubIcon = (() => {
    const GithubIcon = (props = {}) => __component__(() => {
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
      __typed_parameter__(props, _slimSpec0, null, "props", false, "function \"GithubIcon\": argument<0> \"props\" expected Icon, got ");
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
    GithubIcon.__component__ = true;
    GithubIcon.__module__ = import.meta.url;
    return GithubIcon;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJHaXRodWJJY29uIiwicHJvcHMiLCJfX2NvbXBvbmVudF9fIiwiX19tb3VudHNfXyIsIl9fY29ubmVjdHNfXyIsIl9fdW5tb3VudHNfXyIsIl9fZXhwb3NlZF9fIiwiX190YXJnZXRfXyIsIl9fbGlmZV9fIiwiX19rZXB0X18iLCJleHBvc2UiLCJhcGkiLCJPYmplY3QiLCJkZWZpbmVQcm9wZXJ0aWVzIiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9ycyIsInNwbGljZSIsImVsIiwib25Nb3VudCIsImZuIiwicHVzaCIsIm9uQ29ubmVjdCIsImNvbm5lY3QiLCJvblVubW91bnQiLCJ1bm1vdW50Iiwia2VlcEFsaXZlIiwia2VlcCIsIl9fdHlwZWRfcGFyYW1ldGVyX18iLCJfc2xpbVNwZWMwIiwiX19lbF9fIiwiX19yX18iLCJfX3RwbDFfXyIsIl9fbjFfXyIsIl9fY2hpbGRfXyIsIl9fYXR0cl9fIiwiX19zX18iLCJzaXplIiwiZGVmaW5lQ29sb3IiLCJjb2xvciIsIl9fdXBncmFkZV9fIiwiX19saWZlY3ljbGVfXyIsIl9fbW9kdWxlX18iLCJpbXBvcnQiLCJtZXRhIiwidXJsIiwiX19lcnJfXyIsIl9faGFuZGxlX3N5bmNfZXJyb3JfXyJdLCJzb3VyY2VzIjpbIkQ6L2Rldi9jb2RlbW90aW9uLXdlYi9hcHAvaWNvbnMvZ2l0aHViLnNsaW0iXSwic291cmNlc0NvbnRlbnQiOlsidXNlIHsgSWNvbiB9IGZyb20gXCIuL2ljb24tc3RydWN0dXJlXCJcclxudXNlIHsgZGVmaW5lQ29sb3IgfSBmcm9tIFwiLi9pY29uLWhlbHBlclwiXHJcblxyXG5leHBvcnQgY29tcG9uZW50IEdpdGh1Ykljb24ocHJvcHM6IEljb24pIHtcclxuICAgIHJldHVyblxyXG4gICAgICAgIDxzdmcgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiB3aWR0aD1cIiR7cHJvcHMuc2l6ZX1cIiBoZWlnaHQ9XCIke3Byb3BzLnNpemV9XCI+XHJcbiAgICAgICAgICAgIDxwYXRoIGZpbGw9XCIke2RlZmluZUNvbG9yKHByb3BzLmNvbG9yKX1cIiBkPVwiTTEyIDJBMTAgMTAgMCAwIDAgMiAxMmMwIDQuNDIgMi44NyA4LjE3IDYuODQgOS41LjUuMDguNjYtLjIzLjY2LS41di0xLjY5Yy0yLjc3LjYtMy4zNi0xLjM0LTMuMzYtMS4zNC0uNDYtMS4xNi0xLjExLTEuNDctMS4xMS0xLjQ3LS45MS0uNjIuMDctLjYuMDctLjYgMSAuMDcgMS41MyAxLjAzIDEuNTMgMS4wMy44NyAxLjUyIDIuMzQgMS4wNyAyLjkxLjgzLjA5LS42NS4zNS0xLjA5LjYzLTEuMzQtMi4yMi0uMjUtNC41NS0xLjExLTQuNTUtNC45MiAwLTEuMTEuMzgtMiAxLjAzLTIuNzEtLjEtLjI1LS40NS0xLjI5LjEtMi42NCAwIDAgLjg0LS4yNyAyLjc1IDEuMDIuNzktLjIyIDEuNjUtLjMzIDIuNS0uMzNzMS43MS4xMSAyLjUuMzNjMS45MS0xLjI5IDIuNzUtMS4wMiAyLjc1LTEuMDIuNTUgMS4zNS4yIDIuMzkuMSAyLjY0LjY1LjcxIDEuMDMgMS42IDEuMDMgMi43MSAwIDMuODItMi4zNCA0LjY2LTQuNTcgNC45MS4zNi4zMS42OS45Mi42OSAxLjg1VjIxYzAgLjI3LjE2LjU5LjY3LjVDMTkuMTQgMjAuMTYgMjIgMTYuNDIgMjIgMTJBMTAgMTAgMCAwIDAgMTIgMlwiLz5cclxuICAgICAgICA8L3N2Zz5cclxufSJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7O0VBR2lCQSxVQUFVO0lBQUEsTUFBQUEsVUFBQSxHQUFBQSxDQUFBQyxLQUFBLFVBQUFDLGFBQUE7TUFBQSxNQUFBQyxVQUFBO01BQUEsTUFBQUMsWUFBQTtNQUFBLE1BQUFDLFlBQUE7TUFBQSxJQUFBQyxXQUFBO01BQUEsSUFBQUMsVUFBQTtNQUFBLElBQUFDLFFBQUE7TUFBQSxJQUFBQyxRQUFBO01BQUEsTUFBQUMsTUFBQSxHQUFBQyxHQUFBLElBQUFKLFVBQUEsR0FBQUssTUFBQSxDQUFBQyxnQkFBQSxDQUFBTixVQUFBLEVBQUFLLE1BQUEsQ0FBQUUseUJBQUEsQ0FBQUgsR0FBQSxLQUFBUixVQUFBLENBQUFZLE1BQUEsQ0FBQVQsV0FBQSxPQUFBVSxFQUFBLElBQUFKLE1BQUEsQ0FBQUMsZ0JBQUEsQ0FBQUcsRUFBQSxFQUFBSixNQUFBLENBQUFFLHlCQUFBLENBQUFILEdBQUE7TUFBQSxNQUFBTSxPQUFBLEdBQUFDLEVBQUEsSUFBQVgsVUFBQSxHQUFBVyxFQUFBLENBQUFYLFVBQUEsSUFBQUosVUFBQSxDQUFBZ0IsSUFBQSxDQUFBRCxFQUFBO01BQUEsTUFBQUUsU0FBQSxHQUFBRixFQUFBLElBQUFWLFFBQUEsR0FBQUEsUUFBQSxDQUFBYSxPQUFBLENBQUFILEVBQUEsSUFBQWQsWUFBQSxDQUFBZSxJQUFBLENBQUFELEVBQUE7TUFBQSxNQUFBSSxTQUFBLEdBQUFKLEVBQUEsSUFBQVYsUUFBQSxHQUFBQSxRQUFBLENBQUFlLE9BQUEsQ0FBQUwsRUFBQSxJQUFBYixZQUFBLENBQUFjLElBQUEsQ0FBQUQsRUFBQTtNQUFBLE1BQUFNLFNBQUEsR0FBQUEsQ0FBQSxLQUFBaEIsUUFBQSxHQUFBQSxRQUFBLENBQUFpQixJQUFBLEtBQUFoQixRQUFBO01BQUFpQixtQkFBQSxDQUFBekIsS0FBQSxFQUFBMEIsVUFBQTtNQUFBLE1BQUFDLE1BQUE7UUFBQSxNQUFBQyxLQUFBLEdBQUFDLFFBQUE7UUFBQSxNQUFBQyxNQUFBLEdBQUFDLFNBQUEsQ0FBQUgsS0FBQTtRQUFBSSxRQUFBLENBQUFKLEtBQUEsc0JBQUFLLEtBQUEsQ0FFa0RqQyxLQUFLLENBQUNrQyxJQUFJO1FBQUFGLFFBQUEsQ0FBQUosS0FBQSx1QkFBQUssS0FBQSxDQUFhakMsS0FBSyxDQUFDa0MsSUFBSTtRQUFBRixRQUFBLENBQUFGLE1BQUEscUJBQUFHLEtBQUEsQ0FDcEZFLFdBQVcsQ0FBQ25DLEtBQUssQ0FBQ29DLEtBQUssQ0FBQztRQUFBLE9BQUFSLEtBQUE7TUFBQTtNQUFBUyxXQUFBLENBQUFWLE1BQUE7TUFBQXJCLFVBQUEsR0FBQXFCLE1BQUE7TUFBQSxXQUFBVixFQUFBLElBQUFmLFVBQUEsQ0FBQVksTUFBQSxLQUFBRyxFQUFBLENBQUFVLE1BQUE7TUFBQXBCLFFBQUEsR0FBQStCLGFBQUEsQ0FBQVgsTUFBQSxFQUFBeEIsWUFBQSxFQUFBQyxZQUFBO01BQUEsSUFBQUksUUFBQSxFQUFBRCxRQUFBLENBQUFpQixJQUFBO01BQUEsT0FBQUcsTUFBQTtJQUFBLEdBQUEzQixLQUFBO0lBQUFELFVBQUEsQ0FBQUUsYUFBQTtJQUFBRixVQUFBLENBQUF3QyxVQUFBLEdBQUFDLE1BQUEsQ0FBQUMsSUFBQSxDQUFBQyxHQUFBO0lBQUEsT0FBQTNDLFVBQUE7RUFBQTtBQUFBLFNBQUE0QyxPQUFBO0VBQUFDLHFCQUFBLENBQUFELE9BQUE7QUFBQSIsImlnbm9yZUxpc3QiOltdfQ==