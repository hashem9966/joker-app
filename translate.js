/* Arabic -> English for the "copy orders" button. Edit the lists below to add or fix a word. */
(function () {
'use strict';
const ar = s => String(s == null ? '' : s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).toLowerCase()
  .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/[ىی]/g, 'ي').replace(/ک/g, 'ك').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
  .replace(/[\u064B-\u0652\u0640]/g, '').replace(/\s+/g, ' ').trim();
const HAS_AR = /[\u0600-\u06FF]/;
const table = txt => { const m = {}; txt.trim().split('\n').forEach(l => { const [en, list] = l.split('='); list.split('،').forEach(w => { const k = ar(w); if (k) m[k] = en.trim(); }); }); return m; };

// whole names, used exactly as written
const PHRASES = table(`
Burger Buns = خبز برجر، خبز برقر، خبز همبرجر
Hot Dog Buns = خبز هوت دوج، خبز نقانق
Sliced Bread = خبز توست
French Fries = بطاطس مقلية، بطاطا مقلية، فرنش فرايز، بطاطس فرنش فرايز، بطاطس فرنش
Potato Wedges = بطاطس ويدجز، ويدجز، بطاطس ودجز
Whole Wheat Bread = خبز بر
Flatbread = خبز مفرود، مفرود
Seasonal Fruit = فواكه موسمية، فاكهة موسمية
Mini Burger = ميني برجر، ميني برقر
Mini Croissant = ميني كرواسون
Mini Pancakes = ميني بانكيك
Joker Boxes = علب جوكر
Joker Box = علبة جوكر
Frozen Fries = بطاطس مجمدة
Paper Cups = اكواب ورق، كاسات ورق، كاسات ورقية، اكواب ورقية
Plastic Cups = اكواب بلاستيك، كاسات بلاستيك
Hot Cups = اكواب حارة، كاسات حارة
Cold Cups = اكواب باردة، كاسات باردة
Cup Lids = اغطية اكواب، اغطية كاسات، غطا كاسات، غطا اكواب، غطاء اكواب
Trash Bags = اكياس زبالة، اكياس نفايات، اكياس قمامة، كيس زبالة
Garbage Bags (Large) = اكياس نفايات كبيرة
Plastic Bags = اكياس بلاستيك
Paper Bags = اكياس ورق، اكياس ورقية
Plastic Spoons = ملاعق بلاستيك
Plastic Forks = شوك بلاستيك
Tissues = مناديل، كلينكس، منديل
Wet Wipes = مناديل مبللة
Dish Soap = صابون مواعين، صابون صحون، صابون جلي
Hand Soap = صابون يد، صابون يدين
Floor Cleaner = منظف ارضيات
Hot Sauce = شطة، صوص حار
Tomato Paste = معجون طماطم، معجون
Soft Drinks = مشروبات غازية، غازيات
Energy Drink = مشروب طاقة
Ice Cream = ايس كريم، ايسكريم، آيس كريم
Cotton Candy = غزل البنات، غزل بنات
Peanut Butter = زبدة فول سوداني
Cream Cheese = جبن كريمي، جبنة كريمية
Long Life Milk = حليب طويل الاجل
Condensed Milk = حليب مكثف
Evaporated Milk = حليب مبخر
Turkish Coffee = قهوة تركي، قهوة تركية
Arabic Coffee = قهوة عربية، قهوة عربي، قهوة سعودية
Coffee Beans = حبوب قهوة، بن
Black Seed = حبة سوداء
Black Pepper = فلفل اسود، فلفل الاسود
Spring Water = مياه معدنية
Receipt Rolls = رول كاشير، ورق كاشير، رولات كاشير
Mada Rolls = رول مدى، ورق مدى
Cling Film = نايلون تغليف، بلاستيك تغليف
Aluminium Foil = ورق قصدير، قصدير
Mixed Nuts = مكسرات مشكلة
7 Up = سفن اب، سفن
Mountain Dew = ماونتن ديو، ديو
Red Bull = ريد بول، ردبول
Coca-Cola = كوكا كولا، كوكاكولا، كولا
Diet Coke = كولا دايت
La Vache Qui Rit = البقرة الضاحكة
Chicken Nuggets = ناجت، ناجتس، ناقت، نقت، ناغت، نجت، ناجيتس، ناجيتس الدجاج، ناجيتس دجاج، ناقتس
Chicken Strips = ستربس، استربس، ستربس دجاج
Hash Browns = هاش براون
Cinnamon Roll = سينابون، سينامون رول
Mini Pizza = ميني بيتزا، بيتزا ميني
Pancakes = بان كيك، بانكيك
Lunch Box = لانش بوكس
Full Fat = كامل الدسم
Salt & Vinegar = ملح وخل، ملح و خل، خل وملح، خل و ملح، ملح بالخل، الملح والخل
Low Fat = قليل الدسم
Skimmed = خالي الدسم
`);
// product brands: always first in the English name
const BRANDS = table(`
Oman = عمان، عُمان
Kinder Bueno = كندر بوينو، كيندر بوينو
Kinder Joy = كندر جوي، كيندر جوي
Kit Kat = كت كات، كيت كات، كتكات
Milky Way = ملكي وي، ميلكي واي
Lay's = ليز، ليس
Chips Oman = شيبس عمان، بطاطس عمان
Mr. Chips = مستر شبس، مستر شيبس
Deemah = ديمة، ديمه
Maltesers = مالتيزرز، مالتيزر، مالتيسرز، مالتيزرس
Kinder = كندر، كيندر
Tarzan = طرزان
Galaxy = جالكسي، قالكسي، جلاكسي، غالاكسي
Snickers = سنكرس، سنيكرز، سنكرز
Twix = تويكس
Mars = مارس
Bounty = باونتي
M&M's = ام اند امز
Oreo = اوريو
Loacker = لواكر
Nutella = نوتيلا، نوتيلا
Lotus = لوتس، لوتوس
Ulker = اولكر
Almarai = المراعي، مراعي
Nadec = نادك
Alsafi = الصافي
Al Rabie = الربيع، ربيع
Suntop = سن توب، سنتوب
Rani = راني
Nova = نوفا
Nestle = نستله
Nescafe = نسكافيه
Lipton = ليبتون
Rabea = شاي ربيع
Pepsi = بيبسي، ببسي
Mirinda = ميرندا، ميراندا
Fanta = فانتا
Sprite = سبرايت
Miranda = مرندا
Doritos = دوريتوس
Cheetos = شيتوس، تشيتوس
Pringles = برنجلز، برينجلز
Puck = بوك
Kiri = كيري
Kraft = كرافت
Americana = امريكانا
Sadia = ساديا
Herfy = هرفي
Lusine = لوزين
Goody = قودي
Heinz = هاينز
Galaxy Flutes = فلوتس
Skittles = سكيتلز
Haribo = هاريبو
Mentos = منتوس
Halls = هولز
Trident = ترايدنت
Extra = اكسترا
Fine = فاين
Vimto = فيمتو
Barbican = باربيكان
Moussy = موسي
Sandwich Maker = توستر
`);
const WORDS = table(`
Burger = برجر، برقر، بركر، همبرجر، همبرقر، برغر
Puff = بف، باف، بفات
Triangle = مثلث، مثلثات
Long = طويل، طويلة
Round = مدور، دائري، دائرية
Square = مربع، مربعة
Croissant = كرواسون، كروسان، كرواسان
Bread = خبز، عيش
Toast = توست
Tortilla = تورتيلا، تورتلا
Samoli = صامولي، صمولي
Whole Wheat = بر
Cheese = جبن، جبنة، اجبان
Halloumi = حلومي، حلوم
Feta = فيتا
Mozzarella = موزاريلا، موزريلا
Cheddar = شيدر، تشيدر
Labneh = لبنة، لبنه
Laban = لبن
Yogurt = زبادي، روب
Cream = قشطة، كريمة، قشطه
Milk = حليب، حليبات
Butter = زبدة
Eggs = بيض
Egg = بيضة
Pepper = فلفل، فليفلة
Chili = حار، سبايسي، حارة
Salt = ملح
Vinegar = خل
Sugar = سكر
Spices = بهارات
Thyme = زعتر
Red = احمر، حمراء
Black = اسود، سوداء
White = ابيض، بيضاء
Green = اخضر، خضراء
Yellow = اصفر، صفراء
Blue = ازرق، زرقاء
Orange = برتقال، برتقالي
Brown = بني، اسمر
Water = مويا، موية، مويه، ماء، مياه، مويات، مويا
Juice = عصير، عصيرات، عصاير، عصائر
Apple = تفاح
Mango = مانجو، مانجا، منجا
Strawberry = فراولة، فراوله
Banana = موز
Grape = عنب
Pineapple = اناناس
Lemon = ليمون
Mint = نعناع
Guava = جوافة
Pomegranate = رمان
Watermelon = حبحب، بطيخ
Peach = خوخ
Berry = توت
Blueberry = بلوبيري
Cocktail = كوكتيل
Mixed = مشكل، مشكلة، منوع، منوعة، ميكس
Dates = تمر
Coffee = قهوة، قهوه
Tea = شاي، شاهي
Latte = لاتيه
Cappuccino = كابتشينو، كابوتشينو
Espresso = اسبريسو، اسبرسو
Americano = امريكانو
Mocha = موكا
Chocolate = شوكولاتة، شوكلاته، شوكولاته، شوكولا، شوكلاتة، كاكاو، شكولاته
Vanilla = فانيلا، فانيليا
Caramel = كراميل
Hazelnut = بندق
Pistachio = بستاشيو، فستق
Almond = لوز
Peanut = فول سوداني
Syrup = سيرب، شراب
Powder = بودرة، باودر
Ice = ثلج
Cold = بارد، باردة
Hot = ساخن، ساخنة
Sandwich = ساندويتش، ساندوتش، سندويتش، سندوتش، ساندويش، سندويش
Sandwiches = ساندويتشات، سندويتشات، ساندوتشات، سندوتشات
Chicken = دجاج، فراخ
Meat = لحم، لحمة
Beef = بقري
Turkey = تركي
Mortadella = مرتديلا، مورتديلا
Sausage = نقانق، سجق، هوت دوج، سوسيس
Tuna = تونة، تونه
Falafel = فلافل، طعمية
Shawarma = شاورما
Kebab = كباب
Zinger = زنجر
Fajita = فاهيتا
Broasted = بروست، بروستد
Foul = فول
Hummus = حمص
Liver = كبدة
Sambousa = سمبوسة، سمبوسك
Pizza = بيتزا، بيتزه
Pasta = مكرونة، معكرونة، باستا
Indomie = اندومي
Noodles = نودلز
Rice = رز، ارز
Salad = سلطة
Corn = ذرة، ذره
Popcorn = فشار، بوشار، بوب كورن
Potato = بطاطس، بطاطا
Chips = شيبس، شبس، شيبسات
Fries = فرايز
Wedges = ودجز
Tomato = طماطم، بندورة
Cucumber = خيار
Lettuce = خس
Onion = بصل
Pickles = مخلل، مخللات
Olives = زيتون
Carrot = جزر
Ketchup = كاتشب، كتشب
Mayonnaise = مايونيز، مايونيز
Mustard = خردل، ماسترد
Sauce = صوص، صلصة
Garlic = ثوم
Ranch = رانش
Honey = عسل
Jam = مربى
Halawa = حلاوة طحينية، طحينية
Tahini = طحينة
Oil = زيت
Flour = دقيق، طحين
Biscuits = بسكويت، بسكوت، بسكويتات
Cookies = كوكيز، كوكي
Cake = كيك، كيكة، كيكات
Cupcake = كب كيك
Muffin = مافن، مفن، مفنز
Donuts = دونات، دونت
Waffle = وافل
Wafer = ويفر
Brownies = براونيز، براوني
Cinnamon = قرفة، سينامون
Maamoul = معمول
Pastries = معجنات، فطاير، فطائر
Pastry = فطيرة
Manakish = مناقيش
Pie = باي
Candy = حلاوة، حلاوى، حلويات، حلى
Gum = علك، لبان، علوك
Lollipop = مصاص، مصاصات
Jelly = جلي
Marshmallow = مارشميلو
Gummies = جيلاتين، جيلي
Nuts = مكسرات
Fruit = فواكه، فاكهة
Vegetables = خضار، خضروات
Cups = اكواب، كاسات، كوب، كاس
Lids = اغطية، غطا، غطاء
Straws = مصاصات عصير، شفاطات، شلمون، مزاز
Plates = صحون، اطباق، صحن
Spoons = ملاعق، ملعقة
Forks = شوك، شوكة
Knives = سكاكين، سكين
Gloves = قفازات، قلفز، جلفز، قفاز
Aprons = مرايل، مريلة
Hairnets = غطاء شعر، اغطية شعر
Masks = كمامات، كمام
Bags = اكياس، كيس، شنط
Box = علبة، صندوق
Boxes = علب، صناديق
Cartons = كراتين
Soap = صابون
Bleach = كلوركس، كلور
Sterilizer = معقم
Cleaner = منظف
Sponges = سفنج، اسفنج
Cloths = فوط، مماسح
Paper = ورق، ورقي، ورقية
Plastic = بلاستيك، بلاستيكي
Tissue = مناديل
Rolls = رولات
Roll = رول
Small = صغير، صغيرة، صغار
Medium = وسط، متوسط، متوسطة
Large = كبير، كبيرة، كبار
Mini = ميني
Plain = سادة، ساده
Diet = دايت
Light = لايت
Fresh = طازج، فريش، طازجة
Frozen = مجمد، مجمدة
Ready = جاهز، جاهزة
Sliced = شرائح، شرايح
Cut = مقطع، مقطعة، مقطعه
Seasonal = موسمية، موسمي
Cooked = مطبوخ
Grilled = مشوي، مشوية
Fried = مقلي، مقلية
Stuffed = محشي، محشية
Sweet = حلو، حلوة
Salty = مالح، مالحة
Sour = حامض
New = جديد، جديدة
Kids = اطفال
Meal = وجبة
Meals = وجبات
Drink = مشروب
Drinks = مشروبات
Sticks = اصابع، اعواد
Steak = ستيك
Balls = كرات، كور
Half = نص، نصف
Lemonade = ليموناضة، ليمونادة
Cheesecake = تشيز كيك، تشيزكيك
Filling = حشوة
Dough = عجينة، عجين
Labels = ملصقات، ستيكرات
Gas = غاز
Batteries = بطاريات
Flavour = طعم، نكهة
`);
// quantity units: singular, plural
const UNITS = {};
`carton|cartons|كرتون،كرتونة،كراتين،كرتونه،كرتونين
piece|pieces|حبة،حبه،حبات،حبتين،قطعة،قطع،حبا
box|boxes|علبة،علب،علبتين،صندوق،صناديق،بوكس،بكس
bag|bags|كيس،اكياس،كيسين
pack|packs|باكت،بكت،باكيت،بكتات،ربطة،ربطات،شدة،شدات،باك
dozen|dozen|درزن،دزينة،درازن
bottle|bottles|قارورة،قوارير،زجاجة
tray|trays|صينية،صواني،صحن،طبق،اطباق
kg|kg|كيلو،كجم،كيلوات،كغ
g|g|جرام،غرام،جم،قرام
litre|litres|لتر،ليتر
ml|ml|مل،ملي
oz|oz|اونص،اونصة
roll|rolls|رول،رولات
gallon|gallons|جالون،قالون،جوالين
can|cans|تنكة،قوطي
sack|sacks|شوال،خيشة
half|half|نص،نصف
quarter|quarter|ربع
set|sets|طقم،اطقم
bundle|bundles|حزمة،حزم`.split('\n').forEach(l => { const [one, many, list] = l.split('|'); list.split('،').forEach(w => { UNITS[ar(w)] = [one, many]; }); });
const DUAL = {}; ['كرتونين', 'حبتين', 'علبتين', 'كيسين'].forEach(w => { DUAL[ar(w)] = true; });
const NAMES = table(`
Ayoosh = عيوش
Arwa = أروى، اروي
Lujain = لجين
Aqsa = أقصى
Yusra = يسرى
Fawziah = فوزية
Omaima = أميمة
Al-Anoud = العنود، عنود
Rinad = ريناد
Jawaher = جواهر
Yasmin = ياسمين
Noura = نورة، نوره، نورا
Sarah = سارة، ساره
Fatimah = فاطمة، فاطمه
Aisha = عائشة، عايشة
Maryam = مريم
Khadijah = خديجة
Huda = هدى
Mona = منى
Amal = أمل، امال
Reem = ريم
Rana = رنا
Rania = رانيا
Hanan = حنان
Hind = هند
Abeer = عبير
Nada = ندى
Noor = نور
Lama = لمى
Lamia = لمياء
Layla = ليلى
Salma = سلمى
Samar = سمر
Sumaya = سمية
Asma = أسماء
Shahad = شهد
Ghada = غادة
Wafa = وفاء
Wijdan = وجدان
Weam = وئام
Walaa = ولاء
Waad = وعد
Dalal = دلال
Dana = دانة، دانا
Raghad = رغد
Razan = رزان
Rawan = روان
Ruba = ربى
Jana = جنى
Joud = جود
Bushra = بشرى
Basma = بسمة
Afnan = أفنان
Afrah = أفراح
Ahlam = أحلام
Alaa = آلاء
Amani = أماني
Amna = آمنة
Kholoud = خلود
Haifa = هيفاء
Hessa = حصة
Maha = مها
Manal = منال
Mashael = مشاعل
Najla = نجلاء
Nouf = نوف
Safa = صفاء
Zainab = زينب
Zahra = زهراء، زهرة
Umm = أم
Mohammed = محمد
Ahmed = أحمد
Abdullah = عبدالله
Khalid = خالد
Ali = علي
Suad = سعاد
Tahani = تهاني
Hiba = هبة، هبه
Bayan = بيان
Ghadeer = غدير
Shaimaa = شيماء
Iman = إيمان، ايمان
Ibtisam = ابتسام
Samira = سميرة
Najwa = نجوى
Amira = أميرة
Rehab = رحاب
Sahar = سحر
Faten = فاتن
Taghreed = تغريد
Areej = أريج
`);
const LET = { 'ا': 'a', 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'h', 'خ': 'kh', 'د': 'd', 'ذ': 'th', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh', 'ص': 's', 'ض': 'd', 'ط': 't', 'ظ': 'z', 'ع': 'a', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ء': '', 'پ': 'p', 'چ': 'ch', 'ڤ': 'v', 'گ': 'g' };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
// spell a word the lists don't know in English letters
function spell(w) {
  const c = [...w]; let out = '';
  c.forEach((ch, i) => {
    let e = ch in LET ? LET[ch] : ch;
    const prevCons = i > 0 && !/[aeiou]$/.test(out);
    if (ch === 'و' && prevCons) e = 'o';
    if (ch === 'ي' && prevCons) e = 'i';
    if (ch === 'ه' && i === c.length - 1 && i > 0) e = prevCons ? 'ah' : 'h';
    if (e && /^[^aeiou]/.test(e) && prevCons && c[i - 1] in LET && LET[c[i - 1]] && i < c.length) e = (i === 1 || i % 2 === 1 ? 'a' : '') + e;
    out += e;
  });
  return cap(out);
}
const own = (m, k) => Object.prototype.hasOwnProperty.call(m, k);
const noAl = w => w.length > 4 && w.startsWith('ال') ? w.slice(2) : w;
const word = w => { for (const k of [w, noAl(w)]) { if (own(BRANDS, k)) return { t: BRANDS[k], brand: true }; if (own(WORDS, k)) return { t: WORDS[k] }; if (own(PHRASES, k)) return { t: PHRASES[k] }; } return null; };

// -> { text, known }
function item(name) {
  const raw = String(name || '').trim();
  if (!HAS_AR.test(raw)) return { text: raw, known: true };
  const k = ar(raw);
  const whole = [PHRASES, BRANDS, WORDS].find(m => own(m, k));
  if (whole) return { text: whole[k], known: true };
  const toks = k.replace(/[()\[\]«»"“”.,،؛:/\\_*-]+/g, ' ').replace(/(\d)([\u0600-\u06FF])/g, '$1 $2').split(' ').filter(Boolean);
  const brands = [], parts = [{ join: '', w: [], tail: [] }];
  let known = true;
  for (let i = 0; i < toks.length; i++) {
    let hit = null, len = 0;
    for (let n = Math.min(3, toks.length - i); n >= 2 && !hit; n--) {
      const g = toks.slice(i, i + n).join(' ');
      const m = [PHRASES, BRANDS, WORDS].find(x => own(x, g));
      if (m) { hit = { t: m[g], brand: m === BRANDS }; len = n; }
    }
    let w = toks[i], cur = parts[parts.length - 1];
    if (!hit) {
      len = 1;
      if (/^\d/.test(w)) {
        const u = toks[i + 1] && UNITS[toks[i + 1]];
        cur.tail.push(u ? `${w} ${w === '1' ? u[0] : u[1]}` : w); if (u) i++; continue;
      }
      if (w === '&' || w === '+') { parts.push({ join: '&', w: [], tail: [] }); continue; }
      if (!HAS_AR.test(w)) { brands.push(cap(w)); continue; }
      if (w === 'مع' || w === 'و' || w === 'او' || w === 'بدون') { parts.push({ join: { 'مع': 'with', 'و': '&', 'او': 'or', 'بدون': 'without' }[w], w: [], tail: [] }); continue; }
      hit = word(w);
      if (!hit && w.length > 3 && w[0] === 'و') { const h = word(w.slice(1)); if (h) { hit = h; parts.push(cur = { join: '&', w: [], tail: [] }); } }
      if (!hit && w.length > 3 && (w[0] === 'ب' || w.startsWith('لل'))) { const h = word(w.startsWith('بال') ? w.slice(3) : w.startsWith('لل') ? w.slice(2) : w.slice(1)); if (h) { hit = h; parts.push(cur = { join: w[0] === 'ب' ? 'with' : 'for', w: [], tail: [] }); } }
      if (!hit) { known = false; hit = { t: spell(w) }; }
    }
    if (hit.brand && parts.length === 1) brands.push(hit.t); else cur.w.unshift(hit.t);
    i += len - 1;
  }
  const text = brands.concat(parts.map(p => [p.w.length || p.tail.length ? p.join : ''].concat(p.w, p.tail).filter(Boolean).join(' '))).filter(Boolean).join(' ');
  return { text, known };
}
function qty(q) {
  const raw = ar(q);
  if (!raw) return { text: '', known: true };
  if (!HAS_AR.test(raw)) return { text: raw, known: true };
  let known = true, last = null;
  const text = raw.replace(/٫/g, '.').replace(/(\d)([\u0600-\u06FF])/g, '$1 $2').split(' ').map(w => {
    if (/^\d/.test(w)) { last = parseFloat(w); return w; }
    if (!HAS_AR.test(w)) return w;
    if (w === 'و') return '&';
    if (w.length > 2 && w[0] === 'و' && UNITS[w.slice(1)]) { const v = w.slice(1); last = null; return '& ' + (DUAL[v] ? '2 ' + UNITS[v][1] : UNITS[v][0]); }
    const u = UNITS[w] || UNITS[noAl(w)];
    if (u) return DUAL[w] && last == null ? '2 ' + u[1] : last == null || last > 1 ? (last == null ? u[0] : u[1]) : u[0];
    const r = item(w); if (!r.known) known = false; return r.text;
  }).join(' ');
  return { text, known };
}
function person(name) {
  const raw = String(name || '').trim();
  if (!HAS_AR.test(raw)) return raw;
  return ar(raw).split(' ').map(w => {
    if (!HAS_AR.test(w)) return cap(w);
    if (w === 'و') return '&';
    if (own(NAMES, w)) return NAMES[w];
    if (w[0] === 'و' && own(NAMES, w.slice(1))) return '& ' + NAMES[w.slice(1)];
    return w.startsWith('ال') && w.length > 4 ? 'Al-' + spell(w.slice(2)) : spell(w);
  }).join(' ');
}
function branch(name) {
  const m = String(name || '').trim().match(/^(مقصف|كوفي)\s+(.+)$/);
  return m ? person(m[2]) + (m[1] === 'كوفي' ? ' Café' : '') : person(name);
}
window.JOKER_EN = { item, qty, person, branch, key: ar, hasArabic: s => HAS_AR.test(String(s || '')) };
})();
