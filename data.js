/* إقراري — بيانات الحالات والقواعد المحسوبة
   كل رقم في النماذج بيتحسب من نفس الأرقام اللي في جداول البيانات الخام. */

var SRC = {
  vatlaw: {t:'قانون الضريبة على القيمة المضافة ٦٧ لسنة ٢٠١٦ وتعديلاته (آخرها القانون ١٤٩ لسنة ٢٠٢٦)', u:'https://portal.eta.gov.eg/sites/default/files/2026-08/law.no_.149.of_.2026.pdf'},
  vat10:  {t:'مصلحة الضرائب: إقرار القيمة المضافة شهريًا على نموذج رقم (١٠)', u:'https://portal.eta.gov.eg/ar/news/aqrar-aldrybt-ly-alqymt-almdaft-yqdm-shhryana-ly-nmwdhj-rqm10'},
  vatthr: {t:'مصلحة الضرائب: حد التسجيل الإلزامي في القيمة المضافة ٥٠٠ ألف جنيه', u:'https://eta.gov.eg/ar/node/1379'},
  inc:    {t:'قانون الضريبة على الدخل ٩١ لسنة ٢٠٠٥ — المادتان ٨ و١٣ بعد تعديل القانون ٧ لسنة ٢٠٢٤ (نصوص القوانين على موقع المصلحة)', u:'https://eta.gov.eg/ar/content/qwanyn-aldrybt-ly-aldkhl'},
  inc8:   {t:'جدول المادة ٨ و«قاعدة سقوط الشرائح» بعد تعديل ٢٠٢٤ — شرح بأمثلة محسوبة', u:'https://npiegypt.com/ar/articles/tax-alerts/personal-income-tax-brackets-egypt'},
  season: {t:'مصلحة الضرائب: موسم إقرارات ٢٠٢٦ — من ١ يناير حتى ٣١ مارس للأفراد وحتى ٣٠ أبريل للشركات (٢٣/١٢/٢٠٢٦)', u:'https://portal.eta.gov.eg/ar/news/bd-mwsm-tqdym-alaqrarat-aldrybyt-n-am-2026-fy-alawl-mn-ynayr-alqadm-wystmr-hty-31-mars'},
  proc:   {t:'قانون الإجراءات الضريبية الموحد ٢٠٦ لسنة ٢٠٢٠ — المادة ٣١ (المواعيد) والمواد ٦٩ و٧٠ (الغرامات)', u:'https://mof.gov.eg/ar/legislation/legislation-36'},
  pen:    {t:'مصلحة الضرائب: العقوبات والغرامات على التأخر في تقديم الإقرارات', u:'https://eta.gov.eg/ar/node/1374'},
  wh:     {t:'المادة ٥٩ من قانون ٩١/٢٠٠٥ وقرار وزير المالية ٤٠٥ لسنة ٢٠١٨: ١٪ توريدات، ٣٪ خدمات، ٥٪ عمولة ومهن حرة', u:'https://eg.daraudit.com/ar/countries/egypt/knowledge/eg-tax-withholding'},
  wh41:   {t:'نموذج ٤١ للخصم والتحصيل: يُقدَّم ربع سنويًا خلال الشهر التالي لانتهاء الربع', u:'https://npiegypt.com/ar/articles/tax-alerts/withholding-tax-form-41-egypt'},
  pay4:   {t:'إقرار المرتبات نموذج (٤ مرتبات) ربع سنويًا، وتوريد المحجوز شهريًا خلال أول ١٥ يومًا من الشهر التالي', u:'https://www.salaryeg.com/ar/guides/payroll-calendar-egypt'},
  payreg: {t:'اللائحة التنفيذية لقانون ٩١/٢٠٠٥ — المادة ٢٢ (إقرار المرتبات الربع سنوي على النموذج ٤)', u:'https://www.wipo.int/wipolex/en/legislation/details/19951'},
  re:     {t:'مصلحة الضرائب العقارية: سعر ١٠٪ بعد خصم ٣٠٪ سكني و٣٢٪ غير سكني، والسداد على قسطين', u:'https://www.rta.gov.eg/en/real-estate-tax'},
  re26:   {t:'تعديلات القانون ٣ لسنة ٢٠٢٦: إعفاء السكن الرئيسي حتى ١٠٠ ألف قيمة إيجارية، وخصم ٢٥٪ سكني و١٠٪ غير سكني لتقديم الإقرار في موعده', u:'https://mohameik.com/eg/ar/articles/real-estate-tax-egypt-guide'},
  law6:   {t:'قانون ٦ لسنة ٢٠٢٥ للحوافز والتيسيرات: ضريبة مبسطة بنسبة من حجم الأعمال للمشروعات حتى ٢٠ مليون جنيه', u:'https://eta.gov.eg/sites/default/files/2025-02/law%5Fno.6.of%5F.2025.pdf'},
  einv:   {t:'مصلحة الضرائب: البيئة التجريبية على منظومة الفاتورة الإلكترونية للتدريب على إصدار الفاتورة', u:'https://eta.gov.eg/ar/news/mnzwmt-alfatwrt-alalktrwnyt-45'},
  epre:   {t:'بيئة PreProd التجريبية لمنظومة الفاتورة الإلكترونية (توثيق رسمي)', u:'https://sdk.preprod.invoicing.eta.gov.eg/faq/'},
  portal: {t:'بوابة مصلحة الضرائب المصرية — تقديم الإقرارات إلكترونيًا', u:'https://portal.eta.gov.eg/ar/home'},
  rta:    {t:'بوابة مصلحة الضرائب العقارية للإقرار والسداد', u:'https://services.rta.gov.eg'}
};

