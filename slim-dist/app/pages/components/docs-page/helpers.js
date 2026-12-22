import "../../../../external/core.js";
import { parseMD } from "../../../src/md-parser.js";
import { formatDate } from "../../tools/helpers.js";
const _slimSpec0 = __type_spec__(__type_ref__("object")),
  _slimSpec1 = __type_spec__(__type_ref__("string"));
export async function formatDocumentationData(data) {
  __typed_parameter__(data, _slimSpec0, null, "data", false, "function \"formatDocumentationData\": argument<0> \"data\" expected object, got ");
  const name = data.name;
  const content = await parseMD(data.content);
  const category = data.category;
  const date = formatDate(data.date, true);
  return __typed_return__({
    name: name,
    content: content,
    category: category,
    date: date
  }, _slimSpec0, "formatDocumentationData");
}
export function formatDocName(str) {
  typeof str === "string" || __typed_parameter__(str, _slimSpec1, null, "str", false, "function \"formatDocName\": argument<0> \"str\" expected string, got ");
  return str.trim().replace(/\s+/g, "-").toLowerCase();
}
try {} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJmb3JtYXREb2N1bWVudGF0aW9uRGF0YSIsImRhdGEiLCJfX3R5cGVkX3BhcmFtZXRlcl9fIiwiX3NsaW1TcGVjMCIsIm5hbWUiLCJjb250ZW50IiwicGFyc2VNRCIsImNhdGVnb3J5IiwiZGF0ZSIsImZvcm1hdERhdGUiLCJfX3R5cGVkX3JldHVybl9fIiwiZm9ybWF0RG9jTmFtZSIsInN0ciIsIl9zbGltU3BlYzEiLCJ0cmltIiwicmVwbGFjZSIsInRvTG93ZXJDYXNlIiwiX19lcnJfXyIsIl9faGFuZGxlX3N5bmNfZXJyb3JfXyJdLCJzb3VyY2VzIjpbIkQ6L2Rldi9jb2RlbW90aW9uLXdlYi9hcHAvcGFnZXMvY29tcG9uZW50cy9kb2NzLXBhZ2UvaGVscGVycy5zbGltIl0sInNvdXJjZXNDb250ZW50IjpbInVzZSB7IHBhcnNlTUQgfSBmcm9tIFwiLi4vLi4vLi4vc3JjL21kLXBhcnNlclwiXHJcbnVzZSB7IGZvcm1hdERhdGUgfSBmcm9tIFwiLi4vLi4vdG9vbHMvaGVscGVyc1wiXHJcblxyXG5leHBvcnQgYXN5bmMgZnVuYyBmb3JtYXREb2N1bWVudGF0aW9uRGF0YShkYXRhOiBvYmplY3QpOiBvYmplY3Qge1xyXG4gICAgY29uc3QgbmFtZSA9IGRhdGEubmFtZVxyXG4gICAgY29uc3QgY29udGVudCA9IGF3YWl0IHBhcnNlTUQoZGF0YS5jb250ZW50KVxyXG4gICAgY29uc3QgY2F0ZWdvcnkgPSBkYXRhLmNhdGVnb3J5XHJcbiAgICBjb25zdCBkYXRlID0gZm9ybWF0RGF0ZShkYXRhLmRhdGUsIHRydWUpXHJcblxyXG4gICAgcmV0dXJuIHtcclxuICAgICAgICBuYW1lOiBuYW1lLFxyXG4gICAgICAgIGNvbnRlbnQ6IGNvbnRlbnQsXHJcbiAgICAgICAgY2F0ZWdvcnk6IGNhdGVnb3J5LFxyXG4gICAgICAgIGRhdGU6IGRhdGVcclxuICAgIH1cclxufVxyXG5leHBvcnQgZnVuYyBmb3JtYXREb2NOYW1lKHN0cjogc3RyaW5nKTogc3RyaW5nIHtcclxuICAgIHJldHVybiBzdHIudHJpbSgpLnJlcGxhY2UoL1xccysvZywgXCItXCIpLnRvTG93ZXJDYXNlKCk7XHJcbn0iXSwibWFwcGluZ3MiOiI7Ozs7O0FBR0EsT0FBTyxlQUFXQSx1QkFBdUJBLENBQUNDLElBQVksRUFBVTtFQUFBQyxtQkFBQSxDQUFBRCxJQUFBLEVBQUFFLFVBQUE7RUFDNUQsTUFBTUMsSUFBSSxHQUFHSCxJQUFJLENBQUNHLElBQUk7RUFDdEIsTUFBTUMsT0FBTyxHQUFHLE1BQU1DLE9BQU8sQ0FBQ0wsSUFBSSxDQUFDSSxPQUFPLENBQUM7RUFDM0MsTUFBTUUsUUFBUSxHQUFHTixJQUFJLENBQUNNLFFBQVE7RUFDOUIsTUFBTUMsSUFBSSxHQUFHQyxVQUFVLENBQUNSLElBQUksQ0FBQ08sSUFBSSxFQUFFLElBQUksQ0FBQztFQUV4QyxPQUFBRSxnQkFBQSxDQUFPO0lBQ0hOLElBQUksRUFBRUEsSUFBSTtJQUNWQyxPQUFPLEVBQUVBLE9BQU87SUFDaEJFLFFBQVEsRUFBRUEsUUFBUTtJQUNsQkMsSUFBSSxFQUFFQTtFQUNWLENBQUMsRUFBQUwsVUFBQTtBQUNMO0FBQ0EsT0FBTyxTQUFLUSxhQUFhQSxDQUFDQyxHQUFXLEVBQVU7RUFBQSxPQUFBQSxHQUFBLGlCQUFBVixtQkFBQSxDQUFBVSxHQUFBLEVBQUFDLFVBQUE7RUFDM0MsT0FBT0QsR0FBRyxDQUFDRSxJQUFJLENBQUMsQ0FBQyxDQUFDQyxPQUFPLENBQUMsTUFBTSxFQUFFLEdBQUcsQ0FBQyxDQUFDQyxXQUFXLENBQUMsQ0FBQztBQUN4RDtBQUFDLGNBQUFDLE9BQUE7RUFBQUMscUJBQUEsQ0FBQUQsT0FBQTtBQUFBIiwiaWdub3JlTGlzdCI6W119