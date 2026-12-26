/* إقراري — واجهة الاستخدام */

var LS_KEY = 'eqrar.v1';
var store = {};

try { store = JSON.parse(localStorage.getItem(LS_KEY) || '{}') || {}; } catch(e){ store = {}; }
function save(){ try{ localStorage.setItem(LS_KEY, JSON.stringify(store)); }catch(e){} }

function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function fmt(x){
  if (x===null || x===undefined || isNaN(x)) return '—';
  var v = Math.round(x*100)/100;
  var parts = String(Math.abs(v)).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (v<0?'-':'') + parts.join('.');
}
function num(v){
  if (v===null || v===undefined) return NaN;
  var s = String(v).trim();
  s = s.replace(/[٠-٩]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
  s = s.replace(/[۰-۹]/g, function(d){ return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); });
  s = s.replace(/[٬،,\s]/g,'').replace(/٫/g,'.').replace(/[^\d.\-]/g,'');
  return parseFloat(s);
}
function go(h){ if (location.hash === h) render(); else location.hash = h; }
function taskById(id){ for (var i=0;i<TASKS.length;i++) if (TASKS[i].id===id) return TASKS[i]; return null; }
function tasksOf(caseId){ return TASKS.filter(function(t){ return t.case===caseId; }); }
function typeLabel(t){
  return ({vat:'القيمة المضافة', pay:'المرتبات', wh:'الخصم والتحصيل', income:'الدخل السنوي', re:'العقارية', company:'التسوية السنوية'})[t] || t;
}
function srcLink(k){
  var s = SRC[k]; if (!s) return '';
  return '<div class="src">📎 <a href="'+s.u+'" target="_blank" rel="noopener">'+esc(s.t)+'</a></div>';
}
function doneCount(){
  var n = 0; TASKS.forEach(function(t){ if (store[t.id] && store[t.id].ok === store[t.id].total) n++; });
  return n;
}

/* ---------------- الصفحة الرئيسية ---------------- */
function viewHome(){
  var done = doneCount(), total = TASKS.length;
  var pct = total ? Math.round(done/total*100) : 0;
  var h = '';
  h += '<section class="card hero">';
  h += '<span class="pill">تدريب عملي · ٢٠٢٦</span><span class="pill">يعمل أوفلاين</span>';
  h += '<h1>اتدرّب على الإقرارات بإيدك</h1>';
  h += '<p>٣ حالات من الأسهل للأصعب. في كل حالة البيانات الخام (فواتير ومرتبات ومصروفات وأصول)، ونموذج فاضي تملأه، ولما تضغط «صحّح» تشوف كل خانة صح ولا غلط وليه، ومصدر القاعدة.</p>';
  h += '<div class="bar"><i style="width:'+pct+'%"></i></div>';
  h += '<p style="margin:6px 0 0"><b>'+done+'</b> من '+total+' نموذج خلصتهم صح</p>';
  h += '</section>';

  h += '<h2>الحالات</h2><div class="list">';
  CASE_ORDER.forEach(function(cid){
    var c = CASES[cid], ts = tasksOf(cid);
    var d = ts.filter(function(t){ return store[t.id] && store[t.id].ok===store[t.id].total; }).length;
    h += '<div class="item" onclick="go(\'#/case/'+cid+'\')">';
    h += '<div class="ico">'+c.emoji+'</div><div class="t"><b>'+esc(c.name)+'</b><span>'+esc(c.tag)+'</span></div>';
    h += '<div class="st"><span class="pill '+c.levelCls+'">'+esc(c.level)+'</span><br><small>'+d+'/'+ts.length+'</small></div>';
    h += '</div>';
  });
  h += '<div class="item" onclick="go(\'#/exam\')">';
  h += '<div class="ico">'+CASES.exam.emoji+'</div><div class="t"><b>'+esc(CASES.exam.name)+'</b><span>'+esc(CASES.exam.tag)+'</span></div>';
  h += '<div class="st"><span class="pill red">امتحان</span><br><small>'+(store.__exam?'خلصته':'لسه')+'</small></div>';
  h += '</div></div>';

  h += '<h2>قبل ما تبدأ</h2><div class="card">';
  h += '<p>ده <b>تدريب</b>، مش تقديم فعلي. في الشغل الحقيقي: إنت بتجهّز الملف والنموذج، وصاحب النشاط (أو محاسب مقيد بتوكيل) هو اللي يوقّع ويقدّم على البوابة.</p>';
  h += '<p><a href="#/how">إزاي تستخدم التطبيق</a> · <a href="#/sources">المصادر والقواعد</a></p>';
  h += '</div>';
  return h;
}

