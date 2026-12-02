// Dump the PDF text layer page-by-page (typed slide text; Hebrew may be in visual order).
import Foundation
import PDFKit
let args = CommandLine.arguments
let pdfDir = args[1], outDir = args[2]
func slug(_ name: String) -> String {
    if name.contains("קוצבים") { return "ecg4-pacemakers-blocks" }
    if name.contains("אלקטרוליטריות") { return "ecg5-electrolytes" }
    if name.contains("כליליות") { return "cad6-coronary" }
    if name.contains("המודינמיקה") { return "hemodynamics-tests" }
    if name.contains("עליות") { return "ecg2-atrial" }
    if name.contains("חדריות") { return "ecg3-ventricular" }
    return "ecg1-basics"
}
for f in try FileManager.default.contentsOfDirectory(atPath: pdfDir).filter({ $0.hasSuffix(".pdf") }) {
    let doc = PDFDocument(url: URL(fileURLWithPath: pdfDir).appendingPathComponent(f))!
    var out = "# text layer of: \(f)\n"
    for i in 0..<doc.pageCount {
        out += "[p\(i+1)] " + (doc.page(at: i)!.string ?? "").replacingOccurrences(of: "\n", with: " | ") + "\n"
    }
    try out.write(toFile: "\(outDir)/\(slug(f)).txt", atomically: true, encoding: .utf8)
}
