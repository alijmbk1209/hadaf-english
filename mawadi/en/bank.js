// Question bank: a sentence with a missing word and three choices, in the style of the school's revision bank.
// #b vocabulary list words:   word | sentence | answer (empty = the word) | wrong | wrong
// #t words from the lesson texts: word | Arabic | sentence | answer (empty = the word) | wrong | wrong
// #h grammar:                 sentence | answer | wrong | wrong | why
// #o vocabulary and #k grammar: the teacher's own revision questions (unit 3: #r). Same shape as #h, plus | picture | what it shows
// #r other units: questions written in the same style
const BANK_RAW = `
@1
#b
biologist|A ____ studies plants, animals, and other living things.||citizen|sculptor
citizen|He was born in Riyadh, so he is a Saudi ____.||satellite|currency
currency|The euro is the ____ of many European countries.||economy|transmission
exploration|The Russians and the Americans led the way in space ____.||pollution|unemployment
federation|The UAE is a ____ of seven emirates.||currency|satellite
government|The ____ passed a new law to protect the environment.||disease|currency
infrastructure|New roads, bridges, and airports improve a country's ____.||poverty|transmission
reunification|East and West Germany became one country again after the ____.||exploration|pollution
satellite|The first artificial ____ went around Earth in 1957.||federation|citizen
transmission|The storm stopped the ____ of TV signals for an hour.||reunification|economy
disease|Doctors are looking for a cure for this dangerous ____.||security|traffic
economy|Selling oil to other countries makes the ____ stronger.||disease|poverty
endangered species|The Arabian leopard is an ____. Very few are left.||natural disaster|economy
fresh water|You can't drink from the sea. People need ____.||natural disasters|global warming
globalization|Because of ____, you can buy the same brands in almost every country.||terrorism|poverty
global warming|The ice at the poles is melting because of ____.||unemployment|globalization
natural disaster|A flood is a ____, but a car crash is not.||fresh water|global issue
overpopulation|There aren't enough homes in the city because of ____.||exploration|fresh water
pollution|Factories that put smoke into the air cause ____.||security|unemployment
poverty|The organization gives food to families who live in ____.||traffic|currency
security|Passengers must go through ____ before they get on the plane.||pollution|economy
terrorism|Countries work together to stop ____ and keep people safe.||exploration|globalization
traffic|We were late because there was heavy ____ on the highway.||transmission|disease
unemployment|Many people lost their jobs, so ____ went up.||overpopulation|security
affect|Not getting enough sleep can ____ your grades.||launch|obtain
establish|They plan to ____ a new hospital in our city.||lose touch|affect
initiate|The school will ____ a recycling program next month.||affect|lose touch
launch|The company will ____ its new phone next week.||obtain|affect
lose touch|Call your old friends often, or you will ____ with them.||fit in|obtain
obtain|You must ____ a visa before you travel to that country.||launch|initiate
accessible|The building has ramps, so it is ____ to people in wheelchairs.||legendary|numerous
legendary|The story of the brave king is ____. Everyone knows it.||accessible|numerous
numerous|I've asked you ____ times to close the door!||legendary|accessible
take for granted|We often ____ clean water because we have it every day.|take for granted|fit in|lose touch with
by the way|I had a great time at the park. ____, did you call your brother?|By the way|In fact|You see
fit in|He was new at school, but he soon made friends and began to ____.||lose touch|take for granted
in fact|He isn't lazy. ____, he works harder than all of us.|In fact|By the way|For granted
you see|I can't come tonight. ____, I have an exam tomorrow.|You see|By the way|Fit in
#t
headquarters|مقر رئيسي|The company's ____ is in Riyadh, but it has branches in ten cities.||currency|satellite
reserves|احتياطيات|Saudi Arabia has huge oil ____ under the ground.||signals|citizens
hub|مركز|The airport is a ____ that connects three continents.||pillar|tribe
thriving|مزدهر|The country has a ____ economy, and it creates many jobs.||poor|conventional
ambitious|طموح|She is ____ and wants to become the best doctor in the country.||transparent|artificial
diversify|يُنوّع|Saudi Arabia wants to ____ its economy so it doesn't depend only on oil.||witness|bury
transparent|شفاف، واضح|If something is ____, it is open and honest.||vibrant|numerous
vibrant|نابض بالحياة|A ____ society is strong and active.||quiet|poor
legally|بشكل قانوني|He has a German passport, so he can work there ____.||suddenly|nearly
relatives|أقارب|My cousins, uncles, and aunts are my ____.||officials|astronauts
immigrant|مهاجر|An ____ is a person who comes to live in another country.||astronaut|official
#h
Look at those clouds! The sky ____ dark.|is getting|gets|get|Look تدل إن الشي يصير الحين: is + ing.
Water ____ of hydrogen and oxygen.|consists|is consisting|consist|حقيقة علمية، و Water مفرد فياخذ s.
She usually ____ tea, but today she ____ coffee.|drinks / is having|is drinking / has|drink / having|usually عادة (بسيط)، و today مؤقت (مستمر).
I ____ what you mean. Can you explain it again?|don't understand|am not understanding|doesn't understand|understand فعل تفكير ما ياخذ ing، ومع I نقول don't.
How many countries ____ since you were born?|have you visited|did you visit|do you visit|since تحتاج مضارع تام.
King Abdulaziz ____ Riyadh in 1902.|regained|has regained|was regaining|سنة محددة وانتهت: ماضي بسيط.
My grandfather ____ in the same house since 1970.|has lived|lived|lives|من 1970 للحين: مضارع تام مع has.
While you ____ in the warm sea, I am wearing a raincoat!|are swimming|swim|swam|الاثنين يصيرون الحين بنفس الوقت: are + ing.
They were having dinner when the lights ____ out.|went|were going|go|الحدث القصير بعد when ماضي بسيط.
What ____ when I called you last night?|were you doing|did you do|are you doing|كان في وسط الحدث لما اتصلت: were + ing.
We ____ the bus because we woke up late.|missed|were missing|have been missing|حدث صار وانتهى: ماضي بسيط.
____ the students ____ for the bus when it started to rain?|Were / waiting|Was / waiting|Did / waiting|students جمع: Were، والحدث الطويل مع ing.
#r
Abu Dhabi is the ____ of the United Arab Emirates.|capital|currency|citizen|capital = عاصمة. و currency عملة، و citizen مواطن.
The Saudi riyal is the national ____ of Saudi Arabia.|currency|satellite|economy|currency = عملة.
The company launched a new satellite. "To launch" means ____.|to send into space|to bring back|to look for|launch مع الأقمار الصناعية = يطلق للفضاء.
King Abdulaziz established the Kingdom in 1932. "To establish" means ____.|to set up|to give up|to turn down|establish = يؤسس، يعني set up.
We take the Internet for granted. "To take for granted" means ____.|to accept as part of life|to ask for permission|to pay a lot for|يعني نعتبره شي عادي وموجود وما نحس بقيمته.
Smoking affects your health. "To affect" means ____.|to produce a change in|to take care of|to know about|affect = يؤثر على، يعني يسبب تغيير.
A: Tell me about yourself. B: I'm from Jubail. ____, what do you do?|By the way|In fact|You see|By the way تفتح موضوع جديد. و In fact و You see تضيف معلومة.
If something is transparent, it is ____.|open and honest|strong and active|poor and weak|transparent = شفاف وواضح وصادق. أما strong and active فهي vibrant.
A thriving economy is ____.|strong and successful|poor|very old|thriving = مزدهر.
Dubai airport is a busy ____ for flights from all over the world.|hub|currency|citizen|hub = مركز رئيسي يتجمع فيه كل شي.
Too many people live in this city. This problem is called ____.|overpopulation|unemployment|pollution|over + population = زيادة السكان عن الحد.
My uncle can't find a job. ____ is a big problem in his country.|Unemployment|Terrorism|Globalization|ما فيه وظائف = unemployment بطالة.
Earthquakes and floods are examples of natural ____.|disasters|economies|governments|natural disasters = كوارث طبيعية.
Ali made many friends in his new school. He ____ quickly.|fit in|lost touch|took for granted|fit in = يندمج ويصير جزء من المكان.
I haven't called my cousin for ten years. We ____.|lost touch|fit in|launched|lose touch = ينقطع التواصل، والماضي lost.
The sun ____ in the east.|rises|is rising|rise|حقيقة ثابتة: مضارع بسيط، و The sun مفرد فياخذ s.
Listen! Somebody ____ at the door.|is knocking|knocks|knock|Listen تدل إن الشي يصير الحين: is + ing.
My father ____ to work by car every day.|goes|is going|go|every day عادة: مضارع بسيط، و My father مفرد.
Salem ____ coffee. He always drinks tea.|doesn't like|isn't liking|don't like|like فعل مشاعر ما ياخذ ing، ومع Salem نقول doesn't.
This week, I ____ with my grandparents because my parents are away.|am staying|stay|stayed|This week وضع مؤقت: مضارع مستمر.
____ it ____ a lot in winter in your city?|Does / rain|Is / rain|Do / rain|سؤال عن عادة، و it تاخذ Does والفعل بأصله.
The Americans ____ on the moon in 1969.|landed|have landed|were landing|سنة محددة وانتهت: ماضي بسيط.
I ____ in Jubail since 2018.|have lived|lived|am living|since 2018 للحين: مضارع تام.
____ you ever ____ Europe?|Have / visited|Did / visited|Have / visit|ever تجي مع المضارع التام: Have + تصريف ثالث.
Majid ____ his keys yesterday.|lost|has lost|loses|yesterday وقت محدد: ماضي بسيط.
We ____ to Dubai last summer.|didn't go|didn't went|haven't went|بعد didn't الفعل يرجع لأصله: go.
Where ____ your grandfather ____?|did / grow up|did / grew up|was / grow up|سؤال ماضي: did والفعل بأصله grow.
I met Hans three years ____.|ago|since|for|ago تجي بعد المدة مع الماضي البسيط.
He was driving home when he ____ the accident.|saw|was seeing|sees|الحدث القصير بعد when: ماضي بسيط.
While we ____ TV, the lights went out.|were watching|watched|are watching|الحدث الطويل بعد while: were + ing.
What ____ you ____ at nine o'clock last night?|were / doing|did / doing|are / doing|وسط الحدث بوقت محدد في الماضي: were + ing.
Fatima ____ asleep when the phone rang.|was|were|is|الجملة ماضي (rang) و Fatima مفرد: was.
The boys ____ playing when it started to rain.|were|was|are|The boys جمع والجملة ماضي: were.
I ____ the answer when the teacher asked me.|knew|was knowing|know|know فعل ما ياخذ ing، والجملة ماضي: knew.
This book ____ to my brother.|belongs|is belonging|belong|belong فعل ملكية ما ياخذ ing، و This book مفرد.
The population of the world ____ every year.|is increasing|increasing|are increasing|شي يتغير ويزيد: is + ing، وما نترك is.
She ____ English for five years, and she still studies it.|has studied|studied|studies|لسّا تدرسها: مضارع تام مع for.
#o
What global issue is this? (A photo of dry land with deep cracks and a dead tree)|global warming|unemployment|overpopulation|أرض متشققة من الجفاف والحر = الاحتباس الحراري.
"Vibrant" means ____.|strong and active|awake|quiet|vibrant = حيوي ونشيط، مثل vibrant society.
"Transforming" means ____.|changing completely|moving|making worse|transform = يغيّر بالكامل.
What global issue is this? (A photo of streets full of huge crowds)|overpopulation|global warming|natural disaster|زحمة ناس = زيادة السكان.
What global issue is this? (A photo of Saudi banknotes, coins, and a rising chart)|economy|endangered species|fresh water|فلوس وسهم طالع = اقتصاد.
What global issue is this? (A photo of dark smoke from factories)|pollution|traffic|security|دخان المصانع = تلوث.
"Transparent" means ____.|open and honest|unlocked|unclear|transparent = شفاف وصادق.
"Ambitious" means ____.|determined to succeed|greedy|glorious|ambitious = طموح ومصمم ينجح.
"Hub" means ____.|center|end|start|hub = مركز.
"In fact" and "you see" are ____.|expressions used to add information|expressions used to introduce a new topic|expressions that mean "be part of"|تضيف معلومة، وغالبًا مفاجئة.
"By the way" is an expression used to ____.|introduce a new topic|add surprising information|say goodbye|By the way = على فكرة، تفتح موضوع جديد.
"To launch" means ____.|to send into space|to produce a change|to accept as part of life|launch = يطلق.
What global issue is this? (A photo of a house destroyed by a storm)|natural disaster|overpopulation|global warming|بيت مدمر من عاصفة = كارثة طبيعية.
"To take for granted" means ____.|to accept as part of life|to send into space|to produce a change|يعتبره شي عادي وموجود دايم.
What global issue is this? (A photo of a tiger)|endangered species|economy|fresh water|النمر من الحيوانات المهددة بالانقراض.
"To establish" means ____.|to set up, start|to send into space|to provide a place for|establish = يؤسس.
"To affect" means ____.|to produce a change|to send into space|to accept as part of life|affect = يؤثر.
What global issue is this? (A photo of hundreds of cars that can't move)|traffic|security|economy|سيارات واقفة = زحمة سير.
"Enterprises" means ____.|businesses|schools|ideas|enterprises = شركات ومشاريع تجارية.
"Thriving" means ____.|prosperous and strong|happy|poor|thriving = مزدهر، مثل thriving economy.
"To diversify" means ____.|to make more varied|to widen|to improve|diversify = ينوّع. لا تتلخبط مع widen يوسّع.
What global issue is this? (A photo of people walking through security gates)|security|pollution|traffic|بوابات تفتيش = أمن.
What global issue is this? (A photo of clean drinking water)|fresh water|economy|endangered species|ماء عذب للشرب = fresh water.
What global issue is this? (A photo of a man with a "NEED JOB" sign)|unemployment|traffic|security|يدور وظيفة = بطالة.
"To fit in" means ____.|to be part of|to add information|to introduce a new topic|fit in = يندمج ويصير جزء من المجموعة.
"To host" means ____.|to provide a place for|to produce a change|to set up, start|host = يستضيف. و set up هي establish.
#k
A: Were people using computers in 1900? B: ____.|No, they weren't|No, they were|No, he wasn't|people جمع فالجواب they، وبعد No لازم نفي: weren't.
I ____ a neighbor from Ghana who is also my friend.|have|had|has|جار عندي الحين (is my friend)، و I تاخذ have.
When I ____ for this scholarship, I knew it was a great opportunity.|applied|apply|applying|knew ماضي، فالفعل اللي معها ماضي: applied.
The dorms are places that ____ new students settle into life in the UK.|help|are help|are helping|حقيقة عامة و places جمع: help بدون s.
The family was eating lunch when a visitor ____ at the house.|arrived|was arriving|arrives|الحدث القصير بعد when: ماضي بسيط.
Ahmed has a part-time job on Saturdays, but he ____ today.|isn't working|isn't work|doesn't work|today وضع مؤقت غير العادة: مضارع مستمر منفي.
I miss you, and sometimes I ____ really homesick.|feel|was felt|feeling|sometimes عادة، فمضارع بسيط.
What ____ of my idea?|do you think|are you think|are you thinking|think بمعنى رأيك ما تاخذ ing: do you think.
____ in your country in winter?|Does it snow|Is it snow|Does it snowing|عادة كل شتاء: Does + it + الفعل بأصله.
The students were waiting for a bus when it ____ to rain.|started|was starting|starts|حدث قصير قطع الانتظار: ماضي بسيط.
Noura ____ when the tsunami flooded the village.|was sleeping|slept|sleep|الحدث الطويل قبل when: was + ing.
We heard the news about the Space Shuttle when it ____ launched.|was|is|be|heard ماضي، و it مفرد: was launched.
Majid ____ at the trees when he saw a parrot.|was looking|was look|looked|الحدث الطويل: was + ing، وما ننسى ing.
Dubai is part of the UAE, but it ____ as many oil reserves as Abu Dhabi.|doesn't have|isn't having|isn't have|have بمعنى يملك ما تاخذ ing: doesn't have.
The moon ____ around Earth.|goes|is go|is going|حقيقة علمية ثابتة: مضارع بسيط.
The people ____ when the earthquake happened.|were sleeping|sleep|slept|الحدث الطويل و The people جمع: were + ing.
University life in Britain ____ very different from the way it is in Santo Domingo.|is|be|being|حقيقة، و life مفرد: is.
I ____ lucky when I first arrived at the university.|was|am|be|arrived ماضي، فنقول was.
A: Were you watching the football match on your smartphone? B: ____.|Yes, I was|Yes, it was|Yes, he was|السؤال عنك you، فالجواب I was.
A: Was Neil Armstrong traveling in space in June 1963? B: ____.|No, he wasn't|No, he was|No, I wasn't|Neil رجال: he، وبعد No نفي: wasn't.
The Romans were becoming a powerful nation when they ____ the Coliseum.|built|build|were build|بعد when هنا ماضي بسيط، وماضي build هو built.
Currently, the number of immigrants in our country ____.|is increasing|is increase|increases|Currently = حاليًا، شي يتغير الحين: is + ing.
I ____ the sun since I arrived.|haven't seen|hadn't see|didn't saw|since: مضارع تام haven't + التصريف الثالث.
How's it going? I hope you are well and that you ____ too hard.|aren't working|don't working|aren't work|هالأيام، وضع مؤقت: aren't + ing.
A: Was King Abdulaziz ruling the KSA in 1932? B: ____.|Yes, he was|No, he was|Yes, he wasn't|Yes مع الإثبات: he was.
Fatima was going home when she ____ her friend, Nawal.|saw|was seeing|see|الحدث القصير بعد when: saw.
In September 1971, my grandparents ____ their hometown in Greece.|left|leave|were leaving|تاريخ محدد وانتهى: ماضي بسيط.
The scientists ____ the cause of the problem.|don't understand|aren't understand|aren't understanding|understand ما تاخذ ing: don't understand.
It ____ winter here now.|is|be|was|now حاضر: is.
Most international students ____ in dorms for the first year of study.|live|are live|living|عادة و students جمع: live.
He ____ with his uncle until he can find his own place.|is living|lives|lived|until he can find = وضع مؤقت: مضارع مستمر.
The water ____. Please turn it off.|is boiling|boils|boil|يصير الحين: is + ing.
We ____ the year the first Grand Prix took place in Dubai.|don't remember|aren't remembering|aren't remember|remember ما تاخذ ing: don't remember.
@2
#b
animation|Children love ____ films such as cartoons.||qualification|showroom
animator|An ____ makes drawings move on the screen.||sculptor|official
computer generated imagery (CGI)|The dinosaurs in the movie weren't real. They were made with ____.|CGI|a microscope|a test tube
flavor|Which ice cream ____ do you like, chocolate or vanilla?||staff|trend
microscope|You can't see the cell without a ____.||showroom|sculpture
qualification|A university degree is an important ____ for this job.||flavor|trend
sculptor|The ____ made a horse out of stone.||animator|sculpture
sculpture|There is a beautiful ____ made of metal in the park.||sculptor|test tube
showroom|We went to the car ____ to look at the new models.||microscope|staff
staff|The hotel has a permanent ____ of fifty people.||flavor|trend
test tube|The scientist put the liquid in a ____ and heated it.||showroom|sculpture
trend|Working from home is a growing ____ all over the world.||staff|showroom
adaptability|The job changes all the time, so ____ is important.||honesty|animation
analytical skills|You need strong ____ to study numbers and solve problems.||flavors|showrooms
flexibility|The working hours change every week, so the job needs ____.||integrity|honesty
honesty|He found the money and gave it back. I respect his ____.||adaptability|flexibility
initiative|Don't wait for orders. Show some ____!||flavor|staff
integrity|A judge must have ____. He must never take money to change his decision.||flexibility|animation
motivation|A good teacher gives students the ____ to study harder.||qualification|staff
teamwork skills|You will work with a big group, so you need good ____.||test tubes|trends
work ethic|She is never late and always finishes her work. She has a strong ____.||trend|flavor
design|Engineers ____ new cars on computers before they build them.||end up|expand
end up|If you don't plan your future, you may ____ in a job you hate.||design|visualize
expand|The company wants to ____ and open shops in other countries.||visualize|end up
experiment|Food scientists ____ with different flavors to make new products.||expand|end up
visualize|Close your eyes and try to ____ your dream house.||expand|end up
challenging|Climbing that mountain was ____, but we enjoyed it.||miniature|sociable
creative|She always has new ideas. She is very ____.||stuck|permanent
crucial|Clear communication is ____ for a team's success.||lucky|miniature
efficient|This machine is ____. It does the job fast and wastes nothing.||sociable|stuck
hands-on|I prefer ____ training to reading about it in a book.||lucky|stuck
hardworking|He studies six hours every day. He is very ____.||lucky|miniature
lucky|You were ____ that the car didn't hit you!||reliable|crucial
miniature|He collects ____ cars that fit in his hand.||crucial|sociable
permanent|This isn't a summer job. It's a ____ one.||miniature|stuck
reliable|You can trust Ahmed to finish on time. He is ____.||stuck|miniature
sociable|Fahad loves meeting new people. He is very ____.||efficient|permanent
stuck|The elevator stopped, and we were ____ inside for an hour.||reliable|sociable
bored to death|The film was three hours long and nothing happened. I was ____.||day after day|hands-on
day after day|He wears the same shirt ____. He should wash it!||bored to death|luckily
day in and day out|A nurse works hard ____ to help sick people.||bored to death|luckily
luckily|I forgot my wallet, but ____ my friend had some money.||day after day|by the way
talk someone out of it|I wanted to buy a motorcycle, but my father ____.|talked me out of it|ended up|was bored to death
#t
daily grind|الروتين اليومي الممل|He took a vacation because he was tired of the ____.||cover letter|special effects
associated|مرتبط بـ|Clay is usually ____ with artists, not with car companies.||buried|stuck
internship|تدريب عملي|During the summer ____, students learn how a real company works.||résumé|salary
résumé|سيرة ذاتية|Send us your ____ with your education and work experience.||blueprint|ruins
cover letter|خطاب تقديم|Attach a ____ that explains why you want the job.||test tube|blueprint
blueprint|مخطط هندسي|An engineer must be able to read a ____ before building a road.||cover letter|résumé
ruins|آثار، أطلال|Archaeologists found the ____ of an ancient city under the ground.||trends|branches
fluent|طليق|She lived in London for ten years, so she is ____ in English.||painstaking|sterile
outgoing|منفتح اجتماعيًا|A TV host must be friendly and ____, not shy.||unpaid|sterile
painstaking|يحتاج دقة وتعبًا|Digging up old buildings slowly and carefully is ____ work.||fast|outgoing
cope with|يتحمّل ويتعامل مع|The workers must be able to ____ very high temperatures.||look out|end up
satisfaction|رضا|I love helping people. I get a lot of ____ from my job.||accommodation|qualification
#h
I ____ for my keys for an hour, and I still haven't found them.|have been looking|have looked|am looking|له ساعة ولسّا يدوّر: have been + ing.
She ____ five emails so far this morning.|has written|has been writing|is writing|five emails عدد: المضارع التام البسيط.
How long ____ at this school?|have you been studying|have you studying|are you studying|How long تسأل عن المدة: have you been + ing.
He has worked for three companies ____ he left college.|since|for|while|he left college نقطة بداية: since.
They have been living here ____ a long time.|for|since|from|a long time مدة: for.
My brother is really good ____ problems.|at solving|in solving|at solve|good at وبعدها ing.
Are you interested ____ for a newspaper?|in writing|at writing|in write|interested in وبعدها ing.
The hospital opens ____ 8 a.m. ____ weekdays.|at / on|on / in|in / at|الساعة at، و weekdays مع on.
The engineer ____ designed this bridge won a prize.|who|which|whose|engineer شخص: who.
That's the laptop ____ stopped working yesterday.|which|who|where|laptop شي: which.
While Omar ____ the car, his brother was cleaning the garage.|was washing|washed|washes|حدثان طويلان بنفس الوقت مع while.
What ____ Sara and Huda ____?|do / do|does / do|do / does|Sara and Huda جمع: do، والفعل بأصله do. يعني وش يشتغلون؟
#r
A person who makes shapes and models from clay is a ____.|sculptor|scientist|biologist|sculptor = نحّات.
Matthew created several new ____ of ice cream.|flavors|staff|qualifications|flavors = نكهات.
A: Is this job only for the summer? B: No, it's ____. I can stay for many years.|permanent|miniature|stuck|permanent = دائم.
Clear communication is crucial for a team. "Crucial" means ____.|very important|very difficult|very boring|crucial = مهم جدًا وما نستغني عنه.
He works with miniature cars. "Miniature" means ____.|very small|very fast|very expensive|miniature = مصغّر.
I'm bored to death. This means I am ____.|very bored|very sick|very sad|bored to death = طفشان مرة، مو معناها موت.
She does the same thing day in and day out. This means she does it ____.|every day in the same way|only once a week|in a new way each day|day in and day out = كل يوم نفس الشي.
My father talked me out of buying a motorcycle. This means I ____ it.|didn't buy|bought|sold|talk someone out of it = يقنعه إنه ما يسويه.
I missed the bus, but ____ my brother drove me to school.|luckily|day after day|bored to death|luckily = لحسن الحظ.
You can trust him with money. He is known for his ____.|honesty|animation|trend|honesty = أمانة.
If you apply for a job, you should send a cover letter and a ____.|résumé|blueprint|showroom|résumé = سيرة ذاتية.
A summer ____ gives students work experience.|internship|sculpture|flavor|internship = تدريب عملي.
Engineers read ____ before they build roads.|blueprints|novels|test tubes|blueprint = مخطط هندسي.
Khalid loves talking to new people. He is ____.|sociable|stuck|miniature|sociable = اجتماعي.
A big company ____ its business to other countries.|expands|ends up|visualizes|expand = يتوسّع.
How long ____ you ____ on TV?|have / been working|are / been working|have / working|How long مع شي مستمر: have you been + ing.
Yousef ____ at the bank since he left high school.|has been working|is working|works|since وهو لسّا يشتغل: has been + ing.
They ____ football for two hours. They are tired.|have been playing|are playing|has been playing|They تاخذ have، والمدة for two hours: have been + ing.
How many books ____ this year?|have you read|have you been reading|are you reading|How many عدد: المضارع التام البسيط.
The writer ____ ten novels so far.|has written|has been writing|writes|ten novels عدد: has written.
My sister has been studying ____ three hours.|for|since|at|three hours مدة: for.
We have known each other ____ 2020.|since|for|in|2020 نقطة بداية: since.
I have been living here ____ I was a child.|since|for|during|I was a child نقطة بداية: since.
Salim is good at ____ cars.|designing|design|to design|بعد حرف الجر at الفعل ياخذ ing.
Nora is interested in ____ a doctor.|becoming|become|to become|بعد حرف الجر in الفعل ياخذ ing.
What does your brother ____? He's a pilot.|do|does|doing|does موجودة، فالفعل بأصله: do.
An animator ____ in a team.|works|work|is work|An animator مفرد وعمل دائم: works.
Where ____ your parents work?|do|does|are|your parents جمع: do.
Our meeting is ____ Monday ____ 10 o'clock.|on / at|in / at|at / on|الأيام مع on، والساعة مع at.
The interns work ____ the morning.|in|on|at|نقول in the morning. أما at فمع night.
I start my new job ____ June.|in|on|at|الشهور مع in.
A reporter is a person ____ asks people questions.|who|which|where|person شخص: who.
This is the machine ____ makes ice cream.|which|who|whose|machine شي: which.
Workers ____ are reliable get better jobs.|who|which|whose|Workers أشخاص: who.
While I was cooking, my brothers ____ the table.|were setting|was setting|are setting|حدثين مع بعض في الماضي، و my brothers جمع: were + ing.
Ali ____ English lessons because he wants to be a tour guide.|has been taking|have been taking|been taking|Ali مفرد: has، وما نترك has قبل been.
____ your friend ever ____ a job interview?|Has / had|Have / had|Has / have|your friend مفرد: Has، وبعدها التصريف الثالث had.
I ____ five messages since this morning.|have sent|have been sending|am sending|five messages عدد: المضارع التام بدون ing، حتى مع since.
Sami ____ his homework since four o'clock. He is still busy.|has been doing|has done|is doing|مدة ولسّا ما خلص: has been + ing.
I ____ Omar since 2020.|have known|have been knowing|know|know ما تقبل ing، حتى مع المدة.
#o
Someone who is "creative" is ____.|good at coming up with new ideas|always on time|very quiet|creative = مبدع.
"Initiative" means ____.|taking action without being told|working well with others|being honest and truthful|initiative = المبادرة، تسوي الشي بدون ما أحد يقول لك.
Someone with good "skills" is ____.|able to do something well|always late|lazy|skills = مهارات.
"Honesty" is ____.|being truthful and reliable|being unkind|being lazy|honesty = الأمانة والصدق.
An "intelligent" person is ____.|smart and knowledgeable|stupid|lazy|intelligent = ذكي.
A "reliable" person is ____.|always on time and can be counted on|untrustworthy|lazy|reliable = يُعتمد عليه.
"To talk someone out of it" means ____.|to convince them to do something different|to say an event was positive|to be very bored|يقنعه إنه ما يسويه.
"Integrity" means ____.|being honest and having strong moral principles|being lazy|being dishonest|integrity = النزاهة.
A "hardworking" person ____.|puts in a lot of effort|is always lazy|never finishes their work|hardworking = مجتهد.
Someone who is "organized" is ____.|good at keeping things tidy and planned|messy|lazy|organized = منظم.
Someone who is "sociable" ____.|enjoys spending time with others|is shy|is quiet|sociable = اجتماعي.
A person with a good "work ethic" is ____.|always on time and hardworking|always complaining|a person who never finishes work|work ethic = أخلاقيات العمل.
"Day after day" and "day in and day out" mean ____.|following the same pattern|very bored|changing every day|كل يوم نفس الشي.
"Bored to death" means ____.|very bored|very sick|very afraid|طفشان مرة، مو معناها موت.
"Luckily" is used to say that an event was ____.|positive|boring|difficult|luckily = لحسن الحظ، شي إيجابي.
A person who is "efficient" ____.|works quickly and well|is always late|is lazy|efficient = كفء، يشتغل بسرعة وإتقان.
"Teamwork" is about ____.|working together with others|working alone|being a leader|teamwork = العمل الجماعي.
Someone who is "friendly" is ____.|kind and welcoming|shy|angry|friendly = ودود.
#k
Adnan ____ books for years, but he hasn't received an award yet.|has been writing|has write|has been write|for years مدة: has + been + ing.
The actor ____ was playing the lead role was very funny.|who|which|where|actor شخص: who.
I ____ this book for three weeks.|have been using|have use|have been use|مدة: have + been + ing.
He's good at ____ computers.|using|use|used|بعد حرف الجر at: ing.
The products ____ they launched this week are selling well.|which|who|where|products أشياء: which.
Adnan is a bus driver. He ____ a city bus.|drives|drive|driving|وظيفته كل يوم و He: drives.
I ____ English for six years.|have been studying|have been study|have study|for six years مدة: have + been + ing.
My father ____ at many different jobs during his career.|has worked|has been working|has been work|many jobs عدد: has worked بدون ing.
Fahd likes to play tennis ____ his free time.|in|at|on|in his free time، احفظها كذا.
Isn't that the book ____ you were reading last week?|which|who|where|book شي: which.
How long ____?|have you been skating|have you skating|have you been skate|How long مدة: have you been + ing.
It was raining while Yahya ____ the car.|was washing|was wash|washed|while حدثين مع بعض: was + ing.
The new driver ____ started work yesterday is very quiet.|who|which|where|driver شخص: who.
That isn't the job ____ he applied for.|which|who|whose|job شي: which.
I ____ a job for three months, and I still haven't found one.|have been looking for|have looking for|have been look for|مدة ولسّا يدور: have + been + ing.
The people were talking while they ____ for a bus.|were waiting|were wait|waited|while مع they: were + ing.
Fatima was talking on her cell phone while she ____.|was shopping|shopped|was shopped|while حدثين مع بعض: was + ing.
She's not interested in ____ in the computer industry.|working|worked|work|بعد حرف الجر in: ing.
Ahmed works ____ weekdays.|on|at|in|الأيام و weekdays مع on.
What ____ your uncle ____? He's a writer.|does / do|do / does|is / do|your uncle مفرد: does، وبعدها الفعل بأصله do.
Ahmed is a teacher. He ____ in a high school.|teaches|teaching|teach|He مع مضارع بسيط: teaches (نضيف es).
I ____ six books.|have lost|have been lose|have been losing|six books عدد: have + التصريف الثالث lost.
Faisal was listening to the radio while he ____.|was studying|studied|was study|while حدثين مع بعض: was + ing.
I'd like to introduce you to the person ____ organized the conference.|who|which|whose|person شخص: who.
Hameed is a journalist. He ____ for a newspaper.|works|working|work|He مع وظيفة دايمة: works.
I'm not very good at ____ in public.|speaking|spoke|speak|بعد حرف الجر at: ing.
Where ____ Omar and Ali ____? They work in a hospital.|do / work|does / works|are / work|Omar and Ali جمع: do، والفعل بأصله.
Fahd is a pilot. He ____ planes.|flies|flying|fly|fly مع He تصير flies (y تنقلب ies).
How long ____ at it?|have you been working|have you working|have you been work|How long مدة: have you been + ing.
I ____ three teachers.|have had|have have|have been having|three عدد، والتصريف الثالث لـ have هو had.
Adnan works ____ night.|at|in|on|نقول at night. أما morning و evening فمع in the.
How many pages of that book ____?|have you read|have you been reading|have you been read|How many عدد: have you + التصريف الثالث.
They're interested in ____ outdoors.|working|worked|work|بعد حرف الجر in: ing.
@3
#b
appliance|A dishwasher is a useful kitchen ____.||character|novel
character|The main ____ in the story is a young pilot.||rocket|appliance
exploration|Submarines are used for the ____ of the deep ocean.||haircut|steel
glass|Be careful! The table is made of ____ and it can break.||steel|tentacle
haircut|Your hair is too long. You need a ____.||shipwreck|vision
novel|Jules Verne wrote an adventure ____ about a trip to the moon.||prediction|shard
prediction|His ____ came true: people really did travel to the moon.||tentacle|appliance
robot|In the future, a ____ will do the cleaning and the cooking.||whale|novel
rocket|The astronauts traveled into space in a ____.||submarine|skyscraper
shard|He cut his foot on a ____ of broken glass.||vision|whale
shipwreck|The divers found gold inside an old ____ at the bottom of the sea.||skyscraper|rocket
skyscraper|The Burj Khalifa is the tallest ____ in the world.||shipwreck|submarine
steel|The bridge is strong because it is made of ____.||glass|vision
submarine|A ____ can travel under the water for weeks.||rocket|skyscraper
tentacle|The octopus held the fish with a long ____.||shard|haircut
vision|The leader had a clear ____ of what the country would be like in 2030.||haircut|tentacle
visionary|He imagined smartphones fifty years ago. He was a real ____.||appliance|robot
whale|A ____ lives in the sea, but it is not a fish.||tentacle|robot
activate|Press the red button to ____ the alarm.||dive|attach
attach|Don't forget to ____ the photo to your email.||dive|monitor
dive|You need special equipment to ____ to the bottom of the sea.||attach|activate
monitor|Cameras ____ the building day and night.||dive|attach
optimize|Engineers ____ the system so that it uses less energy.||dive|attach
gas-powered|Electric cars are cleaner than ____ cars.||high-speed|intelligent
high-speed|The ____ train takes only two hours from Makkah to Madinah.||gas-powered|obsolete
certainly|A: Could you help me? B: ____. What do you need?|Certainly|No kidding|Obsolete
No kidding?|A: I won a new car! B: ____ That's amazing!||Certainly not.|How about it?
#t
witness|يشهد، يرى بعينه|Thousands of people came to ____ the opening of the time capsule.||withstand|monitor
obsolete|قديم وما عاد يُستخدم|Typewriters are ____ now because everyone uses computers.||brand-new|brilliant
time capsule|كبسولة زمنية|They buried a ____ with letters for people to open in 50 years.||shipwreck|fairy tale
bobby pin|مشبك شعر|She used a ____ to keep her hair in place.||safety belt|fingerprint
brand-new|جديد تمامًا|This car is ____. Nobody has driven it before.||used|obsolete
used|مستعمل|I can't afford a new car, so I'll buy a ____ one.||brand-new|high-tech
vault|خزنة محصّنة|The bank keeps its gold in a strong ____.||purse|novel
withstand|يصمد أمام|The building was designed to ____ strong earthquakes.||witness|gather
gather|يتجمّع|Hundreds of people will ____ outside the stadium tonight.||withstand|bury
rust|صدأ|The old car was covered in ____ because of the water.||fuel|glass
catch on|ينتشر ويصير مشهورًا|People thought fast food would never ____, but now it's everywhere.||run out|come on
inflation|تضخم، غلاء الأسعار|Things cost more every year because of ____.||exploration|ventilation
fingerprint|بصمة الإصبع|The door has no key. It opens when it recognizes your ____.||haircut|footprint
unearth|يستخرج من تحت الأرض|In 2057, they will ____ the car that we buried today.||bury|attach
#h
Khalid isn't coming to the match, ____ he?|is|isn't|does|الجملة منفية بـ isn't، فالذيل مثبت: is.
You have finished your homework, ____?|haven't you|didn't you|have you|المساعد have والجملة مثبتة: haven't you.
They won the final last week, ____ they?|didn't|did|weren't|won ماضي بسيط مثبت: didn't.
Nora doesn't like coffee, ____ she?|does|doesn't|is|الجملة منفية بـ doesn't: الذيل does.
Why don't we ____ a movie tonight?|watch|watching|to watch|بعد Why don't we الفعل بأصله.
How about ____ dinner at that new restaurant?|having|have|to have|بعد How about ing.
Look at the time! We ____ late if we don't hurry.|will be|will being|are be|بعد will الفعل بأصله.
My parents ____ to Abha tomorrow. They have already bought the tickets.|are flying|fly to|will probably flying|شي مرتّب ومجدول: مضارع مستمر للمستقبل.
At this time next week, we ____ our final exams.|will be taking|take|will taking|وسط الحدث بوقت محدد بالمستقبل: will be + ing.
I'm not sure, but ____ I'll study medicine.|maybe|probably be|certainly not|not sure يعني مو متأكد: maybe.
The phone is ringing. I ____ it!|'ll answer|am going to answering|answered|قرار بنفس اللحظة: I'll.
____ they going to be traveling by train?|Are|Will|Do|مع going to نحتاج be، و they تاخذ Are.
#r
Who witnessed the crime? "To witness something" means ____.|to see|to give evidence|to help|witness هنا يعني يشوف الشي بعينه وهو يصير.
Tamim won't come, ____ he?|will|won't|is|الجملة منفية بـ won't، فالذيل مثبت: will.
Some people use their cars to get around the city, ____ they?|don't|do|aren't|use مضارع بسيط مثبت: don't.
Mubarak ____ to swim today.|is going|will|will be|فيه to بعد الفراغ: is going to swim.
KFC restaurants are a type of fast ____ restaurants.|food|drinks|appliances|fast food = أكل سريع.
Saudi Arabia has ____ of the future called 2030.|a vision|an invention|a dream|رؤية 2030 = Vision 2030.
People called Jules Verne ____ because he imagined things that became reality in the future.|a visionary|an inventor|a character|visionary = صاحب رؤية سابق عصره. هو تخيّلها وما اخترعها.
I ____ swimming today in the evening.|am going to be|am going to|going to be|بعد الفراغ ing، فنحتاج be: am going to be swimming.
If you can't buy a brand-new car, you can buy ____ car. It will be cheaper.|a used|a visionary|a flying|used = مستعمل، عكس brand-new.
If something is obsolete, it means ____.|outdated|complete|high-tech|obsolete = قديم وما عاد يُستخدم.
When are you going to arrive ____?|tomorrow|last night|yesterday|going to مستقبل، والباقي كلمات ماضي.
Cookers, stoves, and microwaves are some examples of kitchen ____.|appliances|decorations|lights|appliances = أجهزة منزلية.
Girls use ____ pins to keep their hair in a nice way.|bobby|safety|capsule|bobby pin = مشبك شعر. و safety pin دبوس للملابس.
Robots ____ help people.|are going to|are going to be|are going|بعد الفراغ فعل بأصله (help): are going to.
Will you ____ relaxing on the beach?|be|to be|being|المستقبل المستمر: Will you be + ing.
How about ____?|swimming|swim|to swim|بعد How about الفعل مع ing دايم.
Let's ____ our friend.|visit|to visit|visiting|بعد Let's الفعل بأصله.
We came late last night, ____ we?|didn't|did|don't|came ماضي مثبت، فالذيل منفي: didn't.
A crowd of people gathered outside the courthouse in Tulsa. "To gather" means ____.|to come together|to separate|to join|gather = يتجمّع في مكان واحد. أما join فمعناها ينضم.
Maybe I ____ travel to Makkah.|will|am going|will be|Maybe تعني مو متأكد، وبعد الفراغ فعل بأصله (travel): will.
____ they ____ playing the next match?|Are / going to be|Are / going to|Is / going to be|they تاخذ Are، وبعد الفراغ ing فنحتاج be.
Jules Verne wrote several adventure ____ such as From the Earth to the Moon.|novels|centuries|visions|adventure novels = روايات مغامرات.
A: This robot can do the housework such as cooking. B: No kidding! "No kidding" is used to ____.|express pleasant surprise|say yes|say no|No kidding = من جدك؟ تقولها لما تستغرب من شي حلو. و Certainly هي اللي معناها نعم.
A: Are you coming with us? B: Certainly. "Certainly" means ____.|Yes|No|No kidding|Certainly = بالتأكيد، يعني نعم. و No kidding للاستغراب.
Sa'ad ____ in Riyadh these days to meet his relatives.|is staying|are staying|stay|these days وضع مؤقت: مضارع مستمر، و Sa'ad مفرد فياخذ is.
Cars ____ fly in the future.|will|are going|will be|بعد الفراغ فعل بأصله (fly): will. ولو تبي going لازم معها to.
This building can withstand an earthquake. "To withstand" means ____.|to resist|to observe|to oppose|withstand = يصمد ويقاوم.
The car was lowered into a concrete vault. "Vault" means ____.|a safe|a can|a measure|vault = خزنة محصّنة، و safe هنا اسم معناه خزنة، مو صفة "آمن".
It rains in winter, ____ it?|doesn't|isn't|does|rains مضارع بسيط مثبت، فالذيل doesn't.
Hamad was in the barber shop. He paid 100 SR for his new ____.|haircut|shirt cut|finger cut|barber shop = محل حلاقة، فالجواب haircut قصّة شعر.
____ will you get there? By bus.|How|What|Where|الجواب وسيلة مواصلات (By bus): How.
My cousin ____ for a big company as a computer scientist. He is happy with his job.|works|work|are working|وظيفة دائمة: مضارع بسيط، و cousin مفرد (He) فياخذ s.
Students are excited today, ____ they?|aren't|are|don't|الجملة مثبتة بـ are، فالذيل aren't.
Why don't we ____ to Taif?|travel|to travel|travelling|بعد Why don't we الفعل بأصله: بدون to وبدون ing.
____ are you going to do in the summer? – I'll take an English course.|What|When|Where|الجواب عن الشي اللي بيسويه (ياخذ دورة) مو عن وقت ولا مكان، فالسؤال بـ What.
It isn't a good idea, ____ it?|is|isn't|does|الجملة منفية بـ isn't، فالذيل مثبت: is.
Omar ____ for Riyadh tomorrow in the morning.|is leaving|leave|left|tomorrow وخطة مرتّبة: مضارع مستمر، و Omar مفرد فياخذ is.
____ will you go next week? To Jeddah.|Where|How|When|الجواب مكان (To Jeddah)، فالسؤال بـ Where. و next week موجودة أصلًا في السؤال، فمو When.
@4
#b
brick|The workers used red ____ to build the wall.|bricks|pedals|legends
classic|This 1957 car is a ____. People still love its design.||provider|brick
combination|The dish is a delicious ____ of rice, meat, and spices.||pedal|provider
compact car|It's hard to park here, so I need a ____.||pedal|legend
frame|My bike has a strong metal ____, but it isn't heavy.||fuel|option
fuel|The plane stopped in Dubai to get more ____.||pedals|frame
legend|Pelé was a football ____. The whole world knew him.||brick|fuel
option|You can pay by card or in cash. You have more than one ____.||triumph|pedal
pedal|The first bikes didn't have a ____ to push with your foot.||provider|legend
provider|The Internet is slow. We should change our service ____.||option|triumph
triumph|After years of losing, winning the cup was a great ____.||frame|fuel
conduct|Scientists ____ experiments to test new medicines.||opt|customize
customize|You can ____ the car by choosing the color and the seats.||conduct|opt
devise|The engineers must ____ a new way to save energy.||opt|pack
opt|Many customers ____ for the cheaper model.||devise|conduct
bulky|The old sofa is too ____ to go through the door.||wireless|renewable
portable|This speaker is ____. You can take it anywhere.||bulky|surgical
renewable|Wind and sun are ____ sources of energy.||surgical|bulky
smooth|The new road is so ____ that you can't feel the car moving.||bulky|surgical
substantial|He paid a ____ amount of money for the house: three million riyals.||wireless|portable
surgical|The doctor washed his hands and picked up the ____ instruments.||renewable|bulky
wireless|I don't need a cable. My mouse is ____.||surgical|bulky
What are you up to?|A: Hi, Omar! ____ B: Not much. I'm watching a game.||What on earth is that?|Whose is it?
What on earth . . . ?|____ is that strange noise?|What on earth|What are you up to|By the way
#t
inconceivable|لا يمكن تخيّله|In the past, a world without cash was ____. Nobody could imagine it.||practical|loyal
impractical|غير عملي|High heels are ____ for climbing a mountain.||rechargeable|loyal
status symbol|رمز مكانة اجتماعية|He bought the expensive watch as a ____, not to tell the time.||credit card|board game
franchise|فرع بترخيص من شركة|He opened a ____ of a famous coffee company in Jubail.||discount|wallet
revolutionize|يغيّر جذريًا|The Internet ____ the way we communicate.|revolutionized|charged|parked
cash in on|يستغل الشي عشان يربح|Stores ____ on the World Cup by selling team shirts.|cash in|turn off|sign for
afford|يقدر على ثمنه|I'd like that car, but I can't ____ it. It's too expensive.||store|accept
ordinary|عادي|It isn't special. It looks like an ____ bike.||inconceivable|individual
rechargeable|قابل للشحن|The clock uses ____ batteries, so you don't have to buy new ones.||impractical|loyal
loyal|وفيّ|The store gives special prices to its ____ customers.||bulky|embarrassed
fragrance|عطر، رائحة طيبة|This soap leaves a nice ____ on your skin.||gravity|discount
#h
The telephone ____ by Alexander Graham Bell in 1876.|was invented|invented|has been invented|سنة محددة: ماضي مجهول was + p.p.
More electric cars ____ in the next ten years.|will be sold|will sell|are sold|مستقبل مجهول: will be + p.p.
These watches ____ in Switzerland.|are made|is made|are making|watches جمع ومضارع مجهول: are made.
A lot of money ____ on advertising every year.|is spent|are spent|spends|money ما ينعد فياخذ is.
The card ____ by millions of people since 1950.|has been used|was used|is used|since تحتاج مضارع تام مجهول: has been used.
This is ____ suitcase in the world.|the most expensive|more expensive|the expensivest|تفضيل على الكل مع صفة طويلة: the most.
Today's phones are much ____ than old ones.|lighter|lightest|more light|مقارنة بين اثنين وصفة قصيرة: lighter than.
The new model isn't as ____ as the old one.|heavy|heavier|heaviest|بين as و as الصفة بشكلها العادي.
Your idea ____ like a great plan!|sounds|smells|tastes|الفكرة نسمعها: sounds like.
A: Whose jackets are ____? B: They're ____.|these / ours|this / our|those / their|jackets جمع: these، ولحالها بدون اسم: ours.
These shoes aren't ____ for me. I need a bigger size.|big enough|enough big|too big|enough بعد الصفة، ويبي مقاس أكبر.
I like the blue shirt, but Ali prefers the green ____.|one|ones|it|shirt مفرد: one.
#r
You can carry this bike easily. It is ____.|portable|bulky|renewable|portable = سهل الحمل والنقل.
The old computer was bulky. "Bulky" means ____.|large and hard to carry|small and light|new and expensive|bulky = ضخم ويصعب حمله.
Our grandparents thought video calls were inconceivable. This means ____.|impossible to imagine|easy to use|very cheap|inconceivable = ما ينتخيّل.
An expensive car can be a status symbol. It shows that a person ____.|has a high social position|drives very well|needs a loan|status symbol = شي يبيّن مكانة صاحبه.
The Internet revolutionized the way we learn. "To revolutionize" means ____.|to greatly change|to turn back|to protest|revolutionize = يغيّر تغيير كبير.
Doctors use ____ instruments in operations.|surgical|portable|smooth|surgical = جراحي.
A: ____ are you up to? B: I'm fixing my bike.|What|How|Who|What are you up to? = وش تسوي الحين؟
A: What on earth is that? The speaker is ____.|surprised|sleepy|hungry|What on earth تعبير عن الاستغراب.
Solar energy is ____. It never runs out.|renewable|bulky|surgical|renewable = متجدد.
The first bikes had a ____ made of wood.|frame|fuel|provider|frame = هيكل.
Buyers can customize the car. This means they can ____.|change it the way they like|sell it quickly|drive it for free|customize = يعدله على ذوقه.
Cars, planes, and trucks need ____ to move.|fuel|bricks|pedals|fuel = وقود.
I left my wallet at home, so I paid by credit ____.|card|cash|check|credit card = بطاقة ائتمان.
You have two ____: you can go by car or by train.|options|frames|legends|options = خيارات.
This car ____ in Italy.|is made|makes|made|السيارة ما تسوي نفسها: مجهول is + تصريف ثالث.
The first pedals ____ in 1839.|were introduced|introduced|was introduced|pedals جمع والوقت ماضي: were introduced.
Gravity was discovered ____ Isaac Newton.|by|from|with|اللي سوى الشي في المجهول يجي بعد by.
These phones ____ all over the world.|are sold|is sold|are selling|phones جمع: are + sold.
The new hospital ____ next year.|will be opened|will open by|is opened|next year مستقبل مجهول: will be + تصريف ثالث.
The suitcase ____ by many travelers since 2010.|has been used|have been used|was used|since 2010 للحين، و suitcase مفرد: has been used.
Ice cream ____ by the Chinese a long time ago.|was invented|invented|is invented|a long time ago ماضي: was invented.
The windows ____ every day.|are cleaned|cleaned|are cleaning|windows جمع وشي يتكرر: are cleaned.
This bag is ____ than that one.|cheaper|cheap|cheapest|than تدل على المقارنة: cheaper.
The Burj Khalifa is ____ building in the world.|the tallest|taller|the most tall|in the world تفضيل، و tall قصيرة: the tallest.
A plane is ____ than a car.|more expensive|expensiver|most expensive|expensive طويلة، فنستخدم more.
My phone is as ____ as yours.|good|better|best|بين as و as الصفة بأصلها.
Your perfume ____ like flowers.|smells|sounds|looks|العطر نشمه: smells like.
That cloud ____ like a camel.|looks|tastes|sounds|نشوفها بعيوننا: looks like.
____ is my book, and ____ are your pens.|This / these|These / this|This / that|book مفرد: This، و pens جمع: these.
Can you see ____ mountains over there?|those|that|these|over there بعيد، و mountains جمع: those.
____ this new shampoo! Your hair will love it.|Try|Tries|Trying|صيغة الأمر: الفعل بأصله وبدون فاعل.
He is ____ honest man.|an|a|some|honest أول صوت فيها حرف علة لأن h ما تنطق: an.
I need ____ uniform for my new job.|a|an|two|uniform تبدأ بصوت "يو" الساكن: a.
This isn't my jacket. It's ____.|hers|her|she|بدون اسم بعدها: hers.
____ car is that? It's my uncle's.|Whose|Who|Who's|نسأل عن المالك: Whose. أما Who's فهي Who is.
These shoes are old. I want new ____.|ones|one|them|shoes جمع: ones.
The tea is ____ hot. I can't drink it.|too|enough|to|too قبل الصفة معناها زيادة عن الحد.
#o
A ____ device works without wires.|wireless|classic|rechargeable|wire + less = بدون سلك.
You push the ____ with your feet to make a bicycle move.|pedals|bricks|frames|pedals = دواسات.
This racing bicycle has a very light ____.|frame|legend|brick|frame = هيكل.
With a new car, you can ____ it to have exactly what you want.|customize|launch|admire|customize = يعدله على ذوقه.
Imad saw a small, ____ car that he liked.|compact|bulky|classic|small تدلك: compact = صغير ومضغوط. و bulky عكسها.
My internet service ____ gives me fast internet at home.|provider|legend|triumph|provider = مزوّد الخدمة.
"Bulky" means ____.|big and difficult to carry|clean and new|small and light|bulky = ضخم ويصعب حمله.
The car would provide a very ____ ride.|smooth|precious|bulky|smooth ride = قيادة ناعمة ومريحة.
The company spent a ____ amount of money on advertising.|substantial|portable|wireless|substantial = كبير، كمية كبيرة.
Solar power is a ____ source of energy.|renewable|surgical|bulky|renewable = متجدد، ما يخلص.
"What are you up to?" means ____?|What are you doing now|Where are you from|How old are you|يعني وش تسوي الحين؟
This phone is a ____ of a camera, a computer, and a music player.|combination|provider|triumph|combination = مزيج من أشياء.
The car was called a ____ and it would never go out of style.|classic|compact|hybrid|never go out of style = ما يبطل، فهو classic.
The company will ____ a survey to find out what customers want.|conduct|opt|triumph|conduct a survey = يسوي استبيان. احفظها مع بعض.
Many buyers ____ for a smaller car to save money.|opt|conduct|devise|opt for = يختار. لاحظ for بعدها.
Hybrid cars use less ____ than regular cars.|fuel|brick|legend|fuel = وقود.
I take my ____ speaker everywhere I go.|portable|surgical|substantial|everywhere I go = ينحمل، portable.
The new electric car was a ____. Everyone wanted to buy it.|triumph|pedal|brick|triumph = نجاح كبير.
The ad listed all the ____ that came with the car.|options|scents|tombs|options = خيارات وإضافات.
The doctor wore ____ gloves during the operation.|surgical|bulky|renewable|surgical = جراحي.
The old house was built with red ____.|bricks|legends|pedals|bricks = طوب.
"What on earth...?" is an expression used to ____.|show surprise when asking a question|agree with someone|say goodbye|تعبير استغراب: وش ذا بالله؟
This classic car is a ____. People still talk about it after fifty years.|legend|provider|pedal|legend = أسطورة.
Engineers ____ a new way to make cars use less fuel.|devised|opted|conducted|devise = يبتكر طريقة. و opt لازم معها for.
#k
Ask and answer about the sculptures (far): ____|What are those? They're sculptures.|What is those? It's sculptures.|What are that? They're sculptures.|بعيد وجمع: those مع are و they're.
When the tomb of Tutankhamen ____ in the 1920s, there was still an odor of perfume.|was opened|is opened|opened|القبر ما فتح نفسه والوقت ماضي: was opened.
Omar: ____ blue bicycle is this?|Whose|Who|Who's|نسأل عن المالك وبعدها اسم: Whose.
Mom: Which socks are yours? Hameed: The black ____.|ones|one|it|socks جمع: ones.
A: Is that your car? B: Yes, it's ____. My wife and I bought it last year.|ours|our|theirs|My wife and I = نحن، وبدون اسم بعدها: ours.
Apple juice is ____ orange juice.|as healthy as|as healthy than|as healthier as|as + الصفة بأصلها + as.
Mom: And this football kit... ____ does this belong to?|Who|Whose|Who's|مع belong to نقول Who. و Whose لازم بعدها اسم.
Robert Wadlow was 2.71 meters tall. Headline: The ____ man.|tallest|taller|most tall|تفضيل وصفة قصيرة: the tallest.
This restaurant food doesn't ____ like home cooking, but it's OK.|taste|sound|hear|الأكل نذوقه: taste. وبعد doesn't بدون s.
In the past, bikes ____ by many people to go to work.|were used|are used|used|In the past ماضي، و bikes جمع، ومعها by: were used.
____ like a rose with our new Spring Flower perfume.|Smell|Sound|Taste|عطر = Smell.
The compact car is ____ the sports car.|not as expensive as|not expensive as|as not expensive as|not تجي قبل as الأولى: not as ... as.
Mom: Is this your hat? Hameed: No. That's ____ small for me.|too|enough|so much|too قبل الصفة: صغيرة زيادة عن الحد.
____ is Hashim. He's ____ engineer.|This / an|These / a|This / a|شخص واحد: This، و engineer تبدأ بصوت علة: an.
In the future, even more time and money ____ on advertising.|will be spent|are spent|will spend|مستقبل مجهول: will be + التصريف الثالث.
This new doorbell ____ just like a parrot.|sounds|looks|tastes|الجرس نسمعه: sounds.
SPARKLE makes your teeth ____ and ____ than ever.|cleaner / brighter|more clean / more bright|cleanest / brightest|than مقارنة، وصفات قصيرة: er.
He wants to sell him the car that's ____, but he wants to buy the car that's ____.|more expensive / cheaper|cheaper / more expensive|most expensive / cheapest|البايع يبي الأغلى والمشتري يبي الأرخص، والمقارنة بين اثنين.
For some time now, many questions ____ about the effects of advertising.|have been asked|are ask|were asking|For some time now للحين، والأسئلة تُسأل: have been asked.
FINGER-TIP, the ____ of all wireless hand-held devices.|most reliable|reliablest|more reliable|the ... of all تفضيل، وصفة طويلة: most.
Sometimes Thai food is ____ Mexican food.|as hot as|as hot than|as hotter as|as + الصفة بأصلها + as.
The first car ____ by Karl Benz in 1886.|was made|is made|made|by و 1886: ماضي مجهول was made.
Which bike is yours? Greg: That big black ____ near the wall.|one|ones|it|bike مفرد: one.
Famous perfumes ____ by the French for many years.|have been produced|are produce|were producing|for many years للحين، ومعها by: have been produced.
Mom: Which socks are ____?|yours|your|you|بدون اسم بعدها: yours.
In the future, smaller cars ____ by people.|will be driven|will drive|are driven|مستقبل مجهول: will be driven.
Your parrot or cat will be and look ____ when it eats this food.|healthier|healthiest|more healthier|أصح من قبل: healthier. ولا نجمع more مع er.
Greg: My friends had fast bikes. I didn't have a fast bike like ____.|theirs|them|their|يعني دراجاتهم، وبدون اسم بعدها: theirs.
Titanic was more expensive to make than any other movie. Headline: The ____ movie.|most expensive|more expensive|expensivest|أغلى واحد وصفة طويلة: most expensive.
Look at ____ cars! They're ____ American cars.|those / (no article)|that / an|those / an|cars جمع: those، والجمع ما ياخذ a أو an.
Perfume ____ in Arabia, India, China, and Japan.|was worn|wore|was weared|مجهول، والتصريف الثالث لـ wear هو worn.
Mom: ____ backpack is this?|Whose|Who's|Who|بعدها اسم backpack: Whose.
Omar: Perhaps you'll win a race one day if you train hard ____.|enough|too|very|enough تجي بعد الكلمة: hard enough.
Omar: Hey! That looks sporty ____ to be a racing bike.|enough|too|so|enough بعد الصفة وبعدها to: sporty enough to.
Before a company launches its ads, the ads ____ to many people.|are shown|show|were shown|عادة حاضرة والإعلانات تُعرض: are shown.
Hameed: The red ones aren't ____. I think they're Ali's.|mine|me|my|بدون اسم بعدها: mine.
____ tablet is very light, and ____ laptops are heavy.|That / these|That / this|Those / this|tablet مفرد: That، و laptops جمع: these.
You ____ just like my father and mother, but thanks for the advice, anyway.|sound|look|smell|advice نصيحة وكلام نسمعه: sound.
____ like a professional. Wear a Valenziani suit.|Look|Sound|Smell|بدلة، يعني المظهر: Look.
Greg: When I lived in the US, my friends rode ____ bikes in races.|their|theirs|there|بعدها اسم bikes: their. و there يعني هناك.
I like this new fragrance. It ____ like roses.|smells|sounds|tastes|fragrance عطر: smells.
Mohammed knows that water is ____ than soda, but he thinks that soda is ____ than water.|healthier / more refreshing|more refreshing / healthier|healthiest / most refreshing|الموية أصح، والمشروب الغازي ينعش أكثر برايه، و than مقارنة.
You ____ like a business man with that new haircut.|look|sound|smell|قصة شعر نشوفها: look.
A: Is that Mom's wallet? B: No, that isn't ____.|hers|her|she|بدون اسم بعدها: hers.
Hameed: That's ____ football kit. I missed training on Saturday.|my|mine|me|بعدها اسم football kit: my.
Perfumes ____ from flowers and many other pleasant-smelling substances.|are made|are making|make|حقيقة، والعطور تُصنع: are made.
The mountains are ____ the beach.|not as warm as|not as warm than|not warmer as|not as + الصفة بأصلها + as.
Bliss: The ____ fragrance for night and day.|most refreshing|refreshingest|more refreshing|The تفضيل، وصفة طويلة: most refreshing.
A: Whose trousers are these? Are they ____, Ali?|yours|you're|your|بدون اسم بعدها: yours. و you're يعني you are.
Our food is cooked in a restaurant, but it ____ like it is cooked at home!|tastes|hears|sounds|الأكل نذوقه: tastes.
@5
#b
badge|Show your ____ to the guard so he can let you in.||risk|fog
equipment|Firefighters need special ____ to do their job safely.||injury|intersection
fog|The driver couldn't see the road because of the thick ____.||badge|knee pad
helmet|A ____ protects your head when you ride a bike.||knee pad|badge
injury|He didn't play in the final because of a leg ____.||helmet|badge
intersection|Slow down when you get to the ____ where the two roads meet.||snowstorm|badge
knee pad|He fell off his skateboard, but the ____ protected his leg.||helmet|fog
ostrich|An ____ is a very large bird that can't fly.||injury|intersection
risk|Speeding increases the ____ of a crash.||badge|equipment
shock|He touched the wire and got an electric ____.||fog|risk
snowstorm|All flights were canceled because of the ____.||intersection|helmet
adjust|____ your mirrors before you start driving.|Adjust|Skid|Encounter
avoid|You should ____ driving when you are very tired.||obey|occur
crash|The two cars ____ into each other at high speed.|crashed|obeyed|prevented
encounter|You may ____ bad weather on your trip, so be ready.||release|obey
misjudge|If you ____ the distance, you will hit the car in front.||obey|release
obey|If you don't ____ the traffic signs, you'll get a ticket.||misjudge|avoid
occur|Most accidents ____ when drivers aren't careful.||obey|release
pay attention|You won't understand the lesson if you don't ____.||swerve|crash
prevent|Seat belts ____ serious injuries.||occur|tailgate
release|He opened the cage to ____ the bird.||misjudge|occur
skid|Cars often ____ on wet or oily roads.||obey|release
speed|The police stopped him because he was ____.|speeding|obeying|preventing
swerve|A camel walked onto the road, so he had to ____ to miss it.||tailgate|obey
tailgate|Don't ____! Leave some space between you and the car in front.||swerve|pay attention
weave|The motorcycle was ____ in and out of the heavy traffic.|weaving|occurring|releasing
break|She fell down the stairs and ____ her arm.|broke|burned|poked
burn|I ____ my hand on the hot stove.|burned|slipped|sprained
cut|He ____ his finger with a sharp knife.||burned|sprained
die|Without water, the plants will ____.||slip|poke
fracture|The X-ray showed that he had ____ a bone in his foot.|fractured|poked|slipped
poke|Be careful with that stick! You might ____ someone in the eye.||slip|sprain
scar|The deep cut ____ his face, and you can still see it today.|scarred|slipped|swerved
slip|The floor is wet. You might ____ and fall.||burn|poke
sprain|She twisted her foot and ____ her ankle.|sprained|burned|poked
aggressive|An ____ driver shouts at others and drives too close to them.||injured|unconscious
cautious|Be ____ when you cross the street. Look both ways.||rude|severe
distracted|He was ____ by a text message and didn't see the red light.||cautious|injured
drowsy|This medicine makes you ____, so don't drive after you take it.||aggressive|rude
injured|Three people were ____ in the accident and went to the hospital.||cautious|rude
rude|It's ____ to talk with your mouth full.||drowsy|injured
severe|He has a ____ headache, so he can't open his eyes.||cautious|rude
unconscious|He hit his head and was ____ for ten minutes.||cautious|aggressive
I guess|A: Is Ali coming? B: ____ so. He said he might.|I guess|Lucky day|Stuck in
look at it this way|You lost the game, but ____: you learned a lot.||stuck in|lucky day
lucky day|I found my lost phone and passed my test. It's my ____!||knee pad|severe shock
stuck in|We were ____ traffic for two hours.||lucky day|looking at
#t
fatigue|إرهاق|Driver ____ is dangerous because tired people may fall asleep at the wheel.||electricity|balance
ignore|يتجاهل|Aggressive drivers ____ the safety of other people.||recover|protect
pull off|يوقف على جنب الطريق|If you can't see the road, you should ____ and wait.||speed up|fall asleep
windshield|زجاج السيارة الأمامي|He wasn't wearing a seat belt, so his head hit the ____.||wheelchair|parachute
bruise|كدمة|He fell off his bike, but he only got a few ____ on his legs.|bruises|casts|sockets
cast|جبيرة|She broke her arm, and the doctor put it in a ____.||helmet|parachute
bald|أصلع|A ____ man has no hair on his head.||conscious|minor
recover|يتعافى|After the accident, it took him two months to ____.||explode|escape from
burst|ينفجر|The balloon will ____ if you put too much air in it.||recover|land
minor|بسيط، طفيف|Don't worry. It's only a ____ injury.||severe|bald
parachute|مظلة هبوط|He jumped out of the plane, but his ____ didn't open.||windshield|socket
#h
The little girl can dress ____ now. She doesn't need help.|herself|her|himself|الفاعل والمفعول نفس الشخص she: herself.
We really enjoyed ____ at the beach.|ourselves|ourself|us|we تاخذ ourselves.
The road was icy, ____ many cars skidded.|so|because|neither|بعد الفاصلة نتيجة: so.
He got a shock ____ he didn't turn off the electricity.|because|so|and so|بعد الفراغ السبب: because.
A: I can't swim. B: ____.|Neither can I|So can I|Neither do I|نفي مع can: Neither can I.
A: I've already eaten. B: ____.|So have I|So did I|Neither have I|مثبتة مع have: So have I.
A: I was late this morning. B: ____.|So was I|So did I|Neither was I|مثبتة مع was: So was I.
You ____ use your phone while driving. It's against the law.|must not|should|don't must|قانون: must not.
He answered all the questions ____.|correctly|correct|correcting|نوصف الفعل answered: حال مع ly.
She runs very ____, but her sister runs ____.|fast / slowly|fastly / slow|fast / slow|fast ما تتغير، و slow تاخذ ly.
The clinic is ____ the bank and the pharmacy.|between|across|next to|شيئين مربوطين بـ and: between.
I live ____ the fifth floor ____ Olaya Street.|on / on|in / on|on / in|الدور والشارع كلهم on.
#r
Always wear a ____ on your head when you ride a bike.|helmet|badge|knee pad|on your head = خوذة helmet.
The driver was drowsy. "Drowsy" means ____.|sleepy|angry|careful|drowsy = نعسان.
The accident was severe. "Severe" means ____.|very serious|very small|very funny|severe = شديد وخطير.
He doesn't have any hair on his head. He is ____.|bald|rude|slim|bald = أصلع.
Driving too close to the car in front is called ____.|tailgating|swerving|slipping|tailgate = يلصق باللي قدامه.
The patient recovered after two weeks. "To recover" means ____.|to get better|to fall down|to feel worse|recover = يتعافى.
I ____ on the wet floor and fell down.|slipped|obeyed|prevented|slip = يزلق.
Look both ways when you cross the road. Be ____.|cautious|aggressive|distracted|cautious = حذر.
He was using his phone while driving, so he was ____.|distracted|cautious|unconscious|distracted = مشتت الانتباه.
Drivers must ____ the traffic signs.|obey|ignore|misjudge|obey = يطيع ويلتزم.
I was stuck in traffic. This means I ____.|couldn't move|drove very fast|had an accident|stuck in = عالق وما يقدر يتحرك.
You broke only one finger and your car is fine. It's your ____!|lucky day|risk|shock|lucky day = يوم حظك.
A: Is he coming? B: I guess so. "I guess" means the speaker is ____.|not totally sure|very angry|completely sure|I guess = أظن، يعني مو متأكد.
She cut her hand, and now she has a ____ on it.|scar|fog|badge|scar = ندبة، أثر الجرح.
Drivers can't see well in heavy ____.|fog|equipment|risk|fog = ضباب.
Sarah looked at ____ in the mirror.|herself|himself|her|Sarah مؤنث ونفس الشخص: herself.
My brothers built the table by ____.|themselves|himself|theirselves|My brothers جمع: themselves، و theirselves مو كلمة صحيحة.
Be careful with that knife, Omar! You might cut ____.|yourself|yourselves|you|نكلم شخص واحد: yourself.
Did you and your friends enjoy ____ at the party?|yourselves|yourself|themselves|you and your friends جمع: yourselves.
I fixed the car ____. Nobody helped me.|myself|me|mine|بدون مساعدة: myself.
The computer turns ____ off after ten minutes.|itself|himself|it|computer شي: itself.
He was wearing a seat belt, ____ he wasn't hurt.|so|because|but|لبس الحزام والنتيجة إنه ما تعور: so.
We stayed at home ____ there was a sandstorm.|because|so|and so|العاصفة هي السبب: because.
A: I'm tired. B: ____.|So am I|So do I|Neither am I|الجملة مثبتة بـ am: So am I.
A: I broke my arm last year. B: ____.|So did I|So do I|Neither did I|broke ماضي مثبت: So did I.
A: I don't like driving at night. B: ____.|Neither do I|So do I|Neither am I|منفية بـ don't: Neither do I.
A: I have never been in an accident. B: ____.|Neither have I|So have I|Neither did I|never تنفي، والمساعد have: Neither have I.
A: I didn't see the red light. B: ____.|Neither did I|So did I|Neither do I|منفية بـ didn't: Neither did I.
You ____ stop when the traffic light is red.|must|shouldn't|must not|قانون وواجب: must.
You look sick. You ____ see a doctor.|should|must not|shouldn't|نصيحة: should.
Huda speaks English very ____.|well|good|goodly|نصف الفعل speaks: well. و good صفة للاسم.
He is a ____ driver. He drives ____.|careful / carefully|carefully / careful|careful / careful|قبل الاسم صفة careful، وبعد الفعل حال carefully.
It was raining ____, so we stopped the car.|heavily|heavy|heavier|نصف الفعل raining: حال heavily.
The bank is ____ the school. You only need to cross the street.|across from|between|on|تقطع الشارع بس = مقابلها: across from.
The mosque is next ____ my house.|to|from|of|next to = جنب.
My uncle lives ____ Abha, ____ King Khalid Street.|in / on|on / in|at / in|المدينة مع in، والشارع مع on.
Go straight and ____ left at the traffic light.|turn|turning|turns|وصف الطريق بصيغة الأمر: الفعل بأصله.
#o
Because I didn't turn off the electricity, I got an electric ____.|shock|knee pad|cut|electric shock = صعقة كهربائية.
A bomb burst and damaged the building. To burst means ____.|to explode|to hurl|to challenge|burst = ينفجر = explode.
After taking this medicine, you will recover quickly. To recover means ____.|to get better|to burst|to be sick|recover = يتعافى = get better.
Before riding a bike, you should wear ____ for your head.|a helmet|an ankle|a kneepad|للراس: helmet خوذة. و kneepad للركبة.
____ increases the risk of crashing and reduces the amount of time necessary to avoid a crash.|Speeding|Slowing down|A traffic situation|speeding = السرعة الزايدة.
How did you ____ yourself? I tried to open a can with a sharp knife, so I was injured.|cut|turn off|avoid|sharp knife سكين حادة: cut.
The little boy ____ his eye with a straw when he drank some juice.|poked|sprained|swerved|poke = ينغز، هنا نغز عينه بالمصاص.
Tailgating, using rude gestures, and not obeying traffic signs are some characteristics of ____ drivers.|aggressive|tired|distracted|aggressive = عدواني، يلصق ويسوي حركات.
The person who doesn't have hair on his head is called ____.|bald|chubby|flabby|bald = أصلع.
Fahd has a cast on his leg because he ____ it when he played football.|broke|poked|skidded|cast = جبس، يعني كسرها: broke.
Turki ____ his finger with a knife while he was preparing some food.|cut|fell off|hurled|سكين: cut. وماضيها نفسها cut.
Driver ____ can happen when the driver doesn't get enough sleep and can lead to tiredness and drowsiness.|fatigue|distraction|aggression|fatigue = إرهاق، من قلة النوم.
"Look at it this way" means ____.|there is a different way to think about something|there is an agreement|there is a similar way to think about something|يعني شوفها من زاوية ثانية.
"Lucky day" means ____.|a day of good fortune|a day of sad fortune|a day of bad fortune|lucky = محظوظ، good fortune = حظ حلو.
My neighbour had an accident. He hurt himself and was ____ badly.|injured|driven|saved|injured = انصاب.
Majid rides his bike a lot. He rides safely because he always wears proper safety ____.|equipment|skateboarders|injuries|safety equipment = معدات السلامة.
Sultan fell down and ____ his ankle.|sprained|skidded|swallowed|sprain = يلوي، وتجي مع ankle الكاحل.
I swerved the car to ____ a crash.|avoid|distract|tailgate|avoid = يتفادى.
He hurled a stone. To hurl means ____.|to throw with a great force|to get something|to fight against|hurl = يرمي بقوة.
I guess you're going to get the best mark. "I guess" is used to show that ____.|you are not totally sure when you say something|you are completely sure|you are certain about something|I guess = أظن، يعني مو متأكد مية بالمية.
To weave through means ____.|to move through something by turning and avoiding|to explode|to get better|weave through = يتنقل بين الأشياء يمين ويسار.
Heavy rains, high winds, and sandstorms are examples of ____.|bad weather|good weather|ideal weather|أمطار قوية وعواصف: bad weather.
____ drivers don't pay attention, take their eyes off the road and use cell phones.|Distracted|Aggressive|Tired|distracted = مشتّت، يلهى بالجوال.
"Stuck in" means ____.|caught and unable to move out|injured and unable to sleep|recovered and able to leave|stuck in = عالق.
There was a car accident, but luckily, nobody was ____.|injured|tailgated|avoided|luckily لحسن الحظ محد انصاب: injured.
My brother touched the hot pot while cooking and ____ his hand.|burned|poked|crashed|hot حار: burned حرق.
My friend ____ me to win the game.|challenged|burst|won|challenge = يتحدى.
It is very important for drivers to ____ safety rules.|obey|ride|avoid|obey rules = يلتزم بالقوانين.
I ____ myself when I fell off my bike.|hurt|rode|wore|hurt myself = عوّرت نفسي. وماضيها نفسها hurt.
#k
The students are doing the exercises by ____.|themselves|ourselves|they|The students = they، ومنها themselves.
The park is ____ from the mosque.|across|between|next to|بعدها from: across from = مقابل.
The bank is ____ the stadium and the hotel.|between|on|in|بين شيئين بينهم and: between.
He rides his motorbike ____.|carefully|careful|care|نوصف الفعل rides: ظرف آخره ly.
A: I have been to Dubai. B: ____ I.|So have|Neither have|So do|مثبتة و have: So have I.
A: I have never eaten Japanese food. B: ____ I.|Neither have|So have|Neither do|never تخليها منفية، والمساعد have: Neither have I.
Nawaf can run ____.|fast|fasting|fastest|fast ظرفها نفسها fast، ما نضيف ly.
He speaks English ____.|well|best|good|نوصف الفعل speaks: well. و good للأسماء.
Most accidents happen ____ people don't pay attention.|because|to|so|بعدها السبب: because.
A: I will take an English course. B: ____ I.|So will|So do|Neither will|مثبتة و will: So will I.
The airport is ____ from the city.|far|between|next|far from = بعيد عن.
My house is ____ First Avenue.|on|in|between|مع اسم الشارع: on.
Where is the grocery? ____ straight and you will see it on your right.|Go|Turn|Take|Go straight = امش سيده.
Take a ____ at the end of this street.|left|straight|direction|Take a left = لف يسار.
I can fix the computer ____.|myself|me|my|I ومنها myself: بنفسي.
You must ____ the rules.|follow|following|to follow|بعد must الفعل بأصله بدون to.
He drives ____.|slowly|slowness|slow|نوصف الفعل drives: slowly.
He looked at ____ in the mirror.|himself|myself|he|He ومنها himself.
The pharmacy is ____ to the bookstore.|next|across|far|بعدها to: next to = جنب.
A: My friend got a good mark. B: ____ I.|So did|So do|Neither did|got ماضي ومثبتة: So did I.
A: I can play tennis. B: ____ I.|So can|So do|Neither can|مثبتة و can: So can I.
A: I had not finished the project by the evening. B: ____ I.|Neither had|Neither hadn't|Neither did|منفية و had: Neither had I. و Neither فيها النفي، ما نضيف not.
The museum is ____ the mall.|near|far|between|near ما بعدها حرف جر (near the mall). و far لازم معها from.
A: I won't be able to travel. B: ____ I.|Neither will|Neither won't|Neither do|won't = will not: Neither will I.
A: I very seldom watch basketball matches. B: ____ I.|Neither do|So did|Neither don't|seldom = نادراً، تنحسب منفية: Neither do I.
I ate too much at dinner, ____ I have a stomachache.|so|because|in order to|بعدها النتيجة: so.
You should ____ unhealthy food.|not eat|not to eat|not eating|should not والفعل بأصله بدون to.
A: I read English a lot. B: ____ I.|So do|Neither do|So am|مضارع بسيط ومثبت: So do I.
A: I am very excited. B: ____ I.|So am|So do|Neither am|مثبتة و am: So am I.
A: I didn't meet Hamad last night. B: ____ I.|Neither did|So did|Neither didn't|منفية بـ didn't: Neither did I.
@6
#b
anorexia|____ is an eating disorder that makes people avoid food.|Anorexia|Fitness|Well-being
appetite|I'm not hungry. I lost my ____ because I'm sick.||counselor|principle
carbohydrate|Bread, rice, and pasta are high in ____.|carbohydrates|counselors|principles
counselor|If you have a problem at school, talk to the ____.||substance|appetite
eating disorder|She is very thin and afraid of food. She may have an ____.||appetite|achievement
fitness|He goes to the gym to improve his ____.||substance|principle
peer pressure|He started smoking because of ____. All his friends were doing it.||well-being|self-worth
principle|I never lie. It's against my ____.|principles|appetites|substances
self-worth|Don't let others make you feel small. Keep your sense of ____.||anorexia|peer pressure
substance|Sugar is a white ____ that we add to tea.||counselor|appetite
well-being|Rest, good food, and exercise are important for your ____.||peer pressure|substance
avoid|To stay healthy, you should ____ eating too much sugar.||regain|gain
gain weight|If you eat a lot and never exercise, you will ____.||lose weight|regain control
lose weight|He runs every day because he wants to ____.||gain weight|put it off
regain|After his illness, he worked hard to ____ his strength.||avoid|turn down
achievable|Losing 20 kilos in one week is not an ____ goal.||illegal|old-fashioned
bland|The food had no salt or spices. It was ____.||nutritious|illegal
depressed|She has been ____ since she lost her job.||achievable|lean
illegal|It's ____ to drive without a license.||bland|slim
lean|Chicken without skin is ____ meat. It has very little fat.||depressed|illegal
nutritious|Vegetables are ____. They have what your body needs.||bland|illegal
old-fashioned|Nobody wears those clothes now. They're ____.||achievable|nutritious
slim|She is ____ because she eats well and exercises.||bland|illegal
give up|The doctor told him to ____ smoking immediately.||take up|put up with
put off|Don't ____ your homework until the last minute.||turn down|take up
take up|I'm bored. I want to ____ a new hobby, like photography.||give up|throw away
throw away|Don't ____ those bottles. We can recycle them.||put off|take up
turn down|It's a great job offer. You'd be crazy to ____ it ____.|turn / down|take / up|put / off
cut down on|I drink too much coffee. I need to ____ it.||get along with|take up
get along with|I ____ my roommate very well. We never argue.||put up with|cut down on
put up with|The noise is terrible! I can't ____ it anymore.||get along with|give up
feeling down|A: Why are you so quiet? B: I'm ____. I failed my test.||looking out|old-fashioned
look out for myself|I'm not a child. I can ____.||cut down on|get along with
to be honest|____, I didn't like the movie at all.|To be honest|Feeling down|Look out
#t
ingredient|مكوّن|Flour is the main ____ in bread.||habit|label
label|ملصق المعلومات|Read the ____ on the box to see how much sugar it has.||route|menu
addiction|إدمان|He can't stop eating junk food. It has become an ____.||ingredient|appetite
gradually|تدريجيًا|Don't stop suddenly. Cut down on sugar ____, a little every week.||suddenly|never
occasionally|أحيانًا|I don't eat fast food often. I only have it ____, maybe once a month.||every day|constantly
appetizing|يفتح الشهية|The food looks and smells ____. I can't wait to eat!||bland|illegal
overtake|يتجاوز بالسيارة|It's dangerous to ____ other cars on a narrow road.||observe|insist
route|طريق، مسار|Check the ____ on the map before you start your trip.||label|menu
available|متاح، متوفر|The doctor isn't ____ now. Please call again in an hour.||selfish|bland
selfish|أناني|He only thinks about himself. He's ____.||available|energetic
#h
You ____ wear a seat belt, or you'll get a ticket.|had better|might|could|تحذير قوي بعواقب: had better.
You'd better ____ that milk. It smells bad.|not drink|not to drink|don't drink|had better not + الفعل بأصله.
He ought ____ harder if he wants to pass.|to study|study|studying|ought to + الفعل بأصله.
You ____ eat so late at night. It's not good for you.|shouldn't|ought not|should not to|نفي should، وبعدها الفعل على طول بدون to.
These old magazines are useless. ____!|Throw them away|Throw away them|Throw it away|magazines جمع: them، والضمير بالنص.
I got the application form and ____ yesterday.|filled it out|filled out it|fill it out|yesterday ماضي، والضمير it بالنص.
The meeting was ____ until Monday because the manager was sick.|put off|given up|taken up|أُجّل: put off.
How ____ sugar do you put in your tea?|much|many|few|sugar ما ينعد: much.
There are only ____ tickets left, so hurry!|a few|a little|much|tickets تنعد: a few.
We don't have ____ time. The bus leaves in five minutes!|much|many|a few|time ما ينعد، والجملة منفية: much.
What do you do when you ____ a toothache?|have|had|having|عادة عامة: مضارع بسيط.
How do you feel when somebody ____ at you?|shouts|shout|shouted|somebody مفرد: shouts.
#r
Pizza, fries, and burgers are examples of ____ food.|junk|lean|nutritious|junk food = أكل غير صحي.
Fruit and vegetables are nutritious. This means they ____.|are good for your body|have no taste|are very expensive|nutritious = مغذي.
The soup is bland. "Bland" means ____.|without much taste|very hot|very sweet|bland = بدون طعم.
I'm feeling down today. This means I am ____.|sad|busy|hungry|feeling down = متضايق.
He refused the invitation. = He ____ the invitation.|turned down|took up|threw away|turn down = يرفض.
My father stopped smoking. = He ____ smoking.|gave up|put off|took up|give up = يترك.
I started swimming last month. = I ____ swimming.|took up|gave up|turned down|take up = يبدأ هواية أو رياضة.
They postponed the trip. = They ____ the trip.|put off|took up|threw away|put off = يؤجل.
You should eat less sugar. = You should ____ sugar.|cut down on|get along with|put up with|cut down on = يقلل من.
Ahmed and his brother never fight. They ____ each other.|get along with|put up with|cut down on|get along with = ينسجم مع.
His friends told him to skip school, and he did. This is ____.|peer pressure|fitness|appetite|peer pressure = ضغط الأصحاب.
Set goals that you can reach. Your goals should be ____.|achievable|illegal|depressed|achievable = ممكن تتحقق.
A ____ listens to students and helps them with their problems.|counselor|carbohydrate|principle|counselor = مرشد.
You eat too much and you never exercise. You will ____ weight.|gain|lose|avoid|gain weight = يزيد وزنه.
____, I don't think it's a good idea.|To be honest|Look out|Feeling down|To be honest = بصراحة.
You look tired. You ____ go to bed early.|should|shouldn't|had|نصيحة: should. و had لحالها ما تجي، لازم had better.
You ought ____ a doctor about your headache.|to see|see|seeing|ought بعدها to.
You ____ eat too much salt. It's bad for you.|shouldn't|should|ought to|شي مضر: shouldn't.
You ____ better hurry, or you'll miss the bus.|had|have|should|العبارة ثابتة: had better.
You'd better ____ late for the exam.|not be|don't be|not to be|النفي: had better not + الفعل بأصله.
____ I take this medicine before or after dinner?|Should|Ought|Had|السؤال عن نصيحة: Should I.
We ____ go to the park or stay at home. What do you think?|could|had|ought|نعطي خيارات: could.
If you're bored, you might ____ a book.|read|reading|to read|بعد might الفعل بأصله.
Your room is full of old papers. Please ____.|throw them away|throw away them|throw it away|papers جمع: them، والضمير يجي في النص.
A: Did you fill out the form? B: Yes, I ____.|filled it out|filled out it|filled them out|form مفرد: it، والضمير يجي في النص.
I can't put up ____ this noise.|with|on|away|put up with = يتحمل.
How ____ water do you drink every day?|much|many|few|water ما ينعد: much.
How ____ eggs do you need?|many|much|little|eggs تنعد: many.
There is only ____ milk in the fridge.|a little|a few|many|milk ما ينعد: a little.
I have ____ good friends at school.|a few|a little|much|friends تنعد: a few.
She doesn't eat ____ vegetables.|many|much|a little|vegetables تنعد: many.
He drinks ____ coffee: six cups a day!|a lot of|a few|many|coffee ما ينعد وكمية كبيرة: a lot of.
When I ____ a headache, I take a painkiller.|have|had|will have|عادة، فالمضارع البسيط بعد when.
What ____ you do when you have a cold?|do|are|does|سؤال عن عادة مع you: do.
My brother ____ in bed when he has the flu.|stays|stay|staying|عادة و My brother مفرد: stays.
How do you feel when you ____ hard?|exercise|exercised|exercises|when مع عادة، و you بدون s.
She feels sick when she ____ too much chocolate.|eats|eat|ate|she مع المضارع البسيط: eats.
#o
"To be honest" is an expression used to make ____.|a statement stronger|a statement clearer|a statement weaker|to be honest = بصراحة، تقوّي كلامك.
To turn down means ____.|to refuse|to accept|to stop doing|turn down = يرفض = refuse.
Younger people tend to eat more junk food because of ____ pressure.|peer|health|fitness|peer pressure = ضغط الأصحاب. احفظها مع بعض.
I feel too bad and ____ when I don't sleep very well.|tired|strong|relaxed|ما نام زين: tired تعبان.
What do you do when you are stressed? ____.|I stay in bed and relax|I use a skin cream|I take cough syrup|stressed = مضغوط، وحلها الراحة relax.
Feeling depressed means ____.|feeling down|feeling excited|amazed|depressed = مكتئب = feeling down.
I never eat too much, but when I see a fast food restaurant, something comes over me and I ____ control.|lose|keep|stay|lose control = أفقد السيطرة.
Some people avoid food in order to ____ their weight.|keep down|put off|turn down|keep down = يخليه منخفض، هنا الوزن.
____ means an eating disorder that affects people's appetite.|Anorexia|Fitness|Nutrition|anorexia = فقدان الشهية.
I ____ if I have a rash on my arm.|use a skin cream|take cough syrup|take an ear drop|rash = طفح جلدي، وله كريم skin cream.
I can't ____ a burger and fries, especially when I have exams. I immediately order.|turn down|tend to|keep fit|ما أقدر أرفض: turn down.
I feel ____ when I have a painful headache.|terrible|happy|great|painful headache = صداع مؤلم: terrible سيئ مرة.
To stay healthy, ____ from fast food and exercise.|stay away|turn down|tend to|stay away from = ابتعد عن. لاحظ from.
To put off means to ____.|postpone|stop doing|refuse|put off = يأجّل = postpone.
____ means being in good physical condition, healthy and strong.|Fitness|Anorexia|Safety|fitness = اللياقة.
I ____ warm milk when I have a sore throat.|drink|relax|stay|milk نشربه: drink. و sore throat = التهاب حلق.
If you have a problem, it's better to know who to ____ for help.|turn to|keep down|turn down|turn to someone for help = يلجأ لأحد.
To be healthy and strong, you should ____ carbohydrates and fat.|avoid|lose|look for|avoid = يتجنب.
In order to keep ____, you have to eat well, sleep well and exercise.|fit|stressed|fat|keep fit = يحافظ على لياقته.
If you have a cold, you need to ____.|take some aspirin|take eye drops|use a skin cream|cold = زكام. القطرة للعين والكريم للجلد.
To put up with means ____.|to accept a bad situation|to accept a good situation|to refuse a bad situation|put up with = يتحمل شي سيئ.
To give up means to ____.|stop doing|begin|discard|give up = يترك، يوقف = stop doing.
How do you ____ when you exercise? Happy.|feel|use|take|الجواب Happy شعور: feel.
When I have the flu, I ____ medicine.|take|stay|treat|take medicine = ياخذ دوا.
To throw away means ____.|to discard|to start|to postpone|throw away = يرمي = discard.
To get along with means to ____.|be friendly|be naughty|be shy|get along with = علاقته زينة مع = be friendly.
My friends say I am selfish and I am ____ for myself.|looking out|seeing out|looking at|look out for = يهتم بمصلحة. selfish = أناني.
A: What is the matter? B: I am feeling ____ because of the exam pressure and everyone's calling me all the time. I don't feel well.|down|happy|excited|feeling down = متضايق.
When people start ordering burgers and fries, I start getting ____ and end up ordering.|hungry|satisfied|fit|get hungry = يجوع.
To take up means ____.|to begin|to be friendly|to accept|take up = يبدأ هواية أو رياضة = begin.
Thank you for your offer, but I have to ____ down your help. I don't need it.|turn|look|put|turn down = يرفض.
#k
What do you do ____ you have a backache?|when|what|why|when = لما، إذا صار.
They could ____ it.|try|trying|to try|بعد could الفعل بأصله.
I don't eat ____ vegetables.|many|much|a little|vegetables جمع ينعد: many.
I don't exercise ____ here.|much|many|a few|مع الفعل نقول much: ما أتمرن كثير.
I can't put ____ with my boss.|up|on|over|put up with = يتحمل.
We might ____.|travel|travelled|to travel|بعد might الفعل بأصله.
We ____ to study.|ought|should|had better|الوحيدة اللي بعدها to هي ought.
I get along easily ____ my new classmate.|with|away|to|get along with = يتوافق مع.
You need to give ____ eating sweets to be healthy.|up|off|out|give up = يترك.
We had ____ waste our time.|better not|not better|better not to|had better not والفعل بأصله بدون to.
You were eating ____ of junk food.|lots|lot|many|lots of أو a lot of. و lot لحالها بدون a غلط.
You should ____ healthy food.|eat|eating|to eat|بعد should الفعل بأصله.
I did lose ____ kilos.|a few|a little|much|kilos جمع ينعد: a few.
You had better ____ a doctor.|see|to see|seeing|بعد had better الفعل بأصله.
How ____ do you go running? Every day.|often|a few|many|Every day جواب عن كم مرة: How often.
I need to clean my closet and throw ____ a lot of old clothes.|away|up|off|throw away = يرمي.
I will ____ up a sport like jogging.|take|throw|get along|take up = يبدأ رياضة.
We have ____ chances to do the exercises.|a few|much|lots|chances جمع: a few. و lots لازم معها of.
You ought ____ sleep in the class.|not to|no to|to not|النفي: ought not to.
Can we ____ off our meeting until next week?|put|give|take|put off = يأجّل.
How ____ money do you have?|much|many|little|money ما ينعد: How much.
I have an appointment, but I will put ____.|it off|it's off|off it|الضمير it يجي بالنص: put it off.
How ____ cars are there?|many|much|a few|cars جمع: How many.
There is ____ sugar.|a little|a few|a lot|sugar ما ينعد: a little. و a lot لازم معها of.
I eat a ____ of fruit.|lot|much|few|a lot of = كثير من.
`;
const BANK = {}; // unit -> [{id,type,q,opts,why}]; the first option is the right one
{ let u,t,i;
  for (const l of BANK_RAW.trim().split('\n')) {
    if (l[0]==='@') { BANK[u=l.slice(1)] = []; continue; }
    if (l[0]==='#') { t=l[1]; i=0; continue; }
    const p=l.split('|'); let b;
    if (t==='b') { const w=VOCAB[u].flatMap(g=>g.words).find(x=>x.w===p[0]);
      b={id:`${u}b:${p[0]}`,q:p[1],opts:[p[2]||p[0],p[3],p[4]],word:p[0],ar:w&&w.ar}; }
    else if (t==='t') b={id:`${u}t:${p[0]}`,q:p[2],opts:[p[3]||p[0],p[4],p[5]],word:p[0],ar:p[1]};
    else b={id:`${u}${t}${i++}`,q:p[0],opts:[p[1],p[2],p[3]],why:p[4],img:p[5],alt:p[6]};
    b.type = t==='b'||t==='t' ? 'v' : t==='o'||t==='k'||t==='r'&&u==='3' ? 'r' : t==='r' ? 's' : 'g';
    if (!b.why) b.why = '`'+b.word+'` = '+b.ar+'.';
    BANK[u].push(b);
  } }
