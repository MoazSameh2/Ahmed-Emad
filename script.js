/* =====================================================
   الفهرس
1. الإعدادات (الباسورد + الأغنية + النصوص + الصور)
2. أدوات عامة (قفل السكرول + الانتقال بين الصفحات + الوقت)
3. شاشة الدخول
4. الشاشة الوسيطة
5. الصور + ظهور العناصر مع السكرول
6. كروت الأغاني (التشغيل)
7. أغنية الخلفية
8. الريكورد
9. الرسالة الأخيرة
10. القلوب والنجوم
11. زوم الصور
12. عداد الحب
13. الشجرة
14. صندوق أمنيات 2027 + الكلمة الأخيرة
   ===================================================== */


/* ================== 1 الإعدادات ================== */

// الباسورد: يوم وشهر تعارفنا
const CORRECT_DAY = 8;
const CORRECT_MONTH = 3;

// أغنية الخلفية (الملف في فولدر audio)
const BG_MUSIC_SRC = "audio/bg.mp3";
const BG_VOLUME = 0.25; // من 0 لـ 1 (الأيفون بيتجاهل الرقم ده)

// الأغاني اللي بتظهر في الصفحة (كل أغنية سطر)
// عاوز تضيف أغنية؟ انسخ سطر وغيّر الاسم والمغني ومسار الملف (الملف في فولدر audio)
const songs = [
  { title: "Mesh Habibi Bas🥹", artist: "Angham", src: "audio/song.mp3", note:"الاغنيه دي عارف انك بتحبيها اوي علشان بتفكرك بينا فا حبيت اعرفك أن عارف بتحبي ايه " },
  { title: "Ana Mn Gherak", artist: "Bahaa Sultan", src: "audio/song2.mp3", note:"عايز اقولك ان الاغنيه دي بتشبهك اوي بجد وبحبها بحس أن بهاء بيغنيلك انتي مخصوص مش لحد" },
];

// رقم الواتساب اللي الأمنية بتتبعت عليه (01012122409 بصيغة دولية، مصر 20)
const WISH_PHONE = "201012122409";

// شكل القلب (SVG path) بنستخدمه في كل القلوب المتحركة
const HEART_PATH = "M23.6,0c-3.4,0-6.3,2.1-7.6,5C14.7,2.1,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,16,21.2,16,21.2s16-11.8,16-21.2C32,3.8,28.2,0,23.6,0z";

// رسالة الشاشة الوسيطة (قبل ما تدخل الصفحة الرئيسية)
const revealMessageText = `عملتلك الموقع دا علشان احنا داخلين علي سنه جديده سوا وحبيت ابداها معاكي بي حاجه مختلفه تفضل موجوده دايما وتفكرك بي كل لحظه حلوه بينا
.عملتو علشان اقولك اني مقدر وجودك في حياتي اوي ومقدر كل حاجه عدينا بيها سوا علشان تشوفي بعينك احنا قد ايه كويسين لما  بنكون مع بعض
.افتحي بقا وخلي بالك من كل تفصيله جوا علشان كل حاجه معموله مخصوص ليكي انتي وبس كل سنه وانتي معايا`;

