const translations = {
  en: {
    navHome:"Home", navAudit:"Auditor", navPricing:"Pricing", navStart:"Start auditing",
    brand:"Blindspot", heroEyebrow:"DESIGN THAT INCLUDES EVERYONE",
    heroTitle:"Find the things your interface is missing.",
    heroLead:"A practical UI auditor that reviews your website through different user perspectives — and helps you make it clearer, easier and more accessible.",
    heroPrimary:"Audit your website", heroSecondary:"Explore plans",
    trust:"Made for designers, developers and teams who care about usable products.",
    previewTitle:"Audit overview", previewBadge:"3 issues found",
    issue1:"Low contrast in primary button", issue2:"Navigation labels are unclear", issue3:"Form field needs a visible label",
    high:"High", medium:"Medium", low:"Low",
    featureEyebrow:"A SECOND PAIR OF EYES", featureTitle:"A better experience starts with noticing.",
    featureLead:"Small interface decisions can create big barriers. Blindspot helps you spot them before your users do.",
    f1Title:"Different perspectives", f1Text:"Review the experience as someone with color-vision deficiency, a first-time visitor or a shopper in a hurry.",
    f2Title:"Clear, actionable findings", f2Text:"Get concise explanations of what may be wrong, why it matters and which file contains the issue.",
    f3Title:"A useful starting point", f3Text:"See suggested code changes that you can review and adapt to your project.",
    howEyebrow:"HOW IT WORKS", howTitle:"Three steps to a clearer interface",
    step1Title:"Upload your project", step1Text:"Add a ZIP containing your HTML, CSS or frontend source files.",
    step2Title:"Choose a perspective", step2Text:"Select the kind of user experience you want the audit to consider.",
    step3Title:"Review the findings", step3Text:"Read the issues, understand their impact and explore suggested fixes.",
    ctaTitle:"Make your next interface easier to use.", ctaText:"Run your first review and see what your design might be overlooking.",
    ctaButton:"Open the auditor", footerText:"A thoughtful interface leaves fewer people behind.",
    auditEyebrow:"YOUR PROJECT, ANOTHER PERSPECTIVE", auditTitle:"UI Blindspot Auditor",
    auditLead:"Upload your frontend project, choose a user perspective and review practical usability findings.",
    uploadTitle:"Project files", uploadDesc:"Choose a ZIP file containing your website source code.",
    uploadHint:"Select your project ZIP", roleLabel:"Review from the perspective of",
    roleColor:"A user with red-green color blindness", roleOlder:"An older user who is unfamiliar with websites",
    roleShopper:"An impatient shopper who wants to buy quickly", keyLabel:"Gemini API key",
    keyHint:"For this browser-only prototype. Do not use a production key here.",
    runAudit:"Run the audit", privacy:"Your ZIP is processed in this browser and sent to Google's Gemini API for analysis. Avoid uploading secrets, passwords, private client code or production credentials.",
    resultTitle:"Audit results", resultDesc:"Issues found in your project will appear here.",
    emptyTitle:"Your review will appear here", emptyText:"Upload a ZIP, choose a perspective and start the audit to see findings.",
    colFile:"File", colIssue:"Issue", colWhy:"Why it matters", colSeverity:"Severity",
    premiumFix:"Show suggested fixes", fixNote:"AI-generated suggestions should be reviewed before use.",
    downloadFix:"Download fixes", scanning:"Reviewing your project…", uploadFirst:"Please upload a ZIP file first.",
    keyFirst:"Please enter your Gemini API key.", noFiles:"No supported source files were found in the ZIP.",
    invalidResponse:"The model returned an unexpected response.", noIssues:"No issues were found in this review.",
    found:"Review complete.", read:"Read", skipped:"Skipped due to size",
    pricingEyebrow:"SIMPLE, TRANSPARENT PLANS", pricingTitle:"Choose the right level of support.",
    pricingLead:"Start with the essentials. Upgrade when you need more reviews and a faster workflow.",
    monthly:"Billed monthly · Demo pricing", free:"Free", freeDesc:"For trying the auditor on a small project.",
    pro:"Pro", proDesc:"For independent designers and developers.", team:"Team", teamDesc:"For small teams reviewing client projects.",
    forever:"forever", month:"/ month", contact:"Contact us",
    freeFeature1:"3 audits per month", freeFeature2:"Up to 10 source files per audit", freeFeature3:"Basic issue explanations", freeFeature4:"Manual review of suggestions",
    proFeature1:"Unlimited audits", proFeature2:"Larger project uploads", proFeature3:"Detailed findings and code suggestions", proFeature4:"Downloadable fix report",
    teamFeature1:"Everything in Pro", teamFeature2:"Shared team workspace", teamFeature3:"Project review history", teamFeature4:"Priority support",
    chooseFree:"Start for free", choosePro:"Choose Pro", chooseTeam:"Talk to us",
    faqTitle:"Frequently asked questions", faq1:"Does the auditor automatically change my website?", faq1a:"No. It reports potential issues and provides suggested changes. You stay in control of what gets applied.",
    faq2:"Is this a replacement for user testing?", faq2a:"No. It is an early review tool. Real users and accessibility testing remain important.",
    faq3:"Are these subscription prices live?", faq3a:"No. These are example plans for the product concept. Connect a payment provider before accepting payments.",
    backHome:"Back to home"
  },
  ka: {
    navHome:"მთავარი", navAudit:"აუდიტორი", navPricing:"ტარიფები", navStart:"შემოწმების დაწყება",
    brand:"Blindspot", heroEyebrow:"დიზაინი, რომელიც ყველას ითვალისწინებს",
    heroTitle:"იპოვე ის, რასაც შენი ინტერფეისი ვერ ამჩნევს.",
    heroLead:"UI აუდიტორი, რომელიც შენს ვებსაიტს სხვადასხვა ტიპის მომხმარებლის პერსპექტივიდან ამოწმებს და გეხმარება, ის უფრო გასაგები, მარტივი და ხელმისაწვდომი გახადო.",
    heroPrimary:"შეამოწმე ვებსაიტი", heroSecondary:"ნახე ტარიფები",
    trust:"შექმნილია დიზაინერებისთვის, დეველოპერებისა და გუნდებისთვის, რომლებსაც კარგი მომხმარებლის გამოცდილება აინტერესებთ.",
    previewTitle:"აუდიტის მიმოხილვა", previewBadge:"ნაპოვნია 3 პრობლემა",
    issue1:"დაბალი კონტრასტი მთავარ ღილაკზე", issue2:"ნავიგაციის წარწერები გაუგებარია", issue3:"ფორმის ველს ხილული სათაური აკლია",
    high:"მაღალი", medium:"საშუალო", low:"დაბალი",
    featureEyebrow:"მეორე წყვილი თვალი", featureTitle:"უკეთესი გამოცდილება პრობლემების შემჩნევით იწყება.",
    featureLead:"ინტერფეისის მცირე გადაწყვეტილებებმა შეიძლება დიდი ბარიერები შექმნას. Blindspot მათ მომხმარებლებამდე აღმოჩენაში გეხმარება.",
    f1Title:"სხვადასხვა პერსპექტივა", f1Text:"შეამოწმე გამოცდილება ფერთა აღქმის დარღვევის მქონე, პირველად შემოსული ან სწრაფად ყიდვის მსურველი მომხმარებლის თვალით.",
    f2Title:"გასაგები შედეგები", f2Text:"მიიღე მოკლე განმარტება, რა შეიძლება იყოს არასწორი, რატომ არის ეს მნიშვნელოვანი და რომელ ფაილშია პრობლემა.",
    f3Title:"პრაქტიკული საწყისი წერტილი", f3Text:"ნახე კოდის შესწორების შეთავაზებები, რომლებიც შეგიძლია გადაამოწმო და მოარგო შენს პროექტს.",
    howEyebrow:"როგორ მუშაობს", howTitle:"სამი ნაბიჯი უფრო გასაგებ ინტერფეისამდე",
    step1Title:"ატვირთე პროექტი", step1Text:"დაამატე ZIP ფაილი, რომელშიც HTML, CSS ან frontend-ის წყაროს ფაილებია.",
    step2Title:"აირჩიე პერსპექტივა", step2Text:"მიუთითე, როგორი მომხმარებლის გამოცდილების გათვალისწინებით გინდა აუდიტი.",
    step3Title:"გაეცანი შედეგებს", step3Text:"წაიკითხე აღმოჩენილი პრობლემები, გაიგე მათი გავლენა და ნახე შესწორების შეთავაზებები.",
    ctaTitle:"გახადე შენი შემდეგი ინტერფეისი უფრო მარტივი.", ctaText:"ჩაატარე პირველი შემოწმება და ნახე, რას შეიძლება ვერ ამჩნევდეს შენი დიზაინი.",
    ctaButton:"აუდიტორის გახსნა", footerText:"კარგი ინტერფეისი ნაკლებ ადამიანს ტოვებს მიღმა.",
    auditEyebrow:"შენი პროექტი, სხვა პერსპექტივიდან", auditTitle:"UI ბრმა წერტილების აუდიტორი",
    auditLead:"ატვირთე frontend პროექტი, აირჩიე მომხმარებლის პერსპექტივა და გაეცანი პრაქტიკულ შედეგებს.",
    uploadTitle:"პროექტის ფაილები", uploadDesc:"აირჩიე ZIP ფაილი, რომელშიც ვებსაიტის კოდია.",
    uploadHint:"აირჩიე პროექტის ZIP", roleLabel:"ვისი პერსპექტივით შევამოწმოთ",
    roleColor:"მომხმარებელი, რომელსაც წითლისა და მწვანის გარჩევა უჭირს", roleOlder:"ხანდაზმული მომხმარებელი, რომელსაც ვებსაიტებთან მუშაობა უჭირს",
    roleShopper:"მოუთმენელი მყიდველი, რომელსაც სწრაფად სურს შეძენა", keyLabel:"Gemini API გასაღები",
    keyHint:"ეს ვერსია ბრაუზერში მუშაობს. აქ production გასაღები არ გამოიყენო.",
    runAudit:"აუდიტის დაწყება", privacy:"ZIP ფაილი მუშავდება ბრაუზერში და ანალიზისთვის იგზავნება Google Gemini API-ში. არ ატვირთო საიდუმლო ინფორმაცია, პაროლები, კლიენტის პირადი კოდი ან production გასაღებები.",
    resultTitle:"აუდიტის შედეგები", resultDesc:"აქ გამოჩნდება პროექტში აღმოჩენილი პრობლემები.",
    emptyTitle:"შედეგები აქ გამოჩნდება", emptyText:"ატვირთე ZIP, აირჩიე პერსპექტივა და დაიწყე აუდიტი.",
    colFile:"ფაილი", colIssue:"პრობლემა", colWhy:"რატომ არის მნიშვნელოვანი", colSeverity:"სიმძიმე",
    premiumFix:"შესწორებების ნახვა", fixNote:"AI-ის მიერ შემოთავაზებული ცვლილებები გამოყენებამდე გადაამოწმე.",
    downloadFix:"შესწორებების ჩამოტვირთვა", scanning:"პროექტი მოწმდება…", uploadFirst:"ჯერ ატვირთე ZIP ფაილი.",
    keyFirst:"შეიყვანე Gemini API გასაღები.", noFiles:"ZIP-ში შესაბამისი წყაროს ფაილები ვერ მოიძებნა.",
    invalidResponse:"მოდელის პასუხი მოსალოდნელ ფორმატს არ შეესაბამება.", noIssues:"ამ შემოწმებისას პრობლემა ვერ მოიძებნა.",
    found:"შემოწმება დასრულდა.", read:"წაკითხულია", skipped:"ზომის გამო გამოტოვებულია",
    pricingEyebrow:"მარტივი და გამჭვირვალე ტარიფები", pricingTitle:"აირჩიე შენთვის შესაფერისი შესაძლებლობები.",
    pricingLead:"დაიწყე ძირითადი ფუნქციებით. გადადი შემდეგ გეგმაზე, როცა მეტი შემოწმება და სწრაფი სამუშაო პროცესი დაგჭირდება.",
    monthly:"ყოველთვიური გადახდა · სადემონსტრაციო ფასები", free:"უფასო", freeDesc:"აუდიტორის მცირე პროექტზე გასასინჯად.",
    pro:"Pro", proDesc:"დამოუკიდებელი დიზაინერებისა და დეველოპერებისთვის.", team:"Team", teamDesc:"მცირე გუნდებისთვის, რომლებიც კლიენტების პროექტებს ამოწმებენ.",
    forever:"სამუდამოდ", month:"/ თვეში", contact:"დაგვიკავშირდი",
    freeFeature1:"3 აუდიტი თვეში", freeFeature2:"10-მდე წყაროს ფაილი ერთ აუდიტში", freeFeature3:"პრობლემების ძირითადი განმარტებები", freeFeature4:"შეთავაზებების ხელით გადამოწმება",
    proFeature1:"შეუზღუდავი აუდიტები", proFeature2:"უფრო დიდი პროექტების ატვირთვა", proFeature3:"დეტალური შედეგები და კოდის შეთავაზებები", proFeature4:"შესწორებების ანგარიშის ჩამოტვირთვა",
    teamFeature1:"Pro გეგმის ყველა ფუნქცია", teamFeature2:"საერთო სამუშაო სივრცე გუნდისთვის", teamFeature3:"პროექტების შემოწმების ისტორია", teamFeature4:"პრიორიტეტული მხარდაჭერა",
    chooseFree:"დაიწყე უფასოდ", choosePro:"აირჩიე Pro", chooseTeam:"დაგველაპარაკე",
    faqTitle:"ხშირად დასმული კითხვები", faq1:"აუდიტორი ავტომატურად ცვლის ჩემს ვებსაიტს?", faq1a:"არა. ის მხოლოდ პოტენციურ პრობლემებსა და შესწორების შეთავაზებებს აჩვენებს. ცვლილებების გამოყენებაზე გადაწყვეტილებას შენ იღებ.",
    faq2:"ანაცვლებს თუ არა აუდიტორი მომხმარებელთან ტესტირებას?", faq2a:"არა. ეს საწყისი შემოწმების ინსტრუმენტია. რეალურ მომხმარებლებთან ტესტირება და accessibility შემოწმება კვლავ მნიშვნელოვანია.",
    faq3:"ეს ფასები რეალურია?", faq3a:"არა. ეს პროდუქტის კონცეფციის სადემონსტრაციო ტარიფებია. გადახდების მისაღებად საჭიროა გადახდის პროვაიდერის დამატება.",
    backHome:"მთავარზე დაბრუნება"
  }
};

window.translations = translations;
function getLang() { return localStorage.getItem("blindspot-lang") || "ka"; }
function setLang(lang) {
  localStorage.setItem("blindspot-lang", lang);
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (translations[lang][key]) el.placeholder = translations[lang][key];
  });
  document.querySelectorAll(".lang-btn").forEach(btn => btn.textContent = lang === "ka" ? "EN" : "ქარ");
  document.querySelectorAll("[data-i18n-option]").forEach(el => {
    const key = el.dataset.i18nOption;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
}
function toggleLang() { setLang(getLang() === "ka" ? "en" : "ka"); }
document.addEventListener("DOMContentLoaded", () => {
  setLang(getLang());
  document.querySelectorAll(".lang-btn").forEach(btn => btn.addEventListener("click", toggleLang));
});
