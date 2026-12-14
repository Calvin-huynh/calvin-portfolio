import AppKit
import CoreGraphics
import CoreText
import PDFKit

let root = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
let paper = root.appendingPathComponent("public/Calvin-Huynh-Resume.pdf")
let card = root.appendingPathComponent("public/social-preview.png")
let ink = NSColor(srgbRed: 0.055, green: 0.13, blue: 0.16, alpha: 1)
let slate = NSColor(srgbRed: 0.24, green: 0.31, blue: 0.32, alpha: 1)
let accent = NSColor(srgbRed: 0.08, green: 0.33, blue: 0.31, alpha: 1)
let lime = NSColor(srgbRed: 0.83, green: 0.93, blue: 0.59, alpha: 1)
let ivory = NSColor(srgbRed: 0.97, green: 0.96, blue: 0.91, alpha: 1)

func printLine(_ c: CGContext, _ text: String, _ x: CGFloat, _ y: CGFloat, _ size: CGFloat, _ weight: NSFont.Weight = .regular, _ color: NSColor = ink) {
    let string = NSAttributedString(string: text, attributes: [.font: NSFont.systemFont(ofSize: size, weight: weight), .foregroundColor: color])
    let line = CTLineCreateWithAttributedString(string)
    c.textMatrix = .identity
    c.textPosition = CGPoint(x: x, y: y)
    CTLineDraw(line, c)
}

var page = CGRect(x: 0, y: 0, width: 612, height: 792)
guard let pdf = CGContext(paper as CFURL, mediaBox: &page, [kCGPDFContextTitle: "Calvin Huynh | Résumé", kCGPDFContextAuthor: "Calvin Huynh"] as CFDictionary) else { fatalError("Could not create PDF") }
pdf.beginPDFPage(nil)
let x: CGFloat = 43
func line(_ text: String, at y: CGFloat, size: CGFloat = 10.4, weight: NSFont.Weight = .regular, color: NSColor = ink) {
    printLine(pdf, text, x, y, size, weight, color)
}
func section(_ heading: String, at y: CGFloat) {
    line(heading, at: y, size: 11, weight: .bold, color: accent)
    pdf.setStrokeColor(NSColor(srgbRed: 0.76, green: 0.82, blue: 0.80, alpha: 1).cgColor)
    pdf.setLineWidth(0.7)
    pdf.move(to: CGPoint(x: x, y: y - 5))
    pdf.addLine(to: CGPoint(x: 569, y: y - 5))
    pdf.strokePath()
}
func detail(_ title: String, _ text: [String], at y: CGFloat) {
    line(title, at: y, size: 10.7, weight: .semibold)
    for (i, body) in text.enumerated() { line(body, at: y - 14 - CGFloat(i) * 13, color: slate) }
}
line("Calvin Huynh", at: 737, size: 34, weight: .bold)
line("DATA ANALYTICS  /  SOFTWARE ENGINEERING  /  MACHINE LEARNING", at: 714, size: 10.2, weight: .bold, color: accent)
line("Twin Cities, MN   ·   calvinhuynh2005@gmail.com   ·   calvinhuynh.dev", at: 695, color: slate)
line("linkedin.com/in/calvinkhuynh   ·   github.com/Calvin-huynh", at: 680, color: slate)

section("EDUCATION", at: 656)
detail("University of Minnesota Twin Cities · B.S. Computer Science · Expected December 2026",
       ["College of Science and Engineering · Data Science, Artificial Intelligence, User Experience, Statistics in R"], at: 634)
section("SELECTED PROJECTS", at: 593)
detail("Professional Pickleball Match Prediction  |  Python, pandas, scikit-learn",
       ["Cleaned 388 unique pro doubles matches and built a chronological 95-match holdout.",
        "The higher-DUPR rule got 80 picks right; logistic regression and a decision tree each got 79."], at: 571)
detail("Pickleball Match Analyzer  |  React, FastAPI, Python, OpenCV",
       ["Worked on a video-review prototype with an editable event timeline and low-confidence review.",
        "Tested where automated labels needed manual review; reported detection limits alongside results."], at: 525)
detail("Prediction Market Analyzer & Bot  |  Python, REST APIs, SQLite",
       ["Designed a paper-trading workflow to compare estimates with market prices and log simulated decisions.",
        "Used AI-assisted research and development in a demo environment; no real-money orders."], at: 479)
detail("Co-Calendar User Experience  |  Figma, interviews, usability testing",
       ["Conducted a scheduling interview and shaped demo tasks for a group availability prototype.",
        "Team testing showed a discoverability issue and informed a proposed calendar-first layout."], at: 433)