// الرسالة الأخيرة
const loveLetterText = "كل سنة وانتي طيبة يا احلى حاجة حصلت في حياتي ويا اجمل نعمة ربنا رزقني بيها السنة دي داخلة علينا سنة 2027 وانا مش متخيل اني ابداها من غيرك ولا اني اكمل اي يوم في حياتي من غير ما تكوني فيه جنبي وعايز اقولك يا بسمه ان اقسم بالله انتي فارقة في نفسيتي اوي ومخلياني دايما مبسوط ولو مكنتيش معايا كنت هبقى مش احسن حاجة انتي غيرتيني للاحسن في كل حاجة الدنيا قبل ما تدخليها كانت ماشية وبتعدي وخلاص لكن معاكي كل يوم بقى ليه طعم وروح وانتي فعلا احلى فصل بدا في حياتي ومش عايزه يخلص ابدا وعمري ما هنسالك اي حاجة في الدنيا ودايما فاكرهالك حتى ازازة السبرايت لسه محتفظ بيها كنتي عزماني عليها وكنا في وسط البلد بس انتي بقى عليكي حاجات بتعمليها كتيرة اوي اوي اوي تعصبني بس بسامح بقى علشان خايف تضيعي مني المهم فحبيت اكتبلك الكلام ده عشان تفضلي فاكرة دايما احنا عدينا بايه ولسه مكملين مع بعض رغم كل حاجة حياتنا سوا مكانتش سهلة خالص ومكانتش كلها ضحك وروقان احنا عشنا ايام صعبة اوي وضغوط تهد جبال عدينا بمشاكل وخناقات كتير بينا وبين بعض ولسه هنقابل بس المهم اننا نفضل ماسكين في بعض والاصعب من ده كله التدخلات والمشاكل اللي كانت بتجيلنا من بره خصوصا خالتك اللي تعبتنا اوي وفضلت واقفة في طريقنا وكانت عايزانا نسيب بعض بالعافية وحطت علينا ضغط ومشاكل ملهاش اول من اخر خلت اعصابنا تتعب وخلت فيه اوقات كتير نحس فيها ان الدنيا كلها ضدنا وان كل حاجة صعبة علينا بس بحبها لان انتي بتحبيها وبعتبرها امي التانية وبرغم كل الكلام اللي اتقال وكل المحاولات انها تبعدنا عن بعض وبرغم الزعل والضغط النفسي اللي عشناه بسببها بس بحبها احنا عدينا بحاجات كتير اوي وكل مرة كنت بتاكد اكتر انك الشخص اللي يستاهل اني اتعب واتمسك بيه مهما الدنيا لفت او زادت الضغوط هفضل متمسك بيكي ومش هتخلى عنك ابدا انتي عارفة كويس اني عمري ما سبتك ولا فكرت اني اتخلى عنك وفضلت متمسك بيكي وبعلاقتنا عشان انا بجد بحبك ومش عايز غيرك في دنيتي انتي بجد اجمل رزق ربنا بعتهولي من السما من غير ما استاهل وانتي سر سعادتي وراحتي الوحيد في الدنيا دي كلها ربنا يخليكي ليا ومتتحرمش منك ابدا وطول عمري كنت بتمنى بنت زيك بتسمع الكلام ومحترمة وكويسة جدا وشكلها حلو وبتحترمني ومقدراني والله مستحيل الاقي في الدنيا دي كلها واحدة في اصلك وطيبتك وحنيتك ولا بنت خارجة من بيت محترم واهل متربيين كده وفيكي كل حاجة حلوة اي راجل يتمناها في شريكة حياته بجد مش كلام وخلاص انتي مالية عيني وقلبي لدرجة اني فعلا مش شايف غيرك كفاية عليا اني عندي واحدة زيك في حياتي ومستحيل عيني تبص لبره وانا معايا كل اللي بتمناه واكتر حاجة بحبها فيكي وبتمسكني بيكي كل يوم اكتر هي انك رومانسية اوي وبتحبيني بجد ومهتمة بيا وبكل تفاصيلي وجودك جنبي خلاني اكتشف معنى تاني للامان والهدوء انتي مش بس حبيبتي انتي الحضن اللي برتاح فيه والروح الطيبة اللي عمري ما كنت اتخيل اني اقابل زيها وانتي اكتر حد في الدنيا بيطمني لما اكون مخنوق او الدنيا ضاغطة عليا مجرد وجودك وانك بتطمنيني بتهون عليا حاجات كتير حتى طريقتك اللي بتضحكني اوي لما بتقوليلي الهبل ده😂 ولما كل شوية تحبي فيا من غير ما يكون ليها علاقة بالموضوع اصلا دي لوحدها بتفصلني من اي زعل وبتخليني ابتسم واحبك زيادة اهم حاجة عندي في الدنيا اني اشوفك دايما مرتاحة ومبتسمة ضحكتك دي بتصلح يومي كله وانا بجد دايما شايل هم ان اي حاجة ممكن تضايقك او تعكر مزاجك واقسم بالله لما بتزعلي مني ببقى حاسس اني شايل هم الدنيا كلها وذنب كبير فوق كتفي ومش على بعضي خالص لان يومي اصلا مينفعش يكمل ولا اعرف انام مرتاح من غير ما اسمع صوتك واطمن عليكي اومال يعني هكلم وادلع مين غير القمر والعسل والسكر والكريمة والقشطة والبسبوسة والملبن اللي مالية عليا دنيتي كلها ومخلية ايامي حلوة وعايز اشكرك واشكر اخواتك جدا ان هما لسه في ضهرنا وسندنا بعد ربنا رانا وفاطمة انا بجد بحبهم جدا جدا وبعتبرهم زي اخواتي الكبار وبحترمهم احترام ملوش حدود من غير وجودهم ووقفتهم جنبنا مكناش هنفضل مكملين ولا هنوصل لحد هنا لان هما اللي مخليننا دايما متمسكين ببعض اكيد مش اوي هي اول حاجة حبنا وتاني حاجة هما فاطمة انا عمري ما هنسى لها اي حاجة عملتها معانا ولا وقفتها وحبها لينا ورانا كمان وحبها ودعمها لينا وعارفة كويس احنا بنحب بعض قد ايه انا بجد لو قعدت اشكرهم من هنا للسنة الجاية عمري ما هوفيهم حقهم ولا هكفي شكري ليهم لانهم بجد رزق كبير لينا واخواتي الكبار وسند حقيقي ربنا يخليهم لينا ويديم محبتهم ووجودهم في حياتنا دايما ومحمد اخوكي ربنا يخليه لينا ويكبر قدام عينينا دايما وانا وانتي مع بعض يمكن ساعات كنت بنزل تحت ضغط او امشي من القعدة وانا مش راضي تماما بس كنت دايما بحاول امشي الدنيا عشان حاجة واحدة بس اني خايف على علاقتنا ومش عايز اخسرك ابدا عايزك تبقي متاكدة وفاهمة كويس ان اي حاجة كنت بعملها او بدقق فيها حتى في ابسط تفاصيل حياتنا عمرها ما كانت تحكم ولا تسلط ولا عشان امنعك من حاجة بالعكس انا نفسي تعيشي حياتك وتتبسطي في كل حاجة بس هي كانت غيره وحب بزيادة غصب عني لاني بقيت بحبك اكتر ما تتخيلي وبركز في كل تفصيلة تخصك وانا بحاول بجد اني أهدي وأقلل من حدة غيرتي عشانك وعشان راحتنا انا مش بفكر في بكره ولا في اي خطوة بعملها في حياتي غير وانتي جزء منها وكل تعبي وسعيي ده هدفه واحد بس اني ابقى جاهز عشان اجي لحد عندكم وانا مرفوع الراس وتبقي شريكة حياتي على سنة الله ورسوله وبوعدك قدام ربنا وانتي شاهدة عليا اني عمري ما هتخلى عنك ولا هسيبك وهفضل جنبك ومعاكي لاخر نفس في عمري وهعمل كل اللي اقدر عليه عشان اكبر وااخد الخطوة اللي تليق بيكي واثبتلك اني قد كلامي ووعدي ليكي كل اللي بطلبه منك في السنة الجديدة انك تحاولي تريحيني وتقدري ده ومتسمعيش لاي حد عايز يوقع بينا او يفرقنا ومتقارنينيش باي حد تاني لاني بجد غير اي راجل حبك وحبي ليكي وخوفي عليكي مختلف عن اي حد وانتي عارفة كويس اني عمري ما اسيبك او اهون عليا زعلك حتى لو ساعات بنقصر او بنغلط في الكلام وقت العصبية انا بكتبلك كل الكلام ده عشان داخلين على 2027 وعايزنا نفتح صفحة جديدة واحلى نسيب فيها كل الخناقات والزعل والضغط وتدخلات الناس وخالتك اللي تعبتنا ولسه هتتعبنا بس هنعمل ايه بقى بنحبها😂 وكل اللي تعبنا ورا ضهرنا ونركز بس في حياتنا احنا وفي اننا نبقى كويسين مع بعض ونكمل سوا براحة بال وضحك وروقان انتي اغلى حاجة عندي ونعمتك في حياتي كبيرة اوي وربنا يديم بينا الحب واللمة الحلوة ويخلي لنا اخواتك رانا وفاطمة دايما في ضهرنا ويخلي لنا محمد ويكبر قدام عينينا دايما وانا وانتي سوا ويحمينا من اي حد مش عايزلنا الخير ويجعل كل ايامنا اللي جاية كلها خير وفرح وسند لبعض كل سنة وانتي معايا وفي قلبي يا احلى حلم وهيتحقق في عمري👸☝️🌍";

// الكلام الإضافي اللي تحت صندوق الأمنيات (عدّله براحتك)
const extraNoteText = `يارب يكون الحاجا البسيطه دي عجبتك ويارب تكوني مبسوطه ديما وكل لما تبقي زعلانه مني خشي الموقع وشوفي كل كلمه كاتبها بايدي وكل حرف عملو بايدي عامل مجهود كبير فيه بس برضو حتي لو عملت ايه انا مش هعرف اكفيلك كل حاجا عملتيها معايا لان فعلا مش هعرف اكفي كل حاجا عملتيها معايا علشان تستاهلي اكتر من كده بمليار مره
يارب تبقي سنه سعيده عليكي وانا معاكي مش هسيبك لان انا الي محتاجك مش انتي👸☝️🌍
`;