function r2(x){ return Math.round(x*100)/100; }

/* جدول المادة ٨ من قانون ٩١/٢٠٠٥ بعد تعديل ٧/٢٠٢٤ — «قاعدة سقوط الشرائح»:
   العمود بيتحدد بصافي الدخل الخاضع كله، وكل عمود أعلى بتسقط منه شريحة من الأقل. */
function indTax(base){
  var b = Math.floor(base/10)*10;
  var rows;
  if (b <= 600000) rows = [[40000,0],[55000,.10],[70000,.15],[200000,.20],[400000,.225],[Infinity,.25]];
  else if (b <= 700000) rows = [[55000,.10],[70000,.15],[200000,.20],[400000,.225],[Infinity,.25]];
  else if (b <= 800000) rows = [[70000,.15],[200000,.20],[400000,.225],[Infinity,.25]];
  else if (b <= 900000) rows = [[200000,.20],[400000,.225],[Infinity,.25]];
  else if (b <= 1200000) rows = [[400000,.225],[Infinity,.25]];
  else rows = [[1200000,.25],[Infinity,.275]];
  var tax = 0, prev = 0, parts = [];
  for (var i=0;i<rows.length;i++){
    var top = Math.min(b, rows[i][0]);
    if (top > prev){
      var amt = top - prev;
      tax += amt * rows[i][1];
      parts.push({from:prev, to:top, rate:rows[i][1], amt:amt, tax:amt*rows[i][1]});
    }
    prev = rows[i][0];
    if (b <= rows[i][0]) break;
  }
  return {base:b, tax:r2(tax), parts:parts};
}

/* ضريبة المرتبات الشهرية: (إجمالي المرتب − حصة العامل في التأمينات) × ١٢ − الإعفاء الشخصي ٢٠٠٠٠ */
function payrollTax(gross, ins){
  var annualBase = (gross - ins) * 12 - 20000;
  if (annualBase <= 0) return {annualBase:0, annual:0, monthly:0, parts:[]};
  var t = indTax(annualBase);
  return {annualBase:annualBase, annual:t.tax, monthly:r2(t.tax/12), parts:t.parts};
}

var EXEMPT = 20000; /* الإعفاء الشخصي — المادة ١٣ */

