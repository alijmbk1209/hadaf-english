// word | picture | meaning | pronunciation in Arabic letters | example | example meaning
const VOCAB_RAW = `
@1
#n Nouns · أسماء
biologist|🧬|عالم أحياء|بَيولوجِست|The biologist studies animals.|عالم الأحياء يدرس الحيوانات.
citizen|🪪|مواطن|سِتِزِن|He is a Saudi citizen.|هو مواطن سعودي.
currency|💱|عملة|كَرَنسي|The riyal is our currency.|الريال عملتنا.
exploration|🧭|استكشاف|إكسبلوريشن|Space exploration is exciting.|استكشاف الفضاء ممتع.
federation|🤝|اتحاد|فِدَريشن|The country became a federation.|صارت الدولة اتحادًا.
government|🏛️|حكومة|قَفَرنمِنت|The government built new roads.|الحكومة بنت طرقًا جديدة.
infrastructure|🌉|بنية تحتية|إنفراستركشر|Roads and bridges are infrastructure.|الطرق والجسور بنية تحتية.
reunification|🧩|إعادة توحيد|ري-يونِفِكيشن|The reunification of Germany was in 1990.|إعادة توحيد ألمانيا كانت عام ١٩٩٠.
satellite|🛰️|قمر صناعي|ساتِلايت|The satellite goes around Earth.|القمر الصناعي يدور حول الأرض.
transmission|📡|بث، إرسال|ترانزمِشن|The TV transmission stopped.|توقف البث التلفزيوني.
#n Global issues · قضايا عالمية
disease|🦠|مرض|دِزيز|The disease spread quickly.|انتشر المرض بسرعة.
economy|📈|اقتصاد|إيكونَمي|Oil helps the economy.|النفط يساعد الاقتصاد.
endangered species|🐼|أنواع مهددة بالانقراض|إندَينجَرد سبيشيز|We must protect endangered species.|لازم نحمي الأنواع المهددة بالانقراض.
fresh water|💧|مياه عذبة|فرِش ووتر|People need fresh water.|الناس يحتاجون مياهًا عذبة.
globalization|🌐|عولمة|قلوبَلايزيشن|Globalization connects countries.|العولمة تربط الدول.
global warming|🌡️|احتباس حراري|قلوبَل وورمِنق|Global warming melts the ice.|الاحتباس الحراري يذيب الجليد.
natural disaster|🌪️|كارثة طبيعية|ناتشُرَل دِزاستر|An earthquake is a natural disaster.|الزلزال كارثة طبيعية.
overpopulation|👥|اكتظاظ سكاني|أوفر-بوبيوليشن|Overpopulation is a problem in big cities.|الاكتظاظ مشكلة في المدن الكبيرة.
pollution|🏭|تلوث|بَلوشن|Cars cause pollution.|السيارات تسبب التلوث.
poverty|🪙|فقر|بوفَرتي|Many people live in poverty.|كثير من الناس يعيشون في فقر.
security|🔐|أمن|سِكيورِتي|Security is important at airports.|الأمن مهم في المطارات.
terrorism|🚫|إرهاب|تِرَرِزم|Countries work together against terrorism.|الدول تتعاون ضد الإرهاب.
traffic|🚦|زحمة، حركة المرور|ترافِك|There is a lot of traffic today.|فيه زحمة كثيرة اليوم.
unemployment|💼|بطالة|أن-إمبلويمِنت|Unemployment went down this year.|البطالة نزلت هذه السنة.
#v Verbs · أفعال
affect|💥|يؤثر على|أَفِكت|Sleep affects your grades.|النوم يؤثر على درجاتك.
establish|🏗️|يؤسس|إستابلِش|They established a new school.|أسسوا مدرسة جديدة.
initiate|▶️|يبدأ، يُطلق|إنيشِيَيت|The city initiated a new project.|المدينة أطلقت مشروعًا جديدًا.
launch|🚀|يُطلق|لونتش|They launched a rocket.|أطلقوا صاروخًا.
lose touch|📵|ينقطع التواصل|لوز تَتش|We lost touch after school.|انقطع تواصلنا بعد المدرسة.
obtain|📥|يحصل على|أوبتَين|She obtained a visa.|حصلت على تأشيرة.
#a Adjectives · صفات
accessible|♿|سهل الوصول إليه|أكسِسِبل|The park is accessible to everyone.|الحديقة سهلة الوصول للجميع.
legendary|🏆|أسطوري|لِجِندَري|He is a legendary player.|هو لاعب أسطوري.
numerous|🔢|كثير، عديد|نومِرَس|He has numerous friends.|عنده أصدقاء كثيرون.
#e Expressions · تعبيرات
take for granted|🎁|يعتبره شيئًا مضمونًا وما يقدّره|تيك فور قرانتِد|Don't take your parents for granted.|لا تعتبر وجود والديك أمرًا مضمونًا.
by the way|💬|على فكرة|باي ذا وَي|By the way, the test is tomorrow.|على فكرة، الاختبار بكرا.
fit in|🧩|يندمج مع الناس|فِت إن|He fits in well at his new school.|هو مندمج زين في مدرسته الجديدة.
in fact|☝️|في الحقيقة|إن فاكت|In fact, I love math.|في الحقيقة أحب الرياضيات.
you see|👀|تعرف، يعني (عشان توضّح)|يو سي|You see, I was very busy.|يعني، كنت مشغولًا جدًا.
@2
#n Nouns · أسماء
animation|🎬|رسوم متحركة|أنِميشن|I watched an animation film.|شاهدت فيلم رسوم متحركة.
animator|✏️|رسّام رسوم متحركة|أنِميتر|The animator draws characters.|رسّام المتحركة يرسم شخصيات.
computer generated imagery (CGI)|🖥️|صور مولّدة بالكمبيوتر|كمبيوتر جِنَريتِد إمِجري (سي جي آي)|The dragon was made with CGI.|التنين صُنع بصور الكمبيوتر.
flavor|🍦|نكهة|فلَيفَر|My favorite flavor is vanilla.|نكهتي المفضلة الفانيلا.
microscope|🔬|مجهر|مايكروسكوب|We used a microscope in the lab.|استخدمنا المجهر في المختبر.
qualification|🎓|مؤهل|كوالِفِكيشن|What qualifications do you have?|ما المؤهلات اللي عندك؟
sculptor|👨‍🎨|نحّات|سكَلبتَر|The sculptor works with stone.|النحات يشتغل بالحجر.
sculpture|🗿|منحوتة، تمثال|سكَلبتشر|This sculpture is made of ice.|هذه المنحوتة مصنوعة من الثلج.
showroom|🚘|صالة عرض|شوروم|The new cars are in the showroom.|السيارات الجديدة في صالة العرض.
staff|👔|طاقم الموظفين|ستاف|The hotel staff are friendly.|موظفو الفندق ودودون.
test tube|🧪|أنبوب اختبار|تِست تيوب|Put the water in a test tube.|حط الماء في أنبوب اختبار.
trend|📊|اتجاه سائد، ترند|ترِند|Online shopping is a big trend.|التسوق أونلاين ترند كبير.
#n Personal qualities · صفات شخصية للوظيفة
adaptability|🦎|القدرة على التكيّف|أدابتَبِلِتي|Adaptability helps you in a new job.|التكيّف يساعدك في وظيفة جديدة.
analytical skills|🧠|مهارات تحليلية|أنَلِتِكل سكِلز|Engineers need analytical skills.|المهندسون يحتاجون مهارات تحليلية.
flexibility|🤸|مرونة|فلِكسِبِلِتي|The job needs flexibility.|الوظيفة تحتاج مرونة.
honesty|🤍|أمانة، صدق|أونِستي (الـh ما تُنطق)|Honesty is very important.|الأمانة مهمة جدًا.
initiative|🙋|مبادرة|إنِشَتِف|She showed initiative at work.|أظهرت مبادرة في العمل.
integrity|⚖️|نزاهة|إنتِقرِتي|A judge must have integrity.|القاضي لازم يكون نزيهًا.
motivation|🔥|حافز، دافع|موتِفَيشن|His motivation is his family.|دافعه هو عائلته.
teamwork skills|🫱‍🫲|مهارات العمل الجماعي|تيموورك سكِلز|Football teaches teamwork skills.|الكورة تعلّم العمل الجماعي.
work ethic|⏰|أخلاقيات العمل، الاجتهاد|وورك إثِك|He has a strong work ethic.|عنده اجتهاد قوي في العمل.
#v Verbs · أفعال
design|📐|يصمّم|دِزاين|I design websites.|أصمّم مواقع.
end up|🏁|ينتهي به الأمر|إند أَب|He ended up in a different job.|انتهى به الأمر في وظيفة ثانية.
expand|↔️|يتوسّع|إكسباند|The company is expanding.|الشركة تتوسع.
experiment|⚗️|يجرّب|إكسبِرِمِنت|They experimented with new flavors.|جرّبوا نكهات جديدة.
visualize|💭|يتخيّل، يتصوّر|فِجوَلايز|Visualize the scene in your head.|تخيّل المشهد في رأسك.
#a Adjectives · صفات
challenging|🧗|صعب ومليء بالتحدي|تشالِنجِنق|The job is challenging.|الوظيفة فيها تحدٍّ.
creative|🎨|مبدع|كرييتِف|You need to be creative.|لازم تكون مبدعًا.
crucial|❗|بالغ الأهمية|كروشَل|Water is crucial for life.|الماء بالغ الأهمية للحياة.
efficient|⚡|كفء، يشتغل بلا تضييع|إفِشِنت|She is a fast and efficient worker.|هي موظفة سريعة وكفؤة.
hands-on|🛠️|عملي، بيدك|هاندز أون|I like hands-on work.|أحب الشغل العملي.
hardworking|💪|مجتهد|هارد-ووركِنق|My father is hardworking.|أبوي مجتهد.
lucky|🍀|محظوظ|لَكي|I was lucky to find this job.|كنت محظوظًا إني لقيت هالوظيفة.
miniature|🐜|مصغّر جدًا|مِنِتشَر|He makes miniature cars.|يصنع سيارات مصغّرة.
permanent|📌|دائم|بيرمَنِنت|She has a permanent job.|عندها وظيفة دائمة.
reliable|🤝|يُعتمد عليه|رِلايَبل|He is a reliable friend.|هو صديق يُعتمد عليه.
sociable|🗣️|اجتماعي|سوشَبل|Sociable people make friends easily.|الاجتماعيون يكوّنون صداقات بسهولة.
stuck|🧱|عالق|ستَك|I am stuck on this question.|أنا عالق في هالسؤال.
#e Expressions · تعبيرات
bored to death|🥱|طفشان لأبعد حد|بورد تو دِث|I was bored to death in the meeting.|طفشت بقوة في الاجتماع.
day after day|📅|يوم بعد يوم|دَي أفتر دَي|He does the same thing day after day.|يسوي نفس الشي يوم بعد يوم.
day in and day out|🔁|كل يوم بلا توقف|دَي إن آند دَي آوت|She works hard day in and day out.|تشتغل بجد كل يوم بلا توقف.
luckily|🍀|لحسن الحظ|لَكِلي|Luckily, I passed the test.|لحسن الحظ نجحت في الاختبار.
talk someone out of it|🛑|يقنعه إنه ما يسويها|توك سَموَن آوت أوف إت|I wanted to quit, but he talked me out of it.|كنت بأترك، بس أقنعني ما أسويها.
@3
#n Nouns · أسماء
appliance|🧺|جهاز منزلي|أبلايَنس|A washing machine is an appliance.|الغسالة جهاز منزلي.
character|🎭|شخصية|كارَكتَر|Who is your favorite character?|من شخصيتك المفضلة؟
exploration|🧭|استكشاف|إكسبلوريشن|Ocean exploration is difficult.|استكشاف المحيط صعب.
glass|🥛|زجاج|قلاس|The window is made of glass.|النافذة مصنوعة من الزجاج.
haircut|💇|قصّة شعر|هِيركَت|I need a haircut.|أحتاج أقص شعري.
novel|📖|رواية|نوفَل|I read a novel last week.|قرأت رواية الأسبوع الماضي.
prediction|🔮|توقّع|برِدِكشن|His prediction was right.|توقّعه كان صحيحًا.
robot|🤖|روبوت|روبوت|The robot cleans the floor.|الروبوت ينظف الأرض.
rocket|🚀|صاروخ|روكِت|The rocket went to the moon.|الصاروخ راح للقمر.
shard|🔪|شظية، كسرة زجاج|شارد|He cut his hand on a glass shard.|جرح يده بكسرة زجاج.
shipwreck|🚢|حطام سفينة|شِبرِك|Divers found an old shipwreck.|الغواصون لقوا حطام سفينة قديمة.
skyscraper|🏙️|ناطحة سحاب|سكايسكرَيبَر|This skyscraper has 100 floors.|ناطحة السحاب هذه فيها ١٠٠ دور.
steel|🔩|فولاذ، حديد صلب|ستيل|The bridge is made of steel.|الجسر مصنوع من الفولاذ.
submarine|🌊|غوّاصة|سَبمَرين|The submarine went under the sea.|الغواصة نزلت تحت البحر.
tentacle|🐙|مِجَسّ، ذراع أخطبوط|تِنتَكل|An octopus has eight tentacles.|الأخطبوط له ثمانية أذرع.
vision|👁️|رؤية|فِجَن|He has a clear vision for the future.|عنده رؤية واضحة للمستقبل.
visionary|💡|صاحب رؤية، سابق عصره|فِجَنَري|The writer was a visionary.|كان الكاتب سابقًا عصره.
whale|🐋|حوت|ويل|The whale is the biggest animal.|الحوت أكبر حيوان.
#v Verbs · أفعال
activate|🔛|يشغّل، يفعّل|أكتِفَيت|Press here to activate the alarm.|اضغط هنا عشان تفعّل المنبه.
attach|📎|يُرفق، يثبّت|أتاتش|Attach the file to the email.|أرفق الملف بالإيميل.
dive|🤿|يغوص|دايف|They dive in the Red Sea.|يغوصون في البحر الأحمر.
monitor|📹|يراقب|مونِتَر|Doctors monitor his heart.|الأطباء يراقبون قلبه.
optimize|🎯|يحسّن لأفضل أداء|أوبتِمايز|We optimized the website.|حسّنّا أداء الموقع.
#a Adjectives · صفات
gas-powered|⛽|يعمل بالبنزين|قاس-باوَرد|He has a gas-powered car.|عنده سيارة تشتغل بالبنزين.
high-speed|🚄|عالي السرعة|هاي-سبيد|We took the high-speed train.|أخذنا القطار السريع.
#e Expressions · تعبيرات
certainly|👌|بالتأكيد|سيرتَنلي|Certainly, I can help you.|بالتأكيد أقدر أساعدك.
No kidding?|😲|صدق؟ من جدك؟|نو كِدِنق|No kidding? You won?|من جدك؟ فزت؟
@4
#n Nouns · أسماء
brick|🧱|طوبة|برِك|The house is made of brick.|البيت مبني من الطوب.
classic|🎩|شيء كلاسيكي خالد|كلاسِك|This old car is a classic.|هذه السيارة القديمة كلاسيكية.
combination|🔗|مزيج، تركيبة|كومبِنَيشن|It is a combination of sweet and salty.|هو مزيج من الحلو والمالح.
compact car|🚙|سيارة صغيرة|كومباكت كار|A compact car is easy to park.|السيارة الصغيرة سهل توقفها.
frame|🖼️|هيكل، إطار|فرَيم|The bike has a light frame.|الدراجة هيكلها خفيف.
fuel|⛽|وقود|فيول|The car needs fuel.|السيارة تحتاج وقودًا.
legend|🌟|أسطورة|لِجِند|He is a football legend.|هو أسطورة كورة.
option|🔀|خيار|أوبشن|You have two options.|عندك خياران.
pedal|🚲|دوّاسة|بِدَل|Push the pedal with your foot.|ادفع الدوّاسة برجلك.
provider|📶|مزوّد خدمة|برَفايدَر|Who is your Internet provider?|من مزوّد الإنترنت عندك؟
triumph|🏅|انتصار، نجاح عظيم|ترايَمف|Winning the cup was a triumph.|الفوز بالكأس كان انتصارًا.
#v Verbs · أفعال
conduct|🔬|يُجري (تجربة، بحثًا)|كَندَكت|They conducted an experiment.|أجروا تجربة.
customize|🎛️|يخصّص حسب رغبتك|كَستَمايز|You can customize your phone.|تقدر تخصّص جوالك.
devise|📝|يبتكر، يضع خطة|دِفايز|We devised a new plan.|ابتكرنا خطة جديدة.
opt|☑️|يختار|أوبت|He opted for the cheap one.|اختار الرخيص.
#a Adjectives · صفات
bulky|📦|ضخم وياخذ مساحة|بَلكي|This bag is too bulky.|هالشنطة ضخمة مرّة.
portable|🎒|محمول، سهل النقل|بورتَبل|I have a portable speaker.|عندي سماعة محمولة.
renewable|♻️|متجدّد|رينيوَبل|Solar energy is renewable.|الطاقة الشمسية متجددة.
smooth|🧈|ناعم، سلس|سموذ|The road is smooth.|الطريق ناعم.
substantial|💰|كبير، معتبر|سَبستانشَل|He paid a substantial amount.|دفع مبلغًا كبيرًا.
surgical|🏥|جراحي|سيرجِكل|The doctor wears surgical gloves.|الدكتور يلبس قفازات جراحية.
wireless|🛜|لاسلكي|وايَرلِس|I use wireless headphones.|أستخدم سماعات لاسلكية.
#e Expressions · تعبيرات
What are you up to?|👋|وش تسوي؟ وش عندك؟|وات آر يو أَب تو|Hi, Omar! What are you up to?|هلا عمر! وش تسوي؟
What on earth . . . ?|😳|وش هذا أصلًا؟ (استغراب)|وات أون إيرث|What on earth is that?|وش هذا بالله؟
@5
#n Nouns · أسماء
badge|📛|شارة، بطاقة تعريف|بادج|The officer showed his badge.|الضابط أظهر شارته.
equipment|🧰|معدّات|إكوِبمِنت|We need camping equipment.|نحتاج معدات كشتة.
fog|🌫️|ضباب|فوق|I can't see in the fog.|ما أقدر أشوف في الضباب.
helmet|⛑️|خوذة|هِلمِت|Wear a helmet on your bike.|البس خوذة على دراجتك.
injury|🤕|إصابة|إنجَري|The player has a knee injury.|اللاعب عنده إصابة بالركبة.
intersection|🚦|تقاطع|إنتَرسِكشن|Stop at the intersection.|وقّف عند التقاطع.
knee pad|🛹|واقي ركبة|ني باد (الـk ما تُنطق)|Skaters wear knee pads.|المتزلجون يلبسون واقي ركبة.
ostrich|🪶|نعامة|أوسترِتش|An ostrich can't fly.|النعامة ما تطير.
risk|🎲|خطر، مخاطرة|رِسك|Don't take a risk on the road.|لا تخاطر في الطريق.
shock|⚡|صعقة كهربائية، صدمة|شوك|He got an electric shock.|جاته صدمة كهربائية.
snowstorm|🌨️|عاصفة ثلجية|سنوستورم|The snowstorm closed the airport.|العاصفة الثلجية قفّلت المطار.
#v Verbs · أفعال
adjust|🔧|يضبط، يعدّل|أدجَست|Adjust your mirror before you drive.|اضبط مرايتك قبل تسوق.
avoid|↩️|يتجنّب|أفويد|Avoid using your phone in the car.|تجنّب استخدام جوالك في السيارة.
crash|💥|يصطدم|كراش|The car crashed into a wall.|السيارة صدمت بجدار.
encounter|🫢|يواجه، يصادف|إنكاونتَر|We encountered a problem.|واجهنا مشكلة.
misjudge|📏|يخطئ التقدير|مِسجَدج|He misjudged the distance.|أخطأ في تقدير المسافة.
obey|🫡|يطيع، يلتزم بـ|أوبَي|Drivers must obey the law.|السائقون لازم يلتزمون بالنظام.
occur|📍|يحدث|أكير|The accident occurred at night.|الحادث صار في الليل.
pay attention|👂|ينتبه|بَي أتِنشن|Pay attention to the road.|انتبه للطريق.
prevent|✋|يمنع|برِفِنت|Seat belts prevent injuries.|حزام الأمان يمنع الإصابات.
release|🕊️|يُطلق، يحرّر|رِليس|Release the brake slowly.|حرّر الفرامل بشويش.
skid|🛞|ينزلق (السيارة)|سكِد|The car skidded on the wet road.|السيارة زحلقت على الطريق المبلول.
speed|🏎️|يسرع فوق الحد|سبيد|He was speeding when he crashed.|كان مسرعًا لما صدم.
swerve|↪️|ينحرف فجأة|سويرف|She swerved to avoid the cat.|لفّت فجأة عشان تتفادى القطة.
tailgate|🚗|يلصق في اللي قدامه|تَيلقَيت|Don't tailgate other cars.|لا تلصق في السيارات.
weave|🐍|يتنقّل بين المسارات|ويف|He weaves in and out of traffic.|يسقّط بين السيارات.
#v Verbs for injuries · أفعال الإصابات
break|🦴|يكسر|برَيك|She broke her leg.|كسرت رجلها.
burn|🔥|يحرق|بيرن|I burned my hand.|حرقت يدي.
cut|✂️|يجرح، يقطع|كَت|He cut his finger.|جرح إصبعه.
die|🥀|يموت|داي|Plants die without water.|النباتات تموت بدون ماء.
fracture|🩻|يكسر عظمة أو يشرخها|فراكتشَر|He fractured his arm.|انشعرت يده.
poke|👉|ينكز، يوخز|بوك|The stick poked him in the eye.|العود دخل في عينه.
scar|🩹|يترك ندبة|سكار|The burn scarred his hand.|الحرق ترك ندبة في يده.
slip|🍌|يزلق|سلِب|I slipped on the wet floor.|زلقت على الأرض المبلولة.
sprain|🦶|يلوي مفصلًا|سبرَين|She sprained her ankle.|لوت كاحلها.
#a Adjectives · صفات
aggressive|😠|عدواني|أقرِسِف|He is an aggressive driver.|هو سائق عدواني.
cautious|🐢|حذر|كوشَس|Be cautious in the rain.|كن حذرًا في المطر.
distracted|📱|مشتّت|دِستراكتِد|He was distracted by his phone.|كان مشتتًا بسبب جواله.
drowsy|😴|نعسان|دراوزي|Don't drive when you are drowsy.|لا تسوق وأنت نعسان.
injured|🤕|مصاب|إنجَرد|Two people were injured.|أصيب شخصان.
rude|🙄|وقح، قليل أدب|رود|It is rude to shout.|الصراخ قلة أدب.
severe|🚨|شديد، خطير|سِفير|He has a severe headache.|عنده صداع شديد.
unconscious|💤|فاقد الوعي|أنكونشَس|He was unconscious for a minute.|كان فاقد الوعي لدقيقة.
#g Reflexive pronouns · الضمائر المنعكسة
myself|🙋|نفسي|مايسِلف|I hurt myself.|عوّرت نفسي.
yourself|👉|نفسك|يورسِلف|Look at yourself.|شوف نفسك.
himself|👦|نفسه|هِمسِلف|He cut himself.|جرح نفسه.
herself|👧|نفسها|هيرسِلف|She taught herself English.|علّمت نفسها الإنجليزي.
itself|🐈|نفسه (لغير العاقل)|إتسِلف|The cat washed itself.|القطة نظّفت نفسها.
ourselves|👨‍👦|أنفسنا|أورسِلفز|We saw ourselves on TV.|شفنا أنفسنا بالتلفزيون.
yourselves|🫵|أنفسكم|يورسِلفز|Help yourselves, guys.|تفضلوا بأنفسكم يا شباب.
themselves|👥|أنفسهم|ذِمسِلفز|They hurt themselves.|عوّروا أنفسهم.
#g Conjunctions · روابط
because|❓|لأن (قبل السبب)|بِكوز|I slept because I was tired.|نمت لأني كنت تعبانًا.
so|➡️|لذلك (قبل النتيجة)|سو|I was tired, so I slept.|كنت تعبانًا، لذلك نمت.
#e Expressions · تعبيرات
I guess|🤷|أظن|آي قِس|I guess you are right.|أظن معك حق.
look at it this way|🔄|شوفها من هالزاوية|لوك أت إت ذِس وَي|Look at it this way: you are safe now.|شوفها كذا: أنت بخير الحين.
lucky day|🍀|يوم حظ|لَكي دَي|Today is my lucky day!|اليوم يوم حظي!
stuck in|🚧|عالق في|ستَك إن|We were stuck in traffic.|كنا عالقين في الزحمة.
@6
#n Nouns · أسماء
anorexia|🩺|فقدان الشهية المرضي|أنَرِكسيا|Anorexia is a serious illness.|فقدان الشهية مرض خطير.
appetite|🍽️|شهية|أبِتايت|I lost my appetite.|فقدت شهيتي.
carbohydrate|🍞|كربوهيدرات (نشويات)|كاربوهايدرَيت|Bread has carbohydrates.|الخبز فيه كربوهيدرات.
counselor|🧑‍🏫|مرشد|كاونسِلَر|Talk to the school counselor.|كلّم المرشد الطلابي.
eating disorder|🥣|اضطراب أكل|إيتِنق دِسأوردَر|A doctor can treat an eating disorder.|الطبيب يقدر يعالج اضطراب الأكل.
fitness|🏃|لياقة|فِتنِس|Running improves your fitness.|الجري يحسّن لياقتك.
peer pressure|👬|ضغط الأصحاب|بير برِشَر|Peer pressure can be dangerous.|ضغط الأصحاب ممكن يكون خطيرًا.
principle|📜|مبدأ|برِنسِبل|Honesty is my principle.|الصدق مبدئي.
self-worth|💎|تقدير الذات|سِلف-وورث|Success gave him self-worth.|النجاح أعطاه تقديرًا لذاته.
substance|🧴|مادة|سَبستَنس|This substance is harmful.|هذه المادة ضارة.
well-being|🌿|العافية، الراحة|وِل-بيِنق|Sleep is good for your well-being.|النوم زين لعافيتك.
#v Verbs · أفعال
avoid|↩️|يتجنّب|أفويد|Avoid junk food.|تجنّب الأكل السريع.
gain weight|⬆️|يزيد وزنه|قَين وَيت|He gained weight in the summer.|زاد وزنه في الصيف.
lose weight|⬇️|ينقص وزنه|لوز وَيت|She wants to lose weight.|تبي ينقص وزنها.
regain|🔄|يستعيد|ريقَين|He regained his health.|استعاد صحته.
#a Adjectives · صفات
achievable|✅|ممكن تحقيقه|أتشيفَبل|Choose an achievable goal.|اختر هدفًا ممكن تحققه.
bland|😐|بلا طعم|بلاند|The soup is bland.|الشوربة بلا طعم.
depressed|😞|مكتئب|دِبرِست|He felt depressed after the news.|حس بالاكتئاب بعد الخبر.
illegal|⛔|غير قانوني|إليقَل|Speeding is illegal.|السرعة الزايدة مخالفة للقانون.
lean|🥩|قليل الدهون|لين|Eat lean meat.|كل لحمًا قليل الدهن.
nutritious|🥗|مغذٍّ|نوترِشَس|Dates are nutritious.|التمر مغذٍّ.
old-fashioned|📻|قديم الطراز|أولد-فاشَند|My phone is old-fashioned.|جوالي طرازه قديم.
slim|🧍|نحيف، رشيق|سلِم|He is tall and slim.|هو طويل ورشيق.
#g For advice · أفعال النصيحة
should|👍|ينبغي|شُد|You should sleep early.|ينبغي تنام بدري.
ought to|👍|ينبغي (أقوى من should)|أوت تو|You ought to see a doctor.|ينبغي تشوف دكتورًا.
had better|⚠️|الأحسن لك (الأقوى)|هاد بِتَر|You had better study now.|الأحسن لك تذاكر الحين.
might|🤔|يمكن (اقتراح خفيف)|مايت|You might try this book.|يمكن تجرّب هالكتاب.
could|🤔|ممكن (اقتراح خفيف)|كُد|You could take a taxi.|ممكن تاخذ تاكسي.
#v Two-word verbs · أفعال من كلمتين
give up|🚭|يترك، يقلع عن|قِف أَب|He gave up smoking.|ترك التدخين.
put off|⏳|يؤجّل|بُت أوف|Don't put off your homework.|لا تأجّل واجبك.
take up|🥋|يبدأ هواية|تَيك أَب|I want to take up karate.|أبي أبدأ كاراتيه.
throw away|🗑️|يرمي|ثرو أوَي|Throw away the old shoes.|ارمِ الجزمة القديمة.
turn down|🙅|يرفض|تيرن داون|She turned down the job.|رفضت الوظيفة.
#v Three-word verbs · أفعال من ثلاث كلمات
cut down on|📉|يقلّل من|كَت داون أون|Cut down on sugar.|قلّل من السكر.
get along with|🤝|ينسجم مع|قِت ألونق وِذ|I get along with my brother.|أنا منسجم مع أخوي.
put up with|😤|يتحمّل|بُت أَب وِذ|I can't put up with the noise.|ما أقدر أتحمّل الإزعاج.
#e Expressions · تعبيرات
feeling down|🌧️|متضايق، نفسيته تحت|فيلِنق داون|I'm feeling down today.|أنا متضايق اليوم.
look out for myself|🛡️|أنتبه لنفسي|لوك آوت فور مايسِلف|I can look out for myself.|أقدر أنتبه لنفسي.
to be honest|🗨️|بصراحة|تو بي أونِست|To be honest, I don't like it.|بصراحة ما يعجبني.
@x1
#n Nouns · أسماء
access|🔑|وصول، دخول|أكسِس|We have access to the Internet.|عندنا وصول للإنترنت.
cell|🧫|خلية|سِل|The body has many cells.|الجسم فيه خلايا كثيرة.
composition|🧪|تركيب، مكوّنات|كومبَزِشن|They studied the composition of the rock.|درسوا تركيب الصخرة.
disinfectant|🧴|معقّم|دِسِنفِكتَنت|Use disinfectant on the table.|استخدم معقمًا على الطاولة.
immune system|🛡️|جهاز المناعة|إميون سِستَم|The immune system fights disease.|جهاز المناعة يحارب المرض.
infection|🦠|عدوى|إنفِكشن|He has an eye infection.|عنده عدوى في العين.
lead|🪨|رصاص (معدن)|لِد|Lead is a heavy metal.|الرصاص معدن ثقيل.
literacy|📚|معرفة القراءة والكتابة|لِتَرَسي|Literacy opens many doors.|القراءة والكتابة تفتح أبوابًا كثيرة.
molecule|⚛️|جزيء|مولِكيول|A water molecule is very small.|جزيء الماء صغير جدًا.
property|🏷️|خاصيّة|بروبَرتي|This plant has healing properties.|هالنبتة لها خواص علاجية.
range|🎚️|نطاق، مجموعة متنوعة|رَينج|The store has a wide range of shoes.|المحل فيه تشكيلة واسعة من الجزم.
#v Verbs · أفعال
attach|📎|يُرفق، يثبّت|أتاتش|Attach the photo here.|أرفق الصورة هنا.
carry out|📋|ينفّذ|كاري آوت|They carried out the plan.|نفّذوا الخطة.
concoct|🥣|يحضّر خلطة|كَنكوكت|She concocted a new drink.|حضّرت مشروبًا جديدًا.
ward off|🧿|يصدّ، يبعد|وورد أوف|Vitamin C helps ward off colds.|فيتامين سي يساعد على صد الزكام.
#a Adjectives · صفات
adept|🏹|ماهر|أدِبت|He is adept at chess.|هو ماهر في الشطرنج.
articulate|🎙️|فصيح|آرتِكيولِت|She is an articulate speaker.|هي متحدثة فصيحة.
conventional|📐|تقليدي|كَنفِنشَنَل|He prefers conventional methods.|يفضّل الطرق التقليدية.
integral|🧩|أساسي لا يتجزأ|إنتِقرَل|Sport is an integral part of my life.|الرياضة جزء أساسي من حياتي.
preventive|💉|وقائي|برِفِنتِف|Take preventive action.|اتخذ إجراء وقائيًا.
striking|🤩|لافت للنظر|سترايكِنق|She has striking eyes.|عيونها لافتة.
@x2
#n Nouns · أسماء
acceptance|🤗|قبول|أكسِبتَنس|Teenagers look for acceptance.|المراهقون يبحثون عن القبول.
adolescence|🧒|مراهقة|أدَلِسِنس|Adolescence is a time of change.|المراهقة وقت تغيّر.
adulthood|🧔|سن الرشد|أدَلتهُد|Adulthood brings responsibility.|الرشد يجيب المسؤولية.
attitude|😎|موقف، أسلوب تعامل|أتِتود|He has a positive attitude.|عنده نظرة إيجابية.
childhood|🧸|طفولة|تشايلدهُد|I had a happy childhood.|طفولتي كانت سعيدة.
clan|👨‍👩‍👧‍👦|عشيرة، جماعة|كلان|The whole clan came to the dinner.|العشيرة كلها جت للعشاء.
deadline|⏰|آخر موعد للتسليم|دِدلاين|The deadline is Sunday.|آخر موعد الأحد.
demand|📢|مطلب، طلب|دِماند|School has many demands.|المدرسة متطلباتها كثيرة.
equilibrium|⚖️|توازن|إيكوِلِبرِيَم|Sleep keeps your body in equilibrium.|النوم يحافظ على توازن جسمك.
expert|🎓|خبير|إكسبيرت|Ask an expert.|اسأل خبيرًا.
fad|🪀|صرعة، هبّة|فاد|It's only a fad.|هي مجرد هبّة.
flip-flop|🩴|شبشب|فلِب-فلوب|I wear flip-flops at the beach.|ألبس شبشبًا في البحر.
influence|🧲|تأثير|إنفلُوَنس|Friends have a big influence.|الأصحاب لهم تأثير كبير.
insomnia|🌙|أرق|إنسومنيا|Insomnia makes me tired.|الأرق يتعبني.
leather|👞|جلد|لِذَر|These shoes are leather.|هالجزمة جلد.
moodiness|🎭|تقلّب المزاج|مودينِس|Stress causes moodiness.|الضغط يسبب تقلب المزاج.
outlook|🌅|نظرة للحياة|آوتلُك|She has a bright outlook.|عندها نظرة متفائلة.
perception|👁️|إدراك، نظرة|بَرسِبشن|My perception of him changed.|نظرتي له تغيّرت.
plastic|🧴|بلاستيك|بلاستِك|The bottle is plastic.|القارورة بلاستيك.
pressure|🗜️|ضغط|برِشَر|He works well under pressure.|يشتغل زين تحت الضغط.
reaction|😮|ردة فعل|رِياكشن|What was his reaction?|وش كانت ردة فعله؟
resistance|🛡️|مقاومة|رِزِستَنس|Vitamins build resistance to disease.|الفيتامينات تبني مقاومة للمرض.
rubber|🛞|مطاط|رَبَر|Tires are made of rubber.|الكفرات مصنوعة من المطاط.
self-esteem|🪞|تقدير الذات|سِلف-إستيم|Sport builds self-esteem.|الرياضة تبني تقدير الذات.
stage|🪜|مرحلة|ستَيج|Every stage of life is different.|كل مرحلة من الحياة مختلفة.
strain|😩|إجهاد|سترَين|Long hours cause strain.|الساعات الطويلة تسبب إجهادًا.
stress|🤯|ضغط نفسي، توتر|سترِس|Exercise reduces stress.|الرياضة تقلل التوتر.
#v Verbs · أفعال
adapt to|🦎|يتأقلم مع|أدابت تو|He adapted to the new school.|تأقلم مع المدرسة الجديدة.
combat|🥊|يحارب|كومبات|Sleep helps combat stress.|النوم يساعد على محاربة التوتر.
deal (with)|🛠️|يتعامل مع|ديل وِذ|I can deal with this problem.|أقدر أتعامل مع هالمشكلة.
resist|✋|يقاوم|رِزِست|I can't resist chocolate.|ما أقدر أقاوم الشوكولاتة.
#a Adjectives · صفات
carefree|🏖️|بلا هموم|كيرفري|Children are carefree.|الأطفال بلا هموم.
constructive|👷|بنّاء|كَنسترَكتِف|Give constructive advice.|أعطِ نصيحة بنّاءة.
external|📤|خارجي|إكستيرنَل|He felt external pressure.|حس بضغط خارجي.
internal|📥|داخلي|إنتيرنَل|The problem is internal.|المشكلة داخلية.
tremendous|🌋|هائل|ترِمِندَس|It was a tremendous success.|كان نجاحًا هائلًا.
#e Idioms · تعبيرات
be aware of|💡|يكون مدركًا لـ|بي أوير أوف|Be aware of the danger.|كن مدركًا للخطر.
related to|🔗|له علاقة بـ|رِلَيتِد تو|His stress is related to school.|توتره له علاقة بالمدرسة.
`;
const VOCAB = {}; // unit -> [{t, kind, words:[]}]
{ let u, g;
  for (const l of VOCAB_RAW.trim().split('\n')) {
    if (l[0]==='@') VOCAB[u=l.slice(1)] = [];
    else if (l[0]==='#') VOCAB[u].push(g={kind:l[1], t:l.slice(3), words:[]});
    else { const [w,pic,ar,pron,ex,exAr] = l.split('|'); g.words.push({id:u+':'+w,u,kind:g.kind,w,pic,ar,pron,ex,exAr}); }
  } }