// الصور والكلام اللي تحتها
const photos = [
  { src: "images/1.jpg", text: "الصورة دي ليها مكانة خاصة جداً في قلبي لأنها من أول خروجة لينا سوا يمكن مكانش فيه مناسبة رسمية بس وجودك معايا في الروف في وسط البلد يومها خلاه بالنسبة لي أحلى يوم ومناسبة لوحده لسه فاكر كل تفصيلة في القعدة دي كأنها حصلت إمبارح قاعدة الروف ضحكتنا وإحنا بنحاول نتصور وطعم الكوبايتين اللي قدامنا إنتي بعصير الشوكولاتة بتاعك وأنا بالفانيليا بتاعتي بس أكتر لقطة معلّمة في دماغي ولسه ببتسم كل ما أفتكرها هي لما كنتي بتشربيني بالشاليمو في بوقي حركة بسيطة جداً بس وقتها حسيت براحة واهتمام مكنتش حاسسهم قبل كده من اليوم ده تحديدا وأنا متأكد إن كل خروجة وكل لحظة معاكي بتبقى مختلفة وإنك فعلاً أحلى بداية وأحلى حاجة حصلت في حياتي" },
  { src: "images/2.jpg", text: "الصورة دي ليها طعم تاني عندي كانت أول مرة أجيب لك فيها حاجة حلوة وبونبوني من غير أي مناسبة لمجرد إني كنت عايز أفرحك وأشوف الضحكة دي على وشك يمكن كانت حاجة بسيطة جداً في شكلها بس فرحتي وأنا بديهالك وشايف رد فعلك كانت بالدنيا وما فيها من اليوم ده وأنا مقتنع إنك مش محتاجة مناسبات عشان أقدّر وجودك أو أفرحك أي لحظة بينا وأي يوم عادي بيعدي وإحنا سوا بيكون أحلى مناسبة في الدنيا ربنا يديم لمتنا وضحكتك الحلوة دي دايماً" },
  { src: "images/3.jpg", text: "الصورة دي ليها ضحكة خاصة عندي اليوم ده في الجامعة اتخانقنا شوية ومش فاكر حتى على إيه بالظبط تقريباً بسبب اللبس بس المضحك إن رغم الخناقة طلعنا في الصورة لايقين على بعض أوي وشكلنا مع بعض يجنن حتى في عز الزعل بنفضل لايقين لبعض وربنا يديم بينا الضحك والروقان على طول" },
  { src: "images/4.jpg", text: "الصورة دي من أحلى الأيام اللي عدّت علينا بجد طول عمري كان نفسي نروح السينما سوا في يوم رومانسي وكل حاجة فيه تكون حلوة بس كنت دايماً متردد ومش عارف نظبطها إزاي لحد ما فجأة الدكتور قال إن فيه رحلة تبع الجامعة عشان نتفرج على فيلم حدوتة ساعتها أنا وإنتي ما صدقنا اليوم ده كان حلو أوي أوي وخرجنا فيه عن المألوف وبقينا مبسوطين جداً من كل لحظة الفيلم والضحك والقعدة جنبك في السينما خلوه يوم ما يتنسيش فعلاً مش مهم اليوم جه إزاي أو كان مترتبله ولا لأ المهم إننا كنا سوا ومبسوطين جداً ويارب دايماً نعيش سوا أيام حلوة وهادية كده في 2027 وأكتر" },
  { src: "images/5.jpg", text: "الصورة دي من فترة مكنتش سهلة علينا خالص كان فيها خناقات ومشاكل كتير ويومها قعدنا نتكلم في كل اللي بينا يمكن ممشيتش من القعدة دي وأنا راضي تماماً بس كنت بحاول أمشي الدنيا عشان حاجة واحدة بس إني خايف على علاقتنا ومش عايز أخسرك إنتي عارفة كويس إني بحبك أوي وعارفة إني بغير عليكي غصب عني غيرتي دي عمرها ما كانت تحكم ولا عشان أمنعك من حاجة بالعكس أنا نفسي تعيشي حياتك وتتبسطي في كل حاجة بس اللي جوايا ده بيطلع بجد لأن حبي ليكي بيزيد كل يوم وأنا بحاول على قد ما أقدر إني أهدي وأقلل من حدّة غيرتي عشانك وعشان راحتنا كل اللي بطلبه منك إنك تحاولي تريحيني وتقدري ده ومتقارنينيش بأي حد تاني لأني بجد غير أي راجل حبك وحبي ليكي وخوفي عليكي مختلف عن أي حد رغم كل اللي عدينا بيه شكلنا في الصورة دي لايق على بعض أوي ويارب في 2027 نسيب كل ده ورانا وتبقى أيامنا أهدى وأحلى سوا" },
  { src: "images/6.jpg", text: "اليوم ده جتلك ساعت امتحاناتك بتاعت الثانويه كنت بقف استناكي واليوم ده خرجتي وقولتيلي جعانه اوي وقعدنا كلنا فول وطعميه وكل حاجة عمتا أنا فاكر اليوم ده كلو برضو زي كل الايام فاكرها من اوله لاخرها وفاكر كل تفصيله " },
];


/* ================== 2) أدوات عامة ================== */

// ---- قفل وفتح السكرول ----
let locked = false;

function lockScroll() {
  locked = true;
  document.documentElement.classList.add("locked");
  document.body.classList.add("locked");
}

function unlockScroll() {
  locked = false;
  document.documentElement.classList.remove("locked");
  document.body.classList.remove("locked");
}

window.addEventListener(
  "touchmove",
  function (e) {
    if (locked) e.preventDefault();
  },
  { passive: false },
);

window.addEventListener(
  "wheel",
  function (e) {
    if (locked) e.preventDefault();
  },
  { passive: false },
);

window.addEventListener("keydown", function (e) {
  const keys = ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "End", "Home", " "];
  if (locked && keys.includes(e.key)) e.preventDefault();
});

// ---- الانتقال بين الصفحات ----
function switchScreen(fromEl, toEl, afterShow) {
  fromEl.classList.add("fade-out");

  setTimeout(function () {
    fromEl.classList.add("hidden");
    fromEl.classList.remove("fade-out");

    toEl.classList.remove("hidden");
    toEl.classList.add("fade-in-prep");

    void toEl.offsetWidth; // عشان المتصفح يلحق يطبق الستايل قبل الانيميشن

    toEl.classList.remove("fade-in-prep");

    if (afterShow) afterShow();
  }, 500);
}

// ---- تنسيق الوقت (دقيقة:ثانية) ----
function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return m + ":" + (sec < 10 ? "0" : "") + sec;
}


/* ================== 3) شاشة الدخول ================== */
const dayInput = document.getElementById("day-input");
const monthInput = document.getElementById("month-input");

dayInput.addEventListener("input", function () {
  dayInput.value = dayInput.value.replace(/\D/g, "");
  if (dayInput.value.length === 2) monthInput.focus();
});

monthInput.addEventListener("input", function () {
  monthInput.value = monthInput.value.replace(/\D/g, "");
});

monthInput.addEventListener("keydown", function (e) {
  if (e.key === "Backspace" && monthInput.value === "") dayInput.focus();
  if (e.key === "Enter") checkDate();
});

dayInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") checkDate();
});

function checkDate() {
  const d = parseInt(dayInput.value, 10);
  const m = parseInt(monthInput.value, 10);
  const errorMsg = document.getElementById("error-msg");
  const box = document.getElementById("date-inputs");

  if (d === CORRECT_DAY && m === CORRECT_MONTH) {
    switchScreen(
      document.getElementById("login-screen"),
      document.getElementById("reveal-screen"),
      function () {
        startLoveHearts();
      },
    );
  } else {
    errorMsg.textContent = "غلط ياروحي جربي تاني 💖";
    box.classList.remove("shake");
    void box.offsetWidth;
    box.classList.add("shake");
  }
}


/* ================== 4) الشاشة الوسيطة ================== */
document.getElementById("reveal-message").textContent = revealMessageText;

function goToMainPage() {
  // أغنية الخلفية تبدأ من ضغطة الزرار (المتصفح بيسمح بالصوت بعد ضغطة)
  startBgMusic();

  // الصفحة الرئيسية: خلفية غامقة بشكل افتراضي
  document.body.classList.add("dark-mode");
  switchScreen(
    document.getElementById("reveal-screen"),
    document.getElementById("main-page"),
    function () {
      window.scrollTo(0, 0);
    },
  );
}


