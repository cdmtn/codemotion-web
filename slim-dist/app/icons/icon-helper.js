import "../../external/core.js";
const _slimSpec0 = __type_spec__(__type_ref__("number")),
  _slimSpec1 = __type_spec__(__type_ref__("string"));
export function defineStroke(stokeWidth) {
  stokeWidth == null || typeof stokeWidth === "number" && stokeWidth === stokeWidth || __typed_parameter__(stokeWidth, _slimSpec0, null, "stokeWidth", true, "defineStroke: argument \"stokeWidth\" expected number, got ");
  return stokeWidth == undefined ? 2 : stokeWidth;
}
export function defineColor(color) {
  color == null || typeof color === "string" || __typed_parameter__(color, _slimSpec1, null, "color", true, "defineColor: argument \"color\" expected string, got ");
  return color == undefined ? "var(--text-color)" : color;
}
try {} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJkZWZpbmVTdHJva2UiLCJzdG9rZVdpZHRoIiwiX190eXBlZF9wYXJhbWV0ZXJfXyIsIl9zbGltU3BlYzAiLCJ1bmRlZmluZWQiLCJkZWZpbmVDb2xvciIsImNvbG9yIiwiX3NsaW1TcGVjMSIsIl9fZXJyX18iLCJfX2hhbmRsZV9zeW5jX2Vycm9yX18iXSwic291cmNlcyI6WyJEOi9kZXYvY29kZW1vdGlvbi13ZWIvYXBwL2ljb25zL2ljb24taGVscGVyLnNsaW0iXSwic291cmNlc0NvbnRlbnQiOlsiZXhwb3J0IGZ1bmMgZGVmaW5lU3Ryb2tlKHN0b2tlV2lkdGg/OiBudW1iZXIpIHtcclxuICAgIHJldHVybiBzdG9rZVdpZHRoID09IHVuZGVmaW5lZCA/IDIgOiBzdG9rZVdpZHRoXHJcbn1cclxuZXhwb3J0IGZ1bmMgZGVmaW5lQ29sb3IoY29sb3I/OiBzdHJpbmcpIHtcclxuICAgIHJldHVybiBjb2xvciA9PSB1bmRlZmluZWQgPyBcInZhcigtLXRleHQtY29sb3IpXCIgOiBjb2xvclxyXG59Il0sIm1hcHBpbmdzIjoiOzs7QUFBQSxPQUFPLFNBQUtBLFlBQVlBLENBQUNDLFVBQW1CLEVBQUU7RUFBQUEsVUFBQSxtQkFBQUEsVUFBQSxpQkFBQUEsVUFBQSxLQUFBQSxVQUFBLElBQUFDLG1CQUFBLENBQUFELFVBQUEsRUFBQUUsVUFBQTtFQUMxQyxPQUFPRixVQUFVLElBQUlHLFNBQVMsR0FBRyxDQUFDLEdBQUdILFVBQVU7QUFDbkQ7QUFDQSxPQUFPLFNBQUtJLFdBQVdBLENBQUNDLEtBQWMsRUFBRTtFQUFBQSxLQUFBLG1CQUFBQSxLQUFBLGlCQUFBSixtQkFBQSxDQUFBSSxLQUFBLEVBQUFDLFVBQUE7RUFDcEMsT0FBT0QsS0FBSyxJQUFJRixTQUFTLEdBQUcsbUJBQW1CLEdBQUdFLEtBQUs7QUFDM0Q7QUFBQyxjQUFBRSxPQUFBO0VBQUFDLHFCQUFBLENBQUFELE9BQUE7QUFBQSIsImlnbm9yZUxpc3QiOltdfQ==