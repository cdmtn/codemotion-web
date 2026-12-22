import "../../../../external/defaults.js";
import { AnimationSet } from "../../tools/animations/set.js";
const __tpl1__ = __template__([["div", {
  "class": "feature-card"
}, ["img", {
  "class": "feature-card__image"
}], ["div", {
  "class": "feature-card__title"
}, ""], ["div", {
  "class": "feature-card__description"
}, ""]]]);
const __tpl2__ = __template__([["div", {
  "class": "feature-cards"
}, ""]]);
let _slimSpec0;
export let FeatureCardStruct;
export let FeatureCardsComponent;
try {
  FeatureCardStruct = __def_struct__("FeatureCardStruct", {
    "image": "string",
    "title": "string",
    "description": "string"
  }, {
    "image": __type_spec__(__type_ref__("string")),
    "title": __type_spec__(__type_ref__("string")),
    "description": __type_spec__(__type_ref__("string"))
  }, {});
  FeatureCardsComponent = (() => {
    const FeatureCardsComponent = (props = {}) => __component__(() => {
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
      __typed_parameter__(props, _slimSpec0 || (_slimSpec0 = __type_spec__(__type_ref__("FeatureCardStruct[]", () => FeatureCardStruct))), null, "props", false, "function \"FeatureCardsComponent\": argument<0> \"props\" expected FeatureCardStruct[], got ");
      onMount(el => {
        el.querySelectorAll(".feature-card").forEach((e, index) => {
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
          const image = __computed__(() => item.v.image);
          const title = __computed__(() => item.v.title);
          const description = __computed__(() => item.v.description);
          return (() => {
            const __r__ = __tpl1__();
            const __n1__ = __child__(__r__, 0);
            const __n2__ = __next__(__n1__, 1);
            const __n3__ = __child__(__n2__, 0);
            const __n4__ = __next__(__n2__, 1);
            const __n5__ = __child__(__n4__, 0);
            __attr__(__n1__, "src", () => "" + __s__(image.v));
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
    FeatureCardsComponent.__component__ = true;
    FeatureCardsComponent.__module__ = import.meta.url;
    return FeatureCardsComponent;
  })();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJGZWF0dXJlQ2FyZFN0cnVjdCIsIl9fZGVmX3N0cnVjdF9fIiwiX190eXBlX3NwZWNfXyIsIl9fdHlwZV9yZWZfXyIsIkZlYXR1cmVDYXJkc0NvbXBvbmVudCIsInByb3BzIiwiX19jb21wb25lbnRfXyIsIl9fbW91bnRzX18iLCJfX2Nvbm5lY3RzX18iLCJfX3VubW91bnRzX18iLCJfX2V4cG9zZWRfXyIsIl9fdGFyZ2V0X18iLCJfX2xpZmVfXyIsIl9fa2VwdF9fIiwiZXhwb3NlIiwiYXBpIiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydGllcyIsImdldE93blByb3BlcnR5RGVzY3JpcHRvcnMiLCJzcGxpY2UiLCJlbCIsIm9uTW91bnQiLCJmbiIsInB1c2giLCJvbkNvbm5lY3QiLCJjb25uZWN0Iiwib25Vbm1vdW50IiwidW5tb3VudCIsImtlZXBBbGl2ZSIsImtlZXAiLCJfX3R5cGVkX3BhcmFtZXRlcl9fIiwiX3NsaW1TcGVjMCIsInF1ZXJ5U2VsZWN0b3JBbGwiLCJmb3JFYWNoIiwiZSIsImluZGV4IiwiZGVsYXkiLCJBbmltYXRpb25TZXQiLCJ3YWl0Rm9yVXNlclNjcm9sbCIsImR1cmF0aW9uIiwic21vb3RoIiwiZmFkZUluIiwic2xpZGVJbiIsIl9fZWxfXyIsIl9fcl9fIiwiX190cGwyX18iLCJfX24xX18iLCJfX2NoaWxkX18iLCJfX2xpc3RfXyIsIml0ZW0iLCJpbWFnZSIsIl9fY29tcHV0ZWRfXyIsInYiLCJ0aXRsZSIsImRlc2NyaXB0aW9uIiwiX190cGwxX18iLCJfX24yX18iLCJfX25leHRfXyIsIl9fbjNfXyIsIl9fbjRfXyIsIl9fbjVfXyIsIl9fYXR0cl9fIiwiX19zX18iLCJfX2luc2VydF9fIiwiX191cGdyYWRlX18iLCJfX2xpZmVjeWNsZV9fIiwiX19tb2R1bGVfXyIsImltcG9ydCIsIm1ldGEiLCJ1cmwiLCJfX2Vycl9fIiwiX19oYW5kbGVfc3luY19lcnJvcl9fIl0sInNvdXJjZXMiOlsiRDovZGV2L2NvZGVtb3Rpb24td2ViL2FwcC9wYWdlcy9jb21wb25lbnRzL2ZlYXR1cmVzL2ZlYXR1cmUtY2FyZHMtY29tcG9uZW50LnNsaW0iXSwic291cmNlc0NvbnRlbnQiOlsidXNlIHsgQW5pbWF0aW9uU2V0IH0gZnJvbSBcIi4uLy4uL3Rvb2xzL2FuaW1hdGlvbnMvc2V0XCJcclxuXHJcbmV4cG9ydCBzdHJ1Y3QgRmVhdHVyZUNhcmRTdHJ1Y3Qge1xyXG4gICAgaW1hZ2U6IHN0cmluZ1xyXG4gICAgdGl0bGU6IHN0cmluZ1xyXG4gICAgZGVzY3JpcHRpb246IHN0cmluZ1xyXG59XHJcblxyXG5leHBvcnQgY29tcG9uZW50IEZlYXR1cmVDYXJkc0NvbXBvbmVudChwcm9wczogRmVhdHVyZUNhcmRTdHJ1Y3RbXSkge1xyXG4gICAgb25Nb3VudCgoZWwpID0+IHtcclxuICAgICAgICBlbC5xdWVyeVNlbGVjdG9yQWxsKFwiLmZlYXR1cmUtY2FyZFwiKS5mb3JFYWNoKChlLCBpbmRleCkgPT4ge1xyXG4gICAgICAgICAgICBjb25zdCBkZWxheSA9IGluZGV4ID09IDAgPyAwIDogaW5kZXggKiAyMDBcclxuXHJcbiAgICAgICAgICAgIG5ldyBBbmltYXRpb25TZXQoeyB3YWl0Rm9yVXNlclNjcm9sbDogdHJ1ZSwgZWw6IGUsIGR1cmF0aW9uOiA1MDAsIHNtb290aDogdHJ1ZSwgZGVsYXk6IGRlbGF5IH0pXHJcbiAgICAgICAgICAgICAgICAuZmFkZUluKClcclxuICAgICAgICAgICAgICAgIC5zbGlkZUluKClcclxuICAgICAgICB9KVxyXG4gICAgfSlcclxuICAgIHJldHVyblxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJmZWF0dXJlLWNhcmRzXCI+XHJcbiAgICAgICAgICAgICR7cHJvcHMubWFwKGl0ZW0gPT4ge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgaW1hZ2UgPSBpdGVtLmltYWdlXHJcbiAgICAgICAgICAgICAgICBjb25zdCB0aXRsZSA9IGl0ZW0udGl0bGVcclxuICAgICAgICAgICAgICAgIGNvbnN0IGRlc2NyaXB0aW9uID0gaXRlbS5kZXNjcmlwdGlvblxyXG5cclxuICAgICAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmZWF0dXJlLWNhcmRcIj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzcz1cIiZfX2ltYWdlXCIgc3JjPVwiJHtpbWFnZX1cIj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiZfX3RpdGxlXCI+JHt0aXRsZX08L2Rpdj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIiZfX2Rlc2NyaXB0aW9uXCI+JHtkZXNjcmlwdGlvbn08L2Rpdj5cclxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgfSl9XHJcbiAgICAgICAgPC9kaXY+XHJcbn0iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztFQUVjQSxpQkFBaUIsR0FBeEJDLGNBQUE7SUFBQTtJQUFBO0lBQUE7RUFBQTtJQUFBLFNBQUFDLGFBQUEsQ0FBQUMsWUFBQTtJQUFBLFNBQUFELGFBQUEsQ0FBQUMsWUFBQTtJQUFBLGVBQUFELGFBQUEsQ0FBQUMsWUFBQTtFQUFBLEtBSVAsQ0FBQztFQUVnQkMscUJBQXFCO0lBQUEsTUFBQUEscUJBQUEsR0FBQUEsQ0FBQUMsS0FBQSxVQUFBQyxhQUFBO01BQUEsTUFBQUMsVUFBQTtNQUFBLE1BQUFDLFlBQUE7TUFBQSxNQUFBQyxZQUFBO01BQUEsSUFBQUMsV0FBQTtNQUFBLElBQUFDLFVBQUE7TUFBQSxJQUFBQyxRQUFBO01BQUEsSUFBQUMsUUFBQTtNQUFBLE1BQUFDLE1BQUEsR0FBQUMsR0FBQSxJQUFBSixVQUFBLEdBQUFLLE1BQUEsQ0FBQUMsZ0JBQUEsQ0FBQU4sVUFBQSxFQUFBSyxNQUFBLENBQUFFLHlCQUFBLENBQUFILEdBQUEsS0FBQVIsVUFBQSxDQUFBWSxNQUFBLENBQUFULFdBQUEsT0FBQVUsRUFBQSxJQUFBSixNQUFBLENBQUFDLGdCQUFBLENBQUFHLEVBQUEsRUFBQUosTUFBQSxDQUFBRSx5QkFBQSxDQUFBSCxHQUFBO01BQUEsTUFBQU0sT0FBQSxHQUFBQyxFQUFBLElBQUFYLFVBQUEsR0FBQVcsRUFBQSxDQUFBWCxVQUFBLElBQUFKLFVBQUEsQ0FBQWdCLElBQUEsQ0FBQUQsRUFBQTtNQUFBLE1BQUFFLFNBQUEsR0FBQUYsRUFBQSxJQUFBVixRQUFBLEdBQUFBLFFBQUEsQ0FBQWEsT0FBQSxDQUFBSCxFQUFBLElBQUFkLFlBQUEsQ0FBQWUsSUFBQSxDQUFBRCxFQUFBO01BQUEsTUFBQUksU0FBQSxHQUFBSixFQUFBLElBQUFWLFFBQUEsR0FBQUEsUUFBQSxDQUFBZSxPQUFBLENBQUFMLEVBQUEsSUFBQWIsWUFBQSxDQUFBYyxJQUFBLENBQUFELEVBQUE7TUFBQSxNQUFBTSxTQUFBLEdBQUFBLENBQUEsS0FBQWhCLFFBQUEsR0FBQUEsUUFBQSxDQUFBaUIsSUFBQSxLQUFBaEIsUUFBQTtNQUFBaUIsbUJBQUEsQ0FBQXpCLEtBQUEsRUFBQTBCLFVBQUEsS0FBQUEsVUFBQSxHQUFBN0IsYUFBQSxDQUFBQyxZQUFBLDhCQUFBSCxpQkFBQTtNQUNsQ3FCLE9BQU8sQ0FBRUQsRUFBRSxJQUFLO1FBQ1pBLEVBQUUsQ0FBQ1ksZ0JBQWdCLENBQUMsZUFBZSxDQUFDLENBQUNDLE9BQU8sQ0FBQyxDQUFDQyxDQUFDLEVBQUVDLEtBQUssS0FBSztVQUN2RCxNQUFNQyxLQUFLLEdBQUdELEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxHQUFHQSxLQUFLLEdBQUcsR0FBRztVQUUxQyxJQUFJRSxZQUFZLENBQUM7WUFBRUMsaUJBQWlCLEVBQUUsSUFBSTtZQUFFbEIsRUFBRSxFQUFFYyxDQUFDO1lBQUVLLFFBQVEsRUFBRSxHQUFHO1lBQUVDLE1BQU0sRUFBRSxJQUFJO1lBQUVKLEtBQUssRUFBRUE7VUFBTSxDQUFDLENBQUMsQ0FDMUZLLE1BQU0sQ0FBQyxDQUFDLENBQ1JDLE9BQU8sQ0FBQyxDQUFDO1FBQ2xCLENBQUMsQ0FBQztNQUNOLENBQUMsQ0FBQztNQUFBLE1BQUFDLE1BQUE7UUFBQSxNQUFBQyxLQUFBLEdBQUFDLFFBQUE7UUFBQSxNQUFBQyxNQUFBLEdBQUFDLFNBQUEsQ0FBQUgsS0FBQTtRQUFBSSxRQUFBLENBQUFGLE1BQUEsUUFHUXpDLEtBQUssRUFBSzRDLElBQUksSUFBSTtVQUNoQixNQUFNQyxLQUFLLEdBQUFDLFlBQUEsT0FBR0YsSUFBQSxDQUFBRyxDQUFBLENBQUtGLEtBQUs7VUFDeEIsTUFBTUcsS0FBSyxHQUFBRixZQUFBLE9BQUdGLElBQUEsQ0FBQUcsQ0FBQSxDQUFLQyxLQUFLO1VBQ3hCLE1BQU1DLFdBQVcsR0FBQUgsWUFBQSxPQUFHRixJQUFBLENBQUFHLENBQUEsQ0FBS0UsV0FBVztVQUVwQztZQUFBLE1BQUFWLEtBQUEsR0FBQVcsUUFBQTtZQUFBLE1BQUFULE1BQUEsR0FBQUMsU0FBQSxDQUFBSCxLQUFBO1lBQUEsTUFBQVksTUFBQSxHQUFBQyxRQUFBLENBQUFYLE1BQUE7WUFBQSxNQUFBWSxNQUFBLEdBQUFYLFNBQUEsQ0FBQVMsTUFBQTtZQUFBLE1BQUFHLE1BQUEsR0FBQUYsUUFBQSxDQUFBRCxNQUFBO1lBQUEsTUFBQUksTUFBQSxHQUFBYixTQUFBLENBQUFZLE1BQUE7WUFBQUUsUUFBQSxDQUFBZixNQUFBLG9CQUFBZ0IsS0FBQSxDQUFBWixLQUFBLENBQUFFLENBQUE7WUFBQVcsVUFBQSxDQUFBTCxNQUFBLFFBQUFMLEtBQUEsQ0FBQUQsQ0FBQTtZQUFBVyxVQUFBLENBQUFILE1BQUEsUUFBQU4sV0FBQSxDQUFBRixDQUFBO1lBQUEsT0FBQVIsS0FBQTtVQUFBO1FBTUosQ0FBQztRQUFBLE9BQUFBLEtBQUE7TUFBQTtNQUFBb0IsV0FBQSxDQUFBckIsTUFBQTtNQUFBaEMsVUFBQSxHQUFBZ0MsTUFBQTtNQUFBLFdBQUFyQixFQUFBLElBQUFmLFVBQUEsQ0FBQVksTUFBQSxLQUFBRyxFQUFBLENBQUFxQixNQUFBO01BQUEvQixRQUFBLEdBQUFxRCxhQUFBLENBQUF0QixNQUFBLEVBQUFuQyxZQUFBLEVBQUFDLFlBQUE7TUFBQSxJQUFBSSxRQUFBLEVBQUFELFFBQUEsQ0FBQWlCLElBQUE7TUFBQSxPQUFBYyxNQUFBO0lBQUEsR0FBQXRDLEtBQUE7SUFBQUQscUJBQUEsQ0FBQUUsYUFBQTtJQUFBRixxQkFBQSxDQUFBOEQsVUFBQSxHQUFBQyxNQUFBLENBQUFDLElBQUEsQ0FBQUMsR0FBQTtJQUFBLE9BQUFqRSxxQkFBQTtFQUFBO0FBQUEsU0FBQWtFLE9BQUE7RUFBQUMscUJBQUEsQ0FBQUQsT0FBQTtBQUFBIiwiaWdub3JlTGlzdCI6W119