/* ================== 5) الصور + ظهور العناصر مع السكرول ================== */
const gallery = document.getElementById("gallery");

// أسماء محتملة لنفس الصورة (امتدادات مختلفة / امتداد مزدوج / مسافة)
function candidates(src) {
  const base = src.replace(/\.[^./]+$/, "");
  const list = [src];

  [".jpg", ".jpeg", ".JPG", ".JPEG", ".png", ".PNG", ".webp"].forEach(function (e) {
    list.push(base + e);
  });

  list.push(
    base + ".jpg.jpg",
    base + ".jpeg.jpg",
    base + ".jpg.jpeg",
    base + ".JPG.JPG",
  );
  list.push(base + " .jpg", base + " (1).jpg");

  // نشيل المكرر
  return list.filter(function (v, i, a) {
    return a.indexOf(v) === i;
  });
}

// لو الصورة مفتحتش بأي اسم: نعرض سبب المشكلة مكانها
function showImageProblem(figEl, src) {
  const frame = figEl.querySelector(".photo-frame");

  function show(msg) {
    frame.innerHTML =
      '<div style="padding:24px 10px;color:#d6336c;font-size:13px;line-height:1.7;text-align:center;direction:ltr">' +
      src +
      "<br>" +
      msg +
      "</div>";
  }

  fetch(src)
    .then(function (r) {
      if (r.status === 404) {
        show("❌ الملف مش موجود بالاسم ده");
      } else {
        show("⚠️ الملف موجود بس مش صورة سليمة");
      }
    })
    .catch(function () {
      show("❌ مقدرتش أوصل للملف");
    });
}

function loadImage(img, src, figEl) {
  const tries = candidates(src);
  let n = 0;

  img.addEventListener("error", function () {
    n++;
    if (n < tries.length) {
      img.src = tries[n];
    } else {
      showImageProblem(figEl, src);
    }
  });

  img.src = tries[0];
}

photos.forEach(function (p) {
  const fig = document.createElement("figure");
  fig.className = "memory reveal";
  fig.style.setProperty("--tilt", Math.random() * 6 - 3 + "deg");
  fig.innerHTML =
    '<div class="photo-frame"><img alt="ذكرى" loading="lazy"></div>' +
    (p.text ? '<figcaption class="caption">' + p.text + "</figcaption>" : "");

  const img = fig.querySelector("img");
  loadImage(img, p.src, fig);
  img.addEventListener("click", function () {
    openLightbox(img.src);
  });

  gallery.appendChild(fig);
});

// بناء كروت الأغاني من القايمة (لازم يحصل قبل الـ observer عشان الكروت تظهر مع السكرول)
const songsBox = document.getElementById("songs");

songs.forEach(function (song) {
  const section = document.createElement("section");
  section.className = "section";
  section.innerHTML =
    '<div class="music-card reveal">' +
    '<div class="disc">🎵</div>' +
    '<p class="music-label"></p>' +
    "<h3></h3>" +
    '<p class="song-artist"></p>' +
    '<audio preload="metadata"></audio>' +
    '<div class="player">' +
    '<button class="play-btn">▶</button>' +
    '<div class="seek-wrap">' +
    '<input type="range" class="seek" min="0" max="100" step="0.1" value="0">' +
    '<div class="times">' +
    '<span class="time">0:00</span>' +
    '<span class="duration">0:00</span>' +
    "</div>" +
    "</div>" +
    "</div>" +
    '<p class="song-note"></p>' +
    "</div>";

  // النصوص بتتحط كـ text عشان أي رموز في الاسم متبوظش الكود
  section.querySelector("h3").textContent = song.title;
  section.querySelector(".song-artist").textContent = song.artist;
  section.querySelector("audio").src = song.src;
  section.querySelector(".song-note").textContent = song.note || "";
  const divider = document.createElement("div");
  divider.className = "divider";

  songsBox.appendChild(section);
  songsBox.appendChild(divider);
});

// العناصر العادية: تظهر مرة واحدة لما توصلها
const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 },
);

document.querySelectorAll(".reveal:not(.memory)").forEach(function (el) {
  observer.observe(el);
});

// الصور: تظهر لما توصلها وتختفي لما تخرج من الشاشة (طالعة أو نازلة)
const photoObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle("visible", entry.isIntersecting);
    });
  },
  { threshold: 0.2 },
);

document.querySelectorAll(".memory").forEach(function (el) {
  photoObserver.observe(el);
});


/* ================== 6) كروت الأغاني ================== */
const songCards = [];

function pauseAllSongs() {
  songCards.forEach(function (c) {
    c.audio.pause();
  });
}

function isAnySongPlaying() {
  return songCards.some(function (c) {
    return !c.audio.paused;
  });
}

document.querySelectorAll(".music-card:not(.voice-card)").forEach(function (card) {
  const audio = card.querySelector("audio");
  const playBtn = card.querySelector(".play-btn");
  const disc = card.querySelector(".disc");
  const seek = card.querySelector(".seek");
  const timeEl = card.querySelector(".time");
  const durationEl = card.querySelector(".duration");
  let seeking = false;

  songCards.push({ audio: audio });

  function setFill() {
    seek.style.setProperty("--fill", seek.value + "%");
  }

  function showDuration() {
    if (isFinite(audio.duration)) {
      durationEl.textContent = formatTime(audio.duration);
    }
  }

  // زرار التشغيل / الإيقاف
  playBtn.addEventListener("click", function () {
    if (audio.paused) {
      audio.play().catch(function () {
        timeEl.textContent = "❌";
      });
    } else {
      audio.pause();
    }
  });

  // شكل الكارت بيتغير مع حالة الأغنية (فيشتغل لما تتوقف من أي مكان)
  audio.addEventListener("play", function () {
    playBtn.textContent = "⏸";
    disc.classList.add("spinning");

    // أي أغنية تانية أو الريكورد يقفوا
    songCards.forEach(function (c) {
      if (c.audio !== audio) c.audio.pause();
    });
    if (!voice.paused) voice.pause();
  });

  audio.addEventListener("pause", function () {
    playBtn.textContent = "▶";
    disc.classList.remove("spinning");
  });

  audio.addEventListener("ended", function () {
    playBtn.textContent = "▶";
    disc.classList.remove("spinning");
    seek.value = 0;
    setFill();
    timeEl.textContent = "0:00";
  });

  audio.addEventListener("loadedmetadata", showDuration);
  audio.addEventListener("durationchange", showDuration);
  if (audio.readyState >= 1) showDuration();

  audio.addEventListener("timeupdate", function () {
    if (!isFinite(audio.duration) || seeking) {
      timeEl.textContent = formatTime(audio.currentTime);
      return;
    }
    seek.value = (audio.currentTime / audio.duration) * 100;
    setFill();
    timeEl.textContent = formatTime(audio.currentTime);
  });

  seek.addEventListener("input", function () {
    seeking = true;
    setFill();
    if (audio.duration) {
      timeEl.textContent = formatTime((seek.value / 100) * audio.duration);
    }
  });

  seek.addEventListener("change", function () {
    if (audio.duration) {
      audio.currentTime = (seek.value / 100) * audio.duration;
    }
    seeking = false;
  });
});


