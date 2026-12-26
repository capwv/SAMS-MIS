/* المحاسبة المالية ١ — صفحة المذاكرة بشكل ورقة الميد
   يشتغل مع صفحة SAMS-MIS: يستبدل محتوى مادة finacc1 داخل الـiframe،
   ويظبط وصف كارت المادة. مفيش أي تغيير في باقي الموقع. */
(function(){
  var DESC = 'المنهج كامل على فصول الكتاب السبعة بقواعد مختصرة، ومسألتان محلولتان بخطوات الحل كاملة على شكل ورقة الميد: قيود اليومية والترحيل وميزان المراجعة والمتاجرة والأرباح والخسائر والمركز المالي، وبنك ٤٣ مصطلحًا بشكل السؤال الأول، ومحاكاة امتحان بنفس الشكل بأرقام جديدة.';
  var TAGS = ['قواعد مختصرة','مسألتان محلولتان','٤٣ مصطلح','محاكاة بشكل الميد'];
  var BODY = `<style>
/* ===== المحاسبة المالية ١ — صفحة المذاكرة (تتبع الثيمات الثلاثة) ===== */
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
  <div class="fc-kicker">محاسبة مالية (١) · الفرقة الأولى · د/ عبد الله</div>
  <h1>المحاسبة المالية ١ — مذاكرة على شكل الامتحان</h1>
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
  <a href="#fc-p1">مسألة ١ محلولة</a>
  <a href="#fc-p2">مسألة ٢ محلولة</a>
  <a href="#fc-terms">بنك المصطلحات</a>
  <a href="#fc-mock">محاكاة امتحان</a>
  <a href="#fc-mistakes">أخطاء بتضيع درجات</a>
</nav>

<section class="fc-sec" id="fc-shape">
  <h2><span class="fc-ico">١</span> شكل الورقة اللي جاية</h2>
  <p class="fc-lead">ده اللي شفناه في ورقة الميد بالحرف، والفاينل بنفس الشكل — الأسئلة مختلفة والمنهج كله.</p>

  <div class="fc-card">
    <div class="fc-paper">
      <div class="fc-ph">
        <span>وزارة التعليم العالي · أكاديمية السادات للعلوم الإدارية</span>
        <span>كلية العلوم الإدارية — فرع أسيوط</span>
      </div>
      <div class="fc-ph">
        <span>المادة: محاسبة مالية (١) — الفرقة الأولى</span>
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
        <tr><td class="tl">السؤال الأول</td><td class="num">١٠ دقايق</td><td>اكتب المصطلح بأسمه العلمي كامل، ومتشرحش — المطلوب اسم المصطلح.</td></tr>
        <tr><td class="tl">تحليل العمليات</td><td class="num">١٠ دقايق</td><td>جانب كل عملية: الحساب المدين والحساب الدائن والمبلغ. متكتبش القيود بخط حلو دلوقتي.</td></tr>
        <tr><td class="tl">قيود اليومية</td><td class="num">١٥ دقيقة</td><td>قيد لكل عملية، شرح مختصر، والطرف المدين الأول.</td></tr>
        <tr><td class="tl">ميزان المراجعة</td><td class="num">١٠ دقايق</td><td>أرصدة الحسابات من القيود مباشرة، وتتأكد إن المجموعين متساويين.</td></tr>
        <tr><td class="tl">المتاجرة والأرباح والخسائر</td><td class="num">١٠ دقايق</td><td>بضاعة أول المدة + المشتريات − بضاعة آخر المدة = تكلفة المبيعات.</td></tr>
        <tr><td class="tl">المركز المالي</td><td class="num">٥ دقايق</td><td>الأصول في جانب والخصوم + رأس المال النهائي في الجانب التاني، والمجموع لازم يتساوى.</td></tr>
      </table>
    </div>
    <div class="fc-note">لو الوقت ضاق: سيب القيود مكتوبة كاملة وميزان المراجعة، وباقي القوائم اكتب فيها الأرقام اللي عندك — الدرجات بتتوزع على الخطوات مش على آخر سطر.</div>
  </div>
</section>
<section class="fc-sec" id="fc-map">
  <h2><span class="fc-ico">٢</span> المنهج في سطور — سبعة فصول</h2>
  <p class="fc-lead">مش ملخص طويل: كل فصل وقواعده اللي بتستخدمها في المسألة أو في تعريف المصطلح. التفاصيل كلها في المسائل اللي تحت.</p>

  <div class="fc-grid two">
    <div class="fc-card">
      <h3>١ · ماهية المحاسبة <span class="fc-badge">مصدر سؤال المصطلحات</span></h3>
      <ul>
        <li>المحاسبة: تحديد وقياس وتسجيل وتبويب وتلخيص العمليات بوحدة نقدية، ثم تفسير النتائج وإيصالها لمن يستخدمها في اتخاذ القرار.</li>
        <li>فروعها: مالية، تكاليف، إدارية، مراجعة، حكومية، اجتماعية وبيئية.</li>
        <li>مفاهيم: الوحدة المحاسبية، الأصول، الخصوم، الربح أو الخسارة.</li>
        <li>فروض: الشخصية المعنوية، الاستمرارية، القياس النقدي، الإيجابية (الموضوعية).</li>
        <li>مبادئ: تحقق الإيراد، التكلفة الفعلية، مقابلة الإيرادات بالمصروفات، الحيطة والحذر، الثبات، الإفصاح، الأهمية النسبية.</li>
      </ul>
    </div>

    <div class="fc-card">
      <h3>٢ · النظام المحاسبي</h3>
      <ul>
        <li>نظام لتسجيل العمليات وتصنيفها وترتيبها في مجموعات متجانسة وفق فروض ومبادئ محددة، للوصول إلى قياس نتيجة النشاط والمركز المالي.</li>
        <li>عناصره: المستندات، الدفاتر (اليومية والأستاذ)، الحسابات، القوائم المالية، والتقارير.</li>
        <li>مبدأ كتابة البيانات مرة واحدة، وتصميم مستندات وأساليب ترقيم تمنع التكرار.</li>
      </ul>
    </div>

    <div class="fc-card">
      <h3>٣ · القوائم المالية</h3>
      <ul>
        <li>قائمة المركز المالي (الميزانية): صورة لحظية في تاريخ معين، شكل الحساب أو شكل التقرير، وأساسها <strong>الأصول = الخصوم + رأس المال</strong>.</li>
        <li>قائمة الدخل: الإيرادات − المصروفات = صافي الربح، على أساس <strong>الاستحقاق</strong> مش التحصيل.</li>
        <li>حساب جاري صاحب المنشأة: يجمع المسحوبات وأي أموال دفعها صاحب المشروع من جيبه.</li>
        <li>العلاقة: صافي الربح يزيد رأس المال، والمسحوبات تنقصه، ورأس المال النهائي هو اللي يظهر في الميزانية.</li>
      </ul>
    </div>

    <div class="fc-card">
      <h3>٤ · نظرية القيد المزدوج</h3>
      <ul>
        <li>كل عملية طرفان متساويان: مدين ودائن. من هنا التوازن المستمر.</li>
        <li>تفسيراتها: نظرية تشخيص الحسابات (الآخذ والعاطي)، نظرية العمليات (منه وله)، نظرية الميزانية (المراكز المالية).</li>
        <li>قاعدتها العملية: الحساب اللي بيستلم القيمة يبقى مدين، واللي بيديها يبقى دائن.</li>
      </ul>
    </div>

    <div class="fc-card">
      <h3>٥ · قيد العمليات في دفتر اليومية <span class="fc-badge">أكبر فصل</span></h3>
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
      <h3>٦ · دفتر الأستاذ</h3>
      <ul>
        <li>الترحيل: نقل أطراف القيد إلى الحسابات المختصة (مدين لجانب مدين، ودائن لجانب دائن).</li>
        <li>الترصيد: الفرق بين الجانبين، ويُكتب في الجانب الأقل ويُطلق عليه «الرصيد».</li>
        <li>أنواع الحسابات: حقيقية (أصول)، شخصية (دائنون ومدينون)، اسمية (مصروفات وإيرادات).</li>
        <li>إقفال الدفاتر: إقفال الاسمية في المتاجرة والأرباح والخسائر، ثم ترحيل النتيجة لحساب رأس المال.</li>
      </ul>
    </div>

    <div class="fc-card">
      <h3>٧ · ميزان المراجعة</h3>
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
  <h2><span class="fc-ico">٣</span> قاعدة المدين والدائن</h2>
  <p class="fc-lead">القاعدة دي هي ٨٠٪ من المسألة. لو غلطت فيها، كل القيود بتطلع غلط.</p>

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
  <h2><span class="fc-ico">٤</span> مسألة ١ محلولة — بنفس شكل سؤال الميد</h2>
  <p class="fc-lead">ميزانية في تاريخ، وبعدها عمليات. جرّب تحلها بنفسك الأول، وبعدين افتح الحل خطوة خطوة.</p>

  <div class="fc-card">
    <h3>نص المسألة</h3>
    <p>في ١ / ١٠ / ٢٠٢٦ كانت بيانات الميزانية العمومية لأحد المشروعات التجارية كالآتي:</p>
    <div class="fc-grid two" style="margin-top:.6rem">
      <div class="fc-scroll">
        <table class="fc-table">
          <tr><th colspan="2">الأصول</th></tr>
          <tr><td>مباني</td><td class="num">٢٠٠٠٠٠</td></tr>
          <tr><td>أثاث</td><td class="num">٦٠٠٠٠</td></tr>
          <tr><td>بضاعة</td><td class="num">٥٠٠٠٠</td></tr>
          <tr><td>عملاء</td><td class="num">٣٠٠٠٠</td></tr>
          <tr><td>نقدية بالخزينة</td><td class="num">٤٠٠٠٠</td></tr>
          <tr class="tot"><td>الإجمالي</td><td class="num">٣٨٠٠٠٠</td></tr>
        </table>
      </div>
      <div class="fc-scroll">
        <table class="fc-table">
          <tr><th colspan="2">الخصوم</th></tr>
          <tr><td>رأس المال</td><td class="num">٢٥٠٠٠٠</td></tr>
          <tr><td>قرض البنك</td><td class="num">٨٠٠٠٠</td></tr>
          <tr><td>دائنون</td><td class="num">٥٠٠٠٠</td></tr>
          <tr class="tot"><td>الإجمالي</td><td class="num">٣٨٠٠٠٠</td></tr>
        </table>
      </div>
    </div>

    <h4>وقد نفذت المنشأة العمليات الآتية خلال الشهر:</h4>
    <ol>
      <li>سداد ٤٠٠٠٠ جنيه إلى الدائنين، منها ١٥٠٠٠ من خزينة المشروع والباقي من أموال صاحب المشروع الخاصة.</li>
      <li>شراء بضاعة على الحساب بمبلغ ٣٠٠٠٠ جنيه.</li>
      <li>بيع بضاعة بمبلغ ٣٥٠٠٠ جنيه، تحصيل ٢٥٠٠٠ نقدًا والباقي على الحساب.</li>
      <li>سداد إيجار المكان ٦٠٠٠ جنيه نقدًا.</li>
      <li>شراء أثاث جديد بمبلغ ٢٠٠٠٠ جنيه نقدًا.</li>
      <li>مسحوبات صاحب المشروع ١٠٠٠٠ جنيه نقدًا.</li>
      <li>تحصيل ٢٠٠٠٠ جنيه من العملاء.</li>
      <li>سداد ١٠٠٠٠ جنيه من قرض البنك نقدًا.</li>
    </ol>
    <p style="margin-top:.6rem">وبضاعة آخر المدة ٦٠٠٠٠ جنيه.</p>
    <p><strong>المطلوب:</strong> ١) قيود اليومية. ٢) الترحيل والترصيد في دفتر الأستاذ. ٣) ميزان المراجعة. ٤) حساب المتاجرة والأرباح والخسائر. ٥) الميزانية العمومية في ٣١ / ١٠ / ٢٠٢٦.</p>

    <details class="fc-ans">
      <summary>اعرض الحل كامل — خطوة بخطوة</summary>
      <div class="fc-ans-body">

        <div class="fc-step">
          <div class="fc-step-t">الخطوة ١ · تحليل العمليات قبل القيد</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>#</th><th>الطرف المدين</th><th>الطرف الدائن</th><th>ليه؟</th></tr>
              <tr><td>١</td><td>دائنون ٤٠٠٠٠</td><td>خزينة ١٥٠٠٠ + رأس المال ٢٥٠٠٠</td><td>الدائن قلّ فبقى مدين. اللي اتدفع من الخزينة قلّها، واللي دفعه صاحب المشروع من جيبه يعتبر زيادة في رأس ماله.</td></tr>
              <tr><td>٢</td><td>مشتريات ٣٠٠٠٠</td><td>دائنون ٣٠٠٠٠</td><td>البضاعة زادت (مصروف/أصل) والدائن زاد.</td></tr>
              <tr><td>٣</td><td>خزينة ٢٥٠٠٠ + عملاء ١٠٠٠٠</td><td>مبيعات ٣٥٠٠٠</td><td>الإيراد كامل ٣٥٠٠٠، واللي اتحصّل نقدًا في الخزينة والباقي مديونية على العملاء.</td></tr>
              <tr><td>٤</td><td>إيجار ٦٠٠٠</td><td>خزينة ٦٠٠٠</td><td>مصروف زاد فبقى مدين، والخزينة قلت.</td></tr>
              <tr><td>٥</td><td>أثاث ٢٠٠٠٠</td><td>خزينة ٢٠٠٠٠</td><td>أصل زاد وأصل قل — المعادلة متأثرتش.</td></tr>
              <tr><td>٦</td><td>مسحوبات ١٠٠٠٠</td><td>خزينة ١٠٠٠٠</td><td>المسحوبات بتقلل رأس المال، وبتتسجل في حساب خاص.</td></tr>
              <tr><td>٧</td><td>خزينة ٢٠٠٠٠</td><td>عملاء ٢٠٠٠٠</td><td>العملاء سددوا، فالمديونية قلت.</td></tr>
              <tr><td>٨</td><td>قرض البنك ١٠٠٠٠</td><td>خزينة ١٠٠٠٠</td><td>الالتزام قلّ فبقى مدين.</td></tr>
            </table>
          </div>
          <div class="fc-note">أهم عملية في الورقة هي رقم ١. أي مبلغ بيدفعه صاحب المشروع من أمواله الخاصة لصالح المشروع <strong>مش مسحوبات</strong> — ده زيادة في رأس المال، لأن الذمة منفصلة (فرض الشخصية المعنوية).</div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">الخطوة ٢ · قيود اليومية</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>#</th><th>البيان</th><th>مدين</th><th>دائن</th></tr>
              <tr><td>١</td><td>من ح / الدائنون<br>إلى ح / الخزينة وح / رأس المال<br><span class="fc-badge">سداد دائنين، جزء من أموال صاحب المشروع</span></td><td class="num">٤٠٠٠٠</td><td class="num">١٥٠٠٠<br>٢٥٠٠٠</td></tr>
              <tr><td>٢</td><td>من ح / المشتريات — إلى ح / الدائنون</td><td class="num">٣٠٠٠٠</td><td class="num">٣٠٠٠٠</td></tr>
              <tr><td>٣</td><td>من ح / الخزينة وح / العملاء — إلى ح / المبيعات</td><td class="num">٢٥٠٠٠<br>١٠٠٠٠</td><td class="num">٣٥٠٠٠</td></tr>
              <tr><td>٤</td><td>من ح / الإيجار — إلى ح / الخزينة</td><td class="num">٦٠٠٠</td><td class="num">٦٠٠٠</td></tr>
              <tr><td>٥</td><td>من ح / الأثاث — إلى ح / الخزينة</td><td class="num">٢٠٠٠٠</td><td class="num">٢٠٠٠٠</td></tr>
              <tr><td>٦</td><td>من ح / المسحوبات — إلى ح / الخزينة</td><td class="num">١٠٠٠٠</td><td class="num">١٠٠٠٠</td></tr>
              <tr><td>٧</td><td>من ح / الخزينة — إلى ح / العملاء</td><td class="num">٢٠٠٠٠</td><td class="num">٢٠٠٠٠</td></tr>
              <tr><td>٨</td><td>من ح / قرض البنك — إلى ح / الخزينة</td><td class="num">١٠٠٠٠</td><td class="num">١٠٠٠٠</td></tr>
            </table>
          </div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">الخطوة ٣ · الترحيل والترصيد — أرصدة الحسابات</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>الحساب</th><th>مدين</th><th>دائن</th><th>الرصيد</th><th>النوع</th></tr>
              <tr><td class="tl">الخزينة</td><td class="num">٤٠٠٠٠ + ٢٥٠٠٠ + ٢٠٠٠٠ = ٨٥٠٠٠</td><td class="num">١٥٠٠٠ + ٦٠٠٠ + ٢٠٠٠٠ + ١٠٠٠٠ + ١٠٠٠٠ = ٦١٠٠٠</td><td class="num">٢٤٠٠٠</td><td>مدين</td></tr>
              <tr><td class="tl">المباني</td><td class="num">٢٠٠٠٠٠</td><td class="num">—</td><td class="num">٢٠٠٠٠٠</td><td>مدين</td></tr>
              <tr><td class="tl">الأثاث</td><td class="num">٦٠٠٠٠ + ٢٠٠٠٠ = ٨٠٠٠٠</td><td class="num">—</td><td class="num">٨٠٠٠٠</td><td>مدين</td></tr>
              <tr><td class="tl">بضاعة أول المدة</td><td class="num">٥٠٠٠٠</td><td class="num">—</td><td class="num">٥٠٠٠٠</td><td>مدين</td></tr>
              <tr><td class="tl">المشتريات</td><td class="num">٣٠٠٠٠</td><td class="num">—</td><td class="num">٣٠٠٠٠</td><td>مدين</td></tr>
              <tr><td class="tl">العملاء</td><td class="num">٣٠٠٠٠ + ١٠٠٠٠ = ٤٠٠٠٠</td><td class="num">٢٠٠٠٠</td><td class="num">٢٠٠٠٠</td><td>مدين</td></tr>
              <tr><td class="tl">المسحوبات</td><td class="num">١٠٠٠٠</td><td class="num">—</td><td class="num">١٠٠٠٠</td><td>مدين</td></tr>
              <tr><td class="tl">الإيجار</td><td class="num">٦٠٠٠</td><td class="num">—</td><td class="num">٦٠٠٠</td><td>مدين</td></tr>
              <tr><td class="tl">الدائنون</td><td class="num">٤٠٠٠٠</td><td class="num">٥٠٠٠٠ + ٣٠٠٠٠ = ٨٠٠٠٠</td><td class="num">٤٠٠٠٠</td><td>دائن</td></tr>
              <tr><td class="tl">قرض البنك</td><td class="num">١٠٠٠٠</td><td class="num">٨٠٠٠٠</td><td class="num">٧٠٠٠٠</td><td>دائن</td></tr>
              <tr><td class="tl">رأس المال</td><td class="num">—</td><td class="num">٢٥٠٠٠٠ + ٢٥٠٠٠ = ٢٧٥٠٠٠</td><td class="num">٢٧٥٠٠٠</td><td>دائن</td></tr>
              <tr><td class="tl">المبيعات</td><td class="num">—</td><td class="num">٣٥٠٠٠</td><td class="num">٣٥٠٠٠</td><td>دائن</td></tr>
            </table>
          </div>
          <div class="fc-note">لاحظ الخزينة: ٨٥٠٠٠ − ٦١٠٠٠ = ٢٤٠٠٠. لو طلع الرقم ده عندك، يبقى كل القيود اللي قبله سليمة تقريبًا.</div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">الخطوة ٤ · ميزان المراجعة في ٣١ / ١٠ / ٢٠٢٦</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>الحساب</th><th>مدين</th><th>دائن</th></tr>
              <tr><td>الخزينة</td><td class="num">٢٤٠٠٠</td><td class="num">—</td></tr>
              <tr><td>المباني</td><td class="num">٢٠٠٠٠٠</td><td class="num">—</td></tr>
              <tr><td>الأثاث</td><td class="num">٨٠٠٠٠</td><td class="num">—</td></tr>
              <tr><td>بضاعة أول المدة</td><td class="num">٥٠٠٠٠</td><td class="num">—</td></tr>
              <tr><td>المشتريات</td><td class="num">٣٠٠٠٠</td><td class="num">—</td></tr>
              <tr><td>العملاء</td><td class="num">٢٠٠٠٠</td><td class="num">—</td></tr>
              <tr><td>المسحوبات</td><td class="num">١٠٠٠٠</td><td class="num">—</td></tr>
              <tr><td>الإيجار</td><td class="num">٦٠٠٠</td><td class="num">—</td></tr>
              <tr><td>الدائنون</td><td class="num">—</td><td class="num">٤٠٠٠٠</td></tr>
              <tr><td>قرض البنك</td><td class="num">—</td><td class="num">٧٠٠٠٠</td></tr>
              <tr><td>رأس المال</td><td class="num">—</td><td class="num">٢٧٥٠٠٠</td></tr>
              <tr><td>المبيعات</td><td class="num">—</td><td class="num">٣٥٠٠٠</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">٤٢٠٠٠٠</td><td class="num">٤٢٠٠٠٠</td></tr>
            </table>
          </div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">الخطوة ٥ · حساب المتاجرة والأرباح والخسائر</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th colspan="4">حساب المتاجرة</th></tr>
              <tr><td>بضاعة أول المدة</td><td class="num">٥٠٠٠٠</td><td>المبيعات</td><td class="num">٣٥٠٠٠</td></tr>
              <tr><td>المشتريات</td><td class="num">٣٠٠٠٠</td><td>بضاعة آخر المدة</td><td class="num">٦٠٠٠٠</td></tr>
              <tr><td>مجمل الربح (لحساب الأرباح والخسائر)</td><td class="num">١٥٠٠٠</td><td>—</td><td class="num">—</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">٩٥٠٠٠</td><td>الإجمالي</td><td class="num">٩٥٠٠٠</td></tr>
            </table>
          </div>
          <div class="fc-note">تكلفة المبيعات = ٥٠٠٠٠ + ٣٠٠٠٠ − ٦٠٠٠٠ = ٢٠٠٠٠، ومجمل الربح = ٣٥٠٠٠ − ٢٠٠٠٠ = ١٥٠٠٠.</div>
          <div class="fc-scroll" style="margin-top:.5rem">
            <table class="fc-table">
              <tr><th colspan="4">حساب الأرباح والخسائر</th></tr>
              <tr><td>الإيجار</td><td class="num">٦٠٠٠</td><td>مجمل الربح</td><td class="num">١٥٠٠٠</td></tr>
              <tr><td>صافي الربح (لحساب رأس المال)</td><td class="num">٩٠٠٠</td><td>—</td><td class="num">—</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">١٥٠٠٠</td><td>الإجمالي</td><td class="num">١٥٠٠٠</td></tr>
            </table>
          </div>
          <div class="fc-note">رأس المال النهائي = ٢٧٥٠٠٠ − مسحوبات ١٠٠٠٠ + صافي الربح ٩٠٠٠ = <strong>٢٧٤٠٠٠</strong>.</div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">الخطوة ٦ · الميزانية العمومية في ٣١ / ١٠ / ٢٠٢٦</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th colspan="2">الأصول</th><th colspan="2">الخصوم</th></tr>
              <tr><td>مباني</td><td class="num">٢٠٠٠٠٠</td><td>دائنون</td><td class="num">٤٠٠٠٠</td></tr>
              <tr><td>أثاث</td><td class="num">٨٠٠٠٠</td><td>قرض البنك</td><td class="num">٧٠٠٠٠</td></tr>
              <tr><td>بضاعة آخر المدة</td><td class="num">٦٠٠٠٠</td><td>رأس المال (٢٧٥٠٠٠ − ١٠٠٠٠ + ٩٠٠٠)</td><td class="num">٢٧٤٠٠٠</td></tr>
              <tr><td>عملاء</td><td class="num">٢٠٠٠٠</td><td>—</td><td class="num">—</td></tr>
              <tr><td>نقدية بالخزينة</td><td class="num">٢٤٠٠٠</td><td>—</td><td class="num">—</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">٣٨٤٠٠٠</td><td>الإجمالي</td><td class="num">٣٨٤٠٠٠</td></tr>
            </table>
          </div>
          <div class="fc-note">الرقم ٢٧٤٠٠٠ مش جاي من فراغ: رأس مال أول المدة + أي مبالغ دفعها صاحب المشروع − المسحوبات + صافي الربح. وده اللي بيخلي الجانبين يتساووا.</div>
        </div>

      </div>
    </details>
  </div>
</section>
<section class="fc-sec" id="fc-p2">
  <h2><span class="fc-ico">٥</span> مسألة ٢ محلولة — أرصدة وقوائم</h2>
  <p class="fc-lead">النوع التاني من المسائل اللي بتيجي في الورقة: أرصدة مدينة ودائنة، والمطلوب رأس المال والقوائم. الفرق إن مفيش هنا قيود — بتروح على القوائم مباشرة.</p>

  <div class="fc-card">
    <h3>نص المسألة</h3>
    <p>ظهرت الأرصدة الآتية في دفاتر أحد المشروعات التجارية في ٣١ / ١٢ / ٢٠٢٦:</p>
    <div class="fc-grid two" style="margin-top:.6rem">
      <div class="fc-scroll">
        <table class="fc-table">
          <tr><th>الأرصدة المدينة</th><th>جنيه</th></tr>
          <tr><td>بضاعة أول المدة</td><td class="num">٢٤٠٠٠</td></tr>
          <tr><td>مشتريات</td><td class="num">٩٦٠٠٠</td></tr>
          <tr><td>مردودات مبيعات</td><td class="num">٤٠٠٠</td></tr>
          <tr><td>مسحوبات</td><td class="num">١٢٠٠٠</td></tr>
          <tr><td>أجور</td><td class="num">١٨٠٠٠</td></tr>
          <tr><td>إيجار</td><td class="num">٩٠٠٠</td></tr>
          <tr><td>مصروفات عمومية</td><td class="num">٧٠٠٠</td></tr>
          <tr><td>عملاء</td><td class="num">٣٤٠٠٠</td></tr>
          <tr><td>أثاث</td><td class="num">٥٠٠٠٠</td></tr>
          <tr><td>نقدية بالخزينة</td><td class="num">١٦٠٠٠</td></tr>
          <tr><td>أوراق قبض</td><td class="num">١٠٠٠٠</td></tr>
          <tr><td>خصم مسموح به</td><td class="num">٣٠٠٠</td></tr>
          <tr class="tot"><td>الإجمالي</td><td class="num">٢٨٣٠٠٠</td></tr>
        </table>
      </div>
      <div class="fc-scroll">
        <table class="fc-table">
          <tr><th>الأرصدة الدائنة</th><th>جنيه</th></tr>
          <tr><td>مبيعات</td><td class="num">١٥٠٠٠٠</td></tr>
          <tr><td>مردودات مشتريات</td><td class="num">٥٠٠٠</td></tr>
          <tr><td>دائنون</td><td class="num">٢٦٠٠٠</td></tr>
          <tr><td>قرض</td><td class="num">٣٠٠٠٠</td></tr>
          <tr><td>خصم مكتسب</td><td class="num">٢٠٠٠</td></tr>
          <tr><td>رأس المال (؟)</td><td class="num">؟</td></tr>
          <tr class="tot"><td>الإجمالي</td><td class="num">٢٨٣٠٠٠</td></tr>
        </table>
      </div>
    </div>
    <p style="margin-top:.7rem"><strong>تسويات:</strong> ١) بضاعة آخر المدة ٣٠٠٠٠ جنيه. ٢) مصروفات مستحقة ٤٠٠٠ جنيه. ٣) إهلاك الأثاث ٥٠٠٠ جنيه.</p>
    <p><strong>المطلوب:</strong> ١) تحديد رأس المال. ٢) حساب المتاجرة. ٣) حساب الأرباح والخسائر. ٤) الميزانية العمومية.</p>

    <details class="fc-ans">
      <summary>اعرض الحل كامل — خطوة بخطوة</summary>
      <div class="fc-ans-body">

        <div class="fc-step">
          <div class="fc-step-t">الخطوة ١ · رأس المال = مجموع المدين − مجموع الدائن</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>البيان</th><th>جنيه</th></tr>
              <tr><td>مجموع الأرصدة المدينة</td><td class="num">٢٨٣٠٠٠</td></tr>
              <tr><td>يُطرح: مجموع الأرصدة الدائنة (مبيعات ١٥٠٠٠٠ + مردودات مشتريات ٥٠٠٠ + دائنون ٢٦٠٠٠ + قرض ٣٠٠٠٠ + خصم مكتسب ٢٠٠٠)</td><td class="num">٢١٣٠٠٠</td></tr>
              <tr class="tot"><td>رأس المال في ١ / ١ / ٢٠٢٦</td><td class="num">٧٠٠٠٠</td></tr>
            </table>
          </div>
          <div class="fc-note">ده ميزان مراجعة ناقص رأس المال. الفرق بين الجانبين هو رأس المال، وبعد ما تحطه الجانبين يتساووا — ده تأكيدك إن الحساب صح.</div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">الخطوة ٢ · حساب المتاجرة</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>مدين</th><th>جنيه</th><th>دائن</th><th>جنيه</th></tr>
              <tr><td>بضاعة أول المدة</td><td class="num">٢٤٠٠٠</td><td>المبيعات</td><td class="num">١٥٠٠٠٠</td></tr>
              <tr><td>المشتريات</td><td class="num">٩٦٠٠٠</td><td>يُطرح: مردودات المبيعات</td><td class="num">(٤٠٠٠)</td></tr>
              <tr><td>يُطرح: مردودات المشتريات</td><td class="num">(٥٠٠٠)</td><td>بضاعة آخر المدة</td><td class="num">٣٠٠٠٠</td></tr>
              <tr><td>مجمل الربح (لحساب الأرباح والخسائر)</td><td class="num">٦١٠٠٠</td><td>—</td><td class="num">—</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">١٧٦٠٠٠</td><td>الإجمالي</td><td class="num">١٧٦٠٠٠</td></tr>
            </table>
          </div>
          <div class="fc-note">صافي المبيعات = ١٥٠٠٠٠ − ٤٠٠٠ = ١٤٦٠٠٠ · صافي المشتريات = ٩٦٠٠٠ − ٥٠٠٠ = ٩١٠٠٠ · تكلفة المبيعات = ٢٤٠٠٠ + ٩١٠٠٠ − ٣٠٠٠٠ = ٨٥٠٠٠ · مجمل الربح = ١٤٦٠٠٠ − ٨٥٠٠٠ = <strong>٦١٠٠٠</strong>.</div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">الخطوة ٣ · حساب الأرباح والخسائر</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>مدين (مصروفات)</th><th>جنيه</th><th>دائن (إيرادات)</th><th>جنيه</th></tr>
              <tr><td>أجور</td><td class="num">١٨٠٠٠</td><td>مجمل الربح</td><td class="num">٦١٠٠٠</td></tr>
              <tr><td>إيجار</td><td class="num">٩٠٠٠</td><td>خصم مكتسب</td><td class="num">٢٠٠٠</td></tr>
              <tr><td>مصروفات عمومية</td><td class="num">٧٠٠٠</td><td>—</td><td class="num">—</td></tr>
              <tr><td>خصم مسموح به</td><td class="num">٣٠٠٠</td><td>—</td><td class="num">—</td></tr>
              <tr><td>مصروفات مستحقة (تسوية)</td><td class="num">٤٠٠٠</td><td>—</td><td class="num">—</td></tr>
              <tr><td>إهلاك الأثاث (تسوية)</td><td class="num">٥٠٠٠</td><td>—</td><td class="num">—</td></tr>
              <tr><td>صافي الربح</td><td class="num">١٧٠٠٠</td><td>—</td><td class="num">—</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">٦٣٠٠٠</td><td>الإجمالي</td><td class="num">٦٣٠٠٠</td></tr>
            </table>
          </div>
          <div class="fc-note">الخصم المسموح به مصروف، والخصم المكتسب إيراد. والمصروفات المستحقة والإهلاك بيتحطوا في الأرباح والخسائر حتى لو ماكانوش مدفوعين — قاعدة الاستحقاق.</div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">الخطوة ٤ · الميزانية العمومية في ٣١ / ١٢ / ٢٠٢٦</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th colspan="2">الأصول</th><th colspan="2">الخصوم</th></tr>
              <tr><td>أثاث (٥٠٠٠٠ − إهلاك ٥٠٠٠)</td><td class="num">٤٥٠٠٠</td><td>دائنون</td><td class="num">٢٦٠٠٠</td></tr>
              <tr><td>بضاعة آخر المدة</td><td class="num">٣٠٠٠٠</td><td>قرض</td><td class="num">٣٠٠٠٠</td></tr>
              <tr><td>عملاء</td><td class="num">٣٤٠٠٠</td><td>مصروفات مستحقة</td><td class="num">٤٠٠٠</td></tr>
              <tr><td>أوراق قبض</td><td class="num">١٠٠٠٠</td><td>رأس المال (٧٠٠٠٠ − ١٢٠٠٠ + ١٧٠٠٠)</td><td class="num">٧٥٠٠٠</td></tr>
              <tr><td>نقدية بالخزينة</td><td class="num">١٦٠٠٠</td><td>—</td><td class="num">—</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">١٣٥٠٠٠</td><td>الإجمالي</td><td class="num">١٣٥٠٠٠</td></tr>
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
  <h2><span class="fc-ico">٦</span> بنك المصطلحات — شكل السؤال الأول</h2>
  <p class="fc-lead">السؤال الأول في الورقة بيجيب ست عبارات ويطلب المصطلح العلمي. دي عبارات بنفس الأسلوب على المنهج كله: اقرأ العبارة، قول المصطلح في سرك، وبعدين افتح الإجابة.</p>

  <div class="fc-card">
    <h3>الفصل الأول · ماهية المحاسبة</h3>
    <details class="fc-ans"><summary>١) موارد اقتصادية مادية أو غير ملموسة تمتلكها المنشأة أو لها حقوق لدى الغير، ومن المتوقع أن تحقق منافع في المستقبل.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الأصول</span> — مادية زي المباني والبضاعة، وغير ملموسة زي الشهرة وبراءات الاختراع، وحقوق لدى الغير زي العملاء وأوراق القبض.</p></div></details>
    <details class="fc-ans"><summary>٢) أعباء تتحملها المنشأة مرتبطة بمزاولة النشاط في سبيل تحقيق الإيرادات، سواء دفعت قيمتها أو لم تدفع.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">المصروفات</span> — الجزء «سواء دفعت أو لم تدفع» هو اللي يفرقها عن مجرد المدفوعات النقدية.</p></div></details>
    <details class="fc-ans"><summary>٣) قيمة ما تقدمه المنشأة من سلع أو خدمات للغير مرتبطة بمزاولة النشاط، سواء حصلت قيمتها أو لم تحصل.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الإيرادات</span> — بيع بالأجل إيراد محقق حتى لو الفلوس ماوصلتش.</p></div></details>
    <details class="fc-ans"><summary>٤) فرض يشير إلى استقلال المنشأة عن أصحابها، بحيث يكون لها ذمة مالية منفصلة عن ذمة المالك.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">فرض الشخصية المعنوية</span>.</p></div></details>
    <details class="fc-ans"><summary>٥) مبدأ يقارن الإيرادات المحققة خلال السنة بالمصروفات التي تخص السنة، بغض النظر عن التحصيل أو السداد.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">مبدأ مقابلة الإيرادات بالمصروفات</span> (وعليه تقوم قاعدة الاستحقاق).</p></div></details>
    <details class="fc-ans"><summary>٦) قائمة أو تقرير يحتوي على كافة أصول المنشأة وخصومها في تاريخ معين.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الميزانية العمومية</span> — وتسمى قائمة المركز المالي.</p></div></details>
    <details class="fc-ans"><summary>٧) الفرض الذي يفترض استمرار المنشأة في مزاولة نشاطها في المستقبل المنظور دون نية للتصفية.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">فرض الاستمرارية</span>.</p></div></details>
    <details class="fc-ans"><summary>٨) المبدأ الذي يقضي بتسجيل الأصول والالتزامات على أساس القيمة المدفوعة فعلاً عند الاقتناء.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">مبدأ التكلفة الفعلية</span>.</p></div></details>
    <details class="fc-ans"><summary>٩) مبدأ يقضي بعرض كل المعلومات الجوهرية التي تؤثر في قرارات مستخدمي القوائم.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">مبدأ الإفصاح</span>.</p></div></details>
    <details class="fc-ans"><summary>١٠) مبدأ يقضي بتقدير الخسائر المحتملة والاحتياط لها، دون اعتبار الأرباح المحتملة.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">مبدأ الحيطة والحذر</span>.</p></div></details>
    <details class="fc-ans"><summary>١١) مبدأ يقضي باستخدام نفس الطرق والسياسات المحاسبية من فترة لأخرى.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">مبدأ الثبات</span>.</p></div></details>
    <details class="fc-ans"><summary>١٢) الفرض الذي يقتضي قياس كل العمليات بوحدة النقد.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">فرض القياس النقدي</span>.</p></div></details>
    <details class="fc-ans"><summary>١٣) المفهوم الذي يحدد المنشأة أو الجزء منها الذي تُمسك له الدفاتر وتُعد عنه التقارير.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">مفهوم الوحدة المحاسبية</span>.</p></div></details>
    <details class="fc-ans"><summary>١٤) الزيادة في حقوق أصحاب المنشأة الناتجة عن مزاولة النشاط.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الربح</span> — والنقص هو الخسارة.</p></div></details>
    <details class="fc-ans"><summary>١٥) فرع من فروع المحاسبة يهدف إلى قياس تكلفة الوحدة المنتجة والرقابة على عناصر التكاليف.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">محاسبة التكاليف</span>.</p></div></details>
    <details class="fc-ans"><summary>١٦) فرع يهدف إلى التأكد من أن القوائم المالية تعبر بصدق وعدالة عن الحالة المالية للمنشأة.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">المراجعة</span>.</p></div></details>
    <details class="fc-ans"><summary>١٧) محاسبة تحليلية توفر البيانات الكمية للإدارة للتخطيط والرقابة وتقييم الأداء واتخاذ القرار.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">المحاسبة الإدارية</span>.</p></div></details>
  </div>

  <div class="fc-card">
    <h3>الفصلان الثاني والثالث · النظام المحاسبي والقوائم المالية</h3>
    <details class="fc-ans"><summary>١٨) نظام لتسجيل وتصنيف وترتيب العمليات المالية في مجموعات متجانسة وفق فروض ومبادئ محددة.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">النظام المحاسبي</span>.</p></div></details>
    <details class="fc-ans"><summary>١٩) قائمة تبين نتيجة النشاط من ربح أو خسارة عن فترة مالية، بمقابلة إيرادات الفترة بمصروفاتها.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">قائمة الدخل</span> (حساب الأرباح والخسائر).</p></div></details>
    <details class="fc-ans"><summary>٢٠) القاعدة التي تقضي بمقابلة إيرادات الفترة بمصروفاتها بصرف النظر عن تاريخ التحصيل أو السداد.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">قاعدة الاستحقاق</span>.</p></div></details>
    <details class="fc-ans"><summary>٢١) الحساب الذي يجمع المسحوبات وأي مبالغ دفعها صاحب المشروع من أمواله الخاصة لصالح المشروع.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">حساب جاري صاحب المنشأة</span>.</p></div></details>
    <details class="fc-ans"><summary>٢٢) قائمة تبين مصادر الأموال واستخداماتها، والتغير في المركز المالي خلال الفترة.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">قائمة التغير في المركز المالي</span>.</p></div></details>
    <details class="fc-ans"><summary>٢٣) شكل للميزانية يوضع فيه الأصول في جانب والخصوم وحقوق الملكية في الجانب المقابل على هيئة حرف T.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">شكل الحساب</span> — أما الوقوف فوق بعضه فهو شكل التقرير.</p></div></details>
    <details class="fc-ans"><summary>٢٤) المعادلة التي تُبنى عليها الميزانية، وتعبّر عن العلاقة بين الأصول والخصوم وحقوق الملكية.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">معادلة الميزانية</span>: الأصول = الخصوم + رأس المال.</p></div></details>
  </div>

  <div class="fc-card">
    <h3>الفصل الرابع · نظرية القيد المزدوج</h3>
    <details class="fc-ans"><summary>٢٥) نظرية تفسر القيد المزدوج على أساس أن وراء كل حساب شخصًا يستلم ويعطي.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">نظرية تشخيص الحسابات</span> (الآخذ والعاطي).</p></div></details>
    <details class="fc-ans"><summary>٢٦) نظرية تفسر القيد المزدوج على أساس أن لكل عملية طرفًا منه وطرفًا له.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">نظرية العمليات</span> (منه وله).</p></div></details>
    <details class="fc-ans"><summary>٢٧) نظرية تفسر القيد المزدوج من خلال أثر العملية على بنود الميزانية والمراكز المالية.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">نظرية الميزانية</span> (المراكز المالية).</p></div></details>
    <details class="fc-ans"><summary>٢٨) الطرف الذي يستلم القيمة في العملية ويُكتب أولاً في القيد.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الطرف المدين</span> — والطرف الذي يخرج منه القيمة هو الدائن.</p></div></details>
  </div>

  <div class="fc-card">
    <h3>الفصل الخامس · قيد العمليات في دفتر اليومية</h3>
    <details class="fc-ans"><summary>٢٩) الدفتر الذي تُقيد فيه العمليات بترتيب حدوثها الزمني على هيئة قيود.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">دفتر اليومية</span>.</p></div></details>
    <details class="fc-ans"><summary>٣٠) الخصم الذي يُمنح لتشجيع العميل على الشراء بكميات كبيرة، ويُخصم من قيمة الفاتورة قبل القيد.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الخصم التجاري</span> — لا يُسجل حسابيًا، بيُسجل صافي الفاتورة.</p></div></details>
    <details class="fc-ans"><summary>٣١) الخصم الذي يُمنح مقابل سداد المدين لمستحقه في المدة المتفق عليها.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الخصم النقدي</span> — يُسجل في حساب الخصم المسموح به أو المكتسب.</p></div></details>
    <details class="fc-ans"><summary>٣٢) الأموال التي يسحبها صاحب المنشأة من المشروع لأغراضه الشخصية.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">المسحوبات</span> — تُقلل رأس المال وتظهر كحساب جاري مدين.</p></div></details>
    <details class="fc-ans"><summary>٣٣) ورقة تجارية يتعهد فيها الساحب بدفع مبلغ معين لأمر المستفيد في تاريخ الاستحقاق.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الكمبيالة</span> — والسند الإذني تعهد من المدين نفسه بالدفع، والشيك أمر بالدفع لبنك.</p></div></details>
    <details class="fc-ans"><summary>٣٤) النقص التدريجي في قيمة الأصل الثابت نتيجة الاستخدام والتقادم.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الإهلاك</span> — مصروف يُحمّل على الفترة ويُطرح من قيمة الأصل.</p></div></details>
    <details class="fc-ans"><summary>٣٥) مبالغ دفعتها المنشأة عن فترة لاحقة ولم تستهلك بعد.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">المصروفات المقدمة</span> — أصل في الميزانية، لا مصروف في الفترة.</p></div></details>
    <details class="fc-ans"><summary>٣٦) مبالغ تحملتها المنشأة عن الفترة ولم تُدفع بعد.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">المصروفات المستحقة</span> — خصم في الميزانية ومصروف في الأرباح والخسائر.</p></div></details>
    <details class="fc-ans"><summary>٣٧) تعهد مكتوب من المدين بدفع مبلغ معين في تاريخ محدد لأمر الدائن.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">السند الإذني</span> (الأوراق الدافعة من وجهة نظر المدين).</p></div></details>
  </div>

  <div class="fc-card">
    <h3>الفصلان السادس والسابع · الأستاذ وميزان المراجعة</h3>
    <details class="fc-ans"><summary>٣٨) الدفتر الذي تُرحّل إليه القيود في حساباتها المختصة، ويُعد الدفتر الرئيسي في النظام المحاسبي.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">دفتر الأستاذ</span>.</p></div></details>
    <details class="fc-ans"><summary>٣٩) عملية نقل أطراف القيود من اليومية إلى الحسابات المختصة.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الترحيل</span>.</p></div></details>
    <details class="fc-ans"><summary>٤٠) الفرق بين مجموع الجانب المدين ومجموع الجانب الدائن في الحساب.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">الرصيد</span> — ويُكتب في الجانب الأقل ويُسمى باسمه.</p></div></details>
    <details class="fc-ans"><summary>٤١) قائمة بأرصدة الحسابات المدينة والدائنة في تاريخ معين، للتحقق من توازن القيود والترحيل.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">ميزان المراجعة</span>.</p></div></details>
    <details class="fc-ans"><summary>٤٢) ميزان مراجعة يعتمد على مجموع الجانبين لا على الأرصدة.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">ميزان المراجعة بالمجاميع</span>.</p></div></details>
    <details class="fc-ans"><summary>٤٣) قيود تُجرى في نهاية الفترة لإقفال الحسابات الاسمية وتحديد نتيجة النشاط.</summary>
      <div class="fc-ans-body"><p><span class="fc-term">قيود الإقفال</span> (الحسابات الختامية).</p></div></details>
  </div>
</section>
<section class="fc-sec" id="fc-mock">
  <h2><span class="fc-ico">٧</span> محاكاة امتحان — بنفس شكل الورقة</h2>
  <p class="fc-lead">ورقة كاملة بنفس توزيع الميد: سؤال مصطلحات، وسؤال مسألة ميزانية وعمليات. حل الورقة في ساعة، وبعدين افتح الحل وصحح لنفسك.</p>

  <div class="fc-card">
    <div class="fc-paper">
      <div class="fc-ph">
        <span>محاسبة مالية (١) — الفرقة الأولى</span>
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

      <h4>السؤال الثاني: في ١ / ١ / ٢٠٢٧ كانت بيانات الميزانية العمومية لأحد المشروعات التجارية كالآتي:</h4>
      <div class="fc-grid two" style="margin-top:.4rem">
        <div class="fc-scroll">
          <table class="fc-table">
            <tr><th colspan="2">الأصول</th></tr>
            <tr><td>مباني</td><td class="num">١٥٠٠٠٠</td></tr>
            <tr><td>أثاث</td><td class="num">٤٠٠٠٠</td></tr>
            <tr><td>بضاعة</td><td class="num">٣٠٠٠٠</td></tr>
            <tr><td>عملاء</td><td class="num">٢٥٠٠٠</td></tr>
            <tr><td>نقدية بالخزينة</td><td class="num">١٥٠٠٠</td></tr>
            <tr class="tot"><td>الإجمالي</td><td class="num">٢٦٠٠٠٠</td></tr>
          </table>
        </div>
        <div class="fc-scroll">
          <table class="fc-table">
            <tr><th colspan="2">الخصوم</th></tr>
            <tr><td>رأس المال</td><td class="num">١٨٠٠٠٠</td></tr>
            <tr><td>دائنون</td><td class="num">٥٠٠٠٠</td></tr>
            <tr><td>قرض البنك</td><td class="num">٣٠٠٠٠</td></tr>
            <tr class="tot"><td>الإجمالي</td><td class="num">٢٦٠٠٠٠</td></tr>
          </table>
        </div>
      </div>
      <p style="margin-top:.6rem"><strong>وقد نفذت المنشأة العمليات الآتية:</strong></p>
      <ol>
        <li>شراء بضاعة على الحساب بمبلغ ٢٠٠٠٠ جنيه.</li>
        <li>بيع بضاعة بمبلغ ٤٠٠٠٠ جنيه، تحصيل ٣٠٠٠٠ نقدًا والباقي على الحساب.</li>
        <li>سداد ٢٥٠٠٠ جنيه للدائنين نقدًا.</li>
        <li>مسحوبات صاحب المشروع ٥٠٠٠ جنيه نقدًا.</li>
        <li>سداد إيجار المكان ٤٠٠٠ جنيه نقدًا.</li>
        <li>تحصيل ١٥٠٠٠ جنيه من العملاء.</li>
      </ol>
      <p>وبضاعة آخر المدة ٢٥٠٠٠ جنيه.</p>
      <p><strong>المطلوب:</strong> ١) قيود اليومية. ٢) أرصدة الحسابات وميزان المراجعة. ٣) حساب المتاجرة والأرباح والخسائر. ٤) الميزانية العمومية.</p>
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
              <tr><td>١</td><td>من ح / المشتريات — إلى ح / الدائنون</td><td class="num">٢٠٠٠٠</td><td class="num">٢٠٠٠٠</td></tr>
              <tr><td>٢</td><td>من ح / الخزينة وح / العملاء — إلى ح / المبيعات</td><td class="num">٣٠٠٠٠<br>١٠٠٠٠</td><td class="num">٤٠٠٠٠</td></tr>
              <tr><td>٣</td><td>من ح / الدائنون — إلى ح / الخزينة</td><td class="num">٢٥٠٠٠</td><td class="num">٢٥٠٠٠</td></tr>
              <tr><td>٤</td><td>من ح / المسحوبات — إلى ح / الخزينة</td><td class="num">٥٠٠٠</td><td class="num">٥٠٠٠</td></tr>
              <tr><td>٥</td><td>من ح / الإيجار — إلى ح / الخزينة</td><td class="num">٤٠٠٠</td><td class="num">٤٠٠٠</td></tr>
              <tr><td>٦</td><td>من ح / الخزينة — إلى ح / العملاء</td><td class="num">١٥٠٠٠</td><td class="num">١٥٠٠٠</td></tr>
            </table>
          </div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">حل السؤال الثاني · الأرصدة وميزان المراجعة</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>الحساب</th><th>مدين</th><th>دائن</th></tr>
              <tr><td>الخزينة (١٥٠٠٠ + ٣٠٠٠٠ − ٢٥٠٠٠ − ٥٠٠٠ − ٤٠٠٠ + ١٥٠٠٠)</td><td class="num">٢٦٠٠٠</td><td class="num">—</td></tr>
              <tr><td>المباني</td><td class="num">١٥٠٠٠٠</td><td class="num">—</td></tr>
              <tr><td>الأثاث</td><td class="num">٤٠٠٠٠</td><td class="num">—</td></tr>
              <tr><td>بضاعة أول المدة</td><td class="num">٣٠٠٠٠</td><td class="num">—</td></tr>
              <tr><td>المشتريات</td><td class="num">٢٠٠٠٠</td><td class="num">—</td></tr>
              <tr><td>العملاء (٢٥٠٠٠ + ١٠٠٠٠ − ١٥٠٠٠)</td><td class="num">٢٠٠٠٠</td><td class="num">—</td></tr>
              <tr><td>المسحوبات</td><td class="num">٥٠٠٠</td><td class="num">—</td></tr>
              <tr><td>الإيجار</td><td class="num">٤٠٠٠</td><td class="num">—</td></tr>
              <tr><td>الدائنون (٥٠٠٠٠ + ٢٠٠٠٠ − ٢٥٠٠٠)</td><td class="num">—</td><td class="num">٤٥٠٠٠</td></tr>
              <tr><td>قرض البنك</td><td class="num">—</td><td class="num">٣٠٠٠٠</td></tr>
              <tr><td>رأس المال</td><td class="num">—</td><td class="num">١٨٠٠٠٠</td></tr>
              <tr><td>المبيعات</td><td class="num">—</td><td class="num">٤٠٠٠٠</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">٢٩٥٠٠٠</td><td class="num">٢٩٥٠٠٠</td></tr>
            </table>
          </div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">حل السؤال الثاني · المتاجرة والأرباح والخسائر</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th>المتاجرة</th><th>جنيه</th></tr>
              <tr><td>المبيعات</td><td class="num">٤٠٠٠٠</td></tr>
              <tr><td>يُطرح: تكلفة المبيعات (٣٠٠٠٠ + ٢٠٠٠٠ − ٢٥٠٠٠)</td><td class="num">(٢٥٠٠٠)</td></tr>
              <tr class="tot"><td>مجمل الربح</td><td class="num">١٥٠٠٠</td></tr>
              <tr><td>يُطرح: الإيجار</td><td class="num">(٤٠٠٠)</td></tr>
              <tr class="tot"><td>صافي الربح</td><td class="num">١١٠٠٠</td></tr>
            </table>
          </div>
          <div class="fc-note">رأس المال النهائي = ١٨٠٠٠٠ − ٥٠٠٠ + ١١٠٠٠ = <strong>١٨٦٠٠٠</strong>.</div>
        </div>

        <div class="fc-step">
          <div class="fc-step-t">حل السؤال الثاني · الميزانية العمومية</div>
          <div class="fc-scroll">
            <table class="fc-table">
              <tr><th colspan="2">الأصول</th><th colspan="2">الخصوم</th></tr>
              <tr><td>مباني</td><td class="num">١٥٠٠٠٠</td><td>دائنون</td><td class="num">٤٥٠٠٠</td></tr>
              <tr><td>أثاث</td><td class="num">٤٠٠٠٠</td><td>قرض البنك</td><td class="num">٣٠٠٠٠</td></tr>
              <tr><td>بضاعة آخر المدة</td><td class="num">٢٥٠٠٠</td><td>رأس المال</td><td class="num">١٨٦٠٠٠</td></tr>
              <tr><td>عملاء</td><td class="num">٢٠٠٠٠</td><td>—</td><td class="num">—</td></tr>
              <tr><td>نقدية بالخزينة</td><td class="num">٢٦٠٠٠</td><td>—</td><td class="num">—</td></tr>
              <tr class="tot"><td>الإجمالي</td><td class="num">٢٦١٠٠٠</td><td>الإجمالي</td><td class="num">٢٦١٠٠٠</td></tr>
            </table>
          </div>
        </div>

      </div>
    </details>
  </div>
</section>

<section class="fc-sec" id="fc-mistakes">
  <h2><span class="fc-ico">٨</span> أخطاء بتضيع درجات</h2>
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
  <div>المحاسبة المالية ١ · د/ عبد الله · الفرقة الأولى</div>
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
