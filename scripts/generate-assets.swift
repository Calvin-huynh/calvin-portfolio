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

// Match the original résumé: A4, black serif type, contact details at right,
// rule-underlined headings, and right-aligned dates and locations.
var page = CGRect(x: 0, y: 0, width: 595.28, height: 841.89)
guard let pdf = CGContext(paper as CFURL, mediaBox: &page, [kCGPDFContextTitle: "Calvin Huynh | Résumé", kCGPDFContextAuthor: "Calvin Huynh"] as CFDictionary) else { fatalError("Could not create PDF") }
pdf.beginPDFPage(nil)
let left: CGFloat = 42
let right: CGFloat = 553
var y: CGFloat = 755
func serif(_ size: CGFloat, _ style: String = "") -> NSFont {
    let name = style.isEmpty ? "TimesNewRomanPSMT" : "TimesNewRomanPS-" + style + "MT"
    return NSFont(name: name, size: size) ?? NSFont(name: "Times-Roman", size: size) ?? .systemFont(ofSize: size)
}
func makeLine(_ text: String, _ font: NSFont) -> CTLine {
    CTLineCreateWithAttributedString(NSAttributedString(string: text, attributes: [.font: font, .foregroundColor: NSColor.black]))
}
func lineWidth(_ text: String, _ font: NSFont) -> CGFloat { CGFloat(CTLineGetTypographicBounds(makeLine(text, font), nil, nil, nil)) }
func draw(_ text: String, _ x: CGFloat, _ baseline: CGFloat, _ font: NSFont) {
    pdf.textMatrix = .identity
    pdf.textPosition = CGPoint(x: x, y: baseline)
    CTLineDraw(makeLine(text, font), pdf)
}
func rightLine(_ text: String, _ baseline: CGFloat, _ font: NSFont) {
    draw(text, right - lineWidth(text, font), baseline, font)
}
func rightLinks(_ links: [(String, String)], _ baseline: CGFloat) {
    let font = serif(9.8)
    let separator = "  |  "
    var x = right - lineWidth(links.map { $0.0 }.joined(separator: separator), font)
    for (i, pair) in links.enumerated() {
        let width = lineWidth(pair.0, font)
        draw(pair.0, x, baseline, font)
        if let url = URL(string: pair.1) {
            pdf.setURL(url as CFURL, for: CGRect(x: x, y: baseline - 2, width: width, height: 12))
        }
        x += width
        if i < links.count - 1 {
            draw(separator, x, baseline, font)
            x += lineWidth(separator, font)
        }
    }
}
func heading(_ title: String) {
    draw(title, left, y, serif(12.1, "Bold"))
    pdf.setStrokeColor(NSColor.black.cgColor)
    pdf.setLineWidth(0.45)
    pdf.move(to: CGPoint(x: left, y: y - 1.5))
    pdf.addLine(to: CGPoint(x: right, y: y - 1.5))
    pdf.strokePath()
    y -= 15
}
func bullet(_ text: String) {
    let font = serif(10.7)
    let start = left + 15
    var row = ""
    draw("–", left + 6, y, font)
    for word in text.split(separator: " ") {
        let next = row.isEmpty ? String(word) : row + " " + word
        if !row.isEmpty && lineWidth(next, font) > right - start {
            draw(row, start, y, font)
            y -= 12.3
            row = String(word)
        } else {
            row = next
        }
    }
    if !row.isEmpty { draw(row, start, y, font); y -= 12.3 }
}
func project(_ title: String, _ tech: String, _ bullets: [String]) {
    let bold = serif(10.8, "Bold")
    draw(title, left, y, bold)
    draw(" (" + tech + ")", left + lineWidth(title, bold), y, serif(10.25, "Italic"))
    y -= 13
    bullets.forEach(bullet)
    y -= 4.7
}
func job(_ company: String, _ location: String, _ role: String, _ dates: String, _ work: [String]) {
    draw(company, left, y, serif(10.8, "Bold"))
    rightLine(location, y, serif(10.2))
    y -= 12.2
    draw(role, left, y, serif(10.55, "Italic"))
    rightLine(dates, y, serif(10.25, "Italic"))
    y -= 12.6
    work.forEach(bullet)
    y -= 4.7
}

draw("Calvin Huynh", left - 6, 779, serif(29, "Bold"))
rightLine("Twin Cities, MN", 801, serif(9.8))
rightLinks([("calvinhuynh2005@gmail.com", "mailto:calvinhuynh2005@gmail.com"), ("calvinhuynh.dev", "https://calvinhuynh.dev/")], 789)
rightLinks([("linkedin.com/in/calvinkhuynh", "https://www.linkedin.com/in/calvinkhuynh/"), ("github.com/Calvin-huynh", "https://github.com/Calvin-huynh")], 777)

heading("EDUCATION")
draw("University of Minnesota, Twin Cities", left, y, serif(10.8, "Bold"))
rightLine("Minneapolis, MN", y, serif(10.25))
y -= 12.6
draw("College of Science and Engineering", left, y, serif(10.8, "Bold"))
rightLine("Expected December 2026", y, serif(10.25, "Italic"))
y -= 12.5
bullet("Bachelor of Science in Computer Science")
bullet("Relevant coursework: Data Science, Artificial Intelligence, User Experience, Statistics in R, Algorithms and Data Structures")
y -= 7