/* ---------------- صفحة الحالة ---------------- */
function viewCase(cid){
  var c = CASES[cid]; if (!c) return '<p>الحالة غير موجودة</p>';
  var h = '<h1>'+c.emoji+' '+esc(c.name)+'</h1>';
  h += '<p>'+esc(c.intro)+'</p>';
  h += '<div class="card"><h3 style="margin-top:0">ملف الحالة</h3><dl class="kv">';
  c.profile.forEach(function(r){ h += '<dt>'+esc(r[0])+'</dt><dd>'+esc(r[1])+'</dd>'; });
  h += '</dl></div>';

  h += '<h2>البيانات الخام</h2>';
  (SECTIONS[cid]||[]).forEach(function(sec){
    h += '<div class="card"><h3 style="margin-top:0">'+esc(sec.title)+'</h3><div class="tblwrap"><table><thead><tr>';
    sec.cols.forEach(function(col,i){ h += '<th'+(i>0?' class="num"':'')+'>'+esc(col)+'</th>'; });
    h += '</tr></thead><tbody>';
    sec.rows.forEach(function(row){
      h += '<tr>';
      row.forEach(function(cell,i){ h += '<td'+(i>0?' class="num"':'')+'>'+esc(cell)+'</td>'; });
      h += '</tr>';
    });
    h += '</tbody></table></div></div>';
  });

  h += '<h2>النماذج المطلوبة</h2><div class="list">';
  tasksOf(cid).forEach(function(t){
    var p = store[t.id];
    var st = p ? '<span class="pill '+(p.ok===p.total?'ok':'gold')+'">'+p.ok+'/'+p.total+'</span>' : '<span class="pill">لسه</span>';
    h += '<div class="item" onclick="go(\'#/task/'+t.id+'\')"><div class="ico">📄</div>';
    h += '<div class="t"><b>'+esc(t.title)+'</b><span>'+esc(t.form)+' · '+t.minutes+' دقايق</span></div>';
    h += '<div class="st">'+st+'</div></div>';
  });
  h += '</div>';
  return h;
}

/* ---------------- صفحة النموذج ---------------- */
function fieldHTML(f, idx, prefix){
  var pid = (prefix||'x')+'-'+f.k;
  var h = '<div class="field" id="f-'+pid+'" data-k="'+f.k+'">';
  h += '<label for="i-'+pid+'">'+(idx+1)+'. '+f.label+(f.hint?'<span class="hint">'+f.hint+'</span>':'')+'</label>';
  if (f.options){
    h += '<div class="inrow"><select id="i-'+pid+'"><option value="">— اختر —</option>';
    f.options.forEach(function(o){ h += '<option value="'+esc(o)+'">'+esc(o)+'</option>'; });
    h += '</select></div>';
  } else {
    h += '<div class="inrow"><input type="text" inputmode="decimal" id="i-'+pid+'" placeholder="اكتب الرقم" autocomplete="off"><span class="unit">ج.م</span></div>';
  }
  h += '<div class="fb"></div></div>';
  return h;
}

