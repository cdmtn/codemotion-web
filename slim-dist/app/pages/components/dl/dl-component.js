import "../../../../external/defaults.js";
import { GithubIcon } from "../../../icons/github.js";
import { ExternalLinkIcon } from "../../../icons/external-link.js";
import { winHrefHandle } from "../../tools/helpers.js";
import { AnimationSet } from "../../tools/animations/set.js";
const __tpl1__ = __template__([["div", {
  "class": "dl page"
}, ["div", {
  "class": "page-title"
}, "Download now"], ["div", {
  "class": "page-description blue-gradient italic"
}, "Create anytime"], ["div", {
  "class": "dl-buttons"
}, ["div", {
  "class": "btn-default"
}, "", " Download IDE"], ["div", {
  "class": "btn-default"
}, "", " Visit on GitHub"]]]]);
export let DLComponent;
try {
  DLComponent = (() => {
    const DLComponent = () => __component__(() => {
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
        const __n2__ = __child__(__n1__, 0);
        const __n3__ = __child__(__n2__, 0);
        const __n4__ = __next__(__n2__, 1);
        const __n5__ = __child__(__n4__, 0);
        __on__(__n2__, "click", () => {
          winHrefHandle("/download", true);
        });
        __insert__(__n3__, () => ExternalLinkIcon({
          size: 20
        }));
        __on__(__n4__, "click", () => {
          winHrefHandle("/github");
        });
        __insert__(__n5__, () => GithubIcon({
          size: 20
        }));
        return __r__;
      })();
      __upgrade__(__el__);
      __target__ = __el__;
      for (const fn of __mounts__.splice(0)) fn(__el__);
      __life__ = __lifecycle__(__el__, __connects__, __unmounts__);
      if (__kept__) __life__.keep();
      return __el__;
    });
    DLComponent.__component__ = true;
    DLComponent.__module__ = import.meta.url;
    return DLComponent;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJETENvbXBvbmVudCIsIl9fY29tcG9uZW50X18iLCJfX21vdW50c19fIiwiX19jb25uZWN0c19fIiwiX191bm1vdW50c19fIiwiX19leHBvc2VkX18iLCJfX3RhcmdldF9fIiwiX19saWZlX18iLCJfX2tlcHRfXyIsImV4cG9zZSIsImFwaSIsIk9iamVjdCIsImRlZmluZVByb3BlcnRpZXMiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JzIiwic3BsaWNlIiwiZWwiLCJvbk1vdW50IiwiZm4iLCJwdXNoIiwib25Db25uZWN0IiwiY29ubmVjdCIsIm9uVW5tb3VudCIsInVubW91bnQiLCJrZWVwQWxpdmUiLCJrZWVwIiwiQW5pbWF0aW9uU2V0Iiwic21vb3RoIiwid2FpdEZvclVzZXJTY3JvbGwiLCJmYWRlSW4iLCJfX2VsX18iLCJfX3JfXyIsIl9fdHBsMV9fIiwiX19uMV9fIiwiX19jaGlsZF9fIiwiX19uMl9fIiwiX19uM19fIiwiX19uNF9fIiwiX19uZXh0X18iLCJfX241X18iLCJfX29uX18iLCJ3aW5IcmVmSGFuZGxlIiwiX19pbnNlcnRfXyIsIkV4dGVybmFsTGlua0ljb24iLCJzaXplIiwiR2l0aHViSWNvbiIsIl9fdXBncmFkZV9fIiwiX19saWZlY3ljbGVfXyIsIl9fbW9kdWxlX18iLCJpbXBvcnQiLCJtZXRhIiwidXJsIiwiX19lcnJfXyIsIl9faGFuZGxlX3N5bmNfZXJyb3JfXyJdLCJzb3VyY2VzIjpbIkQ6L2Rldi9jb2RlbW90aW9uLXdlYi9hcHAvcGFnZXMvY29tcG9uZW50cy9kbC9kbC1jb21wb25lbnQuc2xpbSJdLCJzb3VyY2VzQ29udGVudCI6WyJ1c2UgeyBHaXRodWJJY29uIH0gZnJvbSBcIi4uLy4uLy4uL2ljb25zL2dpdGh1YlwiXHJcbnVzZSB7IEV4dGVybmFsTGlua0ljb24gfSBmcm9tIFwiLi4vLi4vLi4vaWNvbnMvZXh0ZXJuYWwtbGlua1wiXHJcbnVzZSB7IHdpbkhyZWZIYW5kbGUgfSBmcm9tIFwiLi4vLi4vdG9vbHMvaGVscGVyc1wiXHJcbnVzZSB7IEFuaW1hdGlvblNldCB9IGZyb20gXCIuLi8uLi90b29scy9hbmltYXRpb25zL3NldFwiXHJcblxyXG5leHBvcnQgY29tcG9uZW50IERMQ29tcG9uZW50KCkge1xyXG4gICAgb25Nb3VudCgoZWwpID0+IHtcclxuICAgICAgICBuZXcgQW5pbWF0aW9uU2V0KHsgZWw6IGVsLCBzbW9vdGg6IHRydWUsIHdhaXRGb3JVc2VyU2Nyb2xsOiB0cnVlIH0pXHJcbiAgICAgICAgICAgIC5mYWRlSW4oKVxyXG4gICAgfSlcclxuICAgIFxyXG4gICAgcmV0dXJuXHJcbiAgICAgICAgPGRpdiBjbGFzcz1cImRsIHBhZ2VcIj5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBhZ2UtdGl0bGVcIj5Eb3dubG9hZCBub3c8L2Rpdj5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBhZ2UtZGVzY3JpcHRpb24gYmx1ZS1ncmFkaWVudCBpdGFsaWNcIj5DcmVhdGUgYW55dGltZTwvZGl2PlxyXG5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiYtYnV0dG9uc1wiPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJ0bi1kZWZhdWx0XCIgb25DbGljaz1cIiR7KCkgPT4geyB3aW5IcmVmSGFuZGxlKFwiL2Rvd25sb2FkXCIsIHRydWUpIH19XCI+JHtFeHRlcm5hbExpbmtJY29uKHsgc2l6ZTogMjAgfSl9IERvd25sb2FkIElERTwvZGl2PlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJ0bi1kZWZhdWx0XCIgb25DbGljaz1cIiR7KCkgPT4geyB3aW5IcmVmSGFuZGxlKFwiL2dpdGh1YlwiKSB9fVwiPiR7R2l0aHViSWNvbih7IHNpemU6IDIwIH0pfSBWaXNpdCBvbiBHaXRIdWI8L2Rpdj5cclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9kaXY+XHJcbn0iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0VBS2lCQSxXQUFXO0lBQUEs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