heading("SKILLS")
bullet("Programming: Python, SQL, R, Java, TypeScript, JavaScript, C++, C, Git")
bullet("Data Analytics: pandas, NumPy, Matplotlib, exploratory data analysis, visualization, hypothesis testing")
bullet("AI and Machine Learning: scikit-learn, logistic regression, decision trees, model evaluation, OpenCV")
bullet("Web and Cloud: React, Next.js, HTML, CSS, FastAPI, REST APIs, Vercel, AWS fundamentals")
bullet("User Experience: Figma, user interviews, prototyping, usability testing")
bullet("Languages: English and Vietnamese")
y -= 7

heading("PROJECTS")
project("Professional Pickleball Match Prediction", "Python, pandas, scikit-learn", [
    "Cleaned 388 unique pro men’s doubles matches and evaluated predictions on 95 later matches.",
    "The higher-DUPR rule got 80 of 95 right; logistic regression and a decision tree each got 79."
])
project("Small-Business Web and AI Automation Service", "HTML, CSS, JavaScript, Python", [
    "Updated the family salon website’s location and contact information and prototyped a booking-request workflow."
])
project("Pickleball Match Analyzer", "Python, OpenCV, FastAPI, React", [
    "Worked on a video-review prototype with an editable timeline. Tested where automated rally labels needed manual review."
])
project("AI Business Operations and Automation Platform", "TypeScript, Next.js, OpenAI Agents SDK", [
    "Prototyped a private dashboard for organizing AI workflows and exploring how people can review suggested actions."
])
project("Prediction Market Analyzer and Bot", "Python, REST APIs, SQLite", [
    "Designed a paper-trading workflow to compare estimates with market prices and log simulated decisions. No real trades."
])
project("Co-Calendar User Experience", "Figma, user interviews, usability testing", [
    "Interviewed a participant and helped design demo tasks. Team testing led to a proposal to make the calendar the first view."
])
y -= 3

heading("EXPERIENCE")
job("Target", "Roseville, MN", "Food and Beverage Associate", "May 2024 – Feb 2026", [
    "Supported store operations, helped customers, and trained new team members on procedures."
])
job("Tram’s Hair Styling", "Minneapolis, MN", "Salon Operations Assistant", "Aug 2018 – Present", [
    "Coordinate appointments and client communications and support daily salon operations."
])
job("Irondale High School", "", "Teaching Assistant", "Jan 2023 – Jun 2023", [
    "Tutored students individually and in small groups and supported classroom activities."
])
job("Cub Foods", "St. Anthony, MN", "Cashier / Grocery Associate", "May 2022 – Sep 2022", [
    "Handled customer transactions and helped train new staff on store procedures."
])

precondition(y > 34, "Résumé content exceeded the one-page layout")
pdf.endPDFPage()
pdf.closePDF()
guard let doc = PDFDocument(url: paper), doc.pageCount == 1, let resumeText = doc.string, resumeText.contains("388 unique") else { fatalError("Unexpected PDF contents") }
let phonePattern = #"(?<!\d)(?:\+?1[ .-]*)?\(?\d{3}\)?[ .-]*\d{3}[ .-]*\d{4}(?!\d)"#
precondition(resumeText.range(of: phonePattern, options: .regularExpression) == nil, "Phone number in public résumé")
precondition(doc.page(at: 0)?.annotations.contains(where: { $0.url?.scheme == "tel" }) == false, "Phone link in public résumé")

if !CommandLine.arguments.contains("--resume-only") {
let w = 1200, h = 630
guard let canvas = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w * 4, space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue) else { fatalError("Social canvas unavailable") }
let cardPaper = NSColor(srgbRed: 0.973, green: 0.969, blue: 0.953, alpha: 1)
let cardBlue = NSColor(srgbRed: 0.133, green: 0.243, blue: 0.522, alpha: 1)
canvas.setFillColor(cardPaper.cgColor)
canvas.fill(CGRect(x: 0, y: 0, width: w, height: h))
canvas.setFillColor(cardBlue.cgColor)
canvas.fill(CGRect(x: 80, y: 505, width: 1040, height: 3))
canvas.fill(CGRect(x: 80, y: 121, width: 1040, height: 1))
printLine(canvas, "University of Minnesota · Computer Science", 82, 439, 24, .semibold, cardBlue)
canvas.saveGState()
canvas.textMatrix = .identity
canvas.textPosition = CGPoint(x: 77, y: 286)
let title = NSAttributedString(string: "Calvin Huynh", attributes: [
    .font: NSFont(name: "Georgia", size: 112) ?? NSFont.systemFont(ofSize: 112),
    .foregroundColor: ink
])
CTLineDraw(CTLineCreateWithAttributedString(title), canvas)
canvas.restoreGState()
printLine(canvas, "Data analytics, software & applied AI", 82, 212, 40, .medium, ink)
printLine(canvas, "calvinhuynh.dev", 82, 68, 22, .semibold, cardBlue)
guard let img = canvas.makeImage(), let png = NSBitmapImageRep(cgImage: img).representation(using: .png, properties: [:]) else { fatalError("Could not encode preview") }
try png.write(to: card)
}

if let proof = ProcessInfo.processInfo.environment["RESUME_PROOF"], let first = doc.page(at: 0) {
    let thumbnail = first.thumbnail(of: CGSize(width: 850, height: 1100), for: .mediaBox)
    if let tiff = thumbnail.tiffRepresentation, let png = NSBitmapImageRep(data: tiff)?.representation(using: .png, properties: [:]) {
        try png.write(to: URL(fileURLWithPath: proof))
    }
}
print("Verified one-page résumé")
