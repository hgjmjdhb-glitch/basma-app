import Foundation
import WebKit

/// يخدم ملفات التطبيق من داخل الآيفون على basma://app/...
/// الملف إذا مو موجود محلياً ينجاب من السيرفر.
final class SchemeHandler: NSObject, WKURLSchemeHandler {
    private var stopped = Set<ObjectIdentifier>()

    static let mimes: [String: String] = [
        "html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8", "mjs": "text/javascript; charset=utf-8",
        "css": "text/css; charset=utf-8", "json": "application/json; charset=utf-8", "txt": "text/plain; charset=utf-8",
        "png": "image/png", "jpg": "image/jpeg", "jpeg": "image/jpeg", "webp": "image/webp", "gif": "image/gif",
        "svg": "image/svg+xml", "ico": "image/x-icon", "mp3": "audio/mpeg", "wav": "audio/wav", "ogg": "audio/ogg",
        "m4a": "audio/mp4", "mp4": "video/mp4", "webm": "video/webm", "woff": "font/woff", "woff2": "font/woff2",
        "ttf": "font/ttf", "pdf": "application/pdf", "webmanifest": "application/manifest+json"
    ]
    static func mime(_ path: String) -> String {
        let ext = (path as NSString).pathExtension.lowercased()
        return mimes[ext] ?? "application/octet-stream"
    }

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return }
        var path = url.path
        if path.isEmpty || path == "/" { path = "/index.html" }
        let rel = String(path.dropFirst())

        if let data = Updater.localData(rel) {
            respond(task, url, data, Self.mime(rel), range: task.request.value(forHTTPHeaderField: "Range"))
            return
        }
        // مو موجود محلياً: نجيبه من السيرفر
        guard var c = URLComponents(url: url, resolvingAgainstBaseURL: false) else { return }
        c.scheme = "https"; c.host = WebVC.host
        guard let remote = c.url else { task.didFailWithError(URLError(.badURL)); return }
        let id = ObjectIdentifier(task)
        URLSession.shared.dataTask(with: remote) { [weak self] d, r, e in
            DispatchQueue.main.async {
                guard let self = self else { return }
                if self.stopped.remove(id) != nil { return }
                if let d = d, let h = r as? HTTPURLResponse, h.statusCode == 200 {
                    self.respond(task, url, d, h.mimeType.map { Self.mimes[$0] ?? $0 } ?? Self.mime(rel), range: nil)
                } else {
                    let resp = HTTPURLResponse(url: url, statusCode: 404, httpVersion: "HTTP/1.1",
                                               headerFields: ["Content-Type": "text/plain"])!
                    task.didReceive(resp); task.didReceive(Data()); task.didFinish()
                }
            }
        }.resume()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {
        stopped.insert(ObjectIdentifier(task))
    }

    private func respond(_ t: WKURLSchemeTask, _ url: URL, _ data: Data, _ mime: String, range: String?) {
        var body = data
        var status = 200
        var headers: [String: String] = ["Content-Type": mime, "Access-Control-Allow-Origin": "*",
                                         "Cache-Control": "no-cache", "Accept-Ranges": "bytes"]
        if let r = range, r.hasPrefix("bytes="), !data.isEmpty {
            let parts = r.dropFirst(6).split(separator: "-", omittingEmptySubsequences: false)
            let s = Int(parts.first ?? "") ?? 0
            var e = parts.count > 1 ? (Int(parts[1]) ?? data.count - 1) : data.count - 1
            e = min(e, data.count - 1)
            if s <= e {
                body = data.subdata(in: s..<(e + 1)); status = 206
                headers["Content-Range"] = "bytes \(s)-\(e)/\(data.count)"
            }
        }
        headers["Content-Length"] = "\(body.count)"
        let resp = HTTPURLResponse(url: url, statusCode: status, httpVersion: "HTTP/1.1", headerFields: headers)!
        t.didReceive(resp)
        t.didReceive(body)
        t.didFinish()
    }
}
