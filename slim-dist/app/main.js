import "../external/core.js";
import { Server, ServerInstance } from "../@slim/server.js";
import { App } from "./pages/app.js";
import { loadPage } from "./api/loaders/main.js";
import { loadDocs } from "./api/loaders/main.js";
import { GetDocItem } from "./api/doc-item.js";
try {
  const server = __typed_variable__(new Server(), __type_spec__(__type_ref__("ServerInstance", () => ServerInstance)), null, "server");
  const serverSettings = {
    head: [`/public/css/main.css`, `/vendor/overlayscrollbars/styles/overlayscrollbars.min.css`, `/vendor/highlight.js/styles/vs-dark.css`],
    icon: `/public/media/icon.png`,
    title: "CodeMotion",
    meta: [{
      name: "viewport",
      content: "width=device-width, initial-scale=1.0"
    }]
  };
  server.page("/{...path}", props => App(props), {
    ...serverSettings,
    hydrate: App,
    load: [loadPage, loadDocs]
  });
  server.get("/api/docs/{name}", async (req, res, params) => {
    const item = await GetDocItem(params.name);
    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    };
    if (!item) {
      res.writeHead(404, headers);
      res.end(JSON.stringify({
        error: "not found"
      }));
      return;
    }
    res.writeHead(200, headers);
    res.end(JSON.stringify(item));
  });
  server.start();
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJzZXJ2ZXIiLCJfX3R5cGVkX3ZhcmlhYmxlX18iLCJTZXJ2ZXIiLCJfX3R5cGVfc3BlY19fIiwiX190eXBlX3JlZl9fIiwiU2VydmVySW5zdGFuY2UiLCJzZXJ2ZXJTZXR0aW5ncyIsImhlYWQiLCJpY29uIiwidGl0bGUiLCJtZXRhIiwibmFtZSIsImNvbnRlbnQiLCJwYWdlIiwicHJvcHMiLCJBcHAiLCJoeWRyYXRlIiwibG9hZCIsImxvYWRQYWdlIiwibG9hZERvY3MiLCJnZXQiLCJyZXEiLCJyZXMiLCJwYXJhbXMiLCJpdGVtIiwiR2V0RG9jSXRlbSIsImhlYWRlcnMiLCJ3cml0ZUhlYWQiLCJlbmQiLCJKU09OIiwic3RyaW5naWZ5IiwiZXJyb3IiLCJzdGFydCIsIl9fZXJyX18iLCJfX2hhbmRsZV9zeW5jX2Vycm9yX18iXSwic291cmNlcyI6WyJEOi9kZXYvY29kZW1vdGlvbi13ZWIvYXBwL21haW4uc2xpbSJdLCJzb3VyY2VzQ29udGVudCI6WyJ1c2UgeyBTZXJ2ZXIsIFNlcnZlckluc3RhbmNlIH0gZnJvbSBAc2xpbS9zZXJ2ZXJcclxuXHJcbnVzZSB7IEFwcCB9IGZyb20gXCIuL3BhZ2VzL2FwcFwiXHJcblxyXG51c2UgeyBsb2FkUGFnZSB9IGZyb20gXCIuL2FwaS9sb2FkZXJzL21haW5cIlxyXG51c2UgeyBsb2FkRG9jcyB9IGZyb20gXCIuL2FwaS9sb2FkZXJzL21haW5cIlxyXG5cclxudXNlIHsgR2V0RG9jSXRlbSB9IGZyb20gXCIuL2FwaS9kb2MtaXRlbVwiXHJcblxyXG5jb25zdCBzZXJ2ZXI6IFNlcnZlckluc3RhbmNlID0gbmV3IFNlcnZlcigpXHJcbmNvbnN0IHNlcnZlclNldHRpbmdzID0ge1xyXG4gICAgaGVhZDogW1xyXG4gICAgICAgIGAvcHVibGljL2Nzcy9tYWluLmNzc2AsXHJcbiAgICAgICAgYC92ZW5kb3Ivb3ZlcmxheXNjcm9sbGJhcnMvc3R5bGVzL292ZXJsYXlzY3JvbGxiYXJzLm1pbi5jc3NgLFxyXG4gICAgICAgIGAvdmVuZG9yL2hpZ2hsaWdodC5qcy9zdHlsZXMvdnMtZGFyay5jc3NgXHJcbiAgICBdLFxyXG4gICAgaWNvbjogYC9wdWJsaWMvbWVkaWEvaWNvbi5wbmdgLFxyXG4gICAgdGl0bGU6IFwiQ29kZU1vdGlvblwiLFxyXG4gICAgbWV0YTogW1xyXG4gICAgICAgIHtcclxuICAgICAgICAgICAgbmFtZTogXCJ2aWV3cG9ydFwiLFxyXG4gICAgICAgICAgICBjb250ZW50OiBcIndpZHRoPWRldmljZS13aWR0aCwgaW5pdGlhbC1zY2FsZT0xLjBcIlxyXG4gICAgICAgIH1cclxuICAgIF1cclxufVxyXG5cclxuc2VydmVyLnBhZ2UoXCIvey4uLnBhdGh9XCIsIHByb3BzID0+IEFwcChwcm9wcyksIHtcclxuICAgIC4uLnNlcnZlclNldHRpbmdzLFxyXG4gICAgaHlkcmF0ZTogQXBwLFxyXG4gICAgbG9hZDogW1xyXG4gICAgICAgIGxvYWRQYWdlLFxyXG4gICAgICAgIGxvYWREb2NzXHJcbiAgICBdXHJcbn0pXHJcbnNlcnZlci5nZXQoXCIvYXBpL2RvY3Mve25hbWV9XCIsIGFzeW5jIChyZXEsIHJlcywgcGFyYW1zKSA9PiB7XHJcbiAgICBjb25zdCBpdGVtID0gYXdhaXQgR2V0RG9jSXRlbShwYXJhbXMubmFtZSlcclxuXHJcbiAgICBjb25zdCBoZWFkZXJzID0geyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb247IGNoYXJzZXQ9dXRmLThcIiwgXCJDYWNoZS1Db250cm9sXCI6IFwibm8tc3RvcmVcIiB9XHJcblxyXG4gICAgaWYgKCFpdGVtKSB7XHJcbiAgICAgICAgcmVzLndyaXRlSGVhZCg0MDQsIGhlYWRlcnMpXHJcbiAgICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeSh7IGVycm9yOiBcIm5vdCBmb3VuZFwiIH0pKVxyXG4gICAgICAgIHJldHVyblxyXG4gICAgfVxyXG5cclxuICAgIHJlcy53cml0ZUhlYWQoMjAwLCBoZWFkZXJzKVxyXG4gICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeShpdGVtKSlcclxufSlcclxuXHJcbnNlcnZlci5zdGFydCgpIl0sIm1hcHBpbmdzIjoiOzs7Ozs7O0VBU0EsTUFBTUEsTUFBc0IsR0FBR0Msa0JBQUEsS0FBSUMsTUFBTSxDQUFDLENBQUMsRUFBQUMsYUFBQSxDQUFBQyxZQUFBLHlCQUFBQyxjQUFBLGtCQUFELENBQUM7RUFDM0MsTUFBTUMsY0FBYyxHQUFHO0lBQ25CQyxJQUFJLEVBQUUsQ0FDRixzQkFBc0IsRUFDdEIsNERBQTRELEVBQzVELHlDQUF5QyxDQUM1QztJQUNEQyxJQUFJLEVBQUUsd0JBQXdCO0lBQzlCQyxLQUFLLEVBQUUsWUFBWTtJQUNuQkMsSUFBSSxFQUFFLENBQ0Y7TUFDSUMsSUFBSSxFQUFFLFVBQVU7TUFDaEJDLE9BQU8sRUFBRTtJQUNiLENBQUM7RUFFVCxDQUFDO0VBRURaLE1BQU0sQ0FBQ2EsSUFBSSxDQUFDLFlBQVksRUFBRUMsS0FBSyxJQUFJQyxHQUFHLENBQUNELEtBQUssQ0FBQyxFQUFFO0lBQzNDLEdBQUdSLGNBQWM7SUFDakJVLE9BQU8sRUFBRUQsR0FBRztJQUNaRSxJQUFJLEVBQUUsQ0FDRkMsUUFBUSxFQUNSQyxRQUFRO0VBRWhCLENBQUMsQ0FBQztFQUNGbkIsTUFBTSxDQUFDb0IsR0FBRyxDQUFDLGtCQUFrQixFQUFFLE9BQU9DLEdBQUcsRUFBRUMsR0FBRyxFQUFFQyxNQUFNLEtBQUs7SUFDdkQsTUFBTUMsSUFBSSxHQUFHLE1BQU1DLFVBQVUsQ0FBQ0YsTUFBTSxDQUFDWixJQUFJLENBQUM7SUFFMUMsTUFBTWUsT0FBTyxHQUFHO01BQUUsY0FBYyxFQUFFLGlDQUFpQztNQUFFLGVBQWUsRUFBRTtJQUFXLENBQUM7SUFFbEcsSUFBSSxDQUFDRixJQUFJLEVBQUU7TUFDUEYsR0FBRyxDQUFDSyxTQUFTLENBQUMsR0FBRyxFQUFFRCxPQUFPLENBQUM7TUFDM0JKLEdBQUcsQ0FBQ00sR0FBRyxDQUFDQyxJQUFJLENBQUNDLFNBQVMsQ0FBQztRQUFFQyxLQUFLLEVBQUU7TUFBWSxDQUFDLENBQUMsQ0FBQztNQUMvQztJQUNKO0lBRUFULEdBQUcsQ0FBQ0ssU0FBUyxDQUFDLEdBQUcsRUFBRUQsT0FBTyxDQUFDO0lBQzNCSixHQUFHLENBQUNNLEdBQUcsQ0FBQ0MsSUFBSSxDQUFDQyxTQUFTLENBQUNOLElBQUksQ0FBQyxDQUFDO0VBQ2pDLENBQUMsQ0FBQztFQUVGeEIsTUFBTSxDQUFDZ0MsS0FBSyxDQUFDLENBQUM7QUFBQSxTQUFBQyxPQUFBO0VBQUFDLHFCQUFBLENBQUFELE9BQUE7QUFBQSIsImlnbm9yZUxpc3QiOltdfQ==