/* ================== 7) أغنية الخلفية ================== */
const bgMusic = new Audio(BG_MUSIC_SRC);
bgMusic.loop = false; // تشتغل مرة واحدة وتخلص
bgMusic.preload = "auto";
bgMusic.volume = BG_VOLUME;

const bgBtn = document.getElementById("bg-btn");
let bgStarted = false;
let bgUserPaused = false;   // هي وقفتها بإيديها
let bgEnded = false;        // الأغنية خلصت
let bgPausedBySong = false; // وقفت لأن أغنية الكارت اشتغلت

function setBgBtn(icon, text, ended) {
  bgBtn.querySelector(".bg-icon").textContent = icon;
  bgBtn.querySelector(".bg-text").textContent = text;
  bgBtn.classList.toggle("ended", !!ended);
}

function startBgMusic() {
  if (bgStarted) return;
  bgStarted = true;
  bgBtn.classList.remove("hidden");
  setBgBtn("⏸", "وقفي الأغنية", false);
  bgMusic.volume = BG_VOLUME;
  bgMusic.play().catch(function () {});
}

// الزرار اللي فوق على اليمين
function toggleBgMusic() {
  // الأغنية خلصت: تشتغل تاني من الأول
  if (bgEnded) {
    bgEnded = false;
    bgUserPaused = false;
    bgMusic.currentTime = 0;
    setBgBtn("⏸", "وقفي الأغنية", false);
    if (!isAnySongPlaying()) {
      bgMusic.play().catch(function () {});
    } else {
      bgPausedBySong = true;
    }
    return;
  }

  if (bgUserPaused) {
    // كانت واقفة: نشغلها
    bgUserPaused = false;
    setBgBtn("⏸", "وقفي الأغنية", false);
    if (!isAnySongPlaying()) {
      bgMusic.play().catch(function () {});
    } else {
      bgPausedBySong = true;
    }
  } else {
    // شغالة: نوقفها
    bgUserPaused = true;
    bgPausedBySong = false;
    bgMusic.pause();
    setBgBtn("▶", "شغليها", false);
  }
}

bgMusic.addEventListener("ended", function () {
  bgEnded = true;
  bgPausedBySong = false;
  setBgBtn("🔁", "شغلي الأغنية تاني", true);
});

// لو ملف الأغنية مش موجود الزرار يختفي
bgMusic.addEventListener("error", function () {
  bgBtn.classList.add("hidden");
});

// لما أي أغنية تشتغل أغنية الخلفية تقف مكانها
songCards.forEach(function (c) {
  c.audio.addEventListener("play", function () {
    if (bgStarted && !bgMusic.paused) {
      bgMusic.pause();
      bgPausedBySong = true;
    }
  });
});

// ولما الأغاني تقف أو تخلص، الخلفية تكمل (إلا لو هي وقفتها أو خلصت)
function resumeBgAfterSong() {
  if (
    bgStarted &&
    bgPausedBySong &&
    !bgUserPaused &&
    !bgEnded &&
    !isAnySongPlaying() &&
    voice.paused
  ) {
    bgPausedBySong = false;
    bgMusic.play().catch(function () {});
  }
}

songCards.forEach(function (c) {
  c.audio.addEventListener("pause", resumeBgAfterSong);
  c.audio.addEventListener("ended", resumeBgAfterSong);
});


/* ================== 8) الريكورد ================== */
const voice = document.getElementById("voice");
const voiceBtn = document.getElementById("voice-btn");
const voiceDisc = document.getElementById("voice-disc");
const voiceSeek = document.getElementById("voice-seek");
const voiceTime = document.getElementById("voice-time");
const voiceDuration = document.getElementById("voice-duration");
let voiceSeeking = false;
let bgPausedByVoice = false;

function setVoiceFill() {
  voiceSeek.style.setProperty("--fill", voiceSeek.value + "%");
}

function toggleVoice() {
  if (voice.paused) {
    // لو أي أغنية شغالة نوقفها
    pauseAllSongs();
    voice
      .play()
      .then(function () {
        voiceBtn.textContent = "⏸";
        voiceDisc.classList.add("playing");
      })
      .catch(function () {
        voiceTime.textContent = "❌";
      });
  } else {
    voice.pause();
  }
}

voice.addEventListener("loadedmetadata", function () {
  if (isFinite(voice.duration)) {
    voiceDuration.textContent = formatTime(voice.duration);
  }
});

voice.addEventListener("timeupdate", function () {
  voiceTime.textContent = formatTime(voice.currentTime);
  if (!isFinite(voice.duration) || voiceSeeking) return;
  voiceSeek.value = (voice.currentTime / voice.duration) * 100;
  setVoiceFill();
});

voiceSeek.addEventListener("input", function () {
  voiceSeeking = true;
  setVoiceFill();
  if (voice.duration) {
    voiceTime.textContent = formatTime((voiceSeek.value / 100) * voice.duration);
  }
});

voiceSeek.addEventListener("change", function () {
  if (voice.duration) {
    voice.currentTime = (voiceSeek.value / 100) * voice.duration;
  }
  voiceSeeking = false;
});

// لما الريكورد يشتغل: أغنية الخلفية تقف
voice.addEventListener("play", function () {
  if (bgStarted && !bgMusic.paused) {
    bgMusic.pause();
    bgPausedByVoice = true;
  }
});

// لما يقف أو يخلص: أغنية الخلفية ترجع (إلا لو هي وقفتها أو خلصت)
function onVoiceStop() {
  voiceBtn.textContent = "▶";
  voiceDisc.classList.remove("playing");
  if (bgStarted && bgPausedByVoice && !bgUserPaused && !bgEnded && !isAnySongPlaying()) {
    bgMusic.play().catch(function () {});
  }
  bgPausedByVoice = false;
}

voice.addEventListener("pause", onVoiceStop);
voice.addEventListener("ended", function () {
  voiceSeek.value = 0;
  setVoiceFill();
  voiceTime.textContent = "0:00";
  onVoiceStop();
});


/* ================== 9) الرسالة الأخيرة ================== */

// فتح الرسالة (تظهر مرة واحدة كاملة)
function openLetter() {
  document.getElementById("open-letter-wrap").classList.add("hidden");
  document.getElementById("letter-section").classList.remove("hidden");

  document.getElementById("love-letter").textContent = loveLetterText;
  document.getElementById("final").classList.remove("hidden");

  document.body.classList.add("dark-mode");
  startLoveHearts();

  setTimeout(function () {
    document
      .getElementById("letter-card")
      .scrollIntoView({ behavior: "smooth", block: "start" });
  }, 150);
}

// إخفاء / إظهار الرسالة
function toggleLetter() {
  const letter = document.getElementById("love-letter");
  const btn = document.getElementById("toggle-letter-btn");
  const card = document.getElementById("letter-card");

  const isHidden = letter.classList.toggle("collapsed");

  // الرسالة اتخفت: الإطار يختفي وتفضل كلمة ياعمري بس
  // الرسالة اتظهرت: الإطار يرجع
  card.classList.toggle("card-collapsed", isHidden);
  btn.classList.toggle("is-hidden", isHidden);
  btn.querySelector(".pill-icon").textContent = isHidden ? "💌" : "🙈";
  btn.querySelector(".pill-text").textContent = isHidden
    ? "إظهار الرسالة"
    : "إخفاء الرسالة";

  card.scrollIntoView({
    behavior: "smooth",
    block: isHidden ? "center" : "start",
  });
}


