import "../../../../external/defaults.js";
import { AnimationSet } from "../../tools/animations/set.js";
import { FeatureCardsComponent } from "./feature-cards-component.js";
const __tpl1__ = __template__([["div", {
  "class": "features page"
}, ["div", {
  "class": "page-title"
}, "Features"], ["div", {
  "class": "page-description"
}, "A code editor made for frontend and full-stack web development. Built-in preview, hot reload, and framework support \u2014 so you spend less time configuring and more time building."], ""]]);
export let FeaturesComponent;
try {
  FeaturesComponent = (() => {
    const FeaturesComponent = () => __component__(() => {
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
        __insert__(__n1__, () => FeatureCardsComponent([{
          image: "/public/media/features/corp.png",
          title: "Corporate Functions",
          description: "The app includes built-in features for collaborative work: the ability to organize users into groups and a built-in bug tracker that makes it easy to track progress"
        }, {
          image: "/public/media/features/lightness.png",
          title: "Lightness",
          description: "CodeMotion does not use bulky solutions, dependencies, or heavy animations"
        }, {
          image: "/public/media/features/web.png",
          title: "Designed for the web",
          description: "Unlike other IDEs, CodeMotion is tailored specifically for web development, from its API to its user interface."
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
    FeaturesComponent.__component__ = true;
    FeaturesComponent.__module__ = import.meta.url;
    return FeaturesComponent;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJGZWF0dXJlc0NvbXBvbmVudCIsIl9fY29tcG9uZW50X18iLCJfX21vdW50c19fIiwiX19jb25uZWN0c19fIiwiX191bm1vdW50c19fIiwiX19leHBvc2VkX18iLCJfX3RhcmdldF9fIiwiX19saWZlX18iLCJfX2tlcHRfXyIsImV4cG9zZSIsImFwaSIsIk9iamVjdCIsImRlZmluZVByb3BlcnRpZXMiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JzIiwic3BsaWNlIiwiZWwiLCJvbk1vdW50IiwiZm4iLCJwdXNoIiwib25Db25uZWN0IiwiY29ubmVjdCIsIm9uVW5tb3VudCIsInVubW91bnQiLCJrZWVwQWxpdmUiLCJrZWVwIiwiQW5pbWF0aW9uU2V0Iiwic21vb3RoIiwid2FpdEZvclVzZXJTY3JvbGwiLCJmYWRlSW4iLCJfX2VsX18iLCJfX3JfXyIsIl9fdHBsMV9fIiwiX19uMV9fIiwiX19jaGlsZF9fIiwiX19pbnNlcnRfXyIsIkZlYXR1cmVDYXJkc0NvbXBvbmVudCIsImltYWdlIiwidGl0bGUiLCJkZXNjcmlwdGlvbiIsIl9fdXBncmFkZV9fIiwiX19saWZlY3ljbGVfXyIsIl9fbW9kdWxlX18iLCJpbXBvcnQiLCJtZXRhIiwidXJsIiwiX19lcnJfXyIsIl9faGFuZGxlX3N5bmNfZXJyb3JfXyJdLCJzb3VyY2VzIjpbIkQ6L2Rldi9jb2RlbW90aW9uLXdlYi9hcHAvcGFnZXMvY29tcG9uZW50cy9mZWF0dXJlcy9mZWF0dXJlcy1jb21wb25lbnQuc2xpbSJdLCJzb3VyY2VzQ29udGVudCI6WyJ1c2UgeyBBbmltYXRpb25TZXQgfSBmcm9tIFwiLi4vLi4vdG9vbHMvYW5pbWF0aW9ucy9zZXRcIlxyXG51c2UgeyBGZWF0dXJlQ2FyZHNDb21wb25lbnQgfSBmcm9tIFwiLi9mZWF0dXJlLWNhcmRzLWNvbXBvbmVudFwiXHJcblxyXG5leHBvcnQgY29tcG9uZW50IEZlYXR1cmVzQ29tcG9uZW50KCkge1xyXG4gICAgb25Nb3VudCgoZWwpID0+IHtcclxuICAgICAgICBuZXcgQW5pbWF0aW9uU2V0KHsgZWw6IGVsLCBzbW9vdGg6IHRydWUsIHdhaXRGb3JVc2VyU2Nyb2xsOiB0cnVlIH0pXHJcbiAgICAgICAgICAgIC5mYWRlSW4oKVxyXG4gICAgfSlcclxuXHJcbiAgICByZXR1cm4gXHJcbiAgICAgICAgPGRpdiBjbGFzcz1cImZlYXR1cmVzIHBhZ2VcIj5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBhZ2UtdGl0bGVcIj5GZWF0dXJlczwvZGl2PlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGFnZS1kZXNjcmlwdGlvblwiPlxyXG4gICAgICAgICAgICAgICAgQSBjb2RlIGVkaXRvciBtYWRlIGZvciBmcm9udGVuZCBhbmQgZnVsbC1zdGFjayB3ZWIgZGV2ZWxvcG1lbnQuIFxyXG4gICAgICAgICAgICAgICAgQnVpbHQtaW4gcHJldmlldywgaG90IHJlbG9hZCwgYW5kIGZyYW1ld29yayBzdXBwb3J0IOKAlCBcclxuICAgICAgICAgICAgICAgIHNvIHlvdSBzcGVuZCBsZXNzIHRpbWUgY29uZmlndXJpbmcgYW5kIG1vcmUgdGltZSBidWlsZGluZy5cclxuICAgICAgICAgICAgPC9kaXY+XHJcblxyXG4gICAgICAgICAgICAke0ZlYXR1cmVDYXJkc0NvbXBvbmVudChbXHJcbiAgICAgICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICAgICAgaW1hZ2U6IFwiL3B1YmxpYy9tZWRpYS9mZWF0dXJlcy9jb3JwLnBuZ1wiLFxyXG4gICAgICAgICAgICAgICAgICAgIHRpdGxlOiBcIkNvcnBvcmF0ZSBGdW5jdGlvbnNcIixcclxuICAgICAgICAgICAgICAgICAgICBkZXNjcmlwdGlvbjogXCJUaGUgYXBwIGluY2x1ZGVzIGJ1aWx0LWluIGZlYXR1cmVzIGZvciBjb2xsYWJvcmF0aXZlIHdvcms6IHRoZSBhYmlsaXR5IHRvIG9yZ2FuaXplIHVzZXJzIGludG8gZ3JvdXBzIGFuZCBhIGJ1aWx0LWluIGJ1ZyB0cmFja2VyIHRoYXQgbWFrZXMgaXQgZWFzeSB0byB0cmFjayBwcm9ncmVzc1wiXHJcbiAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgIGltYWdlOiBcIi9wdWJsaWMvbWVkaWEvZmVhdHVyZXMvbGlnaHRuZXNzLnBuZ1wiLFxyXG4gICAgICAgICAgICAgICAgICAgIHRpdGxlOiBcIkxpZ2h0bmVzc1wiLFxyXG4gICAgICAgICAgICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIkNvZGVNb3Rpb24gZG9lcyBub3QgdXNlIGJ1bGt5IHNvbHV0aW9ucywgZGVwZW5kZW5jaWVzLCBvciBoZWF2eSBhbmltYXRpb25zXCJcclxuICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICAgICAgaW1hZ2U6IFwiL3B1YmxpYy9tZWRpYS9mZWF0dXJlcy93ZWIucG5nXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgdGl0bGU6IFwiRGVzaWduZWQgZm9yIHRoZSB3ZWJcIixcclxuICAgICAgICAgICAgICAgICAgICBkZXNjcmlwdGlvbjogXCJVbmxpa2Ugb3RoZXIgSURFcywgQ29kZU1vdGlvbiBpcyB0YWlsb3JlZCBzcGVjaWZpY2FsbHkgZm9yIHdlYiBkZXZlbG9wbWVudCwgZnJvbSBpdHMgQVBJIHRvIGl0cyB1c2VyIGludGVyZmFjZS5cIlxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBdKX1cclxuICAgICAgICA8L2Rpdj5cclxufSJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7O0VBR2lCQSxpQkFBaUI7SUFBQSxNQUFBQSxpQkFBQSxHQUFBQSxDQUFBLEtBQUFDLGFBQUE7TUFBQSxNQUFBQyxVQUFBO01BQUEsTUFBQUMsWUFBQTtNQUFBLE1BQUFDLFlBQUE7TUFBQSxJQUFBQyxXQUFBO01BQUEsSUFBQUMsVUFBQTtNQUFBLElBQUFDLFFBQUE7TUFBQSxJQUFBQyxRQUFBO01BQUEsTUFBQUMsTUFBQSxHQUFBQyxHQUFBLElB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