// base | past | participle | meaning | extra answers accepted
const VERBS = `be|was/were|been|يكون
become|became|become|يصبح
break|broke|broken|يكسر
buy|bought|bought|يشتري
come|came|come|يأتي
cut|cut|cut|يقطع
do|did|done|يفعل
drink|drank|drunk|يشرب
drive|drove|driven|يسوق
eat|ate|eaten|يأكل
fall|fell|fallen|يسقط
feed|fed|fed|يُطعم
fight|fought|fought|يقاتل
find|found|found|يجد
fly|flew|flown|يطير
get|got|gotten|يحصل على
give|gave|given|يعطي
go|went|gone|يذهب
have|had|had|يملك
hear|heard|heard|يسمع
hold|held|held|يمسك
hurt|hurt|hurt|يؤذي
know|knew|known|يعرف
leave|left|left|يغادر
lend|lent|lent|يُسلّف
lose|lost|lost|يفقد، يخسر
make|made|made|يصنع
mean|meant|meant|يقصد
meet|met|met|يقابل
pay|paid|paid|يدفع
put|put|put|يضع
read|read|read|يقرأ
ride|rode|ridden|يركب
run|ran|run|يركض
say|said|said|يقول
see|saw|seen|يرى
sell|sold|sold|يبيع
send|sent|sent|يرسل
sew|sewed|sewn|يخيط
sing|sang|sung|يغني، ينشد
sit|sat|sat|يجلس
sleep|slept|slept|ينام
speak|spoke|spoken|يتكلم
spend|spent|spent|يصرف، يقضي
steal|stole|stolen|يسرق
swim|swam|swum|يسبح
take|took|taken|يأخذ
teach|taught|taught|يعلّم
tear|tore|torn|يمزّق
think|thought|thought|يفكّر، يظن
throw|threw|thrown|يرمي
wake (up)|woke (up)|woken (up)|يستيقظ
wear|wore|worn|يلبس
win|won|won|يفوز
write|wrote|written|يكتب`.split('\n').map(l=>{const [b,p,pp,ar]=l.split('|');
  return {id:'v:'+b,b,p,pp,ar,g: b===p&&p===pp?'aaa': p===pp?'abb': b===pp?'aba':'abc'}});