section("EXPERIENCE", at: 383)
detail("Tram’s Hair Styling  |  Salon Operations Assistant  ·  Aug 2018–Present",
       ["Coordinate appointments and client communications; improved website location and booking information."], at: 361)
detail("Target  |  Food & Beverage Associate  ·  May 2024–Feb 2026",
       ["Supported store operations and customers, and trained new team members on procedures."], at: 325)
detail("Irondale High School  |  Teaching Assistant  ·  Jan–Jun 2023",
       ["Tutored students one-on-one and in small groups and helped with classroom activities."], at: 289)
detail("Cub Foods  |  Cashier / Grocery Associate  ·  May–Sep 2022",
       ["Handled customer transactions and helped train new staff on store procedures."], at: 253)

section("TECHNICAL SKILLS", at: 209)
line("Analytics: SQL, pandas, NumPy, Matplotlib, R, exploratory data analysis", at: 188)
line("AI / ML: scikit-learn, logistic regression, decision trees, model evaluation, OpenCV", at: 173)
line("Programming: Python, Java, C, C++, JavaScript, TypeScript, Git", at: 158)
line("Web / Cloud: React, FastAPI, REST APIs, HTML, CSS, Vercel, AWS fundamentals", at: 143)
line("Languages: English and Vietnamese", at: 128)

for (rectangle, url) in [
    (CGRect(x: 130, y: 691, width: 143, height: 14), "mailto:calvinhuynh2005@gmail.com"),
    (CGRect(x: 278, y: 691, width: 91, height: 14), "https://calvinhuynh.dev/"),
    (CGRect(x: 43, y: 676, width: 155, height: 14), "https://www.linkedin.com/in/calvinkhuynh/"),
    (CGRect(x: 200, y: 676, width: 142, height: 14), "https://github.com/Calvin-huynh")
] {
    if let dest = URL(string: url) { pdf.setURL(dest as CFURL, for: rectangle) }
}
pdf.endPDFPage()
pdf.closePDF()
guard let doc = PDFDocument(url: paper), doc.pageCount == 1, doc.string?.contains("Professional Pickleball") == true else { fatalError("Unexpected PDF contents") }

let w = 1200, h = 630
guard let canvas = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w * 4, space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue) else { fatalError("Social canvas unavailable") }
canvas.setFillColor(ink.cgColor)
canvas.fill(CGRect(x: 0, y: 0, width: w, height: h))
canvas.setStrokeColor(NSColor(srgbRed:0.22,green:0.35,blue:0.35,alpha:1).cgColor)
canvas.setLineWidth(2)
canvas.stroke(CGRect(x: 790, y: 113, width: 348, height: 404))
canvas.move(to: CGPoint(x: 790, y: 315)); canvas.addLine(to: CGPoint(x: 1138, y: 315))
canvas.move(to: CGPoint(x: 875, y: 113)); canvas.addLine(to: CGPoint(x: 875, y: 517))
canvas.move(to: CGPoint(x: 1053, y: 113)); canvas.addLine(to: CGPoint(x: 1053, y: 517))
canvas.strokePath()
canvas.setFillColor(lime.cgColor)
canvas.fillEllipse(in: CGRect(x: 994, y: 372, width: 30, height: 30))
printLine(canvas, "C A L V I N H U Y N H . D E V", 76, 507, 20, .semibold, lime)
printLine(canvas, "Calvin Huynh", 72, 353, 104, .bold, ivory)
printLine(canvas, "Data analytics, software", 78, 240, 45, .medium, ivory)
printLine(canvas, "and machine learning", 78, 184, 45, .medium, ivory)
printLine(canvas, "SELECTED PROJECTS  /  TWIN CITIES, MN", 80, 92, 18, .semibold, lime)
guard let img = canvas.makeImage(), let png = NSBitmapImageRep(cgImage: img).representation(using: .png, properties: [:]) else { fatalError("Could not encode preview") }
try png.write(to: card)

if let proof = ProcessInfo.processInfo.environment["RESUME_PROOF"], let first = doc.page(at: 0) {
    let thumbnail = first.thumbnail(of: CGSize(width: 850, height: 1100), for: .mediaBox)
    if let tiff = thumbnail.tiffRepresentation, let png = NSBitmapImageRep(data: tiff)?.representation(using: .png, properties: [:]) {
        try png.write(to: URL(fileURLWithPath: proof))
    }
}
print("Verified one-page résumé and generated 1200×630 social preview")
