import Foundation

/// التحديث الصامت (نفس فكرة نسخة الأندرويد):
/// يقارن files.json بالسيرفر، ينزّل بس الملفات المتغيرة لمجلد مؤقت، وبالفتح الجاي ينقلها مكان القديمة.
enum Updater {
    static let base = "https://\(WebVC.host)/"

    static var support: URL {
        let u = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        try? FileManager.default.createDirectory(at: u, withIntermediateDirectories: true)
        return u
    }
    static var live: URL { support.appendingPathComponent("www", isDirectory: true) }
    static var pend: URL { support.appendingPathComponent("www_next", isDirectory: true) }
    static var bundled: URL? { Bundle.main.url(forResource: "www", withExtension: nil) }

    /// ملف محلي: أول من التحديثات، وإلا من الملفات المخزونة بالتطبيق
    static func localData(_ rel: String) -> Data? {
        if rel.isEmpty || rel.contains("..") { return nil }
        if let d = try? Data(contentsOf: live.appendingPathComponent(rel)) { return d }
        if let b = bundled, let d = try? Data(contentsOf: b.appendingPathComponent(rel)) { return d }
        return nil
    }

    static func manifest(_ dir: URL?) -> [String: Any]? {
        guard let dir = dir, let d = try? Data(contentsOf: dir.appendingPathComponent("files.json")) else { return nil }
        return (try? JSONSerialization.jsonObject(with: d)) as? [String: Any]
    }
    static func localManifest() -> [String: Any]? { manifest(live) ?? manifest(bundled) }
    static func str(_ v: Any?) -> String { v.map { "\($0)" } ?? "" }
    static var version: String { let v = str(localManifest()?["v"]); return v.isEmpty ? "?" : v }

    /// بالفتح: إذا التطبيق نفسه تحدّث من المتجر نمسح التحديثات القديمة، وإذا أكو تحديث جاهز ننقله
    static func applyPending() {
        let fm = FileManager.default
        let bv = str(manifest(bundled)?["v"])
        if UserDefaults.standard.string(forKey: "bundleV") != bv {
            try? fm.removeItem(at: live); try? fm.removeItem(at: pend)
            UserDefaults.standard.set(bv, forKey: "bundleV")
        }
        let ready = pend.appendingPathComponent(".ready")
        guard fm.fileExists(atPath: ready.path) else { return }
        try? fm.removeItem(at: ready)
        for rel in (fm.subpaths(atPath: pend.path) ?? []) {
            let src = pend.appendingPathComponent(rel)
            var isDir: ObjCBool = false
            if !fm.fileExists(atPath: src.path, isDirectory: &isDir) || isDir.boolValue { continue }
            let dst = live.appendingPathComponent(rel)
            try? fm.createDirectory(at: dst.deletingLastPathComponent(), withIntermediateDirectories: true)
            try? fm.removeItem(at: dst)
            try? fm.copyItem(at: src, to: dst)
        }
        try? fm.removeItem(at: pend)
    }

    static func checkInBackground() {
        Task.detached(priority: .background) {
            do {
                let fm = FileManager.default
                guard let ru = URL(string: base + "files.json?t=\(Int(Date().timeIntervalSince1970))") else { return }
                let (rd, rr) = try await URLSession.shared.data(from: ru)
                guard (rr as? HTTPURLResponse)?.statusCode == 200,
                      let remote = try JSONSerialization.jsonObject(with: rd) as? [String: Any],
                      let rf = remote["files"] as? [String: Any] else { return }
                let local = localManifest()
                if str(remote["v"]) == str(local?["v"]) { return }
                let lf = local?["files"] as? [String: Any] ?? [:]
                try? fm.removeItem(at: pend)
                try fm.createDirectory(at: pend, withIntermediateDirectories: true)
                for (k, hv) in rf {
                    let h = str(hv)
                    if str(lf[k]) == h { continue }
                    guard let enc = k.addingPercentEncoding(withAllowedCharacters: .urlPathAllowed),
                          let u = URL(string: base + enc + "?v=" + h) else { continue }
                    let (d, r) = try await URLSession.shared.data(from: u)
                    guard (r as? HTTPURLResponse)?.statusCode == 200 else { throw URLError(.badServerResponse) }
                    let out = pend.appendingPathComponent(k)
                    try fm.createDirectory(at: out.deletingLastPathComponent(), withIntermediateDirectories: true)
                    try d.write(to: out)
                }
                try rd.write(to: pend.appendingPathComponent("files.json"))
                try Data().write(to: pend.appendingPathComponent(".ready"))
            } catch {
                // بدون نت أو خطأ: نجرب بالمرة الجاية
            }
        }
    }
}
