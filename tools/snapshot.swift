// Headless screenshot of a local page (with #hash) using WebKit.
// usage: swift tools/snapshot.swift <file.html#hash> <out.png> [width] [delaySec]
// optional env:
//   SNAP_STEPS  JS snippets separated by ";;;" run one after another after the initial delay (simulate clicks/keys)
//   SNAP_WAIT   seconds to wait after each step (default 0.8)
//   SNAP_EVAL   JS expression whose JSON value is printed after the snapshot (inspect state)
//   SNAP_VIEWPORT  if set to a number, capture only that many px of height (default: full page)
// Always prints the JS errors seen on the page ("JS errors: none" when clean).
import Cocoa
import WebKit

let a = CommandLine.arguments
let target = a[1], out = a[2]
let width = CGFloat(Double(a.count > 3 ? a[3] : "1200") ?? 1200)
let delay = Double(a.count > 4 ? a[4] : "1.0") ?? 1.0
let env = ProcessInfo.processInfo.environment
let steps = (env["SNAP_STEPS"] ?? "").components(separatedBy: ";;;").map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }.filter { !$0.isEmpty }
let stepWait = Double(env["SNAP_WAIT"] ?? "0.8") ?? 0.8
let evalExpr = env["SNAP_EVAL"]
let fixedH = Double(env["SNAP_VIEWPORT"] ?? "")
let parts = target.components(separatedBy: "#")
let fileURL = URL(fileURLWithPath: parts[0]).standardizedFileURL
var comps = URLComponents(url: fileURL, resolvingAgainstBaseURL: false)!
if parts.count > 1 { comps.fragment = parts[1...].joined(separator: "#") }
let url = comps.url!

let errorHook = """
window.__errs = [];
window.addEventListener('error', function (e) { window.__errs.push(String(e.message) + ' @' + String(e.filename || '').split('/').pop() + ':' + e.lineno); });
window.addEventListener('unhandledrejection', function (e) { window.__errs.push('unhandled rejection: ' + e.reason); });
(function () { var ce = console.error; console.error = function () { try { window.__errs.push('console.error: ' + Array.prototype.join.call(arguments, ' ')); } catch (x) {} return ce.apply(console, arguments); }; })();
"""

class Snapper: NSObject, WKNavigationDelegate {
    let web: WKWebView
    let window: NSWindow
    init(url: URL, root: URL) {
        let cfg = WKWebViewConfiguration()
        cfg.preferences.setValue(true, forKey: "allowFileAccessFromFileURLs")
        cfg.userContentController.addUserScript(WKUserScript(source: errorHook, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        let h0 = CGFloat(fixedH ?? 900)
        web = WKWebView(frame: NSRect(x: 0, y: 0, width: width, height: h0), configuration: cfg)
        window = NSWindow(contentRect: NSRect(x: -20000, y: -20000, width: width, height: h0), styleMask: [.borderless], backing: .buffered, defer: false)
        super.init()
        // keep requestAnimationFrame/timers running although the window is off-screen (WebKit SPI, used by WebKit's own tests)
        let occl = Selector(("_setWindowOcclusionDetectionEnabled:"))
        if web.responds(to: occl) { web.perform(occl, with: false) }
        window.contentView = web
        window.orderBack(nil)
        web.navigationDelegate = self
        web.loadFileURL(url, allowingReadAccessTo: root)
    }
    func runSteps(_ i: Int, _ done: @escaping () -> Void) {
        if i >= steps.count { done(); return }
        web.evaluateJavaScript("(function(){ try { " + steps[i] + " ; return 'ok'; } catch (e) { window.__errs.push('step \(i + 1) threw: ' + e); return String(e); } })()") { _, _ in
            DispatchQueue.main.asyncAfter(deadline: .now() + stepWait) { self.runSteps(i + 1, done) }
        }
    }
    func finish() {
        let js = "JSON.stringify({ errs: window.__errs || [], val: " + (evalExpr.map { "(function(){ try { return (" + $0 + "); } catch (e) { return 'eval threw: ' + e; } })()" } ?? "null") + " })"
        web.evaluateJavaScript(js) { res, _ in
            if let s = res as? String, let d = s.data(using: .utf8), let o = try? JSONSerialization.jsonObject(with: d) as? [String: Any] {
                let errs = (o["errs"] as? [Any]) ?? []
                print(errs.isEmpty ? "JS errors: none" : "JS errors: " + errs.map { "\($0)" }.joined(separator: " | "))
                if evalExpr != nil, let v = o["val"], let vd = try? JSONSerialization.data(withJSONObject: ["v": v]), let vs = String(data: vd, encoding: .utf8) { print("eval: " + vs) }
            }
            exit(0)
        }
    }
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        DispatchQueue.main.asyncAfter(deadline: .now() + delay) {
            self.runSteps(0) {
                webView.evaluateJavaScript("Math.max(document.body.scrollHeight, document.documentElement.scrollHeight)") { h, _ in
                    let height = fixedH.map { CGFloat($0) } ?? min(CGFloat((h as? NSNumber)?.doubleValue ?? 1000), 20000)
                    self.window.setContentSize(NSSize(width: width, height: height))
                    webView.frame = NSRect(x: 0, y: 0, width: width, height: height)
                    DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) {
                        let sc = WKSnapshotConfiguration()
                        sc.rect = NSRect(x: 0, y: 0, width: width, height: height)
                        webView.takeSnapshot(with: sc) { img, err in
                            guard let img = img, let tiff = img.tiffRepresentation, let rep = NSBitmapImageRep(data: tiff),
                                  let png = rep.representation(using: .png, properties: [:]) else { print("snapshot failed: \(String(describing: err))"); exit(1) }
                            try! png.write(to: URL(fileURLWithPath: out))
                            print("wrote \(out) \(Int(width))x\(Int(height))")
                            self.finish()
                        }
                    }
                }
            }
        }
    }
    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) { print("nav failed: \(error)"); exit(1) }
}
let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let snap = Snapper(url: url, root: fileURL.deletingLastPathComponent().deletingLastPathComponent())
DispatchQueue.main.asyncAfter(deadline: .now() + 120) { print("timeout"); exit(2) }
app.run()
