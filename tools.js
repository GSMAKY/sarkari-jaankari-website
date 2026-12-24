"use strict";
/* Sarkari Jankari — Free Tools (playlist "Tool Website Kaise Banaye" ke
   tool categories par aadharit, saare tool browser me hi chalte hain,
   koi data server par nahi jata). */
(function () {
  var LANG = "hi";
  function L(hi, en) { return LANG === "hi" ? hi : en; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function num(id) { var e = document.getElementById(id); return e ? parseFloat(e.value) : NaN; }
  function val(id) { var e = document.getElementById(id); return e ? e.value : ""; }
  function out(id, html) { var e = document.getElementById(id); if (e) e.innerHTML = html; }
  function inr(n) { return "₹" + Math.round(n).toLocaleString("en-IN"); }
  function fmt(n, d) { return Number(n).toLocaleString("en-IN", { maximumFractionDigits: d == null ? 2 : d }); }
  function on(id, ev, fn) { var e = document.getElementById(id); if (e) e.addEventListener(ev, fn); }
  function download(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  }
  function copyText(text, btn) {
    function done() { if (btn) { var o = btn.textContent; btn.textContent = L("कॉपी हो गया ✓", "Copied ✓"); setTimeout(function () { btn.textContent = o; }, 1600); } }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () {});
    else { var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} ta.remove(); done(); }
  }

  var CATS = [
    ["all", "सभी टूल", "All Tools"],
    ["calc", "🧮 Calculator / Finance", "🧮 Calculator / Finance"],
    ["health", "❤️ Health / Date", "❤️ Health / Date"],
    ["convert", "🔄 Converter", "🔄 Converter"],
    ["text", "✍️ Text / SEO", "✍️ Text / SEO"],
    ["image", "🖼️ Photo / Image", "🖼️ Photo / Image"],
    ["pdf", "📄 PDF Tools", "📄 PDF Tools"],
    ["fun", "🔮 Astrology / Name", "🔮 Astrology / Name"]
  ];

  function field(label, id, type, value, extra) {
    return '<label>' + esc(label) + '<input id="' + id + '" type="' + (type || "number") + '"' +
      (value != null ? ' value="' + esc(value) + '"' : "") + (extra || "") + "></label>";
  }
  function selField(label, id, options) {
    return "<label>" + esc(label) + '<select id="' + id + '">' +
      options.map(function (o) { return '<option value="' + esc(o[0]) + '">' + esc(o[1]) + "</option>"; }).join("") + "</select></label>";
  }
  function card(cat, icon, hi, en, search, inner) {
    return '<section class="tool-card" data-cat="' + cat + '" data-search="' + esc((hi + " " + en + " " + search).toLowerCase()) + '">' +
      "<h3>" + icon + " " + esc(L(hi, en)) + "</h3>" + inner + "</section>";
  }
  function btn(id, hi, en) { return '<button type="button" class="btn primary" id="' + id + '">' + esc(L(hi, en)) + "</button>"; }
  function res(id) { return '<p class="tool-result" id="' + id + '"></p>'; }
  function note(hi, en) { return '<p class="tool-note">' + esc(L(hi, en)) + "</p>"; }

  function html() {
    var h = "";
    /* ---------- Calculator / Finance ---------- */
    h += card("calc", "💰", "EMI Calculator", "EMI Calculator", "loan emi kist",
      field(L("Loan राशि (₹)", "Loan amount (₹)"), "emiAmt", "number", 100000) +
      field(L("ब्याज दर (% सालाना)", "Interest rate (% per year)"), "emiRate", "number", 12, ' step="0.1"') +
      field(L("समय (साल)", "Time (years)"), "emiYears", "number", 3, ' step="0.5"') +
      btn("emiBtn", "गिनें", "Calculate") + res("emiResult"));
    h += card("calc", "📈", "SIP Calculator", "SIP Calculator", "sip mutual fund nivesh",
      field(L("हर महीने निवेश (₹)", "Monthly investment (₹)"), "sipAmt", "number", 5000) +
      field(L("अनुमानित return (% सालाना)", "Expected return (% per year)"), "sipRate", "number", 12, ' step="0.1"') +
      field(L("समय (साल)", "Time (years)"), "sipYears", "number", 10) +
      btn("sipBtn", "गिनें", "Calculate") + res("sipResult") +
      note("यह सिर्फ़ अनुमान है, return की guarantee नहीं।", "Estimate only, returns are not guaranteed."));
    h += card("calc", "🏦", "FD Calculator", "FD Calculator", "fixed deposit fd bank",
      field(L("जमा राशि (₹)", "Deposit amount (₹)"), "fdAmt", "number", 100000) +
      field(L("ब्याज दर (% सालाना)", "Interest rate (% per year)"), "fdRate", "number", 7, ' step="0.1"') +
      field(L("समय (साल)", "Time (years)"), "fdYears", "number", 5, ' step="0.5"') +
      btn("fdBtn", "गिनें", "Calculate") + res("fdResult"));
    h += card("calc", "🐖", "RD Calculator", "RD Calculator", "recurring deposit rd",
      field(L("हर महीने जमा (₹)", "Monthly deposit (₹)"), "rdAmt", "number", 5000) +
      field(L("ब्याज दर (% सालाना)", "Interest rate (% per year)"), "rdRate", "number", 7, ' step="0.1"') +
      field(L("समय (साल)", "Time (years)"), "rdYears", "number", 5, ' step="0.5"') +
      btn("rdBtn", "गिनें", "Calculate") + res("rdResult"));
    h += card("calc", "🧾", "ब्याज Calculator (साधारण + चक्रवृद्धि)", "Interest Calculator (Simple + Compound)", "interest byaj simple compound",
      field(L("मूलधन (₹)", "Principal (₹)"), "intAmt", "number", 50000) +
      field(L("ब्याज दर (% सालाना)", "Interest rate (% per year)"), "intRate", "number", 10, ' step="0.1"') +
      field(L("समय (साल)", "Time (years)"), "intYears", "number", 2, ' step="0.5"') +
      btn("intBtn", "गिनें", "Calculate") + res("intResult"));
    h += card("calc", "🛒", "GST Calculator", "GST Calculator", "gst tax",
      field(L("राशि (₹)", "Amount (₹)"), "gstAmt", "number", 1000) +
      selField(L("GST दर", "GST rate"), "gstRate", [["5", "5%"], ["12", "12%"], ["18", "18%"], ["28", "28%"], ["0", "0%"]]) +
      selField(L("राशि में GST", "GST in amount"), "gstMode", [["add", L("जोड़ना है (बिना GST राशि)", "Add GST (amount excludes GST)")], ["remove", L("पहले से शामिल है", "Already included")]]) +
      btn("gstBtn", "गिनें", "Calculate") + res("gstResult"));
    h += card("calc", "🏷️", "Discount Calculator", "Discount Calculator", "discount chhoot offer",
      field(L("असली कीमत / MRP (₹)", "Original price / MRP (₹)"), "disMrp", "number", 2000) +
      field(L("Discount (%)", "Discount (%)"), "disPct", "number", 25, ' step="0.1"') +
      btn("disBtn", "गिनें", "Calculate") + res("disResult"));
    h += card("calc", "🌱", "PPF Calculator", "PPF Calculator", "ppf public provident fund",
      field(L("हर साल जमा (₹)", "Yearly deposit (₹)"), "ppfAmt", "number", 100000) +
      field(L("ब्याज दर (% सालाना)", "Interest rate (% per year)"), "ppfRate", "number", 7.1, ' step="0.1"') +
      field(L("समय (साल)", "Time (years)"), "ppfYears", "number", 15) +
      btn("ppfBtn", "गिनें", "Calculate") + res("ppfResult") +
      note("PPF दर सरकार बदल सकती है — वर्तमान दर आधिकारिक site पर देखें।", "PPF rate can change — check the current rate on the official site."));
    h += card("calc", "✅", "Loan Eligibility अनुमान", "Loan Eligibility Estimate", "loan eligibility yogyata",
      field(L("मासिक आय (₹)", "Monthly income (₹)"), "leIncome", "number", 40000) +
      field(L("मौजूदा EMI (₹/महीना)", "Existing EMI (₹/month)"), "leEmi", "number", 0) +
      field(L("ब्याज दर (% सालाना)", "Interest rate (% per year)"), "leRate", "number", 11, ' step="0.1"') +
      field(L("समय (साल)", "Time (years)"), "leYears", "number", 5) +
      btn("leBtn", "गिनें", "Calculate") + res("leResult") +
      note("आय के 50% तक EMI मानकर अनुमान है; असली मंज़ूरी बैंक के नियमों से होगी।", "Estimate assuming EMI up to 50% of income; actual approval depends on the bank."));
    h += card("calc", "📊", "प्रतिशत Calculator", "Percentage Calculator", "percentage percent marks ank",
      field(L("प्राप्त अंक", "Marks obtained"), "pctGot", "number", 334) +
      field(L("कुल अंक", "Total marks"), "pctTotal", "number", 500) +
      btn("pctBtn", "गिनें", "Calculate") + res("pctResult"));
    h += card("calc", "🎓", "CGPA से Percentage", "CGPA to Percentage", "cgpa percentage degree",
      field("CGPA (10 scale)", "cgpaVal", "number", 8.5, ' step="0.01" min="0" max="10"') +
      btn("cgpaBtn", "गिनें", "Calculate") + res("cgpaResult") +
      note("CGPA × 9.5 वाला सामान्य formula है; अपने विश्वविद्यालय का नियम ज़रूर देखें।", "Uses the common CGPA × 9.5 formula; check your university rule."));

    /* ---------- Health / Date ---------- */
    h += card("health", "🎂", "उम्र Calculator", "Age Calculator", "age umar dob janm",
      field(L("जन्म तारीख़", "Date of birth"), "ageDob", "date", null) +
      field(L("किस तारीख़ पर उम्र गिनें (खाली = आज)", "Age on date (empty = today)"), "ageOn", "date", null) +
      btn("ageBtn", "गिनें", "Calculate") + res("ageResult"));
    h += card("health", "⚖️", "BMI Calculator", "BMI Calculator", "bmi weight vajan health",
      field(L("वज़न (kg)", "Weight (kg)"), "bmiW", "number", 65, ' step="0.1"') +
      field(L("ऊंचाई (cm)", "Height (cm)"), "bmiH", "number", 170, ' step="0.1"') +
      btn("bmiBtn", "गिनें", "Calculate") + res("bmiResult"));
    h += card("health", "🔥", "Calorie (BMR/TDEE) Calculator", "Calorie (BMR/TDEE) Calculator", "calorie bmr tdee diet",
      selField(L("लिंग", "Gender"), "calSex", [["m", L("पुरुष", "Male")], ["f", L("महिला", "Female")]]) +
      field(L("उम्र (साल)", "Age (years)"), "calAge", "number", 30) +
      field(L("वज़न (kg)", "Weight (kg)"), "calW", "number", 65, ' step="0.1"') +
      field(L("ऊंचाई (cm)", "Height (cm)"), "calH", "number", 170, ' step="0.1"') +
      selField(L("रोज़ की गतिविधि", "Daily activity"), "calAct", [["1.2", L("बहुत कम", "Very low")], ["1.375", L("हल्की", "Light")], ["1.55", L("मध्यम", "Moderate")], ["1.725", L("ज़्यादा", "High")]]) +
      btn("calBtn", "गिनें", "Calculate") + res("calResult"));
    h += card("health", "📅", "दो तारीख़ों के बीच दिन", "Days Between Dates", "date difference din tareekh",
      field(L("पहली तारीख़", "First date"), "ddFrom", "date", null) +
      field(L("दूसरी तारीख़", "Second date"), "ddTo", "date", null) +
      btn("ddBtn", "गिनें", "Calculate") + res("ddResult"));
    h += card("health", "➕", "तारीख़ में दिन जोड़ें / घटाएँ", "Add / Subtract Days", "date add days tareekh",
      field(L("तारीख़", "Date"), "daDate", "date", null) +
      field(L("दिन (घटाने के लिए minus लिखें)", "Days (use minus to subtract)"), "daDays", "number", 30) +
      btn("daBtn", "गिनें", "Calculate") + res("daResult"));

    /* ---------- Converter ---------- */
    function convCard(icon, hi, en, search, id, units) {
      return card("convert", icon, hi, en, search,
        field(L("मान", "Value"), id + "Val", "number", 1, ' step="any"') +
        selField(L("किससे", "From"), id + "From", units) +
        selField(L("किसमें", "To"), id + "To", units) +
        btn(id + "Btn", "बदलें", "Convert") + res(id + "Result"));
    }
    h += convCard("📏", "लंबाई Converter", "Length Converter", "length meter feet inch km", "len",
      [["m", L("मीटर", "Metre")], ["km", L("किलोमीटर", "Kilometre")], ["cm", L("सेंटीमीटर", "Centimetre")], ["mm", "mm"], ["ft", L("फ़ीट", "Feet")], ["in", L("इंच", "Inch")], ["mi", L("मील", "Mile")], ["yd", L("गज़", "Yard")]]);
    h += convCard("🏋️", "वज़न Converter", "Weight Converter", "weight kg gram pound quintal", "wt",
      [["kg", L("किलोग्राम", "Kilogram")], ["g", L("ग्राम", "Gram")], ["t", L("टन", "Tonne")], ["q", L("क्विंटल", "Quintal")], ["lb", L("पाउंड", "Pound")], ["oz", L("औंस", "Ounce")]]);
    h += convCard("🌡️", "तापमान Converter", "Temperature Converter", "temperature celsius fahrenheit", "temp",
      [["c", "Celsius °C"], ["f", "Fahrenheit °F"], ["k", "Kelvin K"]]);
    h += convCard("🗺️", "क्षेत्रफल / ज़मीन Converter", "Area / Land Converter", "area acre hectare sqft jameen plot", "area",
      [["sqft", L("वर्ग फ़ीट", "Square feet")], ["sqm", L("वर्ग मीटर", "Square metre")], ["acre", L("एकड़", "Acre")], ["ha", L("हेक्टेयर", "Hectare")], ["sqkm", L("वर्ग किलोमीटर", "Square kilometre")]]);

    /* ---------- Text / SEO ---------- */
    h += card("text", "🔤", "Word Counter", "Word Counter", "word count character shabd",
      '<label>' + esc(L("यहाँ text लिखें / paste करें", "Type or paste text here")) + '<textarea id="wcText" rows="5"></textarea></label>' +
      res("wcResult"));
    h += card("text", "Aa", "Case Converter", "Case Converter", "case upper lower title capitalize",
      '<label>' + esc(L("Text लिखें", "Enter text")) + '<textarea id="caseText" rows="4"></textarea></label>' +
      '<div class="tool-btnrow">' +
      '<button type="button" class="btn" data-case="upper">UPPER</button>' +
      '<button type="button" class="btn" data-case="lower">lower</button>' +
      '<button type="button" class="btn" data-case="title">Title Case</button>' +
      '<button type="button" class="btn" data-case="sentence">Sentence case</button></div>' +
      '<label>' + esc(L("परिणाम", "Result")) + '<textarea id="caseOut" rows="4" readonly></textarea></label>' +
      '<button type="button" class="btn primary" id="caseCopy">' + esc(L("कॉपी करें", "Copy")) + "</button>");
    h += card("text", "🔗", "Slug / URL Generator", "Slug / URL Generator", "slug url seo link",
      field(L("Title लिखें", "Enter title"), "slugText", "text", "", ' placeholder="PM Kisan Yojana 2026"') +
      btn("slugBtn", "बनाएँ", "Generate") + res("slugResult"));
    h += card("text", "🎯", "Meta Title / Description Checker", "Meta Title / Description Checker", "seo meta title description length",
      field(L("Meta Title", "Meta Title"), "metaTitle", "text", "") +
      '<label>' + esc(L("Meta Description", "Meta Description")) + '<textarea id="metaDesc" rows="3"></textarea></label>' +
      res("metaResult") +
      note("Title लगभग 50–60 और description 140–160 अक्षर ठीक रहती है।", "Title around 50–60 and description 140–160 characters works well."));
    h += card("text", "🔑", "Keyword Density Checker", "Keyword Density Checker", "seo keyword density",
      field(L("Keyword", "Keyword"), "kdWord", "text", "") +
      '<label>' + esc(L("पूरा text", "Full text")) + '<textarea id="kdText" rows="5"></textarea></label>' +
      btn("kdBtn", "जाँचें", "Check") + res("kdResult"));
    h += card("text", "🔐", "मज़बूत Password Generator", "Strong Password Generator", "password generator suraksha",
      field(L("लंबाई", "Length"), "pwLen", "number", 16, ' min="8" max="64"') +
      btn("pwBtn", "बनाएँ", "Generate") + res("pwResult") +
      '<button type="button" class="btn" id="pwCopy">' + esc(L("कॉपी करें", "Copy")) + "</button>");
    h += card("text", "📝", "Dummy Text Generator", "Dummy Text Generator", "lorem ipsum dummy text",
      field(L("कितने paragraph", "Paragraphs"), "loremN", "number", 3, ' min="1" max="20"') +
      btn("loremBtn", "बनाएँ", "Generate") +
      '<label>' + esc(L("परिणाम", "Result")) + '<textarea id="loremOut" rows="6" readonly></textarea></label>' +
      '<button type="button" class="btn" id="loremCopy">' + esc(L("कॉपी करें", "Copy")) + "</button>");

    /* ---------- Image ---------- */
    function imgCard(icon, hi, en, search, id, inner) {
      return card("image", icon, hi, en, search,
        '<label>' + esc(L("Photo चुनें", "Choose photo")) + '<input id="' + id + 'File" type="file" accept="image/*"></label>' + inner + res(id + "Result"));
    }
    h += imgCard("↔️", "Photo Resize", "Photo Resize", "image resize photo size form", "imgResize",
      field(L("चौड़ाई (px)", "Width (px)"), "imgResizeW", "number", 600) +
      field(L("ऊंचाई (px)", "Height (px)"), "imgResizeH", "number", 600) +
      btn("imgResizeBtn", "Resize करके Download करें", "Resize & Download"));
    h += imgCard("🗜️", "Photo Compress (KB में)", "Photo Compress (to KB)", "image compress kb photo form size", "imgComp",
      field(L("अधिकतम size (KB)", "Maximum size (KB)"), "imgCompKb", "number", 50) +
      btn("imgCompBtn", "Compress करके Download करें", "Compress & Download") +
      note("सरकारी form में photo की KB सीमा के लिए उपयोगी है।", "Useful for photo KB limits in government forms."));
    h += imgCard("🔄", "Photo Format बदलें (JPG/PNG/WebP)", "Photo Format Converter (JPG/PNG/WebP)", "image converter jpg png webp", "imgFmt",
      selField(L("किस format में", "Convert to"), "imgFmtTo", [["image/jpeg", "JPG"], ["image/png", "PNG"], ["image/webp", "WebP"]]) +
      btn("imgFmtBtn", "बदलकर Download करें", "Convert & Download"));
    h += imgCard("🪪", "Passport Photo Maker", "Passport Photo Maker", "passport photo size form", "ppPhoto",
      field(L("अधिकतम size (KB)", "Maximum size (KB)"), "ppPhotoKb", "number", 50) +
      btn("ppPhotoBtn", "Passport Photo Download करें", "Download Passport Photo") +
      note("35×45 mm (413×531 px) size बनता है, photo बीच से crop होती है — चेहरा बीच में रखें।", "Makes 35×45 mm (413×531 px), centre-cropped — keep the face in the centre."));
    h += imgCard("✂️", "सफ़ेद Background हटाएँ", "Remove White Background", "background remover white transparent", "bgRem",
      btn("bgRemBtn", "Background हटाकर PNG Download करें", "Remove & Download PNG") +
      note("सिर्फ़ सफ़ेद/हल्के background पर ठीक काम करता है, यह AI remover नहीं है।", "Works well only on white/light backgrounds; this is not an AI remover."));

    /* ---------- PDF ---------- */
    function pdfCard(icon, hi, en, search, id, inner, multiple) {
      return card("pdf", icon, hi, en, search,
        '<label>' + esc(L(multiple ? "PDF files चुनें" : "PDF file चुनें", multiple ? "Choose PDF files" : "Choose PDF file")) +
        '<input id="' + id + 'File" type="file" accept="application/pdf"' + (multiple ? " multiple" : "") + "></label>" + inner + res(id + "Result"));
    }
    h += pdfCard("🧩", "PDF Merge (जोड़ें)", "Merge PDF", "pdf merge join jodein", "pdfMerge",
      btn("pdfMergeBtn", "जोड़कर Download करें", "Merge & Download"), true);
    h += pdfCard("✂️", "PDF Split (page निकालें)", "Split PDF (extract pages)", "pdf split extract page", "pdfSplit",
      field(L("कौन से page (जैसे 1-3,5)", "Pages (e.g. 1-3,5)"), "pdfSplitPages", "text", "1-2") +
      btn("pdfSplitBtn", "निकालकर Download करें", "Extract & Download"));
    h += pdfCard("🔃", "PDF Rotate (घुमाएँ)", "Rotate PDF", "pdf rotate ghumaye", "pdfRot",
      selField(L("कितना घुमाएँ", "Rotate by"), "pdfRotDeg", [["90", "90°"], ["180", "180°"], ["270", "270°"]]) +
      btn("pdfRotBtn", "घुमाकर Download करें", "Rotate & Download"));
    h += pdfCard("ℹ️", "PDF जानकारी (page गिनती)", "PDF Info (page count)", "pdf info pages jaankari", "pdfInfo",
      btn("pdfInfoBtn", "जानकारी देखें", "View Info"));
    h += card("pdf", "🖼️", "Photo से PDF बनाएँ", "Image to PDF", "image to pdf photo pdf",
      '<label>' + esc(L("Photos चुनें", "Choose photos")) + '<input id="imgPdfFile" type="file" accept="image/*" multiple></label>' +
      btn("imgPdfBtn", "PDF बनाकर Download करें", "Make PDF & Download") + res("imgPdfResult"));
    h += card("pdf", "✍️", "Text से PDF बनाएँ", "Text to PDF", "text to pdf likhkar pdf",
      '<label>' + esc(L("Text लिखें (English अक्षर)", "Write text (English letters)")) + '<textarea id="txtPdfText" rows="6"></textarea></label>' +
      btn("txtPdfBtn", "PDF बनाकर Download करें", "Make PDF & Download") + res("txtPdfResult") +
      note("इसमें सिर्फ़ English अक्षर आते हैं, हिंदी अक्षर नहीं।", "Only English letters are supported, not Hindi script."));

    /* ---------- Astrology / Name ---------- */
    h += card("fun", "♈", "जन्म तारीख़ से राशि", "Rashi by Birth Date", "rashi astrology jyotish zodiac",
      field(L("जन्म तारीख़", "Date of birth"), "rashiDob", "date", null) +
      btn("rashiBtn", "राशि देखें", "See Rashi") + res("rashiResult") +
      note("यह सूर्य-राशि का सामान्य अनुमान है, जन्म कुंडली नहीं।", "This is a general sun-sign estimate, not a birth chart."));
    h += card("fun", "🔢", "नाम का अंक (Numerology)", "Name Number (Numerology)", "numerology name number ank",
      field(L("नाम (English में)", "Name (in English)"), "numName", "text", "") +
      btn("numBtn", "गिनें", "Calculate") + res("numResult") +
      note("यह मनोरंजन के लिए है, भविष्यवाणी नहीं।", "For entertainment only, not a prediction."));
    h += card("fun", "💡", "नाम सुझाव Generator", "Name Suggestion Generator", "name generator naam baby business",
      selField(L("किसके लिए नाम", "Name for"), "nameType", [["boy", L("लड़का", "Boy")], ["girl", L("लड़की", "Girl")], ["biz", L("Business / दुकान", "Business / shop")]]) +
      btn("nameBtn", "10 नाम सुझाएँ", "Suggest 10 names") + res("nameResult"));

    return h;
  }

  /* ================= Logic ================= */
  function bindCalc() {
    on("emiBtn", "click", function () {
      var P = num("emiAmt"), a = num("emiRate"), months = Math.round(num("emiYears") * 12);
      if (!(P > 0) || !(months > 0) || !(a >= 0)) return out("emiResult", "—");
      var r = a / 1200, emi = r ? P * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1) : P / months;
      out("emiResult", L("मासिक EMI", "Monthly EMI") + ": <b>" + inr(emi) + "</b><br>" + L("कुल भुगतान", "Total payment") + ": <b>" + inr(emi * months) + "</b><br>" + L("कुल ब्याज", "Total interest") + ": <b>" + inr(emi * months - P) + "</b>");
    });
    on("sipBtn", "click", function () {
      var m = num("sipAmt"), a = num("sipRate"), n = Math.round(num("sipYears") * 12);
      if (!(m > 0) || !(n > 0) || !(a >= 0)) return out("sipResult", "—");
      var r = a / 1200, fv = r ? m * ((Math.pow(1 + r, n) - 1) / r) * (1 + r) : m * n, inv = m * n;
      out("sipResult", L("कुल निवेश", "Total invested") + ": <b>" + inr(inv) + "</b><br>" + L("अनुमानित मूल्य", "Estimated value") + ": <b>" + inr(fv) + "</b><br>" + L("अनुमानित लाभ", "Estimated gain") + ": <b>" + inr(fv - inv) + "</b>");
    });
    on("fdBtn", "click", function () {
      var P = num("fdAmt"), a = num("fdRate"), y = num("fdYears");
      if (!(P > 0) || !(y > 0) || !(a >= 0)) return out("fdResult", "—");
      var fv = P * Math.pow(1 + a / 400, 4 * y); /* quarterly compounding */
      out("fdResult", L("मaturity राशि", "Maturity amount") + ": <b>" + inr(fv) + "</b><br>" + L("ब्याज", "Interest") + ": <b>" + inr(fv - P) + "</b>");
    });
    on("rdBtn", "click", function () {
      var m = num("rdAmt"), a = num("rdRate"), n = Math.round(num("rdYears") * 12);
      if (!(m > 0) || !(n > 0) || !(a >= 0)) return out("rdResult", "—");
      var r = a / 1200, fv = r ? m * ((Math.pow(1 + r, n) - 1) / r) * (1 + r) : m * n;
      out("rdResult", L("कुल जमा", "Total deposited") + ": <b>" + inr(m * n) + "</b><br>" + L("Maturity राशि (अनुमान)", "Maturity amount (estimate)") + ": <b>" + inr(fv) + "</b><br>" + L("ब्याज", "Interest") + ": <b>" + inr(fv - m * n) + "</b>");
    });
    on("intBtn", "click", function () {
      var P = num("intAmt"), a = num("intRate"), y = num("intYears");
      if (!(P > 0) || !(y > 0) || !(a >= 0)) return out("intResult", "—");
      var si = P * a * y / 100, ci = P * Math.pow(1 + a / 100, y) - P;
      out("intResult", L("साधारण ब्याज", "Simple interest") + ": <b>" + inr(si) + "</b> (" + L("कुल", "total") + " " + inr(P + si) + ")<br>" + L("चक्रवृद्धि ब्याज", "Compound interest") + ": <b>" + inr(ci) + "</b> (" + L("कुल", "total") + " " + inr(P + ci) + ")");
    });
    on("gstBtn", "click", function () {
      var amt = num("gstAmt"), rate = num("gstRate");
      if (!(amt >= 0) || isNaN(rate)) return out("gstResult", "—");
      var base, gst, total;
      if (val("gstMode") === "add") { base = amt; gst = amt * rate / 100; total = amt + gst; }
      else { total = amt; base = amt * 100 / (100 + rate); gst = total - base; }
      out("gstResult", L("बिना GST राशि", "Amount without GST") + ": <b>" + inr(base) + "</b><br>GST (" + rate + "%): <b>" + inr(gst) + "</b><br>" + L("कुल राशि", "Total") + ": <b>" + inr(total) + "</b>");
    });
    on("disBtn", "click", function () {
      var mrp = num("disMrp"), p = num("disPct");
      if (!(mrp > 0) || !(p >= 0 && p <= 100)) return out("disResult", "—");
      var off = mrp * p / 100;
      out("disResult", L("आपको देने हैं", "You pay") + ": <b>" + inr(mrp - off) + "</b><br>" + L("बचत", "You save") + ": <b>" + inr(off) + "</b>");
    });
    on("ppfBtn", "click", function () {
      var yearly = num("ppfAmt"), a = num("ppfRate"), y = Math.round(num("ppfYears"));
      if (!(yearly > 0) || !(y > 0) || !(a >= 0)) return out("ppfResult", "—");
      var bal = 0;
      for (var i = 0; i < y; i++) bal = (bal + yearly) * (1 + a / 100);
      out("ppfResult", L("कुल जमा", "Total deposited") + ": <b>" + inr(yearly * y) + "</b><br>" + L("अनुमानित राशि", "Estimated amount") + ": <b>" + inr(bal) + "</b><br>" + L("ब्याज", "Interest") + ": <b>" + inr(bal - yearly * y) + "</b>");
    });
    on("leBtn", "click", function () {
      var inc = num("leIncome"), ex = num("leEmi") || 0, a = num("leRate"), months = Math.round(num("leYears") * 12);
      if (!(inc > 0) || !(months > 0) || !(a >= 0)) return out("leResult", "—");
      var maxEmi = inc * 0.5 - ex;
      if (maxEmi <= 0) return out("leResult", L("मौजूदा EMI ही आय के 50% से ज़्यादा है — नया loan मुश्किल है।", "Existing EMI already exceeds 50% of income — a new loan is unlikely."));
      var r = a / 1200, principal = r ? maxEmi * (Math.pow(1 + r, months) - 1) / (r * Math.pow(1 + r, months)) : maxEmi * months;
      out("leResult", L("अधिकतम EMI", "Maximum EMI") + ": <b>" + inr(maxEmi) + "</b><br>" + L("अनुमानित loan राशि", "Estimated loan amount") + ": <b>" + inr(principal) + "</b>");
    });
    on("pctBtn", "click", function () {
      var got = num("pctGot"), total = num("pctTotal");
      out("pctResult", (total > 0 && got >= 0) ? L("परिणाम", "Result") + ": <b>" + (got / total * 100).toFixed(2) + "%</b>" : "—");
    });
    on("cgpaBtn", "click", function () {
      var c = num("cgpaVal");
      out("cgpaResult", (c >= 0 && c <= 10) ? L("अनुमानित प्रतिशत", "Estimated percentage") + ": <b>" + (c * 9.5).toFixed(2) + "%</b>" : "—");
    });
  }

  function bindHealth() {
    on("ageBtn", "click", function () {
      var v = val("ageDob"); if (!v) return out("ageResult", "—");
      var dob = new Date(v + "T00:00:00");
      var now = val("ageOn") ? new Date(val("ageOn") + "T00:00:00") : new Date();
      if (isNaN(dob) || isNaN(now) || dob > now) return out("ageResult", "—");
      var y = now.getFullYear() - dob.getFullYear(), m = now.getMonth() - dob.getMonth(), d = now.getDate() - dob.getDate();
      if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
      if (m < 0) { y--; m += 12; }
      var totalDays = Math.floor((now - dob) / 86400000);
      out("ageResult", L("उम्र", "Age") + ": <b>" + y + " " + L("साल", "years") + ", " + m + " " + L("महीने", "months") + ", " + d + " " + L("दिन", "days") + "</b><br>" + L("कुल दिन", "Total days") + ": <b>" + fmt(totalDays, 0) + "</b>");
    });
    on("bmiBtn", "click", function () {
      var w = num("bmiW"), h = num("bmiH") / 100;
      if (!(w > 0) || !(h > 0)) return out("bmiResult", "—");
      var bmi = w / (h * h), cat;
      if (bmi < 18.5) cat = L("वज़न कम", "Underweight");
      else if (bmi < 25) cat = L("सामान्य", "Normal");
      else if (bmi < 30) cat = L("वज़न ज़्यादा", "Overweight");
      else cat = L("मोटापा", "Obese");
      out("bmiResult", "BMI: <b>" + bmi.toFixed(1) + "</b> — " + esc(cat));
    });
    on("calBtn", "click", function () {
      var age = num("calAge"), w = num("calW"), h = num("calH"), act = parseFloat(val("calAct"));
      if (!(age > 0) || !(w > 0) || !(h > 0)) return out("calResult", "—");
      var bmr = 10 * w + 6.25 * h - 5 * age + (val("calSex") === "m" ? 5 : -161);
      out("calResult", "BMR: <b>" + fmt(bmr, 0) + " kcal/" + L("दिन", "day") + "</b><br>" + L("रोज़ की ज़रूरत (TDEE)", "Daily need (TDEE)") + ": <b>" + fmt(bmr * act, 0) + " kcal/" + L("दिन", "day") + "</b>");
    });
    on("ddBtn", "click", function () {
      var a = val("ddFrom"), b = val("ddTo");
      if (!a || !b) return out("ddResult", "—");
      var days = Math.round((new Date(b + "T00:00:00") - new Date(a + "T00:00:00")) / 86400000);
      out("ddResult", L("अंतर", "Difference") + ": <b>" + fmt(Math.abs(days), 0) + " " + L("दिन", "days") + "</b> (" + fmt(Math.abs(days) / 7, 1) + " " + L("हफ़्ते", "weeks") + ")");
    });
    on("daBtn", "click", function () {
      var v = val("daDate"), days = num("daDays");
      if (!v || isNaN(days)) return out("daResult", "—");
      var d = new Date(v + "T00:00:00"); d.setDate(d.getDate() + Math.round(days));
      out("daResult", L("नई तारीख़", "New date") + ": <b>" + d.toLocaleDateString(LANG === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric", weekday: "long" }) + "</b>");
    });
  }

  function bindConvert() {
    var tables = {
      len: { m: 1, km: 1000, cm: 0.01, mm: 0.001, ft: 0.3048, in: 0.0254, mi: 1609.344, yd: 0.9144 },
      wt: { kg: 1, g: 0.001, t: 1000, q: 100, lb: 0.45359237, oz: 0.0283495231 },
      area: { sqft: 1, sqm: 10.7639104, acre: 43560, ha: 107639.104, sqkm: 10763910.4 }
    };
    Object.keys(tables).forEach(function (id) {
      on(id + "Btn", "click", function () {
        var v = num(id + "Val");
        if (isNaN(v)) return out(id + "Result", "—");
        var r = v * tables[id][val(id + "From")] / tables[id][val(id + "To")];
        out(id + "Result", "<b>" + fmt(v, 6) + " = " + fmt(r, 6) + "</b>");
      });
    });
    on("tempBtn", "click", function () {
      var v = num("tempVal"); if (isNaN(v)) return out("tempResult", "—");
      var c = val("tempFrom") === "c" ? v : val("tempFrom") === "f" ? (v - 32) * 5 / 9 : v - 273.15;
      var r = val("tempTo") === "c" ? c : val("tempTo") === "f" ? c * 9 / 5 + 32 : c + 273.15;
      out("tempResult", "<b>" + fmt(v, 2) + " = " + fmt(r, 2) + "</b>");
    });
  }

  function bindText() {
    function wc() {
      var t = val("wcText");
      var words = t.trim() ? t.trim().split(/\s+/).length : 0;
      out("wcResult", L("शब्द", "Words") + ": <b>" + fmt(words, 0) + "</b> · " + L("अक्षर", "Characters") + ": <b>" + fmt(t.length, 0) + "</b> · " + L("वाक्य", "Sentences") + ": <b>" + fmt((t.match(/[.!?।]+/g) || []).length, 0) + "</b>");
    }
    on("wcText", "input", wc); wc();
    document.querySelectorAll("[data-case]").forEach(function (b) {
      b.addEventListener("click", function () {
        var t = val("caseText"), mode = b.getAttribute("data-case"), r = t;
        if (mode === "upper") r = t.toUpperCase();
        else if (mode === "lower") r = t.toLowerCase();
        else if (mode === "title") r = t.toLowerCase().replace(/(^|\s)\S/g, function (s) { return s.toUpperCase(); });
        else r = t.toLowerCase().replace(/(^\s*\S|[.!?।]\s*\S)/g, function (s) { return s.toUpperCase(); });
        document.getElementById("caseOut").value = r;
      });
    });
    on("caseCopy", "click", function () { copyText(val("caseOut"), this); });
    on("slugBtn", "click", function () {
      var s = val("slugText").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      out("slugResult", s ? "<b>" + esc(s) + "</b>" : "—");
    });
    function meta() {
      var ti = val("metaTitle").length, de = val("metaDesc").length;
      function tag(n, lo, hi) { return n >= lo && n <= hi ? "✓" : "⚠"; }
      out("metaResult", "Title: <b>" + ti + " " + L("अक्षर", "chars") + "</b> " + tag(ti, 30, 60) + "<br>Description: <b>" + de + " " + L("अक्षर", "chars") + "</b> " + tag(de, 120, 160));
    }
    on("metaTitle", "input", meta); on("metaDesc", "input", meta); meta();
    on("kdBtn", "click", function () {
      var kw = val("kdWord").trim().toLowerCase(), t = val("kdText").toLowerCase();
      var words = t.trim() ? t.trim().split(/\s+/).length : 0;
      if (!kw || !words) return out("kdResult", "—");
      var count = t.split(kw).length - 1;
      out("kdResult", L("Keyword कितनी बार आया", "Keyword occurrences") + ": <b>" + count + "</b><br>" + L("कुल शब्द", "Total words") + ": <b>" + fmt(words, 0) + "</b> · Density: <b>" + (count * kw.split(/\s+/).length / words * 100).toFixed(2) + "%</b>");
    });
    var lastPw = "";
    on("pwBtn", "click", function () {
      var len = Math.min(64, Math.max(8, Math.round(num("pwLen") || 16)));
      var chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%&*?";
      /* Password sirf crypto se — Math.random wala kamzor raasta hata diya */
      if (!(window.crypto && crypto.getRandomValues)) return out("pwResult", L("Is browser me surakshit password nahi ban sakta.", "This browser cannot make a secure password."));
      var buf = new Uint32Array(len); crypto.getRandomValues(buf);
      lastPw = Array.prototype.map.call(buf, function (n) { return chars[n % chars.length]; }).join("");
      out("pwResult", "<b style='word-break:break-all'>" + esc(lastPw) + "</b>");
    });
    on("pwCopy", "click", function () { if (lastPw) copyText(lastPw, this); });
    on("loremBtn", "click", function () {
      var sents = [
        "यह एक नमूना अनुच्छेद है जो design और layout जाँचने के काम आता है।",
        "सरकारी योजना की जानकारी आसान भाषा में मिलनी चाहिए ताकि हर व्यक्ति समझ सके।",
        "आवेदन करने से पहले आधिकारिक वेबसाइट पर नियम और अंतिम तारीख़ ज़रूर देखें।",
        "सही दस्तावेज़ तैयार रखने से form भरना आसान हो जाता है।",
        "यह text सिर्फ़ जगह भरने के लिए है, असली जानकारी बाद में लिखी जाएगी।"
      ];
      var n = Math.min(20, Math.max(1, Math.round(num("loremN") || 3))), paras = [];
      for (var i = 0; i < n; i++) paras.push([0, 1, 2, 3].map(function (j) { return sents[(i + j) % sents.length]; }).join(" "));
      document.getElementById("loremOut").value = paras.join("\n\n");
    });
    on("loremCopy", "click", function () { copyText(val("loremOut"), this); });
  }

  /* ---------- Image tools ---------- */
  function loadImage(file) {
    return new Promise(function (resolve, reject) {
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () { resolve({ img: img, url: url }); };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error("image")); };
      img.src = url;
    });
  }
  function canvasBlob(canvas, type, quality) {
    return new Promise(function (resolve) { canvas.toBlob(resolve, type, quality); });
  }
  function pickFile(id) {
    var e = document.getElementById(id + "File");
    var f = e && e.files && e.files[0] ? e.files[0] : null;
    if (!f) return null;
    /* Security: sirf photo/PDF, zyada se zyada 25 MB — file browser me hi rehti hai, upload nahi hoti */
    if (f.size > 25 * 1024 * 1024) { out(id + "Result", L("File bahut badi hai (25 MB se zyada). Chhoti file chunein.", "File too large (over 25 MB). Choose a smaller file.")); return null; }
    if (!/^(image\/|application\/pdf$)/.test(f.type || "")) { out(id + "Result", L("Sirf photo ya PDF file chunein.", "Choose only a photo or PDF file.")); return null; }
    return f;
  }
  function needFile(id) {
    out(id + "Result", L("पहले photo चुनें।", "Choose a photo first."));
  }
  /* Canvas ko target KB ke andar JPEG banao (quality ghata-badha kar) */
  function jpegUnderKb(canvas, targetKb) {
    var target = targetKb * 1024;
    function tryQ(q) {
      return canvasBlob(canvas, "image/jpeg", q).then(function (blob) {
        if (!blob) return null;
        if (blob.size <= target || q <= 0.15) return blob;
        return tryQ(Math.max(0.15, q - 0.12));
      });
    }
    return tryQ(0.92).then(function (blob) {
      if (blob && blob.size > target && canvas.width > 200) {
        var small = document.createElement("canvas");
        var scale = Math.sqrt(target / blob.size) * 0.95;
        small.width = Math.max(100, Math.round(canvas.width * scale));
        small.height = Math.max(100, Math.round(canvas.height * scale));
        small.getContext("2d").drawImage(canvas, 0, 0, small.width, small.height);
        return jpegUnderKb(small, targetKb);
      }
      return blob;
    });
  }
  function bindImage() {
    on("imgResizeBtn", "click", function () {
      var f = pickFile("imgResize"); if (!f) return needFile("imgResize");
      var w = Math.round(num("imgResizeW")), h = Math.round(num("imgResizeH"));
      if (!(w > 0) || !(h > 0)) return out("imgResizeResult", "—");
      loadImage(f).then(function (r) {
        var c = document.createElement("canvas"); c.width = w; c.height = h;
        c.getContext("2d").drawImage(r.img, 0, 0, w, h);
        return canvasBlob(c, "image/jpeg", 0.92);
      }).then(function (blob) {
        download(blob, "photo-resized.jpg");
        out("imgResizeResult", L("हो गया ✓", "Done ✓") + " " + w + "×" + h + " px, " + Math.round(blob.size / 1024) + " KB");
      }).catch(function () { out("imgResizeResult", L("Photo खुल नहीं पाई।", "Could not open the photo.")); });
    });
    on("imgCompBtn", "click", function () {
      var f = pickFile("imgComp"); if (!f) return needFile("imgComp");
      var kb = num("imgCompKb"); if (!(kb > 0)) return out("imgCompResult", "—");
      loadImage(f).then(function (r) {
        var c = document.createElement("canvas"); c.width = r.img.naturalWidth; c.height = r.img.naturalHeight;
        var ctx = c.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(r.img, 0, 0);
        return jpegUnderKb(c, kb);
      }).then(function (blob) {
        download(blob, "photo-compressed.jpg");
        out("imgCompResult", L("हो गया ✓", "Done ✓") + " " + Math.round(blob.size / 1024) + " KB");
      }).catch(function () { out("imgCompResult", L("Photo खुल नहीं पाई।", "Could not open the photo.")); });
    });
    on("imgFmtBtn", "click", function () {
      var f = pickFile("imgFmt"); if (!f) return needFile("imgFmt");
      var type = val("imgFmtTo"), ext = type === "image/png" ? "png" : type === "image/webp" ? "webp" : "jpg";
      loadImage(f).then(function (r) {
        var c = document.createElement("canvas"); c.width = r.img.naturalWidth; c.height = r.img.naturalHeight;
        var ctx = c.getContext("2d");
        if (type === "image/jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height); }
        ctx.drawImage(r.img, 0, 0);
        return canvasBlob(c, type, 0.92);
      }).then(function (blob) {
        if (!blob) return out("imgFmtResult", L("यह format इस browser में नहीं बना।", "This format is not supported in this browser."));
        download(blob, "photo." + ext);
        out("imgFmtResult", L("हो गया ✓", "Done ✓") + " " + ext.toUpperCase() + ", " + Math.round(blob.size / 1024) + " KB");
      }).catch(function () { out("imgFmtResult", L("Photo खुल नहीं पाई।", "Could not open the photo.")); });
    });
    on("ppPhotoBtn", "click", function () {
      var f = pickFile("ppPhoto"); if (!f) return needFile("ppPhoto");
      var kb = num("ppPhotoKb") || 50;
      loadImage(f).then(function (r) {
        var W = 413, H = 531, c = document.createElement("canvas"); c.width = W; c.height = H;
        var scale = Math.max(W / r.img.naturalWidth, H / r.img.naturalHeight);
        var dw = r.img.naturalWidth * scale, dh = r.img.naturalHeight * scale;
        var ctx = c.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H);
        ctx.drawImage(r.img, (W - dw) / 2, (H - dh) / 2, dw, dh);
        return jpegUnderKb(c, kb);
      }).then(function (blob) {
        download(blob, "passport-photo.jpg");
        out("ppPhotoResult", L("हो गया ✓", "Done ✓") + " 413×531 px, " + Math.round(blob.size / 1024) + " KB");
      }).catch(function () { out("ppPhotoResult", L("Photo खुल नहीं पाई।", "Could not open the photo.")); });
    });
    on("bgRemBtn", "click", function () {
      var f = pickFile("bgRem"); if (!f) return needFile("bgRem");
      loadImage(f).then(function (r) {
        var c = document.createElement("canvas"); c.width = r.img.naturalWidth; c.height = r.img.naturalHeight;
        var ctx = c.getContext("2d"); ctx.drawImage(r.img, 0, 0);
        var data = ctx.getImageData(0, 0, c.width, c.height), px = data.data;
        for (var i = 0; i < px.length; i += 4) {
          var mn = Math.min(px[i], px[i + 1], px[i + 2]);
          if (mn > 240) px[i + 3] = 0;
          else if (mn > 210) px[i + 3] = Math.round((240 - mn) / 30 * 255);
        }
        ctx.putImageData(data, 0, 0);
        return canvasBlob(c, "image/png");
      }).then(function (blob) {
        download(blob, "photo-no-background.png");
        out("bgRemResult", L("हो गया ✓", "Done ✓") + " PNG, " + Math.round(blob.size / 1024) + " KB");
      }).catch(function () { out("bgRemResult", L("Photo खुल नहीं पाई।", "Could not open the photo.")); });
    });
  }

  /* ---------- PDF tools (pdf-lib, zaroorat par load) ---------- */
  var pdfLibPromise = null;
  function loadPdfLib() {
    if (window.PDFLib) return Promise.resolve(window.PDFLib);
    if (!pdfLibPromise) pdfLibPromise = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";
      s.onload = function () { resolve(window.PDFLib); };
      s.onerror = function () { pdfLibPromise = null; reject(new Error("cdn")); };
      document.head.appendChild(s);
    });
    return pdfLibPromise;
  }
  function pdfFail(id) {
    out(id + "Result", L("PDF tool load नहीं हुआ — internet जाँचकर दोबारा कोशिश करें।", "PDF tool could not load — check internet and retry."));
  }
  function fileBytes(file) { return file.arrayBuffer(); }
  function bindPdf() {
    on("pdfMergeBtn", "click", function () {
      var e = document.getElementById("pdfMergeFile"), files = e && e.files ? Array.prototype.slice.call(e.files) : [];
      if (files.length < 2) return out("pdfMergeResult", L("कम से कम 2 PDF चुनें।", "Choose at least 2 PDFs."));
      out("pdfMergeResult", L("बन रहा है…", "Working…"));
      loadPdfLib().then(function (PDFLib) {
        return PDFLib.PDFDocument.create().then(function (merged) {
          var chain = Promise.resolve();
          files.forEach(function (f) {
            chain = chain.then(function () { return fileBytes(f); })
              .then(function (bytes) { return PDFLib.PDFDocument.load(bytes); })
              .then(function (doc) { return merged.copyPages(doc, doc.getPageIndices()); })
              .then(function (pages) { pages.forEach(function (p) { merged.addPage(p); }); });
          });
          return chain.then(function () { return merged.save(); });
        });
      }).then(function (bytes) {
        download(new Blob([bytes], { type: "application/pdf" }), "merged.pdf");
        out("pdfMergeResult", L("हो गया ✓", "Done ✓") + " " + files.length + " PDF " + L("जुड़ गईं।", "merged."));
      }).catch(function () { pdfFail("pdfMerge"); });
    });
    on("pdfSplitBtn", "click", function () {
      var f = pickFile("pdfSplit"); if (!f) return out("pdfSplitResult", L("पहले PDF चुनें।", "Choose a PDF first."));
      out("pdfSplitResult", L("बन रहा है…", "Working…"));
      loadPdfLib().then(function (PDFLib) {
        return fileBytes(f).then(function (bytes) { return PDFLib.PDFDocument.load(bytes); }).then(function (doc) {
          var total = doc.getPageCount(), wanted = [];
          val("pdfSplitPages").split(",").forEach(function (part) {
            part = part.trim();
            var m = part.match(/^(\d+)\s*-\s*(\d+)$/);
            if (m) { for (var i = +m[1]; i <= +m[2]; i++) wanted.push(i - 1); }
            else if (/^\d+$/.test(part)) wanted.push(+part - 1);
          });
          wanted = wanted.filter(function (i, idx) { return i >= 0 && i < total && wanted.indexOf(i) === idx; });
          if (!wanted.length) throw new Error("pages");
          return PDFLib.PDFDocument.create().then(function (outDoc) {
            return outDoc.copyPages(doc, wanted).then(function (pages) {
              pages.forEach(function (p) { outDoc.addPage(p); });
              return outDoc.save();
            });
          });
        });
      }).then(function (bytes) {
        download(new Blob([bytes], { type: "application/pdf" }), "split-pages.pdf");
        out("pdfSplitResult", L("हो गया ✓", "Done ✓"));
      }).catch(function (err) {
        if (err && err.message === "pages") out("pdfSplitResult", L("Page number सही लिखें, जैसे 1-3,5", "Write page numbers like 1-3,5"));
        else pdfFail("pdfSplit");
      });
    });
    on("pdfRotBtn", "click", function () {
      var f = pickFile("pdfRot"); if (!f) return out("pdfRotResult", L("पहले PDF चुनें।", "Choose a PDF first."));
      var deg = parseInt(val("pdfRotDeg"), 10) || 90;
      out("pdfRotResult", L("बन रहा है…", "Working…"));
      loadPdfLib().then(function (PDFLib) {
        return fileBytes(f).then(function (bytes) { return PDFLib.PDFDocument.load(bytes); }).then(function (doc) {
          doc.getPages().forEach(function (p) { p.setRotation(PDFLib.degrees((p.getRotation().angle + deg) % 360)); });
          return doc.save();
        });
      }).then(function (bytes) {
        download(new Blob([bytes], { type: "application/pdf" }), "rotated.pdf");
        out("pdfRotResult", L("हो गया ✓", "Done ✓"));
      }).catch(function () { pdfFail("pdfRot"); });
    });
    on("pdfInfoBtn", "click", function () {
      var f = pickFile("pdfInfo"); if (!f) return out("pdfInfoResult", L("पहले PDF चुनें।", "Choose a PDF first."));
      loadPdfLib().then(function (PDFLib) {
        return fileBytes(f).then(function (bytes) { return PDFLib.PDFDocument.load(bytes); });
      }).then(function (doc) {
        out("pdfInfoResult", L("कुल page", "Total pages") + ": <b>" + doc.getPageCount() + "</b><br>" + L("Size", "Size") + ": <b>" + Math.round(f.size / 1024) + " KB</b>" + (doc.getTitle() ? "<br>Title: <b>" + esc(doc.getTitle()) + "</b>" : ""));
      }).catch(function () { pdfFail("pdfInfo"); });
    });
    on("imgPdfBtn", "click", function () {
      var e = document.getElementById("imgPdfFile"), files = e && e.files ? Array.prototype.slice.call(e.files) : [];
      if (!files.length) return out("imgPdfResult", L("पहले photo चुनें।", "Choose photos first."));
      out("imgPdfResult", L("बन रहा है…", "Working…"));
      loadPdfLib().then(function (PDFLib) {
        return PDFLib.PDFDocument.create().then(function (doc) {
          var chain = Promise.resolve();
          files.forEach(function (f) {
            chain = chain.then(function () { return loadImage(f); }).then(function (r) {
              var c = document.createElement("canvas"); c.width = r.img.naturalWidth; c.height = r.img.naturalHeight;
              var ctx = c.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);
              ctx.drawImage(r.img, 0, 0);
              return canvasBlob(c, "image/jpeg", 0.9).then(function (blob) { return blob.arrayBuffer(); })
                .then(function (bytes) { return doc.embedJpg(bytes); })
                .then(function (img) {
                  var page = doc.addPage([595, 842]);
                  var scale = Math.min(595 / img.width, 842 / img.height);
                  var w = img.width * scale, h = img.height * scale;
                  page.drawImage(img, { x: (595 - w) / 2, y: (842 - h) / 2, width: w, height: h });
                });
            });
          });
          return chain.then(function () { return doc.save(); });
        });
      }).then(function (bytes) {
        download(new Blob([bytes], { type: "application/pdf" }), "photos.pdf");
        out("imgPdfResult", L("हो गया ✓", "Done ✓") + " " + files.length + " " + L("photo की PDF बन गई।", "photos in PDF."));
      }).catch(function () { pdfFail("imgPdf"); });
    });
    on("txtPdfBtn", "click", function () {
      var text = val("txtPdfText").replace(/[^\x09\x0A\x0D\x20-\x7E]/g, "");
      if (!text.trim()) return out("txtPdfResult", L("पहले English text लिखें।", "Write English text first."));
      loadPdfLib().then(function (PDFLib) {
        return PDFLib.PDFDocument.create().then(function (doc) {
          return doc.embedFont(PDFLib.StandardFonts.Helvetica).then(function (font) {
            var size = 12, margin = 50, maxW = 595 - margin * 2, lines = [];
            text.split("\n").forEach(function (para) {
              var words = para.split(/\s+/), line = "";
              words.forEach(function (w) {
                var test = line ? line + " " + w : w;
                if (font.widthOfTextAtSize(test, size) > maxW && line) { lines.push(line); line = w; }
                else line = test;
              });
              lines.push(line);
            });
            var page = null, y = 0;
            lines.forEach(function (line) {
              if (!page || y < margin) { page = doc.addPage([595, 842]); y = 842 - margin; }
              if (line) page.drawText(line, { x: margin, y: y, size: size, font: font });
              y -= size * 1.5;
            });
            return doc.save();
          });
        });
      }).then(function (bytes) {
        download(new Blob([bytes], { type: "application/pdf" }), "text.pdf");
        out("txtPdfResult", L("हो गया ✓", "Done ✓"));
      }).catch(function () { pdfFail("txtPdf"); });
    });
  }

  function bindFun() {
    var rashis = [
      [3, 21, 4, 19, "मेष (Aries)", "Aries"], [4, 20, 5, 20, "वृषभ (Taurus)", "Taurus"],
      [5, 21, 6, 20, "मिथुन (Gemini)", "Gemini"], [6, 21, 7, 22, "कर्क (Cancer)", "Cancer"],
      [7, 23, 8, 22, "सिंह (Leo)", "Leo"], [8, 23, 9, 22, "कन्या (Virgo)", "Virgo"],
      [9, 23, 10, 22, "तुला (Libra)", "Libra"], [10, 23, 11, 21, "वृश्चिक (Scorpio)", "Scorpio"],
      [11, 22, 12, 21, "धनु (Sagittarius)", "Sagittarius"], [12, 22, 1, 19, "मकर (Capricorn)", "Capricorn"],
      [1, 20, 2, 18, "कुंभ (Aquarius)", "Aquarius"], [2, 19, 3, 20, "मीन (Pisces)", "Pisces"]
    ];
    on("rashiBtn", "click", function () {
      var v = val("rashiDob"); if (!v) return out("rashiResult", "—");
      var d = new Date(v + "T00:00:00"), m = d.getMonth() + 1, day = d.getDate(), found = null;
      rashis.forEach(function (r) {
        var inRange = r[0] === r[2] ? (m === r[0] && day >= r[1] && day <= r[3])
          : (m === r[0] && day >= r[1]) || (m === r[2] && day <= r[3]);
        if (inRange) found = r;
      });
      out("rashiResult", found ? L("आपकी राशि", "Your sign") + ": <b>" + esc(LANG === "hi" ? found[4] : found[5]) + "</b>" : "—");
    });
    on("numBtn", "click", function () {
      var name = val("numName").toUpperCase().replace(/[^A-Z]/g, "");
      if (!name) return out("numResult", "—");
      var sum = 0;
      name.split("").forEach(function (ch) { sum += (ch.charCodeAt(0) - 65) % 9 + 1; });
      var root = sum;
      while (root > 9) root = String(root).split("").reduce(function (a, b) { return a + +b; }, 0);
      out("numResult", L("नाम का अंक", "Name number") + ": <b>" + root + "</b> (" + L("कुल योग", "total") + " " + sum + ")");
    });
    var names = {
      boy: ["Aarav", "Vihaan", "Arjun", "Kabir", "Advait", "Reyansh", "Krishna", "Ishaan", "Ankit", "Rohan", "Yash", "Dev", "Aryan", "Kunal", "Nikhil", "Suraj", "Rahul", "Aman", "Varun", "Harsh"],
      girl: ["Aanya", "Ananya", "Diya", "Isha", "Kavya", "Meera", "Priya", "Sanya", "Anvi", "Kiara", "Navya", "Pooja", "Riya", "Shreya", "Tanvi", "Vaishnavi", "Aditi", "Bhavya", "Gauri", "Ira"],
      biz: ["Shree Ganesh Traders", "Jai Hind Enterprises", "Om Sai Services", "Bharat Digital Seva", "New India Store", "Shakti Enterprises", "Vishwas Traders", "Apna Bazaar", "Sahyog Services", "Ujjwal Enterprises", "Pragati Traders", "Seva Kendra Plus", "Ganga Enterprises", "Surya Digital", "Mitra Traders", "Navjeevan Services", "Asha Enterprises", "Kisan Seva Kendra", "Yuva Enterprises", "Sangam Traders"]
    };
    on("nameBtn", "click", function () {
      var list = names[val("nameType")] || names.boy, picked = [], copy = list.slice();
      while (picked.length < 10 && copy.length) picked.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
      out("nameResult", picked.map(function (n, i) { return (i + 1) + ". <b>" + esc(n) + "</b>"; }).join("<br>"));
    });
  }

  window.SJTools = {
    count: 41,
    render: function (lang) {
      LANG = lang === "en" ? "en" : "hi";
      var chips = CATS.map(function (c, i) {
        return '<button type="button" class="chip' + (i === 0 ? " active" : "") + '" data-tool-cat="' + c[0] + '">' + esc(L(c[1], c[2])) + "</button>";
      }).join("");
      return '<div class="tools-head">' +
        '<input id="toolSearch" type="search" placeholder="' + esc(L("Tool खोजें: EMI, PDF, photo, GST…", "Search tools: EMI, PDF, photo, GST…")) + '" aria-label="' + esc(L("Tool खोजें", "Search tools")) + '">' +
        '<div class="chips tools-chips">' + chips + "</div>" +
        '<p class="tool-note">' + esc(L("सभी tool आपके phone/computer में ही चलते हैं — photo और PDF कहीं upload नहीं होते।", "All tools run on your device — photos and PDFs are never uploaded.")) + "</p></div>" +
        '<div class="tools-grid" id="toolsGrid">' + html() + "</div>" +
        '<p class="muted" id="toolNoResult" hidden>' + esc(L("कोई tool नहीं मिला। दूसरा शब्द लिखें।", "No tool found. Try another word.")) + "</p>";
    },
    bind: function () {
      bindCalc(); bindHealth(); bindConvert(); bindText(); bindImage(); bindPdf(); bindFun();
      var search = document.getElementById("toolSearch"), activeCat = "all";
      function filter() {
        var q = (search ? search.value : "").trim().toLowerCase(), shown = 0;
        document.querySelectorAll("#toolsGrid .tool-card").forEach(function (c) {
          var ok = (activeCat === "all" || c.getAttribute("data-cat") === activeCat) &&
            (!q || c.getAttribute("data-search").indexOf(q) !== -1);
          c.style.display = ok ? "" : "none";
          if (ok) shown++;
        });
        var none = document.getElementById("toolNoResult");
        if (none) none.hidden = shown > 0;
      }
      if (search) search.addEventListener("input", filter);
      document.querySelectorAll("[data-tool-cat]").forEach(function (b) {
        b.addEventListener("click", function () {
          activeCat = b.getAttribute("data-tool-cat");
          document.querySelectorAll("[data-tool-cat]").forEach(function (x) { x.classList.toggle("active", x === b); });
          filter();
        });
      });
    }
  };
})();
