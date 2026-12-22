import "../../../../external/defaults.js";
import { GithubIcon } from "../../../icons/github.js";
import { TelegramIcon } from "../../../icons/telegram.js";
import { StarIcon } from "../../../icons/star.js";
import { winHrefHandle } from "../../tools/helpers.js";
import { getCurrentGitHubVersion, getCurrentGitHubStars } from "../../../api/version/getCurrent.js";
const __tpl1__ = __template__([["div", {
  "class": "header"
}, ["div", {
  "class": "header-section"
}, ["div", {
  "class": "header-section__inner-section header-divider pseudo-link"
}, ["img", {
  "class": "header-logo",
  src: "/public/media/icon.png"
}], ["span", {
  "class": "header-section__inner-section__title"
}, "CodeMotion"]], ["div", {
  "class": "header-links"
}, ["a", {
  href: "/"
}, "Home"], ["a", {
  href: "/marketplace",
  "class": "non-active"
}, "Markerplace"], ["a", {
  href: "/documentation"
}, "Documentation"], ["a", {
  href: "/download"
}, "Download"], ["a", {
  href: "/support"
}, "Support"], ["span", {
  "class": "header-current__version"
}, "", ["span", {
  "class": "translucent"
}, ""]]]], ["div", {
  "class": "header-section l-gap"
}, ["div", {
  "class": "header-section__inner-section header-divider-both"
}, ["div", {
  "class": "header-btn"
}, "", "GitHub", ["span", {
  "class": "translucent"
}, "", " ", ""]], ["div", {
  "class": "header-btn"
}, "", "News"]], ["div", {
  "class": "header-section__useful-buttons"
}, ["div", {
  "class": "btn-default"
}, "Download IDE"]]]]]);
export let HeaderComponent;
try {
  HeaderComponent = (() => {
    const HeaderComponent = (props = {}) => __component__(() => {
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
      const currentGitHubReleaseVersion = __signal__("N/A");
      const currentGitHubReleaseTimeAgo = __signal__("");
      const currentGitHubRepoStars = __signal__("N/A");
      onMount(async el => {
        if (typeof window === "undefined") return;
        window.onscroll = () => {
          const B = document.body;
          let D = document.documentElement;
          D = D.clientHeight ? D : B;
          if (D.scrollTop == 0) {
            el.classList.remove("scroll");
          } else {
            el.classList.add("scroll");
          }
        };
        const currentPath = window.location.pathname;
        const links = el.querySelectorAll(".header-links a[href]");
        links.forEach(link => {
          const href = link.getAttribute("href");
          const isActive = currentPath === href || href !== "/" && currentPath.startsWith(href + "/");
          link.classList.toggle("active", isActive);
        });
        void Promise.all([getCurrentGitHubVersion(), getCurrentGitHubStars()]).then(([version, stars]) => {
          currentGitHubReleaseVersion.v = version?.version ?? "N/A";
          currentGitHubReleaseTimeAgo.v = version?.timeAgo ?? "";
          currentGitHubRepoStars.v = stars?.stars ?? "N/A";
        }).catch(err => {
          console.error("[Header] GitHub:", err);
        });
      });
      const __el__ = (() => {
        const __r__ = __tpl1__();
        const __n1__ = __child__(__r__, 0);
        const __n2__ = __child__(__n1__, 0);
        const __n3__ = __next__(__n2__, 1);
        const __n4__ = __child__(__n3__, 5);
        const __n5__ = __child__(__n4__, 0);
        const __n6__ = __next__(__n5__, 1);
        const __n7__ = __child__(__n6__, 0);
        const __n8__ = __next__(__n1__, 1);
        const __n9__ = __child__(__n8__, 0);
        const __n10__ = __child__(__n9__, 0);
        const __n11__ = __child__(__n10__, 0);
        const __n12__ = __next__(__n11__, 2);
        const __n13__ = __child__(__n12__, 0);
        const __n14__ = __next__(__n13__, 2);
        const __n15__ = __next__(__n10__, 1);
        const __n16__ = __child__(__n15__, 0);
        const __n17__ = __next__(__n9__, 1);
        __on__(__n2__, "click", () => winHrefHandle("/", true));
        __insert__(__n5__, () => currentGitHubReleaseVersion.v);
        __insert__(__n7__, () => currentGitHubReleaseTimeAgo.v);
        __on__(__n10__, "click", () => winHrefHandle("/github"));
        __insert__(__n11__, () => GithubIcon({
          size: 15
        }));
        __insert__(__n13__, () => currentGitHubRepoStars.v);
        __insert__(__n14__, () => StarIcon({
          size: 10
        }));
        __on__(__n15__, "click", () => winHrefHandle("/telegram"));
        __insert__(__n16__, () => TelegramIcon({
          size: 15
        }));
        __on__(__n17__, "click", () => winHrefHandle("/download", true));
        return __r__;
      })();
      __upgrade__(__el__);
      __target__ = __el__;
      for (const fn of __mounts__.splice(0)) fn(__el__);
      __life__ = __lifecycle__(__el__, __connects__, __unmounts__);
      if (__kept__) __life__.keep();
      return __el__;
    }, props);
    HeaderComponent.__component__ = true;
    HeaderComponent.__module__ = import.meta.url;
    return HeaderComponent;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJIZWFkZXJDb21wb25lbnQiLCJwcm9wcyIsIl9fY29tcG9uZW50X18iLCJfX21vdW50c19fIiwiX19jb25uZWN0c19fIiwiX191bm1vdW50c19fIiwiX19leHBvc2VkX18iLCJfX3RhcmdldF9fIiwiX19saWZlX18iLCJfX2tlcHRfXyIsImV4cG9zZSIsImFwaSIsIk9iamVjdCIsImRlZmluZVByb3BlcnRpZXMiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JzIiwic3BsaWNlIiwiZWwiLCJvbk1vdW50IiwiZm4iLCJwdXNoIiwib25Db25uZWN0IiwiY29ubmVjdCIsIm9uVW5tb3VudCIsInVubW91bnQiLCJrZWVwQWxpdmUiLCJrZWVwIiwiY3VycmVudEdpdEh1YlJlbGVhc2VWZXJzaW9uIiwiX19zaWduYWxfXyIsImN1cnJlbnRHaXRIdWJSZWxlYXNlVGltZUFnbyIsImN1cnJlbnRHaXRIdWJSZXBvU3RhcnMiLCJ3aW5kb3ciLCJvbnNjcm9sbCIsIkIiLCJkb2N1bWVudCIsImJvZHkiLCJEIiwiZG9jdW1lbnRFbGVtZW50IiwiY2xpZW50SGVpZ2h0Iiwic2Nyb2xsVG9wIiwiY2xhc3NMaXN0IiwicmVtb3ZlIiwiYWRkIiwiY3VycmVudFBhdGgiLCJsb2NhdGlvbiIsInBhdGhuYW1lIiwibGlua3MiLCJxdWVyeVNlbGVjdG9yQWxsIiwiZm9yRWFjaCIsImxpbmsiLCJocmVmIiwiZ2V0QXR0cmlidXRlIiwiaXNBY3RpdmUiLCJzdGFydHNXaXRoIiwidG9nZ2xlIiwiUHJvbWlzZSIsImFsbCIsImdldEN1cnJlbnRHaXRIdWJWZXJzaW9uIiwiZ2V0Q3VycmVudEdpdEh1YlN0YXJzIiwidGhlbiIsInZlcnNpb24iLCJzdGFycyIsInYiLCJ0aW1lQWdvIiwiY2F0Y2giLCJlcnIiLCJjb25zb2xlIiwiZXJyb3IiLCJfX2VsX18iLCJfX3JfXyIsIl9fdHBsMV9fIiwiX19uMV9fIiwiX19jaGlsZF9fIiwiX19uMl9fIiwiX19uM19fIiwiX19uZXh0X18iLCJfX240X18iLCJfX241X18iLCJfX242X18iLCJfX243X18iLCJfX244X18iLCJfX245X18iLCJfX24xMF9fIiwiX19uMTFfXyIsIl9fbjEyX18iLCJfX24xM19fIiwiX19uMTRfXyIsIl9fbjE1X18iLCJfX24xNl9fIiwiX19uMTdfXyIsIl9fb25fXyIsIndpbkhyZWZIYW5kbGUiLCJfX2luc2VydF9fIiwiR2l0aHViSWNvbiIsInNpemUiLCJTdGFySWNvbiIsIlRlbGVncmFtSWNvbiIsIl9fdXBncmFkZV9fIiwiX19saWZlY3ljbGVfXyIsIl9fbW9kdWxlX18iLCJpbXBvcnQiLCJtZXRhIiwidXJsIiwiX19lcnJfXyIsIl9faGFuZGxlX3N5bmNfZXJyb3JfXyJdLCJzb3VyY2VzIjpbIkQ6L2Rldi9jb2RlbW90aW9uLXdlYi9hcHAvcGFnZXMvY29tcG9uZW50cy9oZWFkZXIvaGVhZGVyLWNvbXBvbmVudC5zbGltIl0sInNvdXJjZXNDb250ZW50IjpbInVzZSB7IEdpdGh1Ykljb24gfSBmcm9tIFwiLi4vLi4vLi4vaWNvbnMvZ2l0aHViXCJcclxudXNlIHsgVGVsZWdyYW1JY29uIH0gZnJvbSBcIi4uLy4uLy4uL2ljb25zL3RlbGVncmFtXCJcclxudXNlIHsgU3Rhckljb24gfSBmcm9tIFwiLi4vLi4vLi4vaWNvbnMvc3RhclwiXHJcbnVzZSB7IHdpbkhyZWZIYW5kbGUgfSBmcm9tIFwiLi4vLi4vdG9vbHMvaGVscGVyc1wiXHJcbnVzZSB7IGdldEN1cnJlbnRHaXRIdWJWZXJzaW9uLCBnZXRDdXJyZW50R2l0SHViU3RhcnMgfSBmcm9tIFwiLi4vLi4vLi4vYXBpL3ZlcnNpb24vZ2V0Q3VycmVudFwiXHJcblxyXG5leHBvcnQgY29tcG9uZW50IEhlYWRlckNvbXBvbmVudChwcm9wcykge1xyXG4gICAgc3RhdGUgY3VycmVudEdpdEh1YlJlbGVhc2VWZXJzaW9uID0gXCJOL0FcIlxyXG4gICAgc3RhdGUgY3VycmVudEdpdEh1YlJlbGVhc2VUaW1lQWdvID0gXCJcIlxyXG4gICAgc3RhdGUgY3VycmVudEdpdEh1YlJlcG9TdGFycyA9IFwiTi9BXCJcclxuXHJcbiAgICBvbk1vdW50KGFzeW5jIChlbCkgPT4ge1xyXG4gICAgICAgIGlmICh0eXBlb2Ygd2luZG93ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm5cclxuXHJcbiAgICAgICAgd2luZG93Lm9uc2Nyb2xsID0gKCkgPT4ge1xyXG4gICAgICAgICAgICBjb25zdCBCID0gZG9jdW1lbnQuYm9keVxyXG4gICAgICAgICAgICBsZXQgRCA9IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudFxyXG4gICAgICAgICAgICBEID0gRC5jbGllbnRIZWlnaHQgPyBEIDogQlxyXG5cclxuICAgICAgICAgICAgaWYgKEQuc2Nyb2xsVG9wID09IDApIHtcclxuICAgICAgICAgICAgICAgIGVsLmNsYXNzTGlzdC5yZW1vdmUoXCJzY3JvbGxcIilcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIGVsLmNsYXNzTGlzdC5hZGQoXCJzY3JvbGxcIilcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgY3VycmVudFBhdGggPSB3aW5kb3cubG9jYXRpb24ucGF0aG5hbWVcclxuICAgICAgICBjb25zdCBsaW5rcyA9IGVsLnF1ZXJ5U2VsZWN0b3JBbGwoXCIuaGVhZGVyLWxpbmtzIGFbaHJlZl1cIilcclxuXHJcbiAgICAgICAgbGlua3MuZm9yRWFjaChsaW5rID0+IHtcclxuICAgICAgICAgICAgY29uc3QgaHJlZiA9IGxpbmsuZ2V0QXR0cmlidXRlKFwiaHJlZlwiKVxyXG5cclxuICAgICAgICAgICAgY29uc3QgaXNBY3RpdmUgPSBjdXJyZW50UGF0aCA9PT0gaHJlZiB8fFxyXG4gICAgICAgICAgICAgICAgKGhyZWYgIT09IFwiL1wiICYmIGN1cnJlbnRQYXRoLnN0YXJ0c1dpdGgoaHJlZiArIFwiL1wiKSlcclxuXHJcbiAgICAgICAgICAgIGxpbmsuY2xhc3NMaXN0LnRvZ2dsZShcImFjdGl2ZVwiLCBpc0FjdGl2ZSlcclxuICAgICAgICB9KVxyXG5cclxuICAgICAgICB2b2lkIFByb21pc2UuYWxsKFtcclxuICAgICAgICAgICAgZ2V0Q3VycmVudEdpdEh1YlZlcnNpb24oKSxcclxuICAgICAgICAgICAgZ2V0Q3VycmVudEdpdEh1YlN0YXJzKClcclxuICAgICAgICBdKS50aGVuKChbdmVyc2lvbiwgc3RhcnNdKSA9PiB7XHJcbiAgICAgICAgICAgIGN1cnJlbnRHaXRIdWJSZWxlYXNlVmVyc2lvbiA9IHZlcnNpb24/LnZlcnNpb24gPz8gXCJOL0FcIlxyXG4gICAgICAgICAgICBjdXJyZW50R2l0SHViUmVsZWFzZVRpbWVBZ28gPSB2ZXJzaW9uPy50aW1lQWdvID8/IFwiXCJcclxuICAgICAgICAgICAgY3VycmVudEdpdEh1YlJlcG9TdGFycyA9IHN0YXJzPy5zdGFycyA/PyBcIk4vQVwiXHJcbiAgICAgICAgfSkuY2F0Y2goZXJyID0+IHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcihcIltIZWFkZXJdIEdpdEh1YjpcIiwgZXJyKVxyXG4gICAgICAgIH0pXHJcbiAgICB9KVxyXG5cclxuICAgIHJldHVyblxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJoZWFkZXJcIj5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiYtc2VjdGlvblwiPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiZfX2lubmVyLXNlY3Rpb24gaGVhZGVyLWRpdmlkZXIgcHNldWRvLWxpbmtcIiBvbkNsaWNrPSR7KCkgPT4gd2luSHJlZkhhbmRsZShcIi9cIiwgdHJ1ZSl9PlxyXG4gICAgICAgICAgICAgICAgICAgIDxpbWcgY2xhc3M9XCJoZWFkZXItbG9nb1wiIHNyYz1cIi9wdWJsaWMvbWVkaWEvaWNvbi5wbmdcIj5cclxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIiZfX3RpdGxlXCI+Q29kZU1vdGlvbjwvc3Bhbj5cclxuICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImhlYWRlci1saW5rc1wiPlxyXG4gICAgICAgICAgICAgICAgICAgIDxhIGhyZWY9XCIvXCI+SG9tZTwvYT5cclxuICAgICAgICAgICAgICAgICAgICA8YSBocmVmPVwiL21hcmtldHBsYWNlXCIgY2xhc3M9XCJub24tYWN0aXZlXCI+TWFya2VycGxhY2U8L2E+XHJcbiAgICAgICAgICAgICAgICAgICAgPGEgaHJlZj1cIi9kb2N1bWVudGF0aW9uXCI+RG9jdW1lbnRhdGlvbjwvYT5cclxuICAgICAgICAgICAgICAgICAgICA8YSBocmVmPVwiL2Rvd25sb2FkXCI+RG93bmxvYWQ8L2E+XHJcbiAgICAgICAgICAgICAgICAgICAgPGEgaHJlZj1cIi9zdXBwb3J0XCI+U3VwcG9ydDwvYT5cclxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImhlYWRlci1jdXJyZW50X192ZXJzaW9uXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICR7Y3VycmVudEdpdEh1YlJlbGVhc2VWZXJzaW9ufVxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRyYW5zbHVjZW50XCI+JHtjdXJyZW50R2l0SHViUmVsZWFzZVRpbWVBZ299PC9zcGFuPlxyXG4gICAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cclxuICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiYtc2VjdGlvbiBsLWdhcFwiPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiZfX2lubmVyLXNlY3Rpb24gaGVhZGVyLWRpdmlkZXItYm90aFwiPlxyXG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJoZWFkZXItYnRuXCIgb25DbGljaz0keygpID0+IHdpbkhyZWZIYW5kbGUoXCIvZ2l0aHViXCIpfT5cclxuICAgICAgICAgICAgICAgICAgICAgICAgJHtHaXRodWJJY29uKHsgc2l6ZTogMTUgfSl9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIEdpdEh1YiBcclxuICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0cmFuc2x1Y2VudFwiPiR7Y3VycmVudEdpdEh1YlJlcG9TdGFyc30gJHtTdGFySWNvbih7IHNpemU6IDEwIH0pfTwvc3Bhbj5cclxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGVhZGVyLWJ0blwiIG9uQ2xpY2s9JHsoKSA9PiB3aW5IcmVmSGFuZGxlKFwiL3RlbGVncmFtXCIpfT5cclxuICAgICAgICAgICAgICAgICAgICAgICAgJHtUZWxlZ3JhbUljb24oeyBzaXplOiAxNSB9KX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgTmV3c1xyXG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiJl9fdXNlZnVsLWJ1dHRvbnNcIiBvbkNsaWNrPSR7KCkgPT4gd2luSHJlZkhhbmRsZShcIi9kb3dubG9hZFwiLCB0cnVlKX0+XHJcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJ0bi1kZWZhdWx0XCI+RG93bmxvYWQgSURFPC9kaXY+XHJcbiAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9kaXY+XHJcbn0iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztFQU1pQkEsZUFBZTtJQUFBLE1BQUFBLGVBQUEsR0FBQUEsQ0FBQUMsS0FBQSxVQUFBQyxhQUFBO01BQUEsTUFBQUMsVUFBQTtNQUFBLE1BQUFDLFlBQUE7TUFBQSxNQUFBQyxZQUFBO01BQUEsSUFBQUMsV0FBQTtNQUFBLElBQUFDLFVBQUE7TUFBQSxJQUFBQyxRQUFBO01BQUEsSUFBQUMsUUFBQTtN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