/* ================== 10) القلوب والنجوم ================== */
const heartColors = ["#ff6a88", "#ff99ac", "#fbc2eb", "#d6336c", "#ffffff"];

const loveGradients = [
  ["#ff6a88", "#ff99ac"],
  ["#d6336c", "#ff85a1"],
  ["#c084fc", "#fbc2eb"],
  ["#ff9a9e", "#fecfef"],
];

// قلب بيطلع من تحت لفوق
// maxLeftVw: أقصى مكان أفقي ممكن يظهر فيه، sizeRange: الفرق في الحجم
function spawnHeart(maxLeftVw, sizeRange) {
  const heart = document.createElement("div");
  heart.classList.add("heart");

  const size = 16 + Math.random() * sizeRange;
  const color = heartColors[Math.floor(Math.random() * heartColors.length)];

  heart.style.left = Math.random() * maxLeftVw + "vw";
  heart.style.width = size + "px";
  heart.style.height = size + "px";
  heart.style.animationDuration = 5 + Math.random() * 4 + "s";
  heart.style.setProperty("--wobble", Math.random() * 60 - 30 + "px");

  heart.innerHTML =
    '<svg viewBox="0 0 32 29.6" width="100%" height="100%">' +
    '<path fill="' + color + '" d="' + HEART_PATH + '"/>' +
    "</svg>";

  document.getElementById("hearts-bg").appendChild(heart);
  setTimeout(function () {
    heart.remove();
  }, 9000);
}

// قلوب في الشاشة كلها + قلوب زيادة على الشمال
setInterval(function () {
  spawnHeart(100, 30);
}, 700);

setInterval(function () {
  spawnHeart(30, 22);
}, 1400);

// قلوب (love u) / زهور / نجوم لامعة
let loveHeartInterval = null;

function createLoveHeart() {
  const wrap = document.createElement("div");
  wrap.classList.add("love-shape");

  const type = Math.random();
  wrap.style.left = Math.random() * 100 + "vw";
  wrap.style.animationDuration = 6 + Math.random() * 5 + "s";
  wrap.style.setProperty("--wobble", Math.random() * 60 - 30 + "px");

  const gid = "lg" + Math.floor(Math.random() * 100000);
  const g = loveGradients[Math.floor(Math.random() * loveGradients.length)];

  if (type < 0.55) {
    // قلب بتدرج وعليه love u
    const size = 44 + Math.random() * 26;
    wrap.style.width = size + "px";
    wrap.style.height = size + "px";
    wrap.innerHTML =
      '<div class="shape-inner" style="width:100%;height:100%;position:relative;">' +
      '<svg viewBox="0 0 32 29.6" width="100%" height="100%">' +
      '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + g[0] + '"/>' +
      '<stop offset="100%" stop-color="' + g[1] + '"/>' +
      "</linearGradient></defs>" +
      '<path fill="url(#' + gid + ')" d="' + HEART_PATH + '"/>' +
      "</svg>" +
      '<span class="love-text">love u</span>' +
      "</div>";
  } else if (type < 0.8) {
    // زهرة
    const size = 22 + Math.random() * 18;
    wrap.style.width = size + "px";
    wrap.style.height = size + "px";
    wrap.innerHTML =
      '<div class="shape-inner" style="width:100%;height:100%;font-size:' +
      size +
      'px;line-height:1;">🌸</div>';
  } else {
    // نجمة لامعة
    const size = 14 + Math.random() * 14;
    wrap.style.width = size + "px";
    wrap.style.height = size + "px";
    wrap.innerHTML =
      '<div class="shape-inner" style="width:100%;height:100%;font-size:' +
      size +
      'px;line-height:1;color:#fff;text-shadow:0 0 8px #fff;">✨</div>';
  }

  document.getElementById("love-hearts-bg").appendChild(wrap);
  setTimeout(function () {
    wrap.remove();
  }, 10000);
}

function startLoveHearts() {
  if (loveHeartInterval) return;
  loveHeartInterval = setInterval(createLoveHeart, 600);
}

function stopLoveHearts() {
  clearInterval(loveHeartInterval);
  loveHeartInterval = null;
  document.getElementById("love-hearts-bg").innerHTML = "";
}

function createStars() {
  const container = document.getElementById("stars-bg");

  for (let i = 0; i < 60; i++) {
    const s = document.createElement("span");
    s.className = "star";
    s.textContent = "✦";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.fontSize = 8 + Math.random() * 14 + "px";
    s.style.animationDuration = 2 + Math.random() * 3 + "s";
    s.style.animationDelay = Math.random() * 3 + "s";
    container.appendChild(s);
  }
}

createStars();


/* ================== 11) زوم الصور ================== */
let zoom = 1;
let posX = 0;
let posY = 0;
let dragging = false;
let startX = 0;
let startY = 0;
let lastDist = 0;

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxArea = document.getElementById("lightbox-area");

function applyTransform() {
  lightboxImg.style.transform =
    "translate(" + posX + "px, " + posY + "px) scale(" + zoom + ")";
}

function openLightbox(src) {
  lightboxImg.src = src;
  resetZoom();
  lightbox.classList.remove("hidden");
}

function closeLightbox() {
  lightbox.classList.add("hidden");
}

function zoomIn() {
  zoom = Math.min(zoom + 0.5, 5);
  applyTransform();
}

function zoomOut() {
  zoom = Math.max(zoom - 0.5, 1);
  if (zoom === 1) {
    posX = 0;
    posY = 0;
  }
  applyTransform();
}

function resetZoom() {
  zoom = 1;
  posX = 0;
  posY = 0;
  applyTransform();
}

// الماوس
lightboxArea.addEventListener(
  "wheel",
  function (e) {
    e.preventDefault();
    if (e.deltaY < 0) zoomIn();
    else zoomOut();
  },
  { passive: false },
);

lightboxImg.addEventListener("mousedown", function (e) {
  if (zoom === 1) return;
  dragging = true;
  startX = e.clientX - posX;
  startY = e.clientY - posY;
  lightboxImg.classList.add("dragging");
});

window.addEventListener("mousemove", function (e) {
  if (!dragging) return;
  posX = e.clientX - startX;
  posY = e.clientY - startY;
  applyTransform();
});

window.addEventListener("mouseup", function () {
  dragging = false;
  lightboxImg.classList.remove("dragging");
});

// اللمس (سحب + قرصة بصباعين)
lightboxArea.addEventListener(
  "touchstart",
  function (e) {
    if (e.touches.length === 1 && zoom > 1) {
      dragging = true;
      startX = e.touches[0].clientX - posX;
      startY = e.touches[0].clientY - posY;
    } else if (e.touches.length === 2) {
      dragging = false;
      lastDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY,
      );
    }
  },
  { passive: true },
);

lightboxArea.addEventListener(
  "touchmove",
  function (e) {
    if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY,
      );
      zoom = Math.min(Math.max(zoom * (dist / lastDist), 1), 5);
      lastDist = dist;
      if (zoom === 1) {
        posX = 0;
        posY = 0;
      }
      applyTransform();
    } else if (e.touches.length === 1 && dragging) {
      posX = e.touches[0].clientX - startX;
      posY = e.touches[0].clientY - startY;
      applyTransform();
    }
  },
  { passive: true },
);