var CASES = {

/* ============================ الحالة ١ ============================ */
shop: {
  id:'shop', name:'بقالة النور', emoji:'🛒', level:'سهل', levelCls:'ok',
  who:'سيد النور — منشأة فردية',
  tag:'فرد + موظف واحد + محل مملوك',
  intro:'محل بقالة في حي شعبي. تجاوز حد التسجيل في القيمة المضافة، وعنده موظف واحد، والمحل ملكه. ابدأ من هنا: أبسط الحالات وأقلها نماذج.',
  profile:[
    ['الشكل القانوني','شخص طبيعي (منشأة فردية)'],
    ['النشاط','بيع مواد غذائية بالتجزئة'],
    ['مسجل في القيمة المضافة','نعم — حجم الأعمال فوق ٥٠٠ ألف جنيه'],
    ['مسجل في ضريبة المرتبات','نعم — موظف واحد'],
    ['المحل','ملكه — وحدة غير سكنية'],
    ['السنة المالية','ميلادية (يناير – ديسمبر)']
  ],
  n:{
    dec:{ salesGross:114000, exempt:30000, purchNet:60000, purchVat:8400, purchExempt:20000 },
    year:{ salesNet:1000000, exempt:240000, cogs:780000, elec:21600, salaries:96000, employerIns:18000, misc:24000, dep:8400 },
    emp:{ name:'حسن علي', gross:8000, ins:880 },
    prop:{ annual:84000 }
  }
},

/* ============================ الحالة ٢ ============================ */
company: {
  id:'company', name:'النيل للتوزيع', emoji:'🏢', level:'متوسط', levelCls:'gold',
  who:'شركة ذات مسؤولية محدودة',
  tag:'شركة + ٣ موظفين + خصم وتحصيل',
  intro:'شركة توزيع مواد غذائية بالجملة، مسجلة في القيمة المضافة، عندها ٣ موظفين، وبتدفع خدمات وعمولات لشركات وأفراد — يعني عليها خصم وتحصيل كمان.',
  profile:[
    ['الشكل القانوني','شركة ذات مسؤولية محدودة (شخص اعتباري)'],
    ['النشاط','توزيع مواد غذائية بالجملة'],
    ['مسجل في القيمة المضافة','نعم'],
    ['عدد العاملين','٣'],
    ['ملزم بالخصم والتحصيل','نعم — من الجهات المحددة في المادة ٥٩'],
    ['السنة المالية','ميلادية (يناير – ديسمبر)']
  ],
  n:{
    nov:{ salesNet:900000, salesVat:126000, exports:100000, purchNet:620000, purchVat:86800, expNet:40000, expVat:5600 },
    payroll:[
      {name:'أحمد فتحي — مدير', gross:20000, ins:2200},
      {name:'منى سامي — محاسبة', gross:12000, ins:1320},
      {name:'سعيد حسن — مندوب', gross:7000, ins:770}
    ],
    wh:{ services:200000, supplies:500000, commission:80000 },
    year:{ revenue:11400000, cogs:8900000, expenses:1100000, salaries:468000, dep:120000, advance:240000, withheld:30000 }
  }
},

/* ============================ الحالة ٣ ============================ */
freelance: {
  id:'freelance', name:'كريم — مصمم مستقل', emoji:'🎨', level:'متوسط', levelCls:'gold',
  who:'شخص طبيعي — مهنة حرة',
  tag:'مهنة حرة + خصم ٥٪ من عملائه',
  intro:'مصمم جرافيك بيشتغل لحسابه من البيت. عملاؤه شركات، فبيخصموا ٥٪ من أتعابه تحت حساب الضريبة. إيراده فوق حد التسجيل فهو مسجل في القيمة المضافة كمان.',
  profile:[
    ['الشكل القانوني','شخص طبيعي — نشاط مهني (مهنة حرة)'],
    ['النشاط','تصميم جرافيك وهوية بصرية'],
    ['مسجل في القيمة المضافة','نعم — الإيراد فوق ٥٠٠ ألف'],
    ['عدد العاملين','لا يوجد'],
    ['بيخصموا منه؟','نعم — عملاؤه شركات بتخصم ٥٪ من الأتعاب'],
    ['السنة المالية','ميلادية (يناير – ديسمبر)']
  ],
  n:{
    dec:{ feesNet:90000, feesVat:12600, softNet:6000, softVat:840, photoNet:4000, photoVat:560 },
    year:{ revenue:1080000, expenses:150000, dep:20000, withheld:54000 }
  }
},

/* ============================ حالة الامتحان ============================ */
exam: {
  id:'exam', name:'ورشة صيانة الأجهزة', emoji:'🔧', level:'امتحان', levelCls:'red',
  who:'شخص طبيعي — ورشة صيانة',
  tag:'٣ نماذج — التصحيح في الآخر',
  intro:'ورشة صيانة أجهزة منزلية، صاحبها مسجل في القيمة المضافة وعنده موظف واحد. البيانات كاملة والنماذج فاضية — والتصحيح ما بيظهرش غير لما تسلّم الامتحان كله.',
  profile:[
    ['الشكل القانوني','شخص طبيعي (منشأة فردية)'],
    ['النشاط','صيانة أجهزة منزلية'],
    ['مسجل في القيمة المضافة','نعم'],
    ['عدد العاملين','١'],
    ['السنة المالية','ميلادية']
  ],
  n:{
    nov:{ salesGross:171000, purchNet:70000, purchVat:9800 },
    emp:{ name:'محمود — فني', gross:10000, ins:1100 },
    year:{ revenue:1500000, cogs:900000, expenses:260000, salaries:120000, dep:24000 }
  }
}
};

var CASE_ORDER = ['shop','company','freelance'];

if (typeof module !== 'undefined') module.exports = {SRC:SRC, CASES:CASES, CASE_ORDER:CASE_ORDER, indTax:indTax, payrollTax:payrollTax, r2:r2, EXEMPT:EXEMPT};
