import "../../../../external/defaults.js";
import { AnimationSet } from "../../tools/animations/set.js";
const __tpl1__ = __template__([["div", {
  "class": "hero-wrapper page-fs"
}, ["div", {
  "class": "hero"
}, ["div", {
  "class": "hero-title"
}, ["span", {
  "class": "hero-title__phrase"
}], " for the ", ["span", {
  "class": "blue-gradient italic"
}, "Web"]], ["div", {
  "class": "hero-description"
}, "An Open-Source code editor made for frontend and full-stack web development. Built-in preview, hot reload, and framework support \u2014 so you spend less time configuring and more time building."], ["div", {
  "class": "hero-oimages"
}, ["img", {
  src: "/public/media/vscode-interface.webp"
}], ["img", {
  src: "/public/media/webstorm-interface.webp"
}]], ["div", {
  "class": "hero-image"
}, ["img", {
  src: "/public/media/app-screenshot.webp"
}]]]]]);
export let HeroComponent;
try {
  HeroComponent = (() => {
    const HeroComponent = () => __component__(() => {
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
        el.querySelectorAll(".hero-oimages img").forEach((i, index) => {
          const delay = index == 0 ? 0 : index * 500;
          new AnimationSet({
            el: i,
            smooth: true,
            delay: delay
          }).fadeIn().slideIn();
        });
        new AnimationSet({
          el: el.querySelector(".hero-title__phrase"),
          duration: 2000
        }).changeText(["Code", "Develop", "Use"]);
      });
      const __el__ = __tpl1__();
      __upgrade__(__el__);
      __target__ = __el__;
      for (const fn of __mounts__.splice(0)) fn(__el__);
      __life__ = __lifecycle__(__el__, __connects__, __unmounts__);
      if (__kept__) __life__.keep();
      return __el__;
    });
    HeroComponent.__component__ = true;
    HeroComponent.__module__ = import.meta.url;
    return HeroComponent;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJIZXJvQ29tcG9uZW50IiwiX19jb21wb25lbnRfXyIsIl9fbW91bnRzX18iLCJfX2Nvbm5lY3RzX18iLCJfX3VubW91bnRzX18iLCJfX2V4cG9zZWRfXyIsIl9fdGFyZ2V0X18iLCJfX2xpZmVfXyIsIl9fa2VwdF9fIiwiZXhwb3NlIiwiYXBpIiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydGllcyIsImdldE93blByb3BlcnR5RGVzY3JpcHRvcnMiLCJzcGxpY2UiLCJlbCIsIm9uTW91bnQiLCJmbiIsInB1c2giLCJvbkNvbm5lY3QiLCJjb25uZWN0Iiwib25Vbm1vdW50IiwidW5tb3VudCIsImtlZXBBbGl2ZSIsImtlZXAiLCJxdWVyeVNlbGVjdG9yQWxsIiwiZm9yRWFjaCIsImkiLCJpbmRleCIsImRlbGF5IiwiQW5pbWF0aW9uU2V0Iiwic21vb3RoIiwiZmFkZUluIiwic2xpZGVJbiIsInF1ZXJ5U2VsZWN0b3IiLCJkdXJhdGlvbiIsImNoYW5nZVRleHQiLCJfX2VsX18iLCJfX3RwbDFfXyIsIl9fdXBncmFkZV9fIiwiX19saWZlY3ljbGVfXyIsIl9fbW9kdWxlX18iLCJpbXBvcnQiLCJtZXRhIiwidXJsIiwiX19lcnJfXyIsIl9faGFuZGxlX3N5bmNfZXJyb3JfXyJdLCJzb3VyY2VzIjpbIkQ6L2Rldi9jb2RlbW90aW9uLXdlYi9hcHAvcGFnZXMvY29tcG9uZW50cy9oZXJvL2hlcm8tY29tcG9uZW50LnNsaW0iXSwic291cmNlc0NvbnRlbnQiOlsidXNlIHsgQW5pbWF0aW9uU2V0IH0gZnJvbSBcIi4uLy4uL3Rvb2xzL2FuaW1hdGlvbnMvc2V0XCJcclxuXHJcbmV4cG9ydCBjb21wb25lbnQgSGVyb0NvbXBvbmVudCgpIHtcclxuICAgIG9uTW91bnQoKGVsKSA9PiB7XHJcbiAgICAgICAgZWwucXVlcnlTZWxlY3RvckFsbChcIi5oZXJvLW9pbWFnZXMgaW1nXCIpLmZvckVhY2goKGksIGluZGV4KSA9PiB7XHJcbiAgICAgICAgICAgIGNvbnN0IGRlbGF5ID0gaW5kZXggPT0gMCA/IDAgOiBpbmRleCAqIDUwMFxyXG5cclxuICAgICAgICAgICAgbmV3IEFuaW1hdGlvblNldCh7IGVsOiBpLCBzbW9vdGg6IHRydWUsIGRlbGF5OiBkZWxheSB9KVxyXG4gICAgICAgICAgICAgICAgLmZhZGVJbigpXHJcbiAgICAgICAgICAgICAgICAuc2xpZGVJbigpXHJcbiAgICAgICAgfSlcclxuXHJcbiAgICAgICAgbmV3IEFuaW1hdGlvblNldCh7IGVsOiBlbC5xdWVyeVNlbGVjdG9yKFwiLmhlcm8tdGl0bGVfX3BocmFzZVwiKSwgZHVyYXRpb246IDIwMDAgfSlcclxuICAgICAgICAgICAgLmNoYW5nZVRleHQoW1wiQ29kZVwiLCBcIkRldmVsb3BcIiwgXCJVc2VcIl0pXHJcbiAgICB9KVxyXG5cclxuICAgIHJldHVyblxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJoZXJvLXdyYXBwZXIgcGFnZS1mc1wiPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGVyb1wiPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiYtdGl0bGVcIj5cclxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIiZfX3BocmFzZVwiPjwvc3Bhbj4gZm9yIHRoZSA8c3BhbiBjbGFzcz1cImJsdWUtZ3JhZGllbnQgaXRhbGljXCI+V2ViPC9zcGFuPlxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiJi1kZXNjcmlwdGlvblwiPlxyXG4gICAgICAgICAgICAgICAgICAgIEFuIE9wZW4tU291cmNlIGNvZGUgZWRpdG9yIG1hZGUgZm9yIGZyb250ZW5kIGFuZCBmdWxsLXN0YWNrIHdlYiBkZXZlbG9wbWVudC4gXHJcbiAgICAgICAgICAgICAgICAgICAgQnVpbHQtaW4gcHJldmlldywgaG90IHJlbG9hZCwgYW5kIGZyYW1ld29yayBzdXBwb3J0IOKAlCBzbyB5b3Ugc3BlbmQgXHJcbiAgICAgICAgICAgICAgICAgICAgbGVzcyB0aW1lIGNvbmZpZ3VyaW5nIGFuZCBtb3JlIHRpbWUgYnVpbGRpbmcuXHJcbiAgICAgICAgICAgICAgICA8L2Rpdj5cclxuXHJcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiJi1vaW1hZ2VzXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgPGltZyBzcmM9XCIvcHVibGljL21lZGlhL3ZzY29kZS1pbnRlcmZhY2Uud2VicFwiPlxyXG4gICAgICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3B1YmxpYy9tZWRpYS93ZWJzdG9ybS1pbnRlcmZhY2Uud2VicFwiPlxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiJi1pbWFnZVwiPlxyXG4gICAgICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3B1YmxpYy9tZWRpYS9hcHAtc2NyZWVuc2hvdC53ZWJwXCI+XHJcbiAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9kaXY+XHJcbn0iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztFQUVpQkEsYUFBYTtJQUFBLE1BQUFBLGFBQUEsR0FBQUEsQ0FBQSxLQUFBQyxhQUFBO01BQUEsTUFBQUMsVUFBQTtNQUFBLE1BQUFDLFlBQUE7TUFBQSxNQUFBQyxZQUFBO01BQUEsSUFBQUMsV0FBQTtNQUFBLElBQUFDLFVBQUE7TUFBQSxJQUFBQyxRQUFBO01BQUEsSUFBQUMsUUFBQTtNQUFBLE1BQUFDLE1BQUEsR0FBQUMsR0FBQSxJQUFBSixVQUFBLEdBQUFLLE1BQUEsQ0FBQUMsZ0JBQUEsQ0FBQU4sVUFBQSxFQUFBSyxNQUFBLENBQUFFLHlCQUFBLENBQUFILEdBQUEsS0FBQVIsVUFBQSxDQUFBWSxNQUFBLENBQUFULFdBQUEsT0FBQVUsRUFBQSxJQUFBSixNQUFBLENBQUFDLGdCQUFBLENBQUFHLEVBQUEsRUFBQUosTUFBQSxDQUFBRSx5QkFBQSxDQUFBSCxHQUFBO01BQUEsTUFBQU0sT0FBQSxHQUFBQyxFQUFBLElBQUFYLFVBQUEsR0FBQVcsRUFBQSxDQUFBWCxVQUFBLElBQUFKLFVBQUEsQ0FBQWdCLElBQUEsQ0FBQUQsRUFBQTtNQUFBLE1BQUFFLFNBQUEsR0FBQUYsRUFBQSxJQUFBVixRQUFBLEdBQUFBLFFBQUEsQ0FBQWEsT0FBQSxDQUFBSCxFQUFBLElBQUFkLFlBQUEsQ0FBQWUsSUFBQSxDQUFBRCxFQUFBO01BQUEsTUFBQUksU0FBQSxHQUFBSixFQUFBLElBQUFWLFFBQUEsR0FBQUEsUUFBQSxDQUFBZSxPQUFBLENBQUFMLEVBQUEsSUFBQWIsWUFBQSxDQUFBYyxJQUFBLENBQUFELEVBQUE7TUFBQSxNQUFBTSxTQUFBLEdBQUFBLENBQUEsS0FBQWhCLFFBQUEsR0FBQUEsUUFBQSxDQUFBaUIsSUFBQSxLQUFBaEIsUUFBQTtNQUMxQlEsT0FBTyxDQUFFRCxFQUFFLElBQUs7UUFDWkEsRUFBRSxDQUFDVSxnQkFBZ0IsQ0FBQyxtQkFBbUIsQ0FBQyxDQUFDQyxPQUFPLENBQUMsQ0FBQ0MsQ0FBQyxFQUFFQyxLQUFLLEtBQUs7VUFDM0QsTUFBTUMsS0FBSyxHQUFHRCxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsR0FBR0EsS0FBSyxHQUFHLEdBQUc7VUFFMUMsSUFBSUUsWUFBWSxDQUFDO1lBQUVmLEVBQUUsRUFBRVksQ0FBQztZQUFFSSxNQUFNLEVBQUUsSUFBSTtZQUFFRixLQUFLLEVBQUVBO1VBQU0sQ0FBQyxDQUFDLENBQ2xERyxNQUFNLENBQUMsQ0FBQyxDQUNSQyxPQUFPLENBQUMsQ0FBQztRQUNsQixDQUFDLENBQUM7UUFFRixJQUFJSCxZQUFZLENBQUM7VUFBRWYsRUFBRSxFQUFFQSxFQUFFLENBQUNtQixhQUFhLENBQUMscUJBQXFCLENBQUM7VUFBRUMsUUFBUSxFQUFFO1FBQUssQ0FBQyxDQUFDLENBQzVFQyxVQUFVLENBQUMsQ0FBQyxNQUFNLEVBQUUsU0FBUyxFQUFFLEtBQUssQ0FBQyxDQUFDO01BQy9DLENBQUMsQ0FBQztNQUFBLE1BQUFDLE1BQUEsR0FBQUMsUUFBQTtNQUFBQyxXQUFBLENBQUFGLE1BQUE7TUFBQS9CLFVBQUEsR0FBQStCLE1BQUE7TUFBQSxXQUFBcEIsRUFBQSxJQUFBZixVQUFBLENBQUFZLE1BQUEsS0FBQUcsRUFBQSxDQUFBb0IsTUFBQTtNQUFBOUIsUUFBQSxHQUFBaUMsYUFBQSxDQUFBSCxNQUFBLEVBQUFsQyxZQUFBLEVBQUFDLFlBQUE7TUFBQSxJQUFBSSxRQUFBLEVBQUFELFFBQUEsQ0FBQWlCLElBQUE7TUFBQSxPQUFBYSxNQUFBO0lBQUE7SUFBQXJDLGFBQUEsQ0FBQUMsYUFBQTtJQUFBRCxhQUFBLENBQUF5QyxVQUFBLEdBQUFDLE1BQUEsQ0FBQUMsSUFBQSxDQUFBQyxHQUFBO0lBQUEsT0FBQTVDLGFBQUE7RUFBQTtBQUFBLFNBQUE2QyxPQUFBO0VBQUFDLHFCQUFBLENBQUFELE9BQUE7QUFBQSIsImlnbm9yZUxpc3QiOltdfQ==