lightboxArea.addEventListener("touchend", function () {
  dragging = false;
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeLightbox();
});


/* ================== 12) عداد الحب ================== */
const startDate = new Date(2014, 3, 8); // السنة، الشهر (بيبدأ من 0)، اليوم
const loveConfessionDate = "8/3/2025";

document.getElementById("start-date-display").textContent =
  String(startDate.getDate()).padStart(2, "0") +
  "-" +
  String(startDate.getMonth() + 1).padStart(2, "0") +
  "-" +
  startDate.getFullYear();

document.getElementById("love-date-display").textContent = loveConfessionDate;

function updateCounter() {
  const now = new Date();

  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  let days = now.getDate() - startDate.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  if (years < 0) {
    years = 0;
    months = 0;
    days = 0;
  }

  document.getElementById("c-years").textContent = years;
  document.getElementById("c-months").textContent = months;
  document.getElementById("c-days").textContent = days;
  document.getElementById("c-hours").textContent = now.getHours();
  document.getElementById("c-minutes").textContent = now.getMinutes();
  document.getElementById("c-seconds").textContent = now.getSeconds();
}

updateCounter();
setInterval(updateCounter, 1000);


/* ================== 13) الشجرة (ازرعي البزره) ================== */
const GARDEN = { crownX: 200, crownY: 168, crownScale: 92 };

const gardenColors = [
  "#ff6a88",
  "#ff99ac",
  "#fbc2eb",
  "#ff4d79",
  "#ffd1dc",
  "#c084fc",
  "#ffffff",
  "#ff8fb5",
];

const svgNS = "http://www.w3.org/2000/svg";
let gardenBusy = false;
let petalTimer = null;

// بيعمل عنصر SVG بالخصائص اللي نبعتها
function svgEl(name, attrs) {
  const el = document.createElementNS(svgNS, name);
  Object.keys(attrs).forEach(function (k) {
    el.setAttribute(k, attrs[k]);
  });
  return el;
}

function buildGardenStars() {
  const layer = document.getElementById("garden-stars");

  for (let i = 0; i < 34; i++) {
    const c = svgEl("circle", {
      cx: (Math.random() * 400).toFixed(1),
      cy: (Math.random() * 260).toFixed(1),
      r: (0.8 + Math.random() * 1.4).toFixed(2),
      fill: "#fff",
      class: "g-star",
    });
    c.style.animationDelay = (Math.random() * 3).toFixed(2) + "s";
    layer.appendChild(c);
  }
}

buildGardenStars();

// تاج الشجرة: قلب كبير متكوّن من قلوب صغيرة (حدود واضحة + حشو جوه)
function buildCrown() {
  const f = 6.6;
  const cx = GARDEN.crownX;
  const cy = 165;

  // معادلة القلب
  function hv(t) {
    return {
      x: cx + 16 * Math.pow(Math.sin(t), 3) * f,
      y:
        cy -
        (13 * Math.cos(t) -
          5 * Math.cos(2 * t) -
          2 * Math.cos(3 * t) -
          Math.cos(4 * t) +
          2.5) *
          f,
    };
  }

  const poly = [];
  for (let i = 0; i < 360; i++) poly.push(hv((i / 360) * Math.PI * 2));

  // النقطة جوه القلب ولا لأ
  function inside(x, y) {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i];
      const b = poly[j];
      if (
        a.y > y !== b.y > y &&
        x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x
      )
        c = !c;
    }
    return c;
  }

  // بُعد النقطة عن حدود القلب
  function edgeDist(x, y) {
    let m = 1e9;
    for (let i = 0; i < poly.length; i++) {
      const d = Math.hypot(poly[i].x - x, poly[i].y - y);
      if (d < m) m = d;
    }
    return m;
  }

  const fillColors = [
    "#ff6a88",
    "#ff99ac",
    "#fbc2eb",
    "#ff8fb5",
    "#ffd1dc",
    "#ff4d79",
    "#c084fc",
    "#ffb3cf",
  ];
  const edgeColors = ["#ff4d79", "#ff6a88", "#e11d62", "#ff5c8a"];
  const hearts = [];

  // الحشو: صفوف متراصة جوه القلب
  const sp = 21;
  let row = 0;
  for (let y = 62; y < 268; y += sp * 0.88, row++) {
    for (let x = 88 + ((row % 2) * sp) / 2; x < 316; x += sp) {
      if (inside(x, y) && edgeDist(x, y) > 11) {
        hearts.push({
          x: x,
          y: y,
          s: 0.72 + Math.random() * 0.12,
          rot: Math.random() * 16 - 8,
          color: fillColors[Math.floor(Math.random() * fillColors.length)],
          edge: false,
        });
      }
    }
  }

  // الحدود: قلوب على محيط القلب بمسافات متساوية عشان الشكل يبان
  const lens = [0];
  for (let i = 1; i <= poly.length; i++) {
    const a = poly[i - 1];
    const b = poly[i % poly.length];
    lens.push(lens[i - 1] + Math.hypot(b.x - a.x, b.y - a.y));
  }

  const total = lens[lens.length - 1];
  const N = 38;
  for (let k = 0; k < N; k++) {
    const target = (k / N) * total;
    let i = 1;
    while (i < lens.length - 1 && lens[i] < target) i++;
    const p = poly[i % poly.length];

    hearts.push({
      x: p.x,
      y: p.y,
      s: 0.8,
      rot: Math.random() * 12 - 6,
      color: edgeColors[Math.floor(Math.random() * edgeColors.length)],
      edge: true,
    });
  }

  return hearts;
}

function resetGarden() {
  document.getElementById("tree-layer").innerHTML = "";
  document.getElementById("hearts-layer").innerHTML = "";
  document.getElementById("garden-petals").innerHTML = "";
  clearInterval(petalTimer);
  petalTimer = null;

  const seed = document.getElementById("garden-seed");
  seed.classList.remove("falling", "planted");
  document.getElementById("garden-ripple").classList.remove("on");
}

