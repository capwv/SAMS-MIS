/* المحاسبة المالية 1 — صفحة المذاكرة بشكل ورقة الميد
   يشتغل مع صفحة SAMS-MIS: يستبدل محتوى مادة finacc1 داخل الـiframe،
   ويظبط وصف كارت المادة. مفيش أي تغيير في باقي الموقع. */
(function(){
  var DESC = 'المنهج كامل على فصول الكتاب السبعة بقواعد مختصرة، ومسألتان محلولتان بخطوات الحل كاملة على شكل ورقة الميد: قيود اليومية والترحيل وميزان المراجعة والمتاجرة والأرباح والخسائر والمركز المالي، وبنك 43 مصطلحًا بشكل السؤال الأول، ومحاكاة امتحان بنفس الشكل بأرقام جديدة.';
  var TAGS = ['قواعد مختصرة','مسألتان محلولتان','43 مصطلح','محاكاة بشكل الميد'];
  var BODY = `<style>
/* ===== المحاسبة المالية 1 — صفحة المذاكرة (تتبع الثيمات الثلاثة) ===== */
#fcWrap{
  --fc-surface:#12131a; --fc-surface2:#181a22; --fc-soft:#0d0e13;
  --fc-line:rgba(58,63,80,.85); --fc-line2:rgba(96,104,128,.5);
  --fc-ink:#f3f6fb; --fc-mut:#a6b0c6; --fc-acc:#8fb4ff; --fc-acc2:#fbbf24;
  --fc-ok:#34d399; --fc-bad:#fb7185; --fc-shadow:0 18px 40px -32px rgba(0,0,0,.9);
  font-family:'Cairo',sans-serif; color:var(--fc-ink);
  max-width:1180px; margin:0 auto; padding:1.1rem .85rem 3.2rem;
}
html[data-sams-scheme="light"] #fcWrap{
  --fc-surface:#fffdf7; --fc-surface2:#f6efdd; --fc-soft:#fbf6ea;
  --fc-line:rgba(30,32,44,.14); --fc-line2:rgba(30,32,44,.26);
  --fc-ink:#1d1f27; --fc-mut:#5b6272; --fc-acc:#1f5bd1; --fc-acc2:#8a5e12;
  --fc-ok:#0f7a5a; --fc-bad:#b4304a; --fc-shadow:0 18px 40px -34px rgba(60,50,20,.55);
}
html[data-sams-scheme="mid"] #fcWrap{
  --fc-surface:#332942; --fc-surface2:#3b3049; --fc-soft:#2c2339;
  --fc-line:rgba(255,214,184,.20); --fc-line2:rgba(255,214,184,.32);
  --fc-ink:#fbf2f7; --fc-mut:#c3b1c7; --fc-acc:#ffd6b8; --fc-acc2:#f0955e;
  --fc-ok:#8ee6c8; --fc-bad:#f7a3b4; --fc-shadow:0 18px 40px -34px rgba(40,20,50,.75);
}
html[data-sams-scheme="light"] body{ background:#fbf7ee; }
html[data-sams-scheme="mid"] body{ background:#2a2135; }

#fcWrap *{ box-sizing:border-box; }
#fcWrap h1,#fcWrap h2,#fcWrap h3,#fcWrap h4,#fcWrap p,#fcWrap ul,#fcWrap ol,#fcWrap table{ margin:0; }
#fcWrap ul,#fcWrap ol{ padding-inline-start:1.1rem; }
#fcWrap a{ color:var(--fc-acc); text-decoration:none; }

.fc-hero{ background:linear-gradient(160deg,var(--fc-surface2),var(--fc-surface)); border:1px solid var(--fc-line);
  border-radius:20px; padding:1.15rem 1.1rem; box-shadow:var(--fc-shadow); }
.fc-kicker{ font-size:.72rem; font-weight:800; color:var(--fc-acc2); letter-spacing:.2px; margin-bottom:.35rem; }
.fc-hero h1{ font-size:1.18rem; line-height:1.5; font-weight:900; }
.fc-hero p{ font-size:.83rem; line-height:1.9; color:var(--fc-mut); margin-top:.5rem; }
.fc-chips{ display:flex; flex-wrap:wrap; gap:.4rem; margin-top:.85rem; }
.fc-chips span{ font-size:.68rem; font-weight:800; color:var(--fc-ink); background:var(--fc-soft);
  border:1px solid var(--fc-line); border-radius:999px; padding:.3rem .6rem; }

.fc-nav{ display:flex; flex-wrap:wrap; gap:.4rem; margin:1rem 0 0; }
.fc-nav a{ font-size:.72rem; font-weight:800; border:1px solid var(--fc-line); background:var(--fc-surface);
  color:var(--fc-ink); border-radius:999px; padding:.42rem .75rem; }
.fc-nav a:hover{ border-color:var(--fc-acc); color:var(--fc-acc); }

.fc-sec{ margin-top:1.5rem; }
.fc-sec > h2{ font-size:1.02rem; font-weight:900; display:flex; align-items:center; gap:.5rem; margin-bottom:.2rem; }
.fc-sec > h2 .fc-ico{ width:30px; height:30px; border-radius:10px; display:grid; place-items:center;
  background:var(--fc-surface2); border:1px solid var(--fc-line); color:var(--fc-acc2); font-size:.85rem; }
.fc-lead{ font-size:.8rem; line-height:1.95; color:var(--fc-mut); margin:.45rem 0 1rem; }

.fc-card{ background:var(--fc-surface); border:1px solid var(--fc-line); border-radius:16px;
  padding:.95rem 1rem; box-shadow:var(--fc-shadow); }
.fc-card + .fc-card{ margin-top:.8rem; }
.fc-card h3{ font-size:.92rem; font-weight:900; color:var(--fc-acc2); margin-bottom:.5rem; }
.fc-card h4{ font-size:.82rem; font-weight:900; margin:.8rem 0 .35rem; }
.fc-card p{ font-size:.81rem; line-height:1.95; color:var(--fc-ink); }
.fc-card p + p{ margin-top:.45rem; }
.fc-card li{ font-size:.8rem; line-height:1.9; margin-bottom:.25rem; }

.fc-grid{ display:grid; gap:.8rem; }
@media(min-width:760px){ .fc-grid.two{ grid-template-columns:1fr 1fr; } .fc-grid.three{ grid-template-columns:repeat(3,1fr); } }

.fc-note{ font-size:.76rem; line-height:1.9; color:var(--fc-mut); background:var(--fc-soft);
  border:1px dashed var(--fc-line2); border-radius:12px; padding:.6rem .75rem; margin-top:.7rem; }

.fc-table{ width:100%; border-collapse:collapse; font-size:.78rem; margin:.5rem 0 .2rem; }
.fc-table th,.fc-table td{ border:1px solid var(--fc-line); padding:.4rem .5rem; text-align:right; line-height:1.7; }
.fc-table th{ background:var(--fc-surface2); font-weight:900; font-size:.75rem; }
.fc-table td.num{ font-variant-numeric:tabular-nums; white-space:nowrap; }
.fc-table tr.tot td{ background:var(--fc-surface2); font-weight:900; }
.fc-table td.tl{ font-weight:800; }
.fc-scroll{ overflow-x:auto; -webkit-overflow-scrolling:touch; }

.fc-step{ border:1px solid var(--fc-line); border-radius:14px; background:var(--fc-soft); padding:.75rem .85rem; margin-top:.7rem; }
.fc-step > .fc-step-t{ font-size:.79rem; font-weight:900; color:var(--fc-acc); margin-bottom:.35rem; }

details.fc-ans{ margin-top:.75rem; border:1px solid var(--fc-line); border-radius:14px; background:var(--fc-surface2); }
details.fc-ans > summary{ cursor:pointer; list-style:none; padding:.6rem .85rem; font-size:.78rem; font-weight:900; color:var(--fc-acc2); }
details.fc-ans > summary::-webkit-details-marker{ display:none; }
details.fc-ans > summary::before{ content:"▸"; margin-inline-end:.4rem; display:inline-block; transition:.15s; }
details.fc-ans[open] > summary::before{ transform:rotate(90deg); }
details.fc-ans > .fc-ans-body{ padding:0 .85rem .8rem; border-top:1px solid var(--fc-line); }

.fc-q{ display:flex; gap:.55rem; font-size:.81rem; line-height:1.95; padding:.45rem 0; border-bottom:1px dashed var(--fc-line); }
.fc-q:last-child{ border-bottom:0; }
.fc-q .n{ font-weight:900; color:var(--fc-acc2); min-width:1.4rem; }
.fc-term{ font-weight:900; color:var(--fc-ok); }

.fc-badge{ display:inline-block; font-size:.66rem; font-weight:900; padding:.16rem .5rem; border-radius:999px;
  border:1px solid var(--fc-line2); color:var(--fc-mut); background:var(--fc-soft); }
.fc-paper{ border:1px solid var(--fc-line2); border-radius:14px; padding:.85rem; background:var(--fc-soft); }
.fc-paper .fc-ph{ display:flex; flex-wrap:wrap; justify-content:space-between; gap:.4rem; font-size:.7rem;
  font-weight:800; color:var(--fc-mut); border-bottom:1px solid var(--fc-line); padding-bottom:.5rem; margin-bottom:.6rem; }
</style>
<div id="fcWrap" dir="rtl">

<header class="fc-hero">
  <div class="fc-kicker">محاسبة مالية (1) · الفرقة الأولى · د/ عبد الله</div>
  <h1>المحاسبة المالية 1 — مذاكرة على شكل الامتحان</h1>
  <p>الصفحة دي مبنية على ورقة الميد اللي معانا: سؤال مصطلحات، ومسألة ميزانية وعمليات. المنهج كله على فصول الكتاب السبعة، والمسائل محلولة بالخطوات، وفي الآخر محاكاة امتحان بنفس الشكل وأرقام جديدة.</p>
  <div class="fc-chips">
    <span>ساعة واحدة</span>
    <span>الورقة صفحتان</span>
    <span>سؤال مصطلحات</span>
    <span>مسألة كبيرة</span>
    <span>الفاينل على المنهج كله</span>
  </div>
</header>

<nav class="fc-nav">
  <a href="#fc-shape">شكل الورقة</a>
  <a href="#fc-map">المنهج في سطور</a>
  <a href="#fc-rules">قاعدة المدين والدائن</a>
  <a href="#fc-p1">مسألة 1 محلولة</a>
  <a href="#fc-p2">مسألة 2 محلولة</a>
  <a href="#fc-terms">بنك المصطلحات</a>
  <a href="#fc-mock">محاكاة امتحان</a>
  <a href="#fc-mistakes">أخطاء بتضيع درجات</a>
</nav>

<section class="fc-sec" id="fc-shape">
  <h2><span class="fc-ico">1</span> شكل الورقة اللي جاية</h2>
  <p class="fc-lead">ده اللي شفناه في ورقة الميد بالحرف، والفاينل بنفس الشكل — الأسئلة مختلفة والمنهج كله.</p>

  <div class="fc-card">
    <div class="fc-paper">
      <div class="fc-ph">
        <span>وزارة التعليم العالي · أكاديمية السادات للعلوم الإدارية</span>
        <span>كلية العلوم الإدارية — فرع أسيوط</span>
      </div>
      <div class="fc-ph">
        <span>المادة: محاسبة مالية (1) — الفرقة الأولى</span>
        <span>الزمن: ساعة · الامتحان: صفحتان</span>
      </div>
      <p><strong>السؤال الأول:</strong> اكتب المصطلح العلمي الذي تشير إليه كل عبارة من العبارات الآتية. — ست عبارات، كل عبارة تعريف لاصطلاح من اصطلاحات المقرر.</p>
      <p style="margin-top:.5rem"><strong>السؤال الثاني:</strong> بيانات ميزانية عمومية في تاريخ معين (أصول وخصوم ومجموع متساوي)، وبعدها قائمة عمليات نفذتها المنشأة، والمطلوب إثباتها وتصوير أثرها على الحسابات والقوائم.</p>
    </div>
    <div class="fc-note">
      يعني إيه عمليًا؟ <strong>ثلث الدرجة تقريبًا مصطلحات</strong> بتتحفظ بصيغتها، و<strong>الباقي مسألة واحدة كبيرة</strong> بتتحل بالترتيب: قيود اليومية ← الترحيل ← ميزان المراجعة ← المتاجرة والأرباح والخسائر ← المركز المالي. اللي بيتمرن على الترتيب ده بيكسب وقت الساعة كلها.
    </div>
  </div>

  <div class="fc-card">
    <h3>إزاي توزّع الساعة</h3>
    <div class="fc-scroll">
      <table class="fc-table">
        <tr><th>الخطوة</th><th>الوقت</th><th>اللي تعمله</th></tr>
        <tr><td class="tl">السؤال الأول</td><td class="num">10 دقايق</td><td>اكتب المصطلح بأسمه العلمي كامل، ومتشرحش — المطلوب اسم المصطلح.</td></tr>
        <tr><td class="tl">تحليل العمليات</td><td class="num">10 دقايق</td><td>جانب كل عملية: الحساب المدين والحساب الدائن والمبلغ. متكتبش القيود بخط حلو دلوقتي.</td></tr>
        <tr><td class="tl">قيود اليومية</td><td class="num">15 دقيقة</td><td>قيد لكل عملية، شرح مختصر، والطرف المدين الأول.</td></tr>
        <tr><td class="tl">ميزان المراجعة</td><td class="num">10 دقايق</td><td>أرصدة الحسابات من القيود مباشرة، وتتأكد إن المجموعين متساويين.</td></tr>
        <tr><td class="tl">المتاجرة والأرباح والخسائر</td><td class="num">10 دقايق</td><td>بضاعة أول المدة + المشتريات − بضاعة آخر المدة = تكلفة المبيعات.</td></tr>
        <tr><td class="tl">المركز المالي</td><td class="num">5 دقايق</td><td>الأصول في جانب والخصوم + رأس المال النهائي في الجانب التاني، والمجموع لازم يتساوى.</td></tr>
      </table>
    </div>
    <div class="fc-note">لو الوقت ضاق: سيب القيود مكتوبة كاملة وميزان المراجعة، وباقي القوائم اكتب فيها الأرقام اللي عندك — الدرجات بتتوزع على الخطوات مش على آخر سطر.</div>
  </div>
</section>
<section class="fc-sec" id="fc-map">
  <h2><span class="fc-ico">2</span> المنهج في سطور — سبعة فصول</h2>
  <p class="fc-lead">مش ملخص طويل: كل فصل وقواعده اللي بتستخدمها في المسألة أو في تعريف المصطلح. التفاصيل كلها في المسائل اللي تحت.</p>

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
  <h2><span class="fc-ico">3</span> قاعدة المدين والدائن</h2>
  <p class="fc-lead">القاعدة دي هي 80٪ من المسألة. لو غلطت فيها، كل القيود بتطلع غلط.</p>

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
  <h2><span class="fc-ico">4</span> مسألة 1 محلولة — بنفس شكل سؤال الميد</h2>
  <p class="fc-lead">ميزانية في تاريخ، وبعدها عمليات. جرّب تحلها بنفسك الأول، وبعدين افتح الحل خطوة خطوة.</p>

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
  <h2><span class="fc-ico">5</span> مسألة 2 محلولة — أرصدة وقوائم</h2>
  <p class="fc-lead">النوع التاني من المسائل اللي بتيجي في الورقة: أرصدة مدينة ودائنة، والمطلوب رأس المال والقوائم. الفرق إن مفيش هنا قيود — بتروح على القوائم مباشرة.</p>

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
  <h2><span class="fc-ico">6</span> بنك المصطلحات — شكل السؤال الأول</h2>
  <p class="fc-lead">السؤال الأول في الورقة بيجيب ست عبارات ويطلب المصطلح العلمي. دي عبارات بنفس الأسلوب على المنهج كله: اقرأ العبارة، قول المصطلح في سرك، وبعدين افتح الإجابة.</p>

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
<section class="fc-sec" id="fc-mock">
  <h2><span class="fc-ico">7</span> محاكاة امتحان — بنفس شكل الورقة</h2>
  <p class="fc-lead">ورقة كاملة بنفس توزيع الميد: سؤال مصطلحات، وسؤال مسألة ميزانية وعمليات. حل الورقة في ساعة، وبعدين افتح الحل وصحح لنفسك.</p>

  <div class="fc-card">
    <div class="fc-paper">
      <div class="fc-ph">
        <span>محاسبة مالية (1) — الفرقة الأولى</span>
        <span>الزمن: ساعة · صفحتان</span>
      </div>

      <h4 style="margin-top:.2rem">السؤال الأول: اكتب المصطلح العلمي الذي تشير إليه كل عبارة من العبارات الآتية.</h4>
      <ol style="margin-top:.35rem">
        <li>قائمة تُعد في نهاية الفترة المالية وتبين نتيجة الأعمال من ربح أو خسارة.</li>
        <li>الحساب الذي تُقيد فيه العمليات أول مرة بترتيب حدوثها الزمني.</li>
        <li>النقص التدريجي في قيمة الأصل الثابت نتيجة الاستخدام والتقادم.</li>
        <li>مبدأ يقضي بتقدير الخسائر المحتملة والاحتياط لها دون اعتبار الأرباح المحتملة.</li>
        <li>مبالغ تحملتها المنشأة عن الفترة ولم تُدفع بعد.</li>
        <li>الفرق بين مجموع الجانب المدين ومجموع الجانب الدائن في الحساب.</li>
      </ol>

      <h4>السؤال الثاني: في 1 / 1 / 2027 كانت بيانات الميزانية العمومية لأحد المشروعات التجارية كالآتي:</h4>
      <div class="fc-grid two" style="margin-top:.4rem">
        <div class="fc-scroll">
          <table class="fc-table">
            <tr><th colspan="2">الأصول</th></tr>
            <tr><td>مباني</td><td class="num">150000</td></tr>
            <tr><td>أثاث</td><td class="num">40000</td></tr>
            <tr><td>بضاعة</td><td class="num">30000</td></tr>
            <tr><td>عملاء</td><td class="num">25000</td></tr>
            <tr><td>نقدية بالخزينة</td><td class="num">15000</td></tr>
            <tr class="tot"><td>الإجمالي</td><td class="num">260000</td></tr>
          </table>
        </div>
        <div class="fc-scroll">
          <table class="fc-table">
            <tr><th colspan="2">الخصوم</th></tr>
            <tr><td>رأس المال</td><td class="num">180000</td></tr>
            <tr><td>دائنون</td><td class="num">50000</td></tr>
            <tr><td>قرض البنك</td><td class="num">30000</td></tr>
            <tr class="tot"><td>الإجمالي</td><td class="num">260000</td></tr>
          </table>
        </div>
      </div>
      <p style="margin-top:.6rem"><strong>وقد نفذت المنشأة العمليات الآتية:</strong></p>
      <ol>
        <li>شراء بضاعة على الحساب بمبلغ 20000 جنيه.</li>
        <li>بيع بضاعة بمبلغ 40000 جنيه، تحصيل 30000 نقدًا والباقي على الحساب.</li>
        <li>سداد 25000 جنيه للدائنين نقدًا.</li>
        <li>مسحوبات صاحب المشروع 5000 جنيه نقدًا.</li>
        <li>سداد إيجار المكان 4000 جنيه نقدًا.</li>
        <li>تحصيل 15000 جنيه من العملاء.</li>
      </ol>
      <p>وبضاعة آخر المدة 25000 جنيه.</p>
      <p><strong>المطلوب:</strong> 1) قيود اليومية. 2) أرصدة الحسابات وميزان المراجعة. 3) حساب المتاجرة والأرباح والخسائر. 4) الميزانية العمومية.</p>
    </div>

    <details class="fc-ans">
      <summary>اعرض حل المحاكاة</summary>
      <div class="fc-ans-body">

        <div class="fc-step">
          <div class="fc-step-t">حل السؤال الأول</div>
          <ol>
            <li><span class="fc-term">قائمة الدخل</span> (حساب الأرباح والخسائر).</li>
            <li><span class="fc-term">دفتر اليومية</span>.</li>
            <li><span class="fc-term">الإهلاك</span>.</li>
            <li><span class="fc-term">مبدأ الحيطة والحذر</span>.</li>
            <li><span class="fc-term">المصروفات المستحقة</span>.</li>
            <li><span class="fc-term">الرصيد</span>.</li>
          </ol>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">حل السؤال الثاني · القيود</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>#</th><th>القيد</th><th>مدين</th><th>دائن</th></tr>
              <tr><td>1</td><td>من ح / المشتريات — إلى ح / الدائنون</td><td class="num">20000</td><td class="num">20000</td></tr>
              <tr><td>2</td><td>من ح / الخزينة وح / العملاء — إلى ح / المبيعات</td><td class="num">30000<br>10000</td><td class="num">40000</td></tr>
              <tr><td>3</td><td>من ح / الدائنون — إلى ح / الخزينة</td><td class="num">25000</td><td class="num">25000</td></tr>
              <tr><td>4</td><td>من ح / المسحوبات — إلى ح / الخزينة</td><td class="num">5000</td><td class="num">5000</td></tr>
              <tr><td>5</td><td>من ح / الإيجار — إلى ح / الخزينة</td><td class="num">4000</td><td class="num">4000</td></tr>
              <tr><td>6</td><td>من ح / الخزينة — إلى ح / العملاء</td><td class="num">15000</td><td class="num">15000</td></tr>
            </table>
          </div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">حل السؤال الثاني · الأرصدة وميزان المراجعة</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>الحساب</th><th>مدين</th><th>دائن</th></tr>
              <tr><td>الخزينة (15000 + 30000 − 25000 − 5000 − 4000 + 15000)</td><td class="num">26000</td><td class="num">—</td></tr>
              <tr><td>المباني</td><td class="num">150000</td><td class="num">—</td></tr>
              <tr><td>الأثاث</td><td class="num">40000</td><td class="num">—</td></tr>
              <tr><td>بضاعة أول المدة</td><td class="num">30000</td><td class="num">—</td></tr>
              <tr><td>المشتريات</td><td class="num">20000</td><td class="num">—</td></tr>
              <tr><td>العملاء (25000 + 10000 − 15000)</td><td class="num">20000</td><td class="num">—</td></tr>
              <tr><td>المسحوبات</td><td class="num">5000</td><td class="num">—</td></tr>
              <tr><td>الإيجار</td><td class="num">4000</td><td class="num">—</td></tr>
              <tr><td>الدائنون (50000 + 20000 − 25000)</td><td class="num">—</td><td class="num">45000</td></tr>
              <tr><td>قرض البنك</td><td class="num">—</td><td class="num">30000</td></tr>
              <tr><td>رأس المال</td><td class="num">—</td><td class="num">180000</td></tr>
              <tr><td>المبيعات</td><td class="num">—</td><td class="num">40000</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">295000</td><td class="num">295000</td></tr>
            </table>
          </div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">حل السؤال الثاني · المتاجرة والأرباح والخسائر</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>المتاجرة</th><th>جنيه</th></tr>
              <tr><td>المبيعات</td><td class="num">40000</td></tr>
              <tr><td>يُطرح: تكلفة المبيعات (30000 + 20000 − 25000)</td><td class="num">(25000)</td></tr>
              <tr class="tot"><td>مجمل الربح</td><td class="num">15000</td></tr>
              <tr><td>يُطرح: الإيجار</td><td class="num">(4000)</td></tr>
              <tr class="tot"><td>صافي الربح</td><td class="num">11000</td></tr>
            </table>
          </div>
          <div class="fc-note">رأس المال النهائي = 180000 − 5000 + 11000 = <strong>186000</strong>.</div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">حل السؤال الثاني · الميزانية العمومية</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th colspan="2">الأصول</th><th colspan="2">الخصوم</th></tr>
              <tr><td>مباني</td><td class="num">150000</td><td>دائنون</td><td class="num">45000</td></tr>
              <tr><td>أثاث</td><td class="num">40000</td><td>قرض البنك</td><td class="num">30000</td></tr>
              <tr><td>بضاعة آخر المدة</td><td class="num">25000</td><td>رأس المال</td><td class="num">186000</td></tr>
              <tr><td>عملاء</td><td class="num">20000</td><td>—</td><td class="num">—</td></tr>
              <tr><td>نقدية بالخزينة</td><td class="num">26000</td><td>—</td><td class="num">—</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">261000</td><td>الإجمالي</td><td class="num">261000</td></tr>
            </table>
          </div>
        </div>

      </div>
    </details>
  </div>
</section>

<section class="fc-sec" id="fc-mistakes">
  <h2><span class="fc-ico">8</span> أخطاء بتضيع درجات</h2>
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

  function mount(f){
    var d;
    try { d = f.contentDocument; } catch(e) { return; }
    if (!d || !d.documentElement || !d.body) return;
    if (d.documentElement.dataset.samsFinacc1 === '1') return;
    if (!d.getElementById('fcWrap')) {
      var pill = d.getElementById('samsSubjPill');
      var kids = Array.prototype.slice.call(d.body.children);
      for (var i = 0; i < kids.length; i++) { if (kids[i] !== pill) kids[i].remove(); }
      if (pill) pill.insertAdjacentHTML('beforebegin', BODY);
      else d.body.insertAdjacentHTML('afterbegin', BODY);
    }
    d.documentElement.dataset.samsFinacc1 = '1';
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
