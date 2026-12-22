import "../../../../external/defaults.js";
import { currentDocumentationSelected } from "../../../states/docs.js";
import { formatDocumentationData } from "./helpers.js";
import { getUnixTimestamp } from "../../tools/helpers.js";
import { initScrollbar } from "../../../src/scrollbar.js";
const __tpl1__ = __template__([["div", {
  "class": "docs-content"
}, ["div", {
  "class": "docs-content__topbar"
}, ["div", {
  "class": "docs-content__topbar-title"
}, ""], ["div", {
  "class": "docs-content__topbar-category"
}, ""]], ["div", {
  "class": "docs-content__content",
  id: "md-content"
}, "", ["div", {
  "class": "md-date"
}, ""]]]]);
export let DocsContentComponent;
try {
  DocsContentComponent = (() => {
    const DocsContentComponent = (params = {}) => __component__(() => {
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
      const currentDocName = __computed__(() => params.name ? params.name : null);
      onMount(async el => {
        if (typeof window === "undefined") return;
        if (currentDocName.v != null) {
          try {
            const res = await fetch(`/api/docs/${encodeURIComponent(currentDocName.v)}`);
            if (res.ok) {
              const item = await res.json();
              currentDocumentationSelected.v = await formatDocumentationData(item.msg);
            }
          } catch (e) {
            currentDocumentationSelected.v = await formatDocumentationData({
              name: "No documentation finded",
              content: `The documentation file "${currentDocName.v}" cannot be found. If you are certain that this file exists, please contact support.`,
              category: "",
              date: getUnixTimestamp()
            });
          }
        }
        await initScrollbar(el.querySelector(".docs-content__content"));
      });
      const __el__ = (() => {
        const __r__ = __tpl1__();
        const __n1__ = __child__(__r__, 0);
        const __n2__ = __child__(__n1__, 0);
        const __n3__ = __child__(__n2__, 0);
        const __n4__ = __next__(__n2__, 1);
        const __n5__ = __child__(__n4__, 0);
        const __n6__ = __next__(__n1__, 1);
        const __n7__ = __child__(__n6__, 0);
        const __n8__ = __next__(__n7__, 1);
        const __n9__ = __child__(__n8__, 0);
        __insert__(__n3__, () => currentDocumentationSelected.v.name);
        __insert__(__n5__, () => currentDocumentationSelected.v.category);
        __insert__(__n7__, () => currentDocumentationSelected.v.content);
        __insert__(__n9__, () => __sizeof__(currentDocumentationSelected.v.date) == 0 ? "" : `Last updated: ${currentDocumentationSelected.v.date}`);
        return __r__;
      })();
      __upgrade__(__el__);
      __target__ = __el__;
      for (const fn of __mounts__.splice(0)) fn(__el__);
      __life__ = __lifecycle__(__el__, __connects__, __unmounts__);
      if (__kept__) __life__.keep();
      return __el__;
    }, params);
    DocsContentComponent.__component__ = true;
    DocsContentComponent.__module__ = import.meta.url;
    return DocsContentComponent;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJEb2NzQ29udGVudENvbXBvbmVudCIsInBhcmFtcyIsIl9fY29tcG9uZW50X18iLCJfX21vdW50c19fIiwiX19jb25uZWN0c19fIiwiX191bm1vdW50c19fIiwiX19leHBvc2VkX18iLCJfX3RhcmdldF9fIiwiX19saWZlX18iLCJfX2tlcHRfXyIsImV4cG9zZSIsImFwaSIsIk9iamVjdCIsImRlZmluZVByb3BlcnRpZXMiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JzIiwic3BsaWNlIiwiZWwiLCJvbk1vdW50IiwiZm4iLCJwdXNoIiwib25Db25uZWN0IiwiY29ubmVjdCIsIm9uVW5tb3VudCIsInVubW91bnQiLCJrZWVwQWxpdmUiLCJrZWVwIiwiY3VycmVudERvY05hbWUiLCJfX2NvbXB1dGVkX18iLCJuYW1lIiwid2luZG93IiwidiIsInJlcyIsImZldGNoIiwiZW5jb2RlVVJJQ29tcG9uZW50Iiwib2siLCJpdGVtIiwianNvbiIsImN1cnJlbnREb2N1bWVudGF0aW9uU2VsZWN0ZWQiLCJmb3JtYXREb2N1bWVudGF0aW9uRGF0YSIsIm1zZyIsImUiLCJjb250ZW50IiwiY2F0ZWdvcnkiLCJkYXRlIiwiZ2V0VW5peFRpbWVzdGFtcCIsImluaXRTY3JvbGxiYXIiLCJxdWVyeVNlbGVjdG9yIiwiX19lbF9fIiwiX19yX18iLCJfX3RwbDFfXyIsIl9fbjFfXyIsIl9fY2hpbGRfXyIsIl9fbjJfXyIsIl9fbjNfXyIsIl9fbjRfXyIsIl9fbmV4dF9fIiwiX19uNV9fIiwiX19uNl9fIiwiX19uN19fIiwiX19uOF9fIiwiX19uOV9fIiwiX19pbnNlcnRfXyIsIl9fc2l6ZW9mX18iLCJfX3VwZ3JhZGVfXyIsIl9fbGlmZWN5Y2xlX18iLCJfX21vZHVsZV9fIiwiaW1wb3J0IiwibWV0YSIsInVybCIsIl9fZXJyX18iLCJfX2hhbmRsZV9zeW5jX2Vycm9yX18iXSwic291cmNlcyI6WyJEOi9kZXYvY29kZW1vdGlvbi13ZWIvYXBwL3BhZ2VzL2NvbXBvbmVudHMvZG9jcy1wYWdlL2NvbnRlbnQtY29tcG9uZW50LnNsaW0iXSwic291cmNlc0NvbnRlbnQiOlsidXNlIHsgY3VycmVudERvY3VtZW50YXRpb25TZWxlY3RlZCB9IGZyb20gXCIuLi8uLi8uLi9zdGF0ZXMvZG9jc1wiXHJcbnVzZSB7IGZvcm1hdERvY3VtZW50YXRpb25EYXRhIH0gZnJvbSBcIi4vaGVscGVyc1wiXHJcbnVzZSB7IGdldFVuaXhUaW1lc3RhbXAgfSBmcm9tIFwiLi4vLi4vdG9vbHMvaGVscGVyc1wiXHJcbnVzZSB7IGluaXRTY3JvbGxiYXIgfSBmcm9tIFwiLi4vLi4vLi4vc3JjL3Njcm9sbGJhclwiXHJcblxyXG5leHBvcnQgY29tcG9uZW50IERvY3NDb250ZW50Q29tcG9uZW50KHBhcmFtcykge1xyXG4gICAgY29uc3QgY3VycmVudERvY05hbWUgPSBwYXJhbXMubmFtZSA/IHBhcmFtcy5uYW1lIDogbnVsbFxyXG5cclxuICAgIG9uTW91bnQoYXN5bmMgZWwgPT4ge1xyXG4gICAgICAgIGlmICh0eXBlb2Ygd2luZG93ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm5cclxuXHJcbiAgICAgICAgaWYgKGN1cnJlbnREb2NOYW1lICE9IG51bGwpIHtcclxuICAgICAgICAgICAgdHJ5IHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKGAvYXBpL2RvY3MvJHtlbmNvZGVVUklDb21wb25lbnQoY3VycmVudERvY05hbWUpfWApXHJcblxyXG4gICAgICAgICAgICAgICAgaWYgKHJlcy5vaykge1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGl0ZW0gPSBhd2FpdCByZXMuanNvbigpXHJcbiAgICAgICAgICAgICAgICAgICAgY3VycmVudERvY3VtZW50YXRpb25TZWxlY3RlZCA9IGF3YWl0IGZvcm1hdERvY3VtZW50YXRpb25EYXRhKGl0ZW0ubXNnKVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgICAgICAgICAgICBjdXJyZW50RG9jdW1lbnRhdGlvblNlbGVjdGVkID0gYXdhaXQgZm9ybWF0RG9jdW1lbnRhdGlvbkRhdGEoe1xyXG4gICAgICAgICAgICAgICAgICAgIG5hbWU6IFwiTm8gZG9jdW1lbnRhdGlvbiBmaW5kZWRcIixcclxuICAgICAgICAgICAgICAgICAgICBjb250ZW50OiBgVGhlIGRvY3VtZW50YXRpb24gZmlsZSBcIiR7Y3VycmVudERvY05hbWV9XCIgY2Fubm90IGJlIGZvdW5kLiBJZiB5b3UgYXJlIGNlcnRhaW4gdGhhdCB0aGlzIGZpbGUgZXhpc3RzLCBwbGVhc2UgY29udGFjdCBzdXBwb3J0LmAsXHJcbiAgICAgICAgICAgICAgICAgICAgY2F0ZWdvcnk6IFwiXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgZGF0ZTogZ2V0VW5peFRpbWVzdGFtcCgpXHJcbiAgICAgICAgICAgICAgICB9KVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBhd2FpdCBpbml0U2Nyb2xsYmFyKGVsLnF1ZXJ5U2VsZWN0b3IoXCIuZG9jcy1jb250ZW50X19jb250ZW50XCIpKVxyXG4gICAgfSlcclxuXHJcbiAgICByZXR1cm4gXHJcbiAgICAgICAgPGRpdiBjbGFzcz1cImRvY3MtY29udGVudFwiPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiJl9fdG9wYmFyXCI+XHJcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiJi10aXRsZVwiPiR7Y3VycmVudERvY3VtZW50YXRpb25TZWxlY3RlZC5uYW1lfTwvZGl2PlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiYtY2F0ZWdvcnlcIj4ke2N1cnJlbnREb2N1bWVudGF0aW9uU2VsZWN0ZWQuY2F0ZWdvcnl9PC9kaXY+XHJcbiAgICAgICAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiZfX2NvbnRlbnRcIiBpZD1cIm1kLWNvbnRlbnRcIj5cclxuICAgICAgICAgICAgICAgICR7Y3VycmVudERvY3VtZW50YXRpb25TZWxlY3RlZC5jb250ZW50fVxyXG5cclxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZC1kYXRlXCI+JHtzaXplb2YgY3VycmVudERvY3VtZW50YXRpb25TZWxlY3RlZC5kYXRlID09IDAgXHJcbiAgICAgICAgICAgICAgICAgICAgPyBcIlwiXHJcbiAgICAgICAgICAgICAgICAgICAgOiBgTGFzdCB1cGRhdGVkOiAke2N1cnJlbnREb2N1bWVudGF0aW9uU2VsZWN0ZWQuZGF0ZX1gXHJcbiAgICAgICAgICAgICAgICB9PC9kaXY+XHJcbiAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwvZGl2PlxyXG59Il0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7RUFLaUJBLG9CQUFvQjtJQUFBLE1BQUFBLG9CQUFBLEdBQUFBLENBQUFDLE1BQUEsVUFBQUMsYUFBQTtNQUFBLE1BQUFDLFVBQUE7TUFBQSxNQUFBQyxZQUFBO01BQUEsTUFBQUMsWUFBQTtNQUFBLElBQUFDLFdBQUE7TUFBQSxJQUFBQyxVQUFBO01BQUEsSUFBQUMsUUFBQTtNQUFBLElBQUFDLFFBQUE7TUFBQSxNQUFBQyxNQUFBLEdBQUFDLEdBQUEsSUFBQUosVUFBQSxHQUFBSyxNQUFBLENBQUFDLGdCQUFBLENBQUFOLFVBQUEsRUFBQUssTUFBQSxDQUFBRSx5QkFBQSxDQUFBSCxHQUFBLEtBQUFSLFVBQUEsQ0FBQVksTUFBQSxDQUFBVCxXQUFBLE9BQUFVLEVBQUEsSUFBQUosTUFBQSxDQUFBQyxnQkFBQSxDQUFBRyxFQUFBLEVBQUFKLE1BQUEsQ0FBQUUseUJBQUEsQ0FBQUgsR0FBQTtNQUFBLE1BQUFNLE9BQUEsR0FBQUMsRUFBQSxJQUFBWCxVQUFBLEdBQUFXLEVBQUEsQ0FBQVgsVUFBQSxJQUFBSixVQUFBLENBQUFnQixJQUFBLENBQUFELEVBQUE7TUFBQSxNQUFBRSxTQUFBLEdBQUFGLEVBQUEsSUFBQVYsUUFBQSxHQUFBQSxRQUFBLENBQUFhLE9BQUEsQ0FBQUgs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