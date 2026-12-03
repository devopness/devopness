/* eslint-disable @typescript-eslint/no-unused-vars -- CloudFront Function entry point */

/**
 * CloudFront Function (viewer-request) to 301 non-canonical docs hosts to
 * `https://<CANONICAL_HOST>/docs/...` with a single hop and matching paths.
 *
 * CloudFront Functions cannot read `DEVOPNESS_URL_SITE`; keep `CANONICAL_HOST` in sync with
 * production `docs/.env` (see `.env.example`).
 *
 * Attach to distributions that serve docs on:
 * - `www.devopness.com` (paths under `/docs/`)
 * - `docs.devopness.com` (site root or `/docs/` prefix)
 *
 * Does not handle apex `devopness.com` marketing routes outside `/docs/`.
 */
var CANONICAL_HOST = "devopness.com";

function handler(event) {
  var request = event.request;
  var host = request.headers.host.value.toLowerCase();
  var uri = request.uri;
  var qs = request.querystring;

  var query = "";
  if (qs && Object.keys(qs).length > 0) {
    var parts = [];
    for (var key in qs) {
      if (!Object.prototype.hasOwnProperty.call(qs, key)) continue;
      var entry = qs[key];
      if (entry.multiValue) {
        for (var i = 0; i < entry.multiValue.length; i++) {
          parts.push(encodeURIComponent(key) + "=" + encodeURIComponent(entry.multiValue[i].value));
        }
      } else if (entry.value !== undefined) {
        parts.push(encodeURIComponent(key) + "=" + encodeURIComponent(entry.value));
      }
    }
    if (parts.length > 0) query = "?" + parts.join("&");
  }

  function ensureTrailingSlash(path) {
    if (path === "/docs" || path === "/docs/") return "/docs/";
    if (path.endsWith("/")) return path;
    var lastSegment = path.split("/").pop();
    if (lastSegment && lastSegment.indexOf(".") !== -1) return path;
    return path + "/";
  }

  function redirect(targetPath) {
    return {
      statusCode: 301,
      statusDescription: "Moved Permanently",
      headers: {
        location: { value: "https://" + CANONICAL_HOST + ensureTrailingSlash(targetPath) + query },
        "cache-control": { value: "public, max-age=300" },
      },
    };
  }

  if (host === "www.devopness.com" && (uri === "/docs" || uri.indexOf("/docs/") === 0)) {
    return redirect(uri);
  }

  if (host === "docs.devopness.com") {
    var target =
      uri.indexOf("/docs/") === 0 || uri === "/docs" ? uri : "/docs" + (uri === "/" ? "/" : uri);
    return redirect(target);
  }

  return request;
}
