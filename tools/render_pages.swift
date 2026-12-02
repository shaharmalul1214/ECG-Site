// Render every page of the course PDFs to PNG (2x) using PDFKit — no external tools needed.
// usage: swift tools/render_pages.swift <pdf-dir> <out-dir>
import Foundation
import PDFKit
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
let pdfDir = args.count > 1 ? args[1] : "."
let outDir = args.count > 2 ? args[2] : "_work/pages"
let scale: CGFloat = 2.0

// Map original (Hebrew) file names to short slugs by keyword.
func slug(_ name: String) -> String {
    if name.contains("קוצבים") { return "ecg4-pacemakers-blocks" }
    if name.contains("אלקטרוליטריות") { return "ecg5-electrolytes" }
    if name.contains("כליליות") { return "cad6-coronary" }
    if name.contains("המודינמיקה") { return "hemodynamics-tests" }
    if name.contains("עליות") { return "ecg2-atrial" }
    if name.contains("חדריות") { return "ecg3-ventricular" }
    if name.contains("אקג 1") { return "ecg1-basics" }
    return name.replacingOccurrences(of: " ", with: "_")
}

let fm = FileManager.default
let pdfs = try fm.contentsOfDirectory(atPath: pdfDir).filter { $0.lowercased().hasSuffix(".pdf") }.sorted()
for f in pdfs {
    let url = URL(fileURLWithPath: pdfDir).appendingPathComponent(f)
    guard let doc = PDFDocument(url: url) else { print("FAIL open \(f)"); continue }
    let s = slug(f)
    let dir = URL(fileURLWithPath: outDir).appendingPathComponent(s)
    try fm.createDirectory(at: dir, withIntermediateDirectories: true)
    for i in 0..<doc.pageCount {
        guard let page = doc.page(at: i) else { continue }
        let box = page.bounds(for: .mediaBox)
        let w = Int(box.width * scale), h = Int(box.height * scale)
        guard let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0,
                                  space: CGColorSpaceCreateDeviceRGB(),
                                  bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue) else { continue }
        ctx.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1))
        ctx.fill(CGRect(x: 0, y: 0, width: w, height: h))
        ctx.scaleBy(x: scale, y: scale)
        ctx.translateBy(x: -box.origin.x, y: -box.origin.y)
        page.draw(with: .mediaBox, to: ctx)
        guard let img = ctx.makeImage() else { continue }
        let out = dir.appendingPathComponent(String(format: "p%03d.png", i + 1))
        guard let dest = CGImageDestinationCreateWithURL(out as CFURL, UTType.png.identifier as CFString, 1, nil) else { continue }
        CGImageDestinationAddImage(dest, img, nil)
        CGImageDestinationFinalize(dest)
    }
    print("\(s): \(doc.pageCount) pages")
}
