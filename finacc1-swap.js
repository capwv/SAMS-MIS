/* المحاسبة المالية 1 — صفحة المذاكرة (منهج + مسائل + بنك أسئلة + امتحان عشوائي)
   يشتغل مع صفحة SAMS-MIS: يستبدل محتوى مادة finacc1 داخل الـiframe،
   ويظبط وصف كارت المادة. مفيش أي تغيير في باقي الموقع. */
(function(){
  var DESC = 'المنهج كامل على فصول الكتاب السبعة بقواعد مختصرة، ومسألتان محلولتان بخطوات الحل كاملة، وبنك 43 مصطلحًا كل واحد منهم بسؤال اختيار من متعدد، و54 سؤالًا على المنهج كله، ونموذج امتحان بيتولّد عشوائي من البنك في كل مرة.';
  var TAGS = ['قواعد مختصرة','مسألتان محلولتان','43 مصطلح بسؤاله','بنك 97 سؤال','امتحان عشوائي'];
  var BODY = `<style>
/* ===== المحاسبة المالية 1 — نفس تنسيق صفحة MIS ===== */
#fcWrap{
  --fc-surface:var(--ui-surface,#12131a);
  --fc-surface2:var(--ui-surface-2,#181a22);
  --fc-line:var(--ui-line,rgba(58,63,80,.85));
  --fc-line2:var(--ui-line-2,rgba(96,104,128,.5));
  --fc-ink:var(--ui-ink,#f3f6fb);
  --fc-mut:var(--ui-muted,#a6b0c6);
  --fc-acc:var(--ui-accent,#8fb4ff);
  --fc-acc-ink:var(--ui-accent-ink,#06101f);
  --fc-gold:var(--ui-gold,#fbbf24);
  --fc-ok:#34d399; --fc-bad:#fb7185;
  font-family:'Cairo',sans-serif; color:var(--fc-ink);
  max-width:1120px; width:100%; min-width:0; margin:0 auto; padding:0 .75rem 3rem; overflow-x:clip;
}
#fcWrap *{ box-sizing:border-box; }
#fcWrap h1,#fcWrap h2,#fcWrap h3,#fcWrap h4,#fcWrap p,#fcWrap ul,#fcWrap ol,#fcWrap table{ margin:0; }
#fcWrap ul,#fcWrap ol{ padding-inline-start:1.1rem; }
#fcWrap a{ color:inherit; text-decoration:none; }

/* ---------- الترويسة زي MIS ---------- */
.fc-head{ position:sticky; top:0; z-index:50; background:color-mix(in srgb, var(--fc-surface) 94%, transparent);
  backdrop-filter:blur(12px); border-bottom:1px solid var(--fc-line); margin:0 -.75rem 1rem; padding:.6rem .75rem .5rem; }
.fc-head-in{ display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:.6rem; min-width:0; }
.fc-head-l{ display:flex; align-items:center; gap:.65rem; min-width:0; }
.fc-head-icon{ width:44px; height:44px; border-radius:12px; display:grid; place-items:center; color:#fff; font-size:1rem;
  background:linear-gradient(135deg,#2563eb,#f59e0b); flex:0 0 auto; }
.fc-head h1{ font-size:1rem; line-height:1.35; font-weight:900; color:var(--fc-ink); }
.fc-head p{ font-size:.7rem; font-weight:700; color:var(--fc-gold); margin-top:.1rem; }
.fc-tabs{ display:flex; align-items:center; gap:.4rem; overflow-x:auto; padding:.15rem 0 .3rem; width:100%; min-width:0; max-width:100%; }
.fc-tabs::-webkit-scrollbar{ height:0; }
.fc-tabs a{ flex:0 0 auto; display:inline-flex; align-items:center; gap:.35rem; padding:.45rem .7rem; border-radius:12px;
  border:1px solid var(--fc-line); font-size:.72rem; font-weight:800; color:var(--fc-ink); background:var(--fc-surface2); }
.fc-tabs a i{ font-size:.68rem; color:var(--fc-gold); }
.fc-tabs a.fc-tab-active{ background:var(--fc-acc); color:var(--fc-acc-ink); border-color:transparent; }
.fc-tabs a.fc-tab-active i{ color:var(--fc-acc-ink); }

/* ---------- مقدمة الصفحة ---------- */
.fc-intro{ background:var(--fc-surface); border:1px solid var(--fc-line); border-radius:16px; padding:1rem;
  display:flex; flex-direction:column; gap:.7rem; margin-bottom:1.1rem; }
.fc-intro p{ font-size:.8rem; line-height:1.95; color:var(--fc-ink); }
.fc-chips{ display:flex; flex-wrap:wrap; gap:.4rem; }
.fc-chips span{ font-size:.68rem; font-weight:800; color:var(--fc-gold); background:var(--fc-surface2);
  border:1px solid var(--fc-line); border-radius:999px; padding:.3rem .65rem; }

/* ---------- الأقسام ---------- */
.fc-sec{ margin-top:1.1rem; }
.fc-shead{ background:var(--fc-surface); border:1px solid var(--fc-line); border-inline-start:4px solid var(--fc-gold);
  border-radius:16px; padding:.95rem 1rem; margin-bottom:.75rem; }
.fc-shead h2{ display:flex; align-items:center; gap:.5rem; font-size:1.02rem; font-weight:900; color:var(--fc-ink); }
.fc-shead h2 .fc-ico{ width:26px; height:26px; border-radius:9px; display:grid; place-items:center; flex:0 0 auto;
  background:var(--fc-surface2); border:1px solid var(--fc-line); color:var(--fc-gold); font-size:.78rem; }
.fc-lead{ font-size:.78rem; line-height:1.9; color:var(--fc-mut); margin-top:.4rem; }
#fc-bank .fc-shead, #fc-terms .fc-shead{ border-inline-start-color:var(--fc-acc); }
#fc-exam .fc-shead{ border-inline-start-color:var(--fc-ok); }

/* ---------- الكروت ---------- */
.fc-card{ background:var(--fc-surface); border:1px solid var(--fc-line); border-radius:16px; padding:1rem; }
.fc-card + .fc-card{ margin-top:.75rem; }
.fc-card h3{ font-size:.9rem; font-weight:900; color:var(--fc-ink); margin-bottom:.55rem; }
.fc-card h4{ font-size:.8rem; font-weight:900; color:var(--fc-ink); margin:.85rem 0 .35rem; }
.fc-card p{ font-size:.8rem; line-height:1.95; color:var(--fc-ink); }
.fc-card p + p{ margin-top:.45rem; }
.fc-card li{ font-size:.79rem; line-height:1.9; margin-bottom:.25rem; }
.fc-grid{ display:grid; gap:.75rem; min-width:0; }
.fc-grid > *{ min-width:0; }
.fc-card,.fc-shead,.fc-intro,.fc-sec{ min-width:0; }
@media(min-width:760px){ .fc-grid.two{ grid-template-columns:1fr 1fr; } .fc-grid.three{ grid-template-columns:repeat(3,1fr); } }

.fc-note{ font-size:.75rem; line-height:1.9; color:var(--fc-mut); background:var(--fc-surface2);
  border:1px solid var(--fc-line); border-radius:12px; padding:.6rem .75rem; margin-top:.65rem; }
.fc-badge{ display:inline-block; font-size:.65rem; font-weight:900; padding:.16rem .5rem; border-radius:8px;
  border:1px solid var(--fc-line); color:var(--fc-gold); background:var(--fc-surface2); }

/* ---------- الجداول زي MIS ---------- */
.fc-scroll{ overflow-x:auto; -webkit-overflow-scrolling:touch; margin:.5rem -.15rem 0; }
.fc-table{ width:100%; border-collapse:collapse; text-align:right; font-size:12.5px; }
@media(min-width:640px){ .fc-table{ font-size:13px; } }
.fc-table th,.fc-table td{ padding:.55rem .6rem; border-bottom:1px solid var(--fc-line); line-height:1.7; }
.fc-table th{ background:var(--fc-surface2); color:var(--fc-gold); font-weight:900; font-size:.74rem; }
.fc-table tr:last-child td,.fc-table tr:last-child th{ border-bottom:0; }
.fc-table td.num{ font-variant-numeric:tabular-nums; white-space:nowrap; }
.fc-table td.tl{ font-weight:800; color:var(--fc-ink); }
.fc-table tr.tot td{ background:var(--fc-surface2); font-weight:900; }

/* ---------- الفروع اللي بتتفتح ---------- */
details.fc-ans{ margin-top:.5rem; border:0; background:transparent; }
details.fc-ans > summary{ cursor:pointer; list-style:none; display:inline-flex; align-items:center; gap:.35rem;
  padding:.3rem .65rem; border-radius:8px; background:var(--fc-surface2); border:1px solid var(--fc-line);
  font-size:.71rem; font-weight:800; color:var(--fc-ink); }
details.fc-ans > summary::-webkit-details-marker{ display:none; }
details.fc-ans > summary::before{ content:"▸"; color:var(--fc-gold); font-size:.7rem; }
details.fc-ans[open] > summary::before{ transform:rotate(90deg); }
details.fc-ans > .fc-ans-body{ margin-top:.55rem; padding:.6rem .75rem; border-radius:10px;
  background:var(--fc-surface2); border-inline-start:4px solid var(--fc-ok); font-size:.78rem; line-height:1.9; }

/* ---------- عناصر بنك الأسئلة ---------- */
.fc-q{ display:flex; gap:.55rem; align-items:flex-start; padding:.8rem; border:1px solid var(--fc-line);
  border-radius:14px; background:var(--fc-surface2); margin-top:.6rem; }
.fc-q:first-child{ margin-top:0; }
.fc-q .n{ font-weight:900; font-size:.72rem; color:var(--fc-mut); min-width:1.2rem; margin-top:.2rem; }
.fc-q .fc-body{ flex:1; min-width:0; font-size:.8rem; line-height:1.9; color:var(--fc-ink); }
.fc-q .fc-body > div:first-child{ font-weight:700; }
.fc-opts{ display:grid; gap:.2rem; margin:.35rem 0 0; }
.fc-opts span{ font-size:.77rem; line-height:1.8; color:var(--fc-mut); }
.fc-term{ font-weight:900; color:var(--fc-ok); }

/* ---------- الورقة والخطوات ---------- */
.fc-paper{ border:1px solid var(--fc-line); border-radius:14px; padding:.85rem; background:var(--fc-surface2); }
.fc-paper .fc-ph{ display:flex; flex-wrap:wrap; justify-content:space-between; gap:.4rem; font-size:.68rem;
  font-weight:800; color:var(--fc-mut); border-bottom:1px solid var(--fc-line); padding-bottom:.5rem; margin-bottom:.6rem; }
.fc-step{ border:1px solid var(--fc-line); border-radius:14px; background:var(--fc-surface2); padding:.8rem; margin-top:.65rem; }
.fc-step > .fc-step-t{ font-size:.77rem; font-weight:900; color:var(--fc-gold); margin-bottom:.35rem; }
.fc-btn{ appearance:none; border:1px solid transparent; background:var(--fc-acc); color:var(--fc-acc-ink);
  font:900 .78rem/1 'Cairo',sans-serif; padding:.6rem .95rem; border-radius:12px; cursor:pointer; }
.fc-btn:hover{ filter:brightness(1.06); }
</style>
<div id="fcWrap" dir="rtl">

<header class="fc-head">
  <div class="fc-head-in">
    <div class="fc-head-l">
      <div class="fc-head-icon"><i class="fa-solid fa-calculator" aria-hidden="true"></i></div>
      <div style="min-width:0">
        <h1>المحاسبة المالية 1 — مذاكرة ومسائل</h1>
        <p>محاسبة مالية (1) · الفرقة الأولى · د/ عبد الله</p>
      </div>
    </div>
  </div>
  <nav class="fc-tabs" aria-label="أقسام المادة">
    <a href="#fc-map"><i class="fa-solid fa-book-open" aria-hidden="true"></i><span>المنهج في سطور</span></a>
    <a href="#fc-rules"><i class="fa-solid fa-scale-balanced" aria-hidden="true"></i><span>قاعدة المدين والدائن</span></a>
    <a href="#fc-p1"><i class="fa-solid fa-pen-to-square" aria-hidden="true"></i><span>مسألة 1 محلولة</span></a>
    <a href="#fc-p2"><i class="fa-solid fa-list-check" aria-hidden="true"></i><span>مسألة 2 محلولة</span></a>
    <a href="#fc-terms"><i class="fa-solid fa-bookmark" aria-hidden="true"></i><span>بنك المصطلحات</span></a>
    <a href="#fc-bank"><i class="fa-solid fa-layer-group" aria-hidden="true"></i><span>بنك الأسئلة</span></a>
    <a href="#fc-exam"><i class="fa-solid fa-file-pen" aria-hidden="true"></i><span>نموذج امتحان</span></a>
    <a href="#fc-mistakes"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i><span>أخطاء بتضيع درجات</span></a>
  </nav>
</header>

<div class="fc-intro">
  <p>المنهج كامل على فصول الكتاب السبعة بقواعد مختصرة، ومسألتان محلولتان بخطوات الحل كاملة، وبنك 43 مصطلحًا كل واحد منهم بيتدرّب عليه كسؤال اختيار من متعدد، وبنك أسئلة على المنهج كله، ونموذج امتحان بيتولّد عشوائي من البنك في كل مرة.</p>
  <div class="fc-chips">
    <span>المنهج كله</span>
    <span>مسألتان محلولتان</span>
    <span>43 مصطلح بسؤاله</span>
    <span>بنك 97 سؤال</span>
    <span>امتحان عشوائي</span>
  </div>
</div>
<section class="fc-sec" id="fc-map">
  <div class="fc-shead"><h2><span class="fc-ico">1</span> المنهج في سطور — سبعة فصول</h2>
  <p class="fc-lead">مش ملخص طويل: كل فصل وقواعده اللي بتستخدمها في المسألة أو في تعريف المصطلح. التفاصيل كلها في المسائل اللي تحت.</p></div>

  <div class="fc-grid two">
    <div class="fc-card">
      <h3>1 · ماهية المحاسبة <span class="fc-badge">مصدر سؤال المصطلحات</span></h3>
      <ul>
        <li>المحاسبة: تحديد وقياس وتسجيل وتبويب وتلخيص العمليات بوحدة نقدية، ثم تفسير النتائج وإيصالها لمن يستخدمها في اتخاذ القرار.</li>
        <li>فروعها: مالية، تكاليف، إدارية، مراجعة، حكومية، اجتماعية وبيئية.</li>
        <li>مفاهيم: الوحدة المحاسبية، الأصول، الخصوم، الربح أو الخسارة.</li>
        <li>فروض: الشخصية المعنوية، الاستمرارية، القياس النقدي، الإيجابية (الموضوعية).</li>
        <li>مبادئ: تحقق الإيراد، التكلفة الفعلية، مقابلة الإيرادات بالمصروفات، الحيطة والحذر، الثبات، الإفصاح، الأهمية النسبية.</li>
      </ul>
    </div>

    <div class="fc-card">
      <h3>2 · النظام المحاسبي</h3>
      <ul>
        <li>نظام لتسجيل العمليات وتصنيفها وترتيبها في مجموعات متجانسة وفق فروض ومبادئ محددة، للوصول إلى قياس نتيجة النشاط والمركز المالي.</li>
        <li>عناصره: المستندات، الدفاتر (اليومية والأستاذ)، الحسابات، القوائم المالية، والتقارير.</li>
        <li>مبدأ كتابة البيانات مرة واحدة، وتصميم مستندات وأساليب ترقيم تمنع التكرار.</li>
      </ul>
    </div>

    <div class="fc-card">
      <h3>3 · القوائم المالية</h3>
      <ul>
        <li>قائمة المركز المالي (الميزانية): صورة لحظية في تاريخ معين، شكل الحساب أو شكل التقرير، وأساسها <strong>الأصول = الخصوم + رأس المال</strong>.</li>
        <li>قائمة الدخل: الإيرادات − المصروفات = صافي الربح، على أساس <strong>الاستحقاق</strong> مش التحصيل.</li>
        <li>حساب جاري صاحب المنشأة: يجمع المسحوبات وأي أموال دفعها صاحب المشروع من جيبه.</li>
        <li>العلاقة: صافي الربح يزيد رأس المال، والمسحوبات تنقصه، ورأس المال النهائي هو اللي يظهر في الميزانية.</li>
      </ul>
    </div>

    <div class="fc-card">
      <h3>4 · نظرية القيد المزدوج</h3>
      <ul>
        <li>كل عملية طرفان متساويان: مدين ودائن. من هنا التوازن المستمر.</li>
        <li>تفسيراتها: نظرية تشخيص الحسابات (الآخذ والعاطي)، نظرية العمليات (منه وله)، نظرية الميزانية (المراكز المالية).</li>
        <li>قاعدتها العملية: الحساب اللي بيستلم القيمة يبقى مدين، واللي بيديها يبقى دائن.</li>
      </ul>
    </div>

    <div class="fc-card">
      <h3>5 · قيد العمليات في دفتر اليومية <span class="fc-badge">أكبر فصل</span></h3>
      <ul>
        <li>تكوين المنشأة: رأس مال نقدي، أو عيني، أو أصول والتزامات.</li>
        <li>مسحوبات صاحب المنشأة: بتقلل رأس المال، وبتظهر كحساب جاري مدين.</li>
        <li>شراء وبيع: نقدًا أو على الحساب، والخصم التجاري بيتخصم من الفاتورة قبل القيد، والخصم النقدي بعد السداد.</li>
        <li>عمليات نقدية: خزينة وبنك، الإيداع والسحب والشيكات.</li>
        <li>عمليات رأسمالية: شراء أصل ثابت، الإهلاك، وبيع الأصل ونتيجة البيع (ربح أو خسارة رأسمالية).</li>
        <li>أوراق تجارية: كمبيالة، سند إذني، شيك — تحرير وتظهير وخصم ورهن وتحصيل ورفض.</li>
        <li>مصروفات وإيرادات: مستحقة ومقدمة، والتأمينات والعهد.</li>
      </ul>
    </div>

    <div class="fc-card">
      <h3>6 · دفتر الأستاذ</h3>
      <ul>
        <li>الترحيل: نقل أطراف القيد إلى الحسابات المختصة (مدين لجانب مدين، ودائن لجانب دائن).</li>
        <li>الترصيد: الفرق بين الجانبين، ويُكتب في الجانب الأقل ويُطلق عليه «الرصيد».</li>
        <li>أنواع الحسابات: حقيقية (أصول)، شخصية (دائنون ومدينون)، اسمية (مصروفات وإيرادات).</li>
        <li>إقفال الدفاتر: إقفال الاسمية في المتاجرة والأرباح والخسائر، ثم ترحيل النتيجة لحساب رأس المال.</li>
      </ul>
    </div>

    <div class="fc-card">
      <h3>7 · ميزان المراجعة</h3>
      <ul>
        <li>بالأرصدة أو بالمجاميع أو بالاثنين — والعرف على بالأرصدة.</li>
        <li>توازنه دليل أولي على صحة القيد والترحيل والترصيد، ومصدر مختصر لأرقام القوائم.</li>
        <li>ما يكشفه: خطأ في طرف واحد، أو مبلغ مختلف في الطرفين، أو ترحيل لحساب غلط.</li>
        <li>ما لا يكشفه: قيد صحيح في الطرفين لكن الحساب غلط، أو إغفال عملية بالكامل، أو خطأ متساوٍ في الطرفين.</li>
      </ul>
    </div>

    <div class="fc-card">
      <h3>ترتيب الدورة المحاسبية — احفظه كسلسلة</h3>
      <p>مستند ← دفتر يومية ← ترحيل ← دفتر أستاذ ← ترصيد ← ميزان مراجعة ← تسويات جردية ← المتاجرة ← الأرباح والخسائر ← المركز المالي.</p>
      <div class="fc-note">أي مسألة في الامتحان هي السلسلة دي بالترتيب. لو نسيت خطوة، ابدأ من اللي بعدها وارجع — الأرقام بتوريك الطريق.</div>
    </div>
  </div>
</section>

<section class="fc-sec" id="fc-rules">
  <div class="fc-shead"><h2><span class="fc-ico">2</span> قاعدة المدين والدائن</h2>
  <p class="fc-lead">القاعدة دي هي 80٪ من المسألة. لو غلطت فيها، كل القيود بتطلع غلط.</p></div>

  <div class="fc-card">
    <div class="fc-scroll">
      <table class="fc-table">
        <tr><th>نوع الحساب</th><th>طبيعته</th><th>بيزيد إزاي</th><th>بيقل إزاي</th><th>أمثلة</th></tr>
        <tr><td class="tl">الأصول</td><td>مدين</td><td>مدين</td><td>دائن</td><td>نقدية، بضاعة، عملاء، أثاث، مباني، أوراق قبض</td></tr>
        <tr><td class="tl">المصروفات</td><td>مدين</td><td>مدين</td><td>دائن</td><td>إيجار، أجور، كهرباء، إهلاك</td></tr>
        <tr><td class="tl">المسحوبات</td><td>مدين</td><td>مدين</td><td>دائن</td><td>مسحوبات صاحب المنشأة</td></tr>
        <tr><td class="tl">الخصوم</td><td>دائن</td><td>دائن</td><td>مدين</td><td>دائنون، قروض، أوراق دفع، مصروفات مستحقة</td></tr>
        <tr><td class="tl">رأس المال</td><td>دائن</td><td>دائن</td><td>مدين</td><td>رأس المال، الأرباح المحتجزة</td></tr>
        <tr><td class="tl">الإيرادات</td><td>دائن</td><td>دائن</td><td>مدين</td><td>مبيعات، إيرادات أوراق مالية، خصم مكتسب</td></tr>
      </table>
    </div>
    <div class="fc-note">اختصار: <strong>الأصول والمصروفات والمسحوبات = مدينة</strong> · <strong>الخصوم ورأس المال والإيرادات = دائنة</strong>. والطرف المدين دايمًا الأول في القيد.</div>
  </div>

  <div class="fc-card">
    <h3>أثر العملية على المعادلة</h3>
    <div class="fc-scroll">
      <table class="fc-table">
        <tr><th>العملية</th><th>القيد</th><th>أثر المعادلة</th></tr>
        <tr><td>بدء المشروع بنقدية</td><td>مدين خزينة / دائن رأس المال</td><td>أصول ↑ ورأس مال ↑</td></tr>
        <tr><td>شراء بضاعة نقدًا</td><td>مدين مشتريات / دائن خزينة</td><td>أصل ↑ وأصل ↓ — المجموع ثابت</td></tr>
        <tr><td>شراء بضاعة على الحساب</td><td>مدين مشتريات / دائن دائنون</td><td>أصول ↑ وخصوم ↑</td></tr>
        <tr><td>بيع بضاعة نقدًا</td><td>مدين خزينة / دائن مبيعات</td><td>أصول ↑ وإيراد ↑ (رأس المال ↑)</td></tr>
        <tr><td>سداد دائن من الخزينة</td><td>مدين دائنون / دائن خزينة</td><td>أصل ↓ وخصم ↓</td></tr>
        <tr><td>سداد مصروف نقدًا</td><td>مدين مصروف / دائن خزينة</td><td>أصل ↓ ومصروف ↑ (رأس المال ↓)</td></tr>
        <tr><td>مسحوبات نقدية</td><td>مدين مسحوبات / دائن خزينة</td><td>أصل ↓ ورأس مال ↓</td></tr>
        <tr><td>سداد قرض من الخزينة</td><td>مدين قرض / دائن خزينة</td><td>أصل ↓ وخصم ↓</td></tr>
        <tr><td>تحصيل من عميل</td><td>مدين خزينة / دائن عملاء</td><td>أصل ↑ وأصل ↓ — المجموع ثابت</td></tr>
      </table>
    </div>
  </div>
</section>
<section class="fc-sec" id="fc-p1">
  <div class="fc-shead"><h2><span class="fc-ico">3</span> مسألة 1 محلولة — ميزانية وعمليات</h2>
  <p class="fc-lead">ميزانية في تاريخ، وبعدها عمليات، والمطلوب القيود والأرصدة والقوائم. جرّب تحلها بنفسك الأول، وبعدين افتح الحل خطوة خطوة.</p></div>

  <div class="fc-card">
    <h3>نص المسألة</h3>
    <p>في 1 / 10 / 2026 كانت بيانات الميزانية العمومية لأحد المشروعات التجارية كالآتي:</p>
    <div class="fc-grid two" style="margin-top:.6rem">
      <div class="fc-scroll">
        <table class="fc-table">
          <tr><th colspan="2">الأصول</th></tr>
          <tr><td>مباني</td><td class="num">200000</td></tr>
          <tr><td>أثاث</td><td class="num">60000</td></tr>
          <tr><td>بضاعة</td><td class="num">50000</td></tr>
          <tr><td>عملاء</td><td class="num">30000</td></tr>
          <tr><td>نقدية بالخزينة</td><td class="num">40000</td></tr>
          <tr class="tot"><td>الإجمالي</td><td class="num">380000</td></tr>
        </table>
      </div>
      <div class="fc-scroll">
        <table class="fc-table">
          <tr><th colspan="2">الخصوم</th></tr>
          <tr><td>رأس المال</td><td class="num">250000</td></tr>
          <tr><td>قرض البنك</td><td class="num">80000</td></tr>
          <tr><td>دائنون</td><td class="num">50000</td></tr>
          <tr class="tot"><td>الإجمالي</td><td class="num">380000</td></tr>
        </table>
      </div>
    </div>

    <h4>وقد نفذت المنشأة العمليات الآتية خلال الشهر:</h4>
    <ol>
      <li>سداد 40000 جنيه إلى الدائنين، منها 15000 من خزينة المشروع والباقي من أموال صاحب المشروع الخاصة.</li>
      <li>شراء بضاعة على الحساب بمبلغ 30000 جنيه.</li>
      <li>بيع بضاعة بمبلغ 35000 جنيه، تحصيل 25000 نقدًا والباقي على الحساب.</li>
      <li>سداد إيجار المكان 6000 جنيه نقدًا.</li>
      <li>شراء أثاث جديد بمبلغ 20000 جنيه نقدًا.</li>
      <li>مسحوبات صاحب المشروع 10000 جنيه نقدًا.</li>
      <li>تحصيل 20000 جنيه من العملاء.</li>
      <li>سداد 10000 جنيه من قرض البنك نقدًا.</li>
    </ol>
    <p style="margin-top:.6rem">وبضاعة آخر المدة 60000 جنيه.</p>
    <p><strong>المطلوب:</strong> 1) قيود اليومية. 2) الترحيل والترصيد في دفتر الأستاذ. 3) ميزان المراجعة. 4) حساب المتاجرة والأرباح والخسائر. 5) الميزانية العمومية في 31 / 10 / 2026.</p>

    <details class="fc-ans">
      <summary>اعرض الحل كامل — خطوة بخطوة</summary>
      <div class="fc-ans-body">

        <div class="fc-step">
          <div class="fc-step-t">الخطوة 1 · تحليل العمليات قبل القيد</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>#</th><th>الطرف المدين</th><th>الطرف الدائن</th><th>ليه؟</th></tr>
              <tr><td>1</td><td>دائنون 40000</td><td>خزينة 15000 + رأس المال 25000</td><td>الدائن قلّ فبقى مدين. اللي اتدفع من الخزينة قلّها، واللي دفعه صاحب المشروع من جيبه يعتبر زيادة في رأس ماله.</td></tr>
              <tr><td>2</td><td>مشتريات 30000</td><td>دائنون 30000</td><td>البضاعة زادت (مصروف/أصل) والدائن زاد.</td></tr>
              <tr><td>3</td><td>خزينة 25000 + عملاء 10000</td><td>مبيعات 35000</td><td>الإيراد كامل 35000، واللي اتحصّل نقدًا في الخزينة والباقي مديونية على العملاء.</td></tr>
              <tr><td>4</td><td>إيجار 6000</td><td>خزينة 6000</td><td>مصروف زاد فبقى مدين، والخزينة قلت.</td></tr>
              <tr><td>5</td><td>أثاث 20000</td><td>خزينة 20000</td><td>أصل زاد وأصل قل — المعادلة متأثرتش.</td></tr>
              <tr><td>6</td><td>مسحوبات 10000</td><td>خزينة 10000</td><td>المسحوبات بتقلل رأس المال، وبتتسجل في حساب خاص.</td></tr>
              <tr><td>7</td><td>خزينة 20000</td><td>عملاء 20000</td><td>العملاء سددوا، فالمديونية قلت.</td></tr>
              <tr><td>8</td><td>قرض البنك 10000</td><td>خزينة 10000</td><td>الالتزام قلّ فبقى مدين.</td></tr>
            </table>
          </div>
          <div class="fc-note">أهم عملية في الورقة هي رقم 1. أي مبلغ بيدفعه صاحب المشروع من أمواله الخاصة لصالح المشروع <strong>مش مسحوبات</strong> — ده زيادة في رأس المال، لأن الذمة منفصلة (فرض الشخصية المعنوية).</div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">الخطوة 2 · قيود اليومية</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>#</th><th>البيان</th><th>مدين</th><th>دائن</th></tr>
              <tr><td>1</td><td>من ح / الدائنون<br>إلى ح / الخزينة وح / رأس المال<br><span class="fc-badge">سداد دائنين، جزء من أموال صاحب المشروع</span></td><td class="num">40000</td><td class="num">15000<br>25000</td></tr>
              <tr><td>2</td><td>من ح / المشتريات — إلى ح / الدائنون</td><td class="num">30000</td><td class="num">30000</td></tr>
              <tr><td>3</td><td>من ح / الخزينة وح / العملاء — إلى ح / المبيعات</td><td class="num">25000<br>10000</td><td class="num">35000</td></tr>
              <tr><td>4</td><td>من ح / الإيجار — إلى ح / الخزينة</td><td class="num">6000</td><td class="num">6000</td></tr>
              <tr><td>5</td><td>من ح / الأثاث — إلى ح / الخزينة</td><td class="num">20000</td><td class="num">20000</td></tr>
              <tr><td>6</td><td>من ح / المسحوبات — إلى ح / الخزينة</td><td class="num">10000</td><td class="num">10000</td></tr>
              <tr><td>7</td><td>من ح / الخزينة — إلى ح / العملاء</td><td class="num">20000</td><td class="num">20000</td></tr>
              <tr><td>8</td><td>من ح / قرض البنك — إلى ح / الخزينة</td><td class="num">10000</td><td class="num">10000</td></tr>
            </table>
          </div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">الخطوة 3 · الترحيل والترصيد — أرصدة الحسابات</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>الحساب</th><th>مدين</th><th>دائن</th><th>الرصيد</th><th>النوع</th></tr>
              <tr><td class="tl">الخزينة</td><td class="num">40000 + 25000 + 20000 = 85000</td><td class="num">15000 + 6000 + 20000 + 10000 + 10000 = 61000</td><td class="num">24000</td><td>مدين</td></tr>
              <tr><td class="tl">المباني</td><td class="num">200000</td><td class="num">—</td><td class="num">200000</td><td>مدين</td></tr>
              <tr><td class="tl">الأثاث</td><td class="num">60000 + 20000 = 80000</td><td class="num">—</td><td class="num">80000</td><td>مدين</td></tr>
              <tr><td class="tl">بضاعة أول المدة</td><td class="num">50000</td><td class="num">—</td><td class="num">50000</td><td>مدين</td></tr>
              <tr><td class="tl">المشتريات</td><td class="num">30000</td><td class="num">—</td><td class="num">30000</td><td>مدين</td></tr>
              <tr><td class="tl">العملاء</td><td class="num">30000 + 10000 = 40000</td><td class="num">20000</td><td class="num">20000</td><td>مدين</td></tr>
              <tr><td class="tl">المسحوبات</td><td class="num">10000</td><td class="num">—</td><td class="num">10000</td><td>مدين</td></tr>
              <tr><td class="tl">الإيجار</td><td class="num">6000</td><td class="num">—</td><td class="num">6000</td><td>مدين</td></tr>
              <tr><td class="tl">الدائنون</td><td class="num">40000</td><td class="num">50000 + 30000 = 80000</td><td class="num">40000</td><td>دائن</td></tr>
              <tr><td class="tl">قرض البنك</td><td class="num">10000</td><td class="num">80000</td><td class="num">70000</td><td>دائن</td></tr>
              <tr><td class="tl">رأس المال</td><td class="num">—</td><td class="num">250000 + 25000 = 275000</td><td class="num">275000</td><td>دائن</td></tr>
              <tr><td class="tl">المبيعات</td><td class="num">—</td><td class="num">35000</td><td class="num">35000</td><td>دائن</td></tr>
            </table>
          </div>
          <div class="fc-note">لاحظ الخزينة: 85000 − 61000 = 24000. لو طلع الرقم ده عندك، يبقى كل القيود اللي قبله سليمة تقريبًا.</div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">الخطوة 4 · ميزان المراجعة في 31 / 10 / 2026</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>الحساب</th><th>مدين</th><th>دائن</th></tr>
              <tr><td>الخزينة</td><td class="num">24000</td><td class="num">—</td></tr>
              <tr><td>المباني</td><td class="num">200000</td><td class="num">—</td></tr>
              <tr><td>الأثاث</td><td class="num">80000</td><td class="num">—</td></tr>
              <tr><td>بضاعة أول المدة</td><td class="num">50000</td><td class="num">—</td></tr>
              <tr><td>المشتريات</td><td class="num">30000</td><td class="num">—</td></tr>
              <tr><td>العملاء</td><td class="num">20000</td><td class="num">—</td></tr>
              <tr><td>المسحوبات</td><td class="num">10000</td><td class="num">—</td></tr>
              <tr><td>الإيجار</td><td class="num">6000</td><td class="num">—</td></tr>
              <tr><td>الدائنون</td><td class="num">—</td><td class="num">40000</td></tr>
              <tr><td>قرض البنك</td><td class="num">—</td><td class="num">70000</td></tr>
              <tr><td>رأس المال</td><td class="num">—</td><td class="num">275000</td></tr>
              <tr><td>المبيعات</td><td class="num">—</td><td class="num">35000</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">420000</td><td class="num">420000</td></tr>
            </table>
          </div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">الخطوة 5 · حساب المتاجرة والأرباح والخسائر</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th colspan="4">حساب المتاجرة</th></tr>
              <tr><td>بضاعة أول المدة</td><td class="num">50000</td><td>المبيعات</td><td class="num">35000</td></tr>
              <tr><td>المشتريات</td><td class="num">30000</td><td>بضاعة آخر المدة</td><td class="num">60000</td></tr>
              <tr><td>مجمل الربح (لحساب الأرباح والخسائر)</td><td class="num">15000</td><td>—</td><td class="num">—</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">95000</td><td>الإجمالي</td><td class="num">95000</td></tr>
            </table>
          </div>
          <div class="fc-note">تكلفة المبيعات = 50000 + 30000 − 60000 = 20000، ومجمل الربح = 35000 − 20000 = 15000.</div>
          <div class="fc-scroll" style="margin-top:.5rem">
            <table class="fc-table">
              <tr><th colspan="4">حساب الأرباح والخسائر</th></tr>
              <tr><td>الإيجار</td><td class="num">6000</td><td>مجمل الربح</td><td class="num">15000</td></tr>
              <tr><td>صافي الربح (لحساب رأس المال)</td><td class="num">9000</td><td>—</td><td class="num">—</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">15000</td><td>الإجمالي</td><td class="num">15000</td></tr>
            </table>
          </div>
          <div class="fc-note">رأس المال النهائي = 275000 − مسحوبات 10000 + صافي الربح 9000 = <strong>274000</strong>.</div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">الخطوة 6 · الميزانية العمومية في 31 / 10 / 2026</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th colspan="2">الأصول</th><th colspan="2">الخصوم</th></tr>
              <tr><td>مباني</td><td class="num">200000</td><td>دائنون</td><td class="num">40000</td></tr>
              <tr><td>أثاث</td><td class="num">80000</td><td>قرض البنك</td><td class="num">70000</td></tr>
              <tr><td>بضاعة آخر المدة</td><td class="num">60000</td><td>رأس المال (275000 − 10000 + 9000)</td><td class="num">274000</td></tr>
              <tr><td>عملاء</td><td class="num">20000</td><td>—</td><td class="num">—</td></tr>
              <tr><td>نقدية بالخزينة</td><td class="num">24000</td><td>—</td><td class="num">—</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">384000</td><td>الإجمالي</td><td class="num">384000</td></tr>
            </table>
          </div>
          <div class="fc-note">الرقم 274000 مش جاي من فراغ: رأس مال أول المدة + أي مبالغ دفعها صاحب المشروع − المسحوبات + صافي الربح. وده اللي بيخلي الجانبين يتساووا.</div>
        </div>

      </div>
    </details>
  </div>
</section>
<section class="fc-sec" id="fc-p2">
  <div class="fc-shead"><h2><span class="fc-ico">4</span> مسألة 2 محلولة — أرصدة وقوائم</h2>
  <p class="fc-lead">النوع التاني من المسائل اللي بتيجي في الورقة: أرصدة مدينة ودائنة، والمطلوب رأس المال والقوائم. الفرق إن مفيش هنا قيود — بتروح على القوائم مباشرة.</p></div>

  <div class="fc-card">
    <h3>نص المسألة</h3>
    <p>ظهرت الأرصدة الآتية في دفاتر أحد المشروعات التجارية في 31 / 12 / 2026:</p>
    <div class="fc-grid two" style="margin-top:.6rem">
      <div class="fc-scroll">
        <table class="fc-table">
          <tr><th>الأرصدة المدينة</th><th>جنيه</th></tr>
          <tr><td>بضاعة أول المدة</td><td class="num">24000</td></tr>
          <tr><td>مشتريات</td><td class="num">96000</td></tr>
          <tr><td>مردودات مبيعات</td><td class="num">4000</td></tr>
          <tr><td>مسحوبات</td><td class="num">12000</td></tr>
          <tr><td>أجور</td><td class="num">18000</td></tr>
          <tr><td>إيجار</td><td class="num">9000</td></tr>
          <tr><td>مصروفات عمومية</td><td class="num">7000</td></tr>
          <tr><td>عملاء</td><td class="num">34000</td></tr>
          <tr><td>أثاث</td><td class="num">50000</td></tr>
          <tr><td>نقدية بالخزينة</td><td class="num">16000</td></tr>
          <tr><td>أوراق قبض</td><td class="num">10000</td></tr>
          <tr><td>خصم مسموح به</td><td class="num">3000</td></tr>
          <tr class="tot"><td>الإجمالي</td><td class="num">283000</td></tr>
        </table>
      </div>
      <div class="fc-scroll">
        <table class="fc-table">
          <tr><th>الأرصدة الدائنة</th><th>جنيه</th></tr>
          <tr><td>مبيعات</td><td class="num">150000</td></tr>
          <tr><td>مردودات مشتريات</td><td class="num">5000</td></tr>
          <tr><td>دائنون</td><td class="num">26000</td></tr>
          <tr><td>قرض</td><td class="num">30000</td></tr>
          <tr><td>خصم مكتسب</td><td class="num">2000</td></tr>
          <tr><td>رأس المال (؟)</td><td class="num">؟</td></tr>
          <tr class="tot"><td>الإجمالي</td><td class="num">283000</td></tr>
        </table>
      </div>
    </div>
    <p style="margin-top:.7rem"><strong>تسويات:</strong> 1) بضاعة آخر المدة 30000 جنيه. 2) مصروفات مستحقة 4000 جنيه. 3) إهلاك الأثاث 5000 جنيه.</p>
    <p><strong>المطلوب:</strong> 1) تحديد رأس المال. 2) حساب المتاجرة. 3) حساب الأرباح والخسائر. 4) الميزانية العمومية.</p>

    <details class="fc-ans">
      <summary>اعرض الحل كامل — خطوة بخطوة</summary>
      <div class="fc-ans-body">

        <div class="fc-step">
          <div class="fc-step-t">الخطوة 1 · رأس المال = مجموع المدين − مجموع الدائن</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>البيان</th><th>جنيه</th></tr>
              <tr><td>مجموع الأرصدة المدينة</td><td class="num">283000</td></tr>
              <tr><td>يُطرح: مجموع الأرصدة الدائنة (مبيعات 150000 + مردودات مشتريات 5000 + دائنون 26000 + قرض 30000 + خصم مكتسب 2000)</td><td class="num">213000</td></tr>
              <tr class="tot"><td>رأس المال في 1 / 1 / 2026</td><td class="num">70000</td></tr>
            </table>
          </div>
          <div class="fc-note">ده ميزان مراجعة ناقص رأس المال. الفرق بين الجانبين هو رأس المال، وبعد ما تحطه الجانبين يتساووا — ده تأكيدك إن الحساب صح.</div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">الخطوة 2 · حساب المتاجرة</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>مدين</th><th>جنيه</th><th>دائن</th><th>جنيه</th></tr>
              <tr><td>بضاعة أول المدة</td><td class="num">24000</td><td>المبيعات</td><td class="num">150000</td></tr>
              <tr><td>المشتريات</td><td class="num">96000</td><td>يُطرح: مردودات المبيعات</td><td class="num">(4000)</td></tr>
              <tr><td>يُطرح: مردودات المشتريات</td><td class="num">(5000)</td><td>بضاعة آخر المدة</td><td class="num">30000</td></tr>
              <tr><td>مجمل الربح (لحساب الأرباح والخسائر)</td><td class="num">61000</td><td>—</td><td class="num">—</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">176000</td><td>الإجمالي</td><td class="num">176000</td></tr>
            </table>
          </div>
          <div class="fc-note">صافي المبيعات = 150000 − 4000 = 146000 · صافي المشتريات = 96000 − 5000 = 91000 · تكلفة المبيعات = 24000 + 91000 − 30000 = 85000 · مجمل الربح = 146000 − 85000 = <strong>61000</strong>.</div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">الخطوة 3 · حساب الأرباح والخسائر</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>مدين (مصروفات)</th><th>جنيه</th><th>دائن (إيرادات)</th><th>جنيه</th></tr>
              <tr><td>أجور</td><td class="num">18000</td><td>مجمل الربح</td><td class="num">61000</td></tr>
              <tr><td>إيجار</td><td class="num">9000</td><td>خصم مكتسب</td><td class="num">2000</td></tr>
              <tr><td>مصروفات عمومية</td><td class="num">7000</td><td>—</td><td class="num">—</td></tr>
              <tr><td>خصم مسموح به</td><td class="num">3000</td><td>—</td><td class="num">—</td></tr>
              <tr><td>مصروفات مستحقة (تسوية)</td><td class="num">4000</td><td>—</td><td class="num">—</td></tr>
              <tr><td>إهلاك الأثاث (تسوية)</td><td class="num">5000</td><td>—</td><td class="num">—</td></tr>
              <tr><td>صافي الربح</td><td class="num">17000</td><td>—</td><td class="num">—</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">63000</td><td>الإجمالي</td><td class="num">63000</td></tr>
            </table>
          </div>
          <div class="fc-note">الخصم المسموح به مصروف، والخصم المكتسب إيراد. والمصروفات المستحقة والإهلاك بيتحطوا في الأرباح والخسائر حتى لو ماكانوش مدفوعين — قاعدة الاستحقاق.</div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">الخطوة 4 · الميزانية العمومية في 31 / 12 / 2026</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th colspan="2">الأصول</th><th colspan="2">الخصوم</th></tr>
              <tr><td>أثاث (50000 − إهلاك 5000)</td><td class="num">45000</td><td>دائنون</td><td class="num">26000</td></tr>
              <tr><td>بضاعة آخر المدة</td><td class="num">30000</td><td>قرض</td><td class="num">30000</td></tr>
              <tr><td>عملاء</td><td class="num">34000</td><td>مصروفات مستحقة</td><td class="num">4000</td></tr>
              <tr><td>أوراق قبض</td><td class="num">10000</td><td>رأس المال (70000 − 12000 + 17000)</td><td class="num">75000</td></tr>
              <tr><td>نقدية بالخزينة</td><td class="num">16000</td><td>—</td><td class="num">—</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">135000</td><td>الإجمالي</td><td class="num">135000</td></tr>
            </table>
          </div>
          <div class="fc-note">الأثاث بيظهر بصافي القيمة بعد الإهلاك، والمصروفات المستحقة بند خصم مش مصروف مدفوع. لو الجانبين ما اتساواش، راجع رأس المال الأول لأنه اللي بيستقبل صافي الربح والمسحوبات.</div>
        </div>

      </div>
    </details>
  </div>

  <div class="fc-card">
    <h3>الفرق بين المسألتين — عشان تعرف تبدأ إزاي</h3>
    <div class="fc-scroll">
      <table class="fc-table">
        <tr><th>لو الورقة أدتك</th><th>تبدأ بـ</th><th>تنتهي بـ</th></tr>
        <tr><td>ميزانية + عمليات</td><td>تحليل كل عملية ثم قيود اليومية</td><td>ميزان مراجعة ← متاجرة وأرباح وخسائر ← مركز مالي</td></tr>
        <tr><td>أرصدة مدينة ودائنة</td><td>الفرق بين المجموعين = رأس المال</td><td>متاجرة ← أرباح وخسائر ← مركز مالي (مفيش قيود)</td></tr>
      </table>
    </div>
  </div>
</section>
<section class="fc-sec" id="fc-terms">
  <div class="fc-shead"><h2><span class="fc-ico">5</span> بنك المصطلحات العلمية</h2>
  <p class="fc-lead">عبارات بتطلب المصطلح العلمي على المنهج كله: اقرأ العبارة، قول المصطلح في سرك، وبعدين افتح الإجابة. وكل مصطلح هنا ليه سؤال اختيار من متعدد في بنك الأسئلة، وبييجي كده في ورقة الامتحان كمان.</p></div>

  <div class="fc-card">
    <h3>الفصل الأول · ماهية المحاسبة</h3>
    <details class="fc-ans"><summary>1) موارد اقتصادية مادية أو غير ملموسة تمتلكها المنشأة أو لها حقوق لدى الغير، ومن المتوقع أن تحقق منافع في المستقبل.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الأصول</span> — مادية زي المباني والبضاعة، وغير ملموسة زي الشهرة وبراءات الاختراع، وحقوق لدى الغير زي العملاء وأوراق القبض.</p></div></details>
    <details class="fc-ans"><summary>2) أعباء تتحملها المنشأة مرتبطة بمزاولة النشاط في سبيل تحقيق الإيرادات، سواء دفعت قيمتها أو لم تدفع.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">المصروفات</span> — الجزء «سواء دفعت أو لم تدفع» هو اللي يفرقها عن مجرد المدفوعات النقدية.</p></div></details>
    <details class="fc-ans"><summary>3) قيمة ما تقدمه المنشأة من سلع أو خدمات للغير مرتبطة بمزاولة النشاط، سواء حصلت قيمتها أو لم تحصل.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الإيرادات</span> — بيع بالأجل إيراد محقق حتى لو الفلوس ماوصلتش.</p></div></details>
    <details class="fc-ans"><summary>4) فرض يشير إلى استقلال المنشأة عن أصحابها، بحيث يكون لها ذمة مالية منفصلة عن ذمة المالك.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">فرض الشخصية المعنوية</span>.</p></div></details>
    <details class="fc-ans"><summary>5) مبدأ يقارن الإيرادات المحققة خلال السنة بالمصروفات التي تخص السنة، بغض النظر عن التحصيل أو السداد.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">مبدأ مقابلة الإيرادات بالمصروفات</span> (وعليه تقوم قاعدة الاستحقاق).</p></div></details>
    <details class="fc-ans"><summary>6) قائمة أو تقرير يحتوي على كافة أصول المنشأة وخصومها في تاريخ معين.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الميزانية العمومية</span> — وتسمى قائمة المركز المالي.</p></div></details>
    <details class="fc-ans"><summary>7) الفرض الذي يفترض استمرار المنشأة في مزاولة نشاطها في المستقبل المنظور دون نية للتصفية.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">فرض الاستمرارية</span>.</p></div></details>
    <details class="fc-ans"><summary>8) المبدأ الذي يقضي بتسجيل الأصول والالتزامات على أساس القيمة المدفوعة فعلاً عند الاقتناء.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">مبدأ التكلفة الفعلية</span>.</p></div></details>
    <details class="fc-ans"><summary>9) مبدأ يقضي بعرض كل المعلومات الجوهرية التي تؤثر في قرارات مستخدمي القوائم.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">مبدأ الإفصاح</span>.</p></div></details>
    <details class="fc-ans"><summary>10) مبدأ يقضي بتقدير الخسائر المحتملة والاحتياط لها، دون اعتبار الأرباح المحتملة.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">مبدأ الحيطة والحذر</span>.</p></div></details>
    <details class="fc-ans"><summary>11) مبدأ يقضي باستخدام نفس الطرق والسياسات المحاسبية من فترة لأخرى.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">مبدأ الثبات</span>.</p></div></details>
    <details class="fc-ans"><summary>12) الفرض الذي يقتضي قياس كل العمليات بوحدة النقد.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">فرض القياس النقدي</span>.</p></div></details>
    <details class="fc-ans"><summary>13) المفهوم الذي يحدد المنشأة أو الجزء منها الذي تُمسك له الدفاتر وتُعد عنه التقارير.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">مفهوم الوحدة المحاسبية</span>.</p></div></details>
    <details class="fc-ans"><summary>14) الزيادة في حقوق أصحاب المنشأة الناتجة عن مزاولة النشاط.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الربح</span> — والنقص هو الخسارة.</p></div></details>
    <details class="fc-ans"><summary>15) فرع من فروع المحاسبة يهدف إلى قياس تكلفة الوحدة المنتجة والرقابة على عناصر التكاليف.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">محاسبة التكاليف</span>.</p></div></details>
    <details class="fc-ans"><summary>16) فرع يهدف إلى التأكد من أن القوائم المالية تعبر بصدق وعدالة عن الحالة المالية للمنشأة.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">المراجعة</span>.</p></div></details>
    <details class="fc-ans"><summary>17) محاسبة تحليلية توفر البيانات الكمية للإدارة للتخطيط والرقابة وتقييم الأداء واتخاذ القرار.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">المحاسبة الإدارية</span>.</p></div></details>
  </div>

  <div class="fc-card">
    <h3>الفصلان الثاني والثالث · النظام المحاسبي والقوائم المالية</h3>
    <details class="fc-ans"><summary>18) نظام لتسجيل وتصنيف وترتيب العمليات المالية في مجموعات متجانسة وفق فروض ومبادئ محددة.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">النظام المحاسبي</span>.</p></div></details>
    <details class="fc-ans"><summary>19) قائمة تبين نتيجة النشاط من ربح أو خسارة عن فترة مالية، بمقابلة إيرادات الفترة بمصروفاتها.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">قائمة الدخل</span> (حساب الأرباح والخسائر).</p></div></details>
    <details class="fc-ans"><summary>20) القاعدة التي تقضي بمقابلة إيرادات الفترة بمصروفاتها بصرف النظر عن تاريخ التحصيل أو السداد.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">قاعدة الاستحقاق</span>.</p></div></details>
    <details class="fc-ans"><summary>21) الحساب الذي يجمع المسحوبات وأي مبالغ دفعها صاحب المشروع من أمواله الخاصة لصالح المشروع.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">حساب جاري صاحب المنشأة</span>.</p></div></details>
    <details class="fc-ans"><summary>22) قائمة تبين مصادر الأموال واستخداماتها، والتغير في المركز المالي خلال الفترة.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">قائمة التغير في المركز المالي</span>.</p></div></details>
    <details class="fc-ans"><summary>23) شكل للميزانية يوضع فيه الأصول في جانب والخصوم وحقوق الملكية في الجانب المقابل على هيئة حرف T.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">شكل الحساب</span> — أما الوقوف فوق بعضه فهو شكل التقرير.</p></div></details>
    <details class="fc-ans"><summary>24) المعادلة التي تُبنى عليها الميزانية، وتعبّر عن العلاقة بين الأصول والخصوم وحقوق الملكية.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">معادلة الميزانية</span>: الأصول = الخصوم + رأس المال.</p></div></details>
  </div>

  <div class="fc-card">
    <h3>الفصل الرابع · نظرية القيد المزدوج</h3>
    <details class="fc-ans"><summary>25) نظرية تفسر القيد المزدوج على أساس أن وراء كل حساب شخصًا يستلم ويعطي.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">نظرية تشخيص الحسابات</span> (الآخذ والعاطي).</p></div></details>
    <details class="fc-ans"><summary>26) نظرية تفسر القيد المزدوج على أساس أن لكل عملية طرفًا منه وطرفًا له.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">نظرية العمليات</span> (منه وله).</p></div></details>
    <details class="fc-ans"><summary>27) نظرية تفسر القيد المزدوج من خلال أثر العملية على بنود الميزانية والمراكز المالية.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">نظرية الميزانية</span> (المراكز المالية).</p></div></details>
    <details class="fc-ans"><summary>28) الطرف الذي يستلم القيمة في العملية ويُكتب أولاً في القيد.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الطرف المدين</span> — والطرف الذي يخرج منه القيمة هو الدائن.</p></div></details>
  </div>

  <div class="fc-card">
    <h3>الفصل الخامس · قيد العمليات في دفتر اليومية</h3>
    <details class="fc-ans"><summary>29) الدفتر الذي تُقيد فيه العمليات بترتيب حدوثها الزمني على هيئة قيود.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">دفتر اليومية</span>.</p></div></details>
    <details class="fc-ans"><summary>30) الخصم الذي يُمنح لتشجيع العميل على الشراء بكميات كبيرة، ويُخصم من قيمة الفاتورة قبل القيد.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الخصم التجاري</span> — لا يُسجل حسابيًا، بيُسجل صافي الفاتورة.</p></div></details>
    <details class="fc-ans"><summary>31) الخصم الذي يُمنح مقابل سداد المدين لمستحقه في المدة المتفق عليها.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الخصم النقدي</span> — يُسجل في حساب الخصم المسموح به أو المكتسب.</p></div></details>
    <details class="fc-ans"><summary>32) الأموال التي يسحبها صاحب المنشأة من المشروع لأغراضه الشخصية.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">المسحوبات</span> — تُقلل رأس المال وتظهر كحساب جاري مدين.</p></div></details>
    <details class="fc-ans"><summary>33) ورقة تجارية يتعهد فيها الساحب بدفع مبلغ معين لأمر المستفيد في تاريخ الاستحقاق.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الكمبيالة</span> — والسند الإذني تعهد من المدين نفسه بالدفع، والشيك أمر بالدفع لبنك.</p></div></details>
    <details class="fc-ans"><summary>34) النقص التدريجي في قيمة الأصل الثابت نتيجة الاستخدام والتقادم.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الإهلاك</span> — مصروف يُحمّل على الفترة ويُطرح من قيمة الأصل.</p></div></details>
    <details class="fc-ans"><summary>35) مبالغ دفعتها المنشأة عن فترة لاحقة ولم تستهلك بعد.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">المصروفات المقدمة</span> — أصل في الميزانية، لا مصروف في الفترة.</p></div></details>
    <details class="fc-ans"><summary>36) مبالغ تحملتها المنشأة عن الفترة ولم تُدفع بعد.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">المصروفات المستحقة</span> — خصم في الميزانية ومصروف في الأرباح والخسائر.</p></div></details>
    <details class="fc-ans"><summary>37) تعهد مكتوب من المدين بدفع مبلغ معين في تاريخ محدد لأمر الدائن.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">السند الإذني</span> (الأوراق الدافعة من وجهة نظر المدين).</p></div></details>
  </div>

  <div class="fc-card">
    <h3>الفصلان السادس والسابع · الأستاذ وميزان المراجعة</h3>
    <details class="fc-ans"><summary>38) الدفتر الذي تُرحّل إليه القيود في حساباتها المختصة، ويُعد الدفتر الرئيسي في النظام المحاسبي.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">دفتر الأستاذ</span>.</p></div></details>
    <details class="fc-ans"><summary>39) عملية نقل أطراف القيود من اليومية إلى الحسابات المختصة.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الترحيل</span>.</p></div></details>
    <details class="fc-ans"><summary>40) الفرق بين مجموع الجانب المدين ومجموع الجانب الدائن في الحساب.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الرصيد</span> — ويُكتب في الجانب الأقل ويُسمى باسمه.</p></div></details>
    <details class="fc-ans"><summary>41) قائمة بأرصدة الحسابات المدينة والدائنة في تاريخ معين، للتحقق من توازن القيود والترحيل.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">ميزان المراجعة</span>.</p></div></details>
    <details class="fc-ans"><summary>42) ميزان مراجعة يعتمد على مجموع الجانبين لا على الأرصدة.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">ميزان المراجعة بالمجاميع</span>.</p></div></details>
    <details class="fc-ans"><summary>43) قيود تُجرى في نهاية الفترة لإقفال الحسابات الاسمية وتحديد نتيجة النشاط.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">قيود الإقفال</span> (الحسابات الختامية).</p></div></details>
  </div>
</section>
<section class="fc-sec" id="fc-bank">
  <div class="fc-shead"><h2><span class="fc-ico">6</span> بنك الأسئلة</h2>
  <p class="fc-lead">97 سؤالًا على المنهج كله: 43 سؤال مصطلحات (بتقرأ التعريف وتختار المصطلح)، و24 صح وغلط بالتعليل، و18 اختيار من متعدد، و12 أكمل. جرّب تجاوب قبل ما تفتح الإجابة.</p></div>

  <div class="fc-card">
    <h3>المصطلحات كأسئلة — اختر المصطلح (<span id="fcTermCount">0</span>)</h3>
    <p class="fc-lead">كل سؤال فيهم تعريف من بنك المصطلحات، وبتختار المصطلح العلمي الصح من أربع اختيارات. ده الشكل اللي بييجي بيه المصطلح في الامتحان، والاختيارات بتتغيّر كل مرة تفتح الصفحة.</p>
    <div id="fcTermWrap"></div>
  </div>

  <div class="fc-card">
    <h3>صح وغلط (<span id="fcTfCount">0</span>)</h3>
    <div id="fcTfWrap"></div>
  </div>

  <div class="fc-card">
    <h3>اختيار من متعدد (<span id="fcMcqCount">0</span>)</h3>
    <div id="fcMcqWrap"></div>
  </div>

  <div class="fc-card">
    <h3>أكمل (<span id="fcFillCount">0</span>)</h3>
    <div id="fcFillWrap"></div>
  </div>
</section>

<section class="fc-sec" id="fc-exam">
  <div class="fc-shead"><h2><span class="fc-ico">7</span> نموذج امتحان عشوائي</h2>
  <p class="fc-lead">كل مرة تدوس «ابدأ ورقة جديدة» الورقة بتتولّد من البنك بأسئلة مختلفة: 6 مصطلحات تكتبها، و6 أسئلة تختار فيها المصطلح الصح، و6 صح وغلط، و6 اختياري، و4 أكمل. جاوب في ورقة خارجية، وبعدين افتح الإجابات.</p></div>

  <div class="fc-card">
    <div style="display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;justify-content:space-between">
      <button type="button" id="fcNewPaper" class="fc-btn">ابدأ ورقة جديدة</button>
      <span class="fc-badge" id="fcPaperMeta">لسه ما بدأتش ورقة</span>
    </div>
    <div id="fcPaper" style="margin-top:.85rem"></div>
  </div>
</section>
<section class="fc-sec" id="fc-mistakes">
  <div class="fc-shead"><h2><span class="fc-ico">7</span> أخطاء بتضيع درجات</h2></div>
  <div class="fc-card">
    <ol>
      <li><strong>الطرف المدين في مكان الدائن.</strong> اكتب المدين أولاً دائمًا، وتأكد من طبيعة الحساب قبل ما تكتب.</li>
      <li><strong>مبلغ صاحب المشروع من جيبه بيتسجل مسحوبات.</strong> العكس: زيادة في رأس المال، لأن الذمة منفصلة.</li>
      <li><strong>الخصم التجاري بيتسجل قيد.</strong> لا، بيتخصم من الفاتورة ويُسجل صافي القيمة.</li>
      <li><strong>نسيان بضاعة آخر المدة.</strong> من غيرها تكلفة المبيعات بتطلع غلط، ومجمل الربح غلط، والمركز المالي مش هيتساوى.</li>
      <li><strong>إهمال التسويات.</strong> المصروف المستحق والإيراد المقدم والإهلاك بيدخلوا القوائم حتى لو ماكانوش مدفوعين.</li>
      <li><strong>رأس المال النهائي.</strong> لازم تخصم المسحوبات وتضيف صافي الربح وتضيف أي مبالغ دفعها صاحب المشروع. لو نسيت واحدة، الميزانية مش هتتساوى.</li>
      <li><strong>إجابة المصطلح بشرح.</strong> المطلوب اسم المصطلح العلمي فقط — الشرح مش بياخد درجة وبيضيع وقت.</li>
      <li><strong>الأرقام من غير مراجعة.</strong> بعد ميزان المراجعة اتأكد إن المجموعين متساويين، وبعد الميزانية كمان. التعادل هو أسرع تصحيح لنفسك.</li>
    </ol>
  </div>
</section>

<footer style="margin-top:2rem;text-align:center;font-size:.72rem;color:var(--fc-mut)">
  <div>المحاسبة المالية 1 · د/ عبد الله · الفرقة الأولى</div>
  <div style="margin-top:.3rem">المحتوى على فصول الكتاب السبعة، والمسائل محلولة خطوة بخطوة.</div>
</footer>

</div>
`;

  var BANK = {
   tf: [
    ["الأصول هي الموارد الاقتصادية التي تمتلكها المنشأة ومن المتوقع أن تحقق منافع في المستقبل.","صح",""],
    ["المصروفات هي المبالغ المدفوعة نقدًا فقط.","خطأ","المصروف هو ما تتحمله المنشأة عن الفترة سواء دفعته أو لم تدفعه."],
    ["فرض الشخصية المعنوية يعني أن للمنشأة ذمة مالية مستقلة عن ذمة أصحابها.","صح",""],
    ["الخصم التجاري يُسجل في حساب مستقل في دفتر اليومية.","خطأ","يُخصم من قيمة الفاتورة ويُسجل صافي القيمة."],
    ["ميزان المراجعة يكشف كل الأخطاء المحاسبية.","خطأ","لا يكشف إغفال عملية، ولا خطأ متساويًا في الطرفين، ولا ترحيلًا لحساب خطأ."],
    ["المسحوبات تُقلل من رأس المال.","صح",""],
    ["الطرف المدين يُكتب أولًا في القيد.","صح","عرف محاسبي متبع."],
    ["بضاعة آخر المدة تُضاف إلى المشتريات في حساب المتاجرة.","خطأ","تُطرح من تكلفة المبيعات وتظهر في الأصول."],
    ["مبدأ الحيطة والحذر يعني الاحتياط للخسائر المحتملة وعدم الاعتراف بالأرباح المحتملة.","صح",""],
    ["القرض من البنك يُعد من أصول المنشأة.","خطأ","التزام يُسدد لاحقًا."],
    ["الإيراد لا يتحقق إلا بالتحصيل النقدي.","خطأ","يتحقق بالبيع أو تقديم الخدمة ولو لم تُحصل القيمة."],
    ["الإهلاك مصروف يُحمّل على الفترة ويُطرح من قيمة الأصل الثابت.","صح",""],
    ["أوراق الدفع تُعد من خصوم المنشأة.","صح",""],
    ["المصروفات المقدمة تظهر في جانب الأصول.","صح",""],
    ["الخصم المسموح به يُعد إيرادًا للمنشأة.","خطأ","مصروف، والخصم المكتسب هو الإيراد."],
    ["قاعدة الاستحقاق تقضي بمقابلة إيرادات الفترة بمصروفاتها بصرف النظر عن التحصيل أو السداد.","صح",""],
    ["رأس المال النهائي = رأس المال الأول + صافي الربح − المسحوبات + أي مبالغ دفعها صاحب المشروع.","صح",""],
    ["الشيك ورقة تجارية تُحرر على بنك وتُعد أمرًا بالدفع.","صح",""],
    ["ترصيد الحساب يعني إقفاله نهائيًا.","خطأ","الترصيد إظهار الفرق بين الجانبين، والإقفال يكون للحسابات الاسمية في نهاية الفترة."],
    ["الميزانية تعبر عن المركز المالي خلال فترة طويلة.","خطأ","تعبر عن لحظة أو تاريخ معين."],
    ["مبدأ الثبات يعني استخدام نفس الطرق والسياسات المحاسبية من فترة لأخرى.","صح",""],
    ["تسجيل عملية في الطرف الصحيح مرتين لا يكشفه ميزان المراجعة.","صح",""],
    ["الحسابات الاسمية تُقفل في حساب المتاجرة والأرباح والخسائر.","صح",""],
    ["شراء بضاعة بالأجل يزيد الخصوم.","صح",""]
   ],
   mcq: [
    ["أي مما يلي يُعد أصلًا غير ملموس؟",["المباني","الشهرة","البضاعة","النقدية بالخزينة"],1,"الشهرة وبراءات الاختراع أصول غير ملموسة."],
    ["الفرض الذي يفترض استمرار المنشأة في نشاطها في المستقبل المنظور هو:",["فرض الاستمرارية","فرض القياس النقدي","فرض الشخصية المعنوية","مبدأ الثبات"],0,""],
    ["المسحوبات تُسجل في:",["حساب جارٍ مدين يُقلل رأس المال","حساب مصروف في الأرباح والخسائر","حساب إيراد","جانب الخصوم"],0,"المسحوبات تُطرح من رأس المال."],
    ["أي خطأ لا يكشفه ميزان المراجعة؟",["خطأ في طرف واحد","مبلغ مختلف في الطرفين","إغفال عملية بالكامل","ترحيل مبلغ بالخطأ"],2,""],
    ["عند سداد دائن نقدًا يكون القيد:",["مدين الدائنون / دائن الخزينة","مدين الخزينة / دائن الدائنون","مدين المشتريات / دائن الدائنون","مدين رأس المال / دائن الخزينة"],0,""],
    ["الخصم النقدي يُمنح مقابل:",["الشراء بكميات كبيرة","السداد في المدة المتفق عليها","رد البضاعة","الشراء نقدًا فقط"],1,""],
    ["بضاعة آخر المدة تظهر في:",["المشتريات","الأصول وتُطرح من تكلفة المبيعات","المصروفات","الخصوم"],1,""],
    ["الإهلاك يظهر في:",["الميزانية فقط","الأرباح والخسائر مصروفًا ويُطرح من الأصل","حساب المتاجرة","حساب رأس المال"],1,""],
    ["خدمة قدمتها المنشأة ولم تحصل قيمتها تُعد:",["إيرادًا مستحقًا","مصروفًا مستحقًا","إيرادًا مقدمًا","مسحوبات"],0,"حق للمنشأة يظهر في الأصول."],
    ["تكلفة المبيعات =",["بضاعة أول المدة + المشتريات − مردودات المشتريات − بضاعة آخر المدة","بضاعة أول المدة + المشتريات + بضاعة آخر المدة","المبيعات − المصروفات","المشتريات فقط"],0,""],
    ["مجمل الربح =",["صافي المبيعات − تكلفة المبيعات","المبيعات − المصروفات الإدارية","تكلفة المبيعات − المبيعات","الأصول − الخصوم"],0,""],
    ["الحساب الذي يزيد بالجانب الدائن:",["المبيعات","المشتريات","الخزينة","الأجور"],0,""],
    ["المبدأ الذي يمنع المبالغة في الأرباح هو:",["مبدأ الحيطة والحذر","مبدأ الإفصاح","مبدأ التكلفة الفعلية","مبدأ الأهمية النسبية"],0,""],
    ["تحصيل مبلغ من عميل يؤثر على:",["الخزينة تزيد والعملاء تقل","المبيعات تزيد","رأس المال يزيد","الدائنون تقل"],0,""],
    ["المصروفات المستحقة تظهر في:",["الأصول","الخصوم","حساب المتاجرة","حساب المسحوبات"],1,""],
    ["نظرية القيد المزدوج تقوم على:",["طرفين متساويين مدين ودائن","طرف واحد لكل عملية","قيد العملية مرة واحدة","تسجيل العمليات النقدية فقط"],0,""],
    ["رأس المال في الميزانية يساوي:",["رأس المال الأول − المسحوبات + صافي الربح","رأس المال الأول + المسحوبات","الأصول + الخصوم","صافي الربح فقط"],0,""],
    ["الخصم المسموح به يُعد:",["مصروفًا","إيرادًا","أصلًا","خصمًا من رأس المال"],0,""]
   ],
   fill: [
    ["الأصول = الخصوم + ........","رأس المال"],
    ["الفرق بين الجانب المدين والجانب الدائن في الحساب يسمى ........","الرصيد"],
    ["مبدأ ........ يقضي بتقدير الخسائر المحتملة دون الأرباح المحتملة.","الحيطة والحذر"],
    ["نقل القيود من اليومية إلى الحسابات المختصة يسمى ........","الترحيل"],
    ["........ مبالغ تحملتها المنشأة عن الفترة ولم تُدفع بعد.","المصروفات المستحقة"],
    ["تُقيد العمليات أولًا في ........ ثم تُرحّل إلى الأستاذ.","دفتر اليومية"],
    ["مجموع الأرصدة المدينة يساوي مجموع الأرصدة الدائنة في ........","ميزان المراجعة"],
    ["........ أموال يسحبها صاحب المنشأة لأغراضه الشخصية.","المسحوبات"],
    ["النقص التدريجي في قيمة الأصل الثابت يسمى ........","الإهلاك"],
    ["الخصم الذي يُخصم من الفاتورة قبل القيد هو ........","الخصم التجاري"],
    ["الحسابات الاسمية تُقفل في حساب ........","المتاجرة والأرباح والخسائر"],
    ["الزيادة في حقوق أصحاب المنشأة الناتجة عن مزاولة النشاط تسمى ........","الربح"]
   ]
  };

  function L(k){ return ['أ','ب','ج','د'][k]; }
  function qCard(i,q,answer,why){
    return '<div class="fc-q"><span class="n">' + (i+1) + '</span><div class="fc-body"><div>' + q + '</div>' +
      '<details class="fc-ans"><summary>الإجابة</summary><div class="fc-ans-body"><p><span class="fc-term">' + answer + '</span>' +
      (why ? ' — ' + why : '') + '</p></div></details></div></div>';
  }
  function mcqCard(i,q,opts,ci,why){
    var o = '<div class="fc-opts">' + opts.map(function(t,k){ return '<span>' + L(k) + ') ' + t + '</span>'; }).join('') + '</div>';
    return '<div class="fc-q"><span class="n">' + (i+1) + '</span><div class="fc-body"><div>' + q + '</div>' + o +
      '<details class="fc-ans"><summary>الإجابة</summary><div class="fc-ans-body"><p><span class="fc-term">' + L(ci) + ') ' + opts[ci] + '</span>' +
      (why ? ' — ' + why : '') + '</p></div></details></div></div>';
  }
  function pick(arr,n){
    var c = arr.slice(), out = [];
    while (n-- > 0 && c.length) out.push(c.splice(Math.floor(Math.random()*c.length),1)[0]);
    return out;
  }
  var TERM_CLASH = {
    'قاعدة الاستحقاق': ['مبدأ مقابلة الإيرادات بالمصروفات'],
    'مبدأ مقابلة الإيرادات بالمصروفات': ['قاعدة الاستحقاق']
  };
  function termItems(d){
    return [].map.call(d.querySelectorAll('#fc-terms details'), function(el){
      var s = el.querySelector('summary'), b = el.querySelector('.fc-ans-body');
      var def = (s ? s.textContent : '').replace(/^[\s\d\)\.\-–]+/,'').trim();
      var nm = b ? b.querySelector('.fc-term') : null;
      var name = nm ? nm.textContent.trim() : '';
      var note = (b ? b.textContent : '').replace(name,'').replace(/^[\s—\-–:\.\(]+/,'').replace(/[\)\.\s]+$/,'').trim();
      if (!/[\u0621-\u064A0-9A-Za-z]/.test(note)) note = '';
      return { def:def, name:name, note:note };
    }).filter(function(x){ return x.def && x.name; });
  }
  function termMcq(d, n, skip){
    var all = termItems(d);
    if (skip && skip.length) all = all.filter(function(o){ return skip.indexOf(o.name) === -1; });
    var use = (n && n < all.length) ? pick(all, n) : all;
    return use.map(function(it){
      var bad = TERM_CLASH[it.name] || [];
      var others = all.filter(function(o){ return o.name !== it.name && bad.indexOf(o.name) === -1; });
      var opts = pick(others, 3).map(function(o){ return o.name; });
      var ci = Math.floor(Math.random() * (opts.length + 1));
      opts.splice(ci, 0, it.name);
      return [it.def, opts, ci, it.note];
    });
  }
  function newPaper(d){
    var T = pick(termItems(d),6), TF = pick(BANK.tf,6), MC = pick(BANK.mcq,6), FL = pick(BANK.fill,4);
    var TMC = termMcq(d, 6, T.map(function(x){ return x.name; }));
    var h = '<div class="fc-paper"><div class="fc-ph"><span>نموذج امتحان — محاسبة مالية (1)</span><span>الفرقة الأولى</span></div>';
    h += '<h4>السؤال الأول: اكتب المصطلح العلمي الذي تشير إليه كل عبارة.</h4><ol>' + T.map(function(x){ return '<li>' + x.def + '</li>'; }).join('') + '</ol>';
    h += '<h4>السؤال الثاني: اختر المصطلح العلمي الصحيح لكل تعريف.</h4><ol>' + TMC.map(function(x){
      return '<li>' + x[0] + '<div class="fc-opts">' + x[1].map(function(t,k){ return '<span>' + L(k) + ') ' + t + '</span>'; }).join('') + '</div></li>';
    }).join('') + '</ol>';
    h += '<h4>السؤال الثالث: صح أو خطأ.</h4><ol>' + TF.map(function(x){ return '<li>' + x[0] + '</li>'; }).join('') + '</ol>';
    h += '<h4>السؤال الرابع: اختر الإجابة الصحيحة.</h4><ol>' + MC.map(function(x){
      return '<li>' + x[0] + '<div class="fc-opts">' + x[1].map(function(t,k){ return '<span>' + L(k) + ') ' + t + '</span>'; }).join('') + '</div></li>';
    }).join('') + '</ol>';
    h += '<h4>السؤال الخامس: أكمل.</h4><ol>' + FL.map(function(x){ return '<li>' + x[0] + '</li>'; }).join('') + '</ol></div>';
    var key = '<h4>السؤال الأول</h4><ol>' + T.map(function(x){ return '<li><span class="fc-term">' + x.name + '</span>' + (x.note ? ' — ' + x.note : '') + '</li>'; }).join('') + '</ol>' +
      '<h4>السؤال الثاني</h4><ol>' + TMC.map(function(x){ return '<li><span class="fc-term">' + L(x[2]) + ') ' + x[1][x[2]] + '</span>' + (x[3] ? ' — ' + x[3] : '') + '</li>'; }).join('') + '</ol>' +
      '<h4>السؤال الثالث</h4><ol>' + TF.map(function(x){ return '<li><span class="fc-term">' + x[1] + '</span>' + (x[2] ? ' — ' + x[2] : '') + '</li>'; }).join('') + '</ol>' +
      '<h4>السؤال الرابع</h4><ol>' + MC.map(function(x){ return '<li><span class="fc-term">' + L(x[2]) + ') ' + x[1][x[2]] + '</span>' + (x[3] ? ' — ' + x[3] : '') + '</li>'; }).join('') + '</ol>' +
      '<h4>السؤال الخامس</h4><ol>' + FL.map(function(x){ return '<li><span class="fc-term">' + x[1] + '</span></li>'; }).join('') + '</ol>';
    h += '<details class="fc-ans"><summary>اعرض إجابات الورقة</summary><div class="fc-ans-body">' + key + '</div></details>';
    d.getElementById('fcPaper').innerHTML = h;
    d.getElementById('fcPaperMeta').textContent = 'ورقة جديدة · ' + (T.length + TMC.length + TF.length + MC.length + FL.length) + ' سؤال';
  }
  function wire(d){
    var T = d.getElementById('fcTfWrap'), M = d.getElementById('fcMcqWrap'), F = d.getElementById('fcFillWrap');
    if (!T || !M || !F || T.getAttribute('data-ready') === '1') return;
    T.setAttribute('data-ready','1');
    var TM = d.getElementById('fcTermWrap');
    if (TM) {
      var TQ = termMcq(d);
      TM.innerHTML = TQ.map(function(x,i){ return mcqCard(i,x[0],x[1],x[2],x[3]); }).join('');
      var tc = d.getElementById('fcTermCount');
      if (tc) tc.textContent = TQ.length;
    }
    T.innerHTML = BANK.tf.map(function(x,i){ return qCard(i,x[0],x[1],x[2]); }).join('');
    M.innerHTML = BANK.mcq.map(function(x,i){ return mcqCard(i,x[0],x[1],x[2],x[3]); }).join('');
    F.innerHTML = BANK.fill.map(function(x,i){ return qCard(i,x[0],x[1],''); }).join('');
    d.getElementById('fcTfCount').textContent = BANK.tf.length;
    d.getElementById('fcMcqCount').textContent = BANK.mcq.length;
    d.getElementById('fcFillCount').textContent = BANK.fill.length;
    var btn = d.getElementById('fcNewPaper');
    if (btn) btn.onclick = function(){ newPaper(d); };
    newPaper(d);
  }

  function wireTabs(d){
    var tabs = [].slice.call(d.querySelectorAll('.fc-tabs a'));
    var secs = [].slice.call(d.querySelectorAll('#fcWrap section.fc-sec'));
    if (!tabs.length || !secs.length) return;
    function show(id){
      for (var i = 0; i < secs.length; i++) secs[i].style.display = (secs[i].id === id) ? '' : 'none';
      for (var j = 0; j < tabs.length; j++) tabs[j].classList.toggle('fc-tab-active', tabs[j].getAttribute('href') === '#' + id);
      d.documentElement.scrollTop = 0; d.body.scrollTop = 0;
    }
    tabs.forEach(function(a){
      a.addEventListener('click', function(ev){
        ev.preventDefault();
        show((a.getAttribute('href') || '').replace('#',''));
      });
    });
    show(secs[0].id);
  }

  function mount(f){
    var d;
    try { d = f.contentDocument; } catch(e) { return; }
    if (!d || !d.documentElement || !d.body) return;
    if (d.documentElement.dataset.samsFinacc1 === '1') return;
    if (!d.getElementById('fcWrap')) {
      var pill = d.getElementById('samsSubjPill');
      if (pill && pill.parentNode) pill.parentNode.removeChild(pill);
      var kids = Array.prototype.slice.call(d.body.children);
      for (var i = 0; i < kids.length; i++) { kids[i].remove(); }
      try { d.body.insertAdjacentHTML('afterbegin', BODY); } catch(e) {}
      if (!d.getElementById('fcWrap')) return;
      if (pill) d.body.appendChild(pill);
    }
    d.documentElement.dataset.samsFinacc1 = '1';
    wire(d);
    wireTabs(d);
  }

  function patchCard(){
    var cards = document.querySelectorAll('[data-subj="finacc1"]');
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i], dsc = c.querySelector('.card-desc'), ch = c.querySelector('.chips');
      if (dsc && dsc.textContent !== DESC) dsc.textContent = DESC;
      if (ch && ch.getAttribute('data-fc') !== '1') {
        ch.innerHTML = TAGS.map(function(t){ return '<span class="chip">' + t + '</span>'; }).join('');
        ch.setAttribute('data-fc','1');
      }
    }
  }

  function hook(){
    var f = document.getElementById('frame');
    if (f) {
      f.addEventListener('load', function(){ if (f.dataset.id === 'finacc1') mount(f); });
      if (f.dataset.id === 'finacc1') mount(f);
    }
    patchCard();
    var grids = [document.getElementById('grid'), document.getElementById('grid2')];
    if (window.MutationObserver) {
      var mo = new MutationObserver(function(){ patchCard(); });
      grids.forEach(function(g){ if (g) mo.observe(g, {childList:true, subtree:true}); });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hook, {once:true});
  else hook();
})();