function growTree() {
  const treeLayer = document.getElementById("tree-layer");
  const heartsLayer = document.getElementById("hearts-layer");

  // الجذع والفروع (المسار + السمك + اللون + وقت البداية + مدة النمو)
  const limbs = [
    { d: "M200 392 C 200 350, 194 305, 200 255", w: 13, color: "#7b4b36", delay: 0, dur: 2.2 },
    { d: "M198 322 C 172 304, 150 270, 146 215", w: 6.5, color: "#8f5d45", delay: 1.2, dur: 1.5 },
    { d: "M201 312 C 228 294, 250 264, 255 210", w: 6.5, color: "#8f5d45", delay: 1.35, dur: 1.5 },
    { d: "M199 282 C 185 262, 172 240, 168 195", w: 4.5, color: "#8f5d45", delay: 1.7, dur: 1.3 },
    { d: "M200 274 C 214 254, 226 232, 232 190", w: 4.5, color: "#8f5d45", delay: 1.85, dur: 1.3 },
    { d: "M200 262 C 203 232, 199 206, 200 172", w: 4, color: "#8f5d45", delay: 2.0, dur: 1.2 },
  ];

  limbs.forEach(function (l) {
    const p = svgEl("path", {
      d: l.d,
      pathLength: "1",
      stroke: l.color,
      "stroke-width": l.w,
      class: "limb",
    });
    p.style.animationDelay = l.delay + "s";
    p.style.animationDuration = l.dur + "s";
    treeLayer.appendChild(p);
  });

  // القلوب بتتفتح من الفروع للأطراف وتكوّن قلب كبير
  const crown = buildCrown();

  // الحشو الأول وبعده الحدود فوقه عشان شكل القلب يبان
  crown.sort(function (a, b) {
    return (a.edge ? 1 : 0) - (b.edge ? 1 : 0);
  });

  crown.forEach(function (h) {
    const dist = Math.hypot(h.x - 200, h.y - 258);
    const delay =
      2.4 + (dist / 190) * 2.6 + (h.edge ? 0.5 : 0) + Math.random() * 0.3;

    const g = svgEl("g", {
      transform:
        "translate(" + h.x.toFixed(1) + " " + h.y.toFixed(1) + ") " +
        "rotate(" + h.rot.toFixed(1) + ")",
    });

    const inner = svgEl("g", { class: "bloom" });
    inner.style.animationDelay = delay.toFixed(2) + "s";

    const use = svgEl("use", {
      href: "#hrtPath",
      fill: h.color,
      stroke: "rgba(110, 15, 55, 0.4)",
      "stroke-width": "1.3",
      "stroke-linejoin": "round",
      transform: "scale(" + h.s.toFixed(2) + ") translate(-16 -14.8)",
    });
    use.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", "#hrtPath");

    inner.appendChild(use);
    g.appendChild(inner);
    heartsLayer.appendChild(g);
  });
}

// ورق الورد اللي بيتساقط بعد ما الشجرة تخلص
function createPetal() {
  const layer = document.getElementById("garden-petals");
  if (layer.children.length > 8) return;

  const p = document.createElement("span");
  p.className = "petal";
  p.textContent = "♥";
  p.style.left = 22 + Math.random() * 56 + "%";
  p.style.color = gardenColors[Math.floor(Math.random() * gardenColors.length)];
  p.style.fontSize = 10 + Math.random() * 10 + "px";
  p.style.setProperty("--dx", Math.random() * 80 - 40 + "px");
  p.style.setProperty("--rot", Math.random() * 360 - 180 + "deg");
  p.style.animationDuration = 5 + Math.random() * 3 + "s";
  layer.appendChild(p);

  setTimeout(function () {
    p.remove();
  }, 8500);
}

function plantSeed() {
  if (gardenBusy) return;
  gardenBusy = true;

  const btn = document.getElementById("plant-btn");
  btn.disabled = true;

  resetGarden();

  const seed = document.getElementById("garden-seed");
  void seed.getBoundingClientRect();
  seed.classList.add("falling");

  // البزره وقعت: نحطها في الأرض ونبدأ الشجرة
  setTimeout(function () {
    seed.classList.remove("falling");
    seed.classList.add("planted");
    document.getElementById("garden-ripple").classList.add("on");
    growTree();
  }, 1400);

  // الشجرة خلصت: نرجع الزرار (تقدر تزرعها تاني) ونبدأ ورق الورد يتساقط
  setTimeout(function () {
    gardenBusy = false;
    btn.disabled = false;
    createPetal();
    petalTimer = setInterval(createPetal, 900);
  }, 1400 + 6600);
}


/* ================== 14) صندوق أمنيات 2027 + الكلمة الأخيرة ================== */
// الأمنية بتتحفظ في متصفح الموبايل (localStorage)
// وبتتبعت على الواتساب أول مرة بس
const WISH_KEY = "wish2027";
const WISH_SENT_KEY = "wish2027_sent"; // علامة إنها اتبعتت (مبتتمسحش حتى لو الأمنية اتمسحت)

const wishInput = document.getElementById("wish-input");
const wishSaveBtn = document.getElementById("wish-save-btn");
const wishEditBtn = document.getElementById("wish-edit-btn");
const wishDeleteBtn = document.getElementById("wish-delete-btn");
const wishStatus = document.getElementById("wish-status");

// الأمنية محفوظة: الخانة تتقفل ويظهر زرار التعديل والمسح
function showWishSaved(dateText) {
  wishInput.readOnly = true;
  wishSaveBtn.classList.add("hidden");
  wishEditBtn.classList.remove("hidden");
  wishDeleteBtn.classList.remove("hidden");
  wishStatus.textContent = "💖 أمنيتك محفوظة" + (dateText ? " • " + dateText : "");
}

function saveWish() {
  const text = wishInput.value.trim();
  if (!text) {
    wishStatus.textContent = "اكتبي أمنيتك الأول ياروحي 💖";
    return;
  }
  const dateText = new Date().toLocaleDateString("ar-EG");

  // هل الأمنية اتبعتت على الواتساب قبل كده؟
  let alreadySent = false;
  try {
    alreadySent = localStorage.getItem(WISH_SENT_KEY) !== null;
  } catch (e) {}

  // 1) الحفظ في الموقع
  try {
    localStorage.setItem(WISH_KEY, JSON.stringify({ text: text, date: dateText }));
  } catch (e) {
    wishStatus.textContent = "⚠️ المتصفح مش مخليني احفظ، جربي متصفح تاني";
    return;
  }
  wishInput.value = text;
  showWishSaved(dateText);

  // 2) الواتساب: أول مرة بس
  if (alreadySent) return;

  try {
    localStorage.setItem(WISH_SENT_KEY, "1");
  } catch (e) {}

  const msg = "🫅 أمنيتي لينا في 2027:\n\n" + text;
  const url = "https://wa.me/" + WISH_PHONE + "?text=" + encodeURIComponent(msg);
  const w = window.open(url, "_blank");
  if (!w) window.location.href = url; // لو المتصفح منع التبويب الجديد
}

function editWish() {
  wishInput.readOnly = false;
  wishInput.focus();
  wishSaveBtn.classList.remove("hidden");
  wishEditBtn.classList.add("hidden");
  wishDeleteBtn.classList.remove("hidden");
  wishStatus.textContent = "";
}

function deleteWish() {
  if (!confirm("متأكدة إنك عاوزة تمسحي الأمنية خالص؟ 🥺")) return;

  try {
    localStorage.removeItem(WISH_KEY);
  } catch (e) {}

  wishInput.value = "";
  wishInput.readOnly = false;
  wishSaveBtn.classList.remove("hidden");
  wishEditBtn.classList.add("hidden");
  wishDeleteBtn.classList.add("hidden");
  wishStatus.textContent = "اتمسحت 🗑️ تقدري تكتبي أمنية جديدة";
}

// أول ما الصفحة تفتح: لو فيه أمنية محفوظة نعرضها
(function loadWish() {
  try {
    const raw = localStorage.getItem(WISH_KEY);
    if (!raw) return;

    const d = JSON.parse(raw);
    wishInput.value = d.text;
    showWishSaved(d.date);
  } catch (e) {}
})();

// ملء بوكس الكلام الإضافي تحت الأمنية
const extraNoteEl = document.getElementById("extra-note-text");
if (extraNoteEl) {
  extraNoteEl.textContent = extraNoteText;
}