function viewTask(tid){
  var t = taskById(tid); if (!t) return '<p>النموذج غير موجود</p>';
  var fields = t.fields();
  var h = '<h1>'+esc(t.title)+'</h1>';
  h += '<div class="chip-row"><span class="pill">'+esc(t.form)+'</span><span class="pill gold">'+typeLabel(t.type)+'</span><span class="pill">'+t.minutes+' دقايق</span></div>';
  h += '<p>'+esc(t.brief)+'</p>';

  h += '<details><summary>البيانات الخام (من ملف الحالة)</summary>';
  (SECTIONS[t.case]||[]).forEach(function(sec){
    h += '<h3>'+esc(sec.title)+'</h3><div class="tblwrap"><table><thead><tr>';
    sec.cols.forEach(function(col,i){ h += '<th'+(i>0?' class="num"':'')+'>'+esc(col)+'</th>'; });
    h += '</tr></thead><tbody>';
    sec.rows.forEach(function(row){
      h += '<tr>'; row.forEach(function(cell,i){ h += '<td'+(i>0?' class="num"':'')+'>'+esc(cell)+'</td>'; }); h += '</tr>';
    });
    h += '</tbody></table></div>';
  });
  h += '</details>';

  h += '<div class="card" id="scorecard" style="display:none"><div class="score"><div><div class="big" id="scoretxt">٠</div><small id="scoremsg"></small></div><div style="flex:1;min-width:120px"><div class="bar"><i id="scorebar" style="width:0%"></i></div></div></div></div>';

  h += '<form id="form" onsubmit="return false">';
  fields.forEach(function(f,i){ h += fieldHTML(f,i,t.id); });
  h += '</form>';
  h += '<div class="sticky-actions"><button class="btn" id="check">صحّح إجاباتي</button>';
  h += '<button class="btn sec" id="retry" style="display:none">امسح وجرّب تاني</button></div>';
  if (t.notes && t.notes.length){
    h += '<div style="margin-top:14px">';
    t.notes.forEach(function(n){ h += '<div class="'+(n.t==='warn'?'warn':'note')+'">'+n.x+'</div>'; });
    h += '</div>';
  }
  h += '<p style="margin-top:16px"><a href="#/case/'+t.case+'">→ رجوع للحالة</a></p>';

  setTimeout(function(){ bindTask(t, fields); }, 0);
  return h;
}

function bindTask(t, fields){
  var check = document.getElementById('check');
  var retry = document.getElementById('retry');
  if (!check) return;

  function grade(){
    var ok = 0, total = fields.length;
    fields.forEach(function(f){
      var el = document.getElementById('i-'+t.id+'-'+f.k);
      var box = document.getElementById('f-'+t.id+'-'+f.k);
      if (!el || !box) return;
      var val = el.value;
      var good = false, shown = '';
      if (f.options){ good = (val === f.ans); shown = f.ans; }
      else {
        var v = num(val);
        good = (!isNaN(v) && Math.abs(v - f.ans) <= (f.tol || 1));
        shown = fmt(f.ans) + ' ج.م';
      }
      if (good) ok++;
      box.className = 'field ' + (good ? 'ok' : 'bad');
      box.querySelector('.fb').innerHTML =
        '<div class="ans">' + (good ? '✓ صح — ' : '✗ غلط — الصح: ') + esc(shown) + '</div>' +
        '<div class="why">' + (f.why||'') + '</div>' + srcLink(f.src);
    });
    var pct = Math.round(ok/total*100);
    var sc = document.getElementById('scorecard');
    sc.style.display = 'block';
    document.getElementById('scoretxt').textContent = ok + ' من ' + total;
    document.getElementById('scorebar').style.width = pct + '%';
    var msg = pct===100 ? 'تمام — النموذج ده خلص صح. اللي بعده!' :
              pct>=60 ? 'قريب. بص على الخانات الحمرا والشرح تحتها.' :
              'راجع الشرح تحت كل خانة، وامسح وجرّب تاني.';
    document.getElementById('scoremsg').textContent = msg;
    store[t.id] = {ok:ok, total:total, at:Date.now()};
    save();
    retry.style.display = 'inline-flex';
    sc.scrollIntoView({behavior:'smooth', block:'center'});
  }

  check.addEventListener('click', grade);
  retry.addEventListener('click', function(){
    fields.forEach(function(f){
      var el = document.getElementById('i-'+t.id+'-'+f.k), box = document.getElementById('f-'+t.id+'-'+f.k);
      if (el) el.value = '';
      if (box){ box.className = 'field'; box.querySelector('.fb').innerHTML = ''; }
    });
    document.getElementById('scorecard').style.display = 'none';
    retry.style.display = 'none';
    window.scrollTo({top:0, behavior:'smooth'});
  });
}

/* ---------------- الامتحان ---------------- */
function viewExam(){
  var c = CASES.exam;
  var h = '<h1>🎓 الامتحان</h1>';
  h += '<p>'+esc(c.intro)+'</p>';
  h += '<div class="warn"><b>التصحيح في الآخر:</b> هنا مفيش «صحّح» لكل نموذج. املأ الثلاثة، وبعدين اضغط «سلّم الامتحان» — ساعتها بس هتشوف النتيجة والشرح.</div>';

  h += '<div class="card"><h3 style="margin-top:0">ملف الحالة</h3><dl class="kv">';
  c.profile.forEach(function(r){ h += '<dt>'+esc(r[0])+'</dt><dd>'+esc(r[1])+'</dd>'; });
  h += '</dl></div>';

  h += '<details><summary>البيانات الخام</summary>';
  (SECTIONS.exam||[]).forEach(function(sec){
    h += '<h3>'+esc(sec.title)+'</h3><div class="tblwrap"><table><thead><tr>';
    sec.cols.forEach(function(col,i){ h += '<th'+(i>0?' class="num"':'')+'>'+esc(col)+'</th>'; });
    h += '</tr></thead><tbody>';
    sec.rows.forEach(function(row){ h += '<tr>'; row.forEach(function(cell,i){ h += '<td'+(i>0?' class="num"':'')+'>'+esc(cell)+'</td>'; }); h += '</tr>'; });
    h += '</tbody></table></div>';
  });
  h += '</details>';

  var allFields = [];
  EXAM.taskIds.forEach(function(id, idx){
    var t = taskById(id), fields = t.fields();
    allFields = allFields.concat(fields.map(function(f){ return {f:f, task:t}; }));
    h += '<h2>النموذج '+(idx+1)+': '+esc(t.title)+'</h2>';
    h += '<div class="chip-row"><span class="pill">'+esc(t.form)+'</span></div><p>'+esc(t.brief)+'</p>';
    h += '<div class="card">';
    fields.forEach(function(f,i){ h += fieldHTML(f,i,t.id); });
    h += '</div>';
  });

  h += '<div class="card" id="examresult" style="display:none"></div>';
  h += '<div class="sticky-actions"><button class="btn" id="submitExam">سلّم الامتحان</button></div>';
  setTimeout(function(){ bindExam(allFields); }, 0);
  return h;
}

function bindExam(all){
  var btn = document.getElementById('submitExam');
  if (!btn) return;
  btn.addEventListener('click', function(){
    var ok = 0, total = all.length;
    all.forEach(function(item){
      var f = item.f, el = document.getElementById('i-'+item.task.id+'-'+f.k), box = document.getElementById('f-'+item.task.id+'-'+f.k);
      if (!el || !box) return;
      var good = false, shown = '';
      if (f.options){ good = (el.value === f.ans); shown = f.ans; }
      else { var v = num(el.value); good = (!isNaN(v) && Math.abs(v-f.ans) <= (f.tol||1)); shown = fmt(f.ans)+' ج.م'; }
      if (good) ok++;
      box.className = 'field ' + (good?'ok':'bad');
      box.querySelector('.fb').innerHTML = '<div class="ans">'+(good?'✓ صح — ':'✗ غلط — الصح: ')+esc(shown)+'</div><div class="why">'+(f.why||'')+'</div>'+srcLink(f.src);
    });
    var pct = Math.round(ok/total*100);
    var res = document.getElementById('examresult');
    res.style.display = 'block';
    res.innerHTML = '<h3 style="margin-top:0">نتيجتك: '+ok+' من '+total+' ('+pct+'٪)</h3>'+
      '<div class="bar"><i style="width:'+pct+'%"></i></div>'+
      '<p>'+(pct===100?'ممتاز — تقدر تجهّز ملف إقرار كامل. الخطوة الجاية: اشتغل مع محاسب مقيد، إنت تجهّز وهو يوقّع.':pct>=70?'كويس. راجع الخانات الحمرا: أغلب الغلط بيبقى في ترتيب الخصومات (الإعفاء قبل الشرائح) وفي استخراج الضريبة من الأسعار الشاملة.':'رجع للحالات التلاتة تاني، وبعدها تعالى للامتحان. مفيش مشكلة، التدريب ده معمول عشان تغلط فيه.')+'</p>';
    store.__exam = {ok:ok, total:total, at:Date.now()};
    save();
    btn.disabled = true;
    btn.textContent = 'تم التسليم';
    res.scrollIntoView({behavior:'smooth', block:'start'});
  });
}

/* ---------------- التقدم ---------------- */
function viewProgress(){
  var h = '<h1>تقدّمي</h1>';
  var done = doneCount();
  h += '<div class="card"><div class="score"><div class="big">'+done+' / '+TASKS.length+'</div><small>نماذج مكتملة صح</small></div>';
  h += '<div class="bar"><i style="width:'+(TASKS.length?Math.round(done/TASKS.length*100):0)+'%"></i></div></div>';
  h += '<div class="list">';
  TASKS.forEach(function(t){
    var p = store[t.id];
    var st = p ? '<span class="pill '+(p.ok===p.total?'ok':'gold')+'">'+p.ok+'/'+p.total+'</span>' : '<span class="pill">—</span>';
    h += '<div class="item" onclick="go(\'#/task/'+t.id+'\')"><div class="ico">'+(t.exam?'🎓':'📄')+'</div><div class="t"><b>'+esc(t.title)+'</b><span>'+esc(CASES[t.case].name)+'</span></div><div class="st">'+st+'</div></div>';
  });
  h += '</div>';
  if (store.__exam) h += '<div class="note">الامتحان: <b>'+store.__exam.ok+' من '+store.__exam.total+'</b></div>';
  h += '<button class="btn sec" onclick="resetAll()">امسح كل التقدم</button>';
  return h;
}
function resetAll(){ if (confirm('تمسح كل نتائجك؟')){ store = {}; save(); render(); } }

/* ---------------- إزاي تستخدم ---------------- */
function viewHow(){
  var h = '<h1>إزاي تستخدم التطبيق</h1>';
  h += '<div class="card"><ol>';
  h += '<li>افتح حالة، واقرا <b>ملف الحالة</b> والبيانات الخام. الأرقام كلها موجودة، مفيش حاجة محتاجة تحسبها في دماغك من بره.</li>';
  h += '<li>ادخل على النموذج واملأ الخانات. اكتب الأرقام عادي (١٢٣ أو 123 — الاتنين مقبولين).</li>';
  h += '<li>اضغط <b>صحّح إجاباتي</b>: كل خانة بتقولك صح ولا غلط، والصح كام، وليه، ومصدر القاعدة برابط.</li>';
  h += '<li>الخانة اللي غلطت فيها: اقرا الشرح، امسح، وجرّب تاني. النتيجة بتتسجل لوحدها في «تقدّمي».</li>';
  h += '<li>بعد الثلاث حالات، ادخل <b>الامتحان</b>: مفيش تصحيح إلا في الآخر.</li>';
  h += '</ol></div>';

  h += '<h2>إنت تعمل إيه وصاحب النشاط يعمل إيه</h2><div class="card">';
  h += '<p><b>إنت (تجهيز الملف):</b> تجميع الفواتير، تسجيل المشتريات والمصروفات، حساب الضريبة والوعاء، تجهيز النموذج، مراجعة الأرقام قبل التقديم.</p>';
  h += '<p><b>صاحب النشاط (أو محاسب مقيد بتوكيل):</b> التوقيع والتقديم على بوابة المصلحة، وسداد الضريبة، والرد على المصلحة لو فيه استفسار.</p>';
  h += '<p><b>ليه؟</b> التقديم كوكيل عن ممول محتاج توكيل رسمي، والتمثيل أمام المصلحة من عمل المحاسب المقيد. تجهيز الملف مش كده — ده شغل مكتبي عادي.</p>';
  h += '</div>';

  h += '<h2>تثبيت على الموبايل</h2><div class="card"><p>من كروم: قائمة (⋮) ← <b>إضافة إلى الشاشة الرئيسية</b>. بعدها بيفتح من غير إنترنت.</p></div>';
  return h;
}

/* ---------------- المصادر ---------------- */
function viewSources(){
  var h = '<h1>المصادر والقواعد</h1>';
  h += '<div class="note"><b>ملاحظة أمانة:</b> كل رقم في التطبيق محسوب على القواعد المكتوبة تحت، ومصدر كل قاعدة مذكور جنب الخانة اللي بتتحسب بيها. لو رقم في القانون اتغيّر بعد كده، التطبيق مش هيعرف لوحده.</div>';

  h += '<h2>البيئة التجريبية الرسمية</h2><div class="card">';
  h += '<p>مصلحة الضرائب أعلنت <b>بيئة تجريبية</b> على منظومة <b>الفاتورة الإلكترونية</b> للتدريب على إصدار الفواتير (بيئة PreProd).</p>';
  h += '<p>لكن <b>مفيش بيئة تدريب رسمية معلنة لتقديم الإقرارات</b> على بوابة الخدمات الضريبية: البوابة بتفتح نماذج حقيقية مربوطة بملفك الضريبي، ومفيش وضع تجريبي بتقدّم فيه إقرار وهمي. عشان كده التطبيق ده معمول: يدرّبك على الأرقام والخطوات قبل ما تلمس البوابة الحقيقية.</p>';
  h += '<p><a href="'+SRC.einv.u+'" target="_blank" rel="noopener">إعلان المصلحة عن البيئة التجريبية</a> · <a href="'+SRC.epre.u+'" target="_blank" rel="noopener">توثيق بيئة الاختبار</a> · <a href="'+SRC.portal.u+'" target="_blank" rel="noopener">بوابة الإقرارات الحقيقية</a></p>';
  h += '</div>';

  h += '<h2>القوانين والقرارات</h2><div class="card"><ul>';
  ['vatlaw','vat10','vatthr','inc','inc8','law6','proc','pen','wh','wh41','pay4','payreg','re','re26','season','portal','rta'].forEach(function(k){
    var s = SRC[k]; if(!s) return;
    h += '<li style="margin-bottom:8px"><a href="'+s.u+'" target="_blank" rel="noopener">'+esc(s.t)+'</a></li>';
  });
  h += '</ul></div>';

  h += '<h2>التبسيطات المعروفة</h2><div class="card"><ul>';
  h += '<li>ضريبة المدخلات عند وجود مبيعات معفاة بتتخصم نسبيًا في الواقع؛ الحالات هنا افترضت إن المشتريات لمبيعات خاضعة.</li>';
  h += '<li>حصة العامل في التأمينات مأخوذة ١١٪، وحصة صاحب العمل ١٨٫٧٥٪ — النسب بتتغيّر بأحكام قانون التأمينات ١٤٨/٢٠١٩.</li>';
  h += '<li>الإهلاك محسوب بالقسط الثابت على العمر الافتراضي المبين في جدول الأصول.</li>';
  h += '<li>الدفعات المقدمة والخصم المحصَّل معطاة كأرقام جاهزة، مش محسوبة من أولها.</li>';
  h += '<li>ضريبة القيمة المضافة هنا على السعر العام ١٤٪ فقط؛ مفيش سلع جدول أو إعفاءات جزئية غير المذكورة.</li>';
  h += '<li>مهلة إقرار القيمة المضافة هنا «الشهر التالي» زي ما المصلحة بتعلن في بياناتها؛ لائحة القانون (م.١٦) فيها نص عن شهرين لبعض الحالات. عند التقديم الفعلي اتبع تعليمات المأمورية وإعلان المصلحة.</li>';
  h += '</ul></div>';
  return h;
}

/* ---------------- الراوتر ---------------- */
function render(){
  var hash = location.hash || '#/';
  var app = document.getElementById('app');
  var parts = hash.replace(/^#\/?/, '').split('/');
  var view = parts[0] || '';
  var html = '';
  if (view === '') html = viewHome();
  else if (view === 'case') html = viewCase(parts[1]);
  else if (view === 'task') html = viewTask(parts[1]);
  else if (view === 'exam') html = viewExam();
  else if (view === 'progress') html = viewProgress();
  else if (view === 'sources') html = viewSources();
  else if (view === 'how') html = viewHow();
  else html = viewHome();
  app.innerHTML = html;
  document.getElementById('back').style.display = (view === '') ? 'none' : 'inline-block';
  window.scrollTo({top:0});
}
addEventListener('hashchange', render);
render();
