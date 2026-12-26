// Original reading passages in the school exam's shape: 4 true/false + 3 choices. Not taken from the book.
// =title|Arabic hint   - paragraph   t/f statement|evidence from the passage   ? question|right|wrong|wrong|evidence
const EXAM_RAW = `
=A New Life in Canada|مهاجر وحياة جديدة
- Three years ago, Hassan and his family moved from Yemen to Canada. The first winter was very difficult. The weather was freezing, and Hassan didn't speak English well. He was an engineer, but he couldn't find a job as one. So he drove a taxi at night and studied English in the morning.
- Little by little, life got better. His children made friends at school and fit in quickly. Last year, Hassan passed an important exam, and a big company gave him a job. He says, "I miss my relatives, and I call them every Friday. But I don't regret coming here."
t The first winter was hard for the family.|The first winter was very difficult.
f Hassan was a doctor before he moved.|He was an engineer.
t Hassan studied English in the morning.|He drove a taxi at night and studied English in the morning.
f Hassan has lost touch with his relatives.|I call them every Friday.
? How long has the family been in Canada?|Three years|One year|Ten years|Three years ago, Hassan and his family moved.
? What did Hassan do before the company hired him?|He drove a taxi.|He taught English.|He worked in a school.|So he drove a taxi at night.
? The words "fit in" mean ____.|became part of the group|felt sick|left the school|His children made friends at school and fit in quickly.
=The Man Who Makes Shoes|مهنة نادرة
- Abu Saleh has been making shoes by hand for forty years. He learned the job from his father when he was only twelve. His shop in the old market is small, but it is always busy. He makes only two pairs a day because he works slowly and carefully.
- His son Saleh studied computers at university. Everyone thought he would work in an office. However, he was bored there, so he decided to join his father. He built a website for the shop, and now customers from other countries order shoes online. "My father has the skill, and I have the technology," says Saleh. "We are a good team."
t Abu Saleh learned the job from his father.|He learned the job from his father.
f The shop is usually quiet.|It is always busy.
f Saleh loved working in an office.|He was bored there.
t People from other countries buy the shoes.|Customers from other countries order shoes online.
? How many pairs does Abu Saleh make every day?|Two|Twelve|Forty|He makes only two pairs a day.
? What did Saleh do for the shop?|He built a website.|He bought a new building.|He raised the prices.|He built a website for the shop.
? Why does Abu Saleh make only a few shoes a day?|He works carefully.|He is lazy.|He has no customers.|Because he works slowly and carefully.
=Farms Without Soil|زراعة المستقبل
- In the future, some of our vegetables will grow inside tall buildings, not on farms. These places are called vertical farms. The plants grow on shelves, one above the other. They don't need soil or sunlight. Special lamps give them light, and computers monitor the water and the temperature.
- Vertical farms use much less water than normal farms, so they are useful in hot, dry countries. The vegetables are also fresh because the farm can be in the middle of the city. But there is a problem: the lamps use a lot of electricity, and this makes the vegetables more expensive. Scientists believe that prices will go down when solar energy becomes cheaper.
t Plants in vertical farms grow on shelves.|The plants grow on shelves, one above the other.
f Vertical farms need a lot of sunlight.|They don't need soil or sunlight.
t Vertical farms are good for dry countries.|They are useful in hot, dry countries.
f These vegetables are cheaper than others now.|This makes the vegetables more expensive.
? What do computers do in a vertical farm?|They monitor the water and temperature.|They sell the vegetables.|They clean the building.|Computers monitor the water and the temperature.
? What is the problem with vertical farms?|They use a lot of electricity.|They use a lot of water.|They are far from the city.|The lamps use a lot of electricity.
? What will help prices go down?|Cheaper solar energy|More soil|Taller buildings|Prices will go down when solar energy becomes cheaper.
=The Story of the Umbrella|قصة منتج
- Umbrellas are more than three thousand years old. The first ones were made in hot countries, and they were used to protect people from the sun, not from the rain. In those days, only rich and important people had umbrellas, so they were a status symbol.
- Later, the Chinese put wax on paper umbrellas, and the water couldn't get through. In England, umbrellas were used only by women until the 1750s. Then a man called Jonas Hanway started to carry one every day. People laughed at him, but he didn't stop. After thirty years, it became normal for men to use umbrellas. Today, millions of umbrellas are sold every year, and most of them are lighter and cheaper than the old ones.
f The first umbrellas were used for the rain.|They were used to protect people from the sun, not from the rain.
t In the past, umbrellas showed that a person was important.|Only rich and important people had umbrellas.
t People laughed at Jonas Hanway.|People laughed at him, but he didn't stop.
f Old umbrellas were lighter than today's umbrellas.|Most of them are lighter and cheaper than the old ones.
? What did the Chinese put on their umbrellas?|Wax|Glass|Leather|The Chinese put wax on paper umbrellas.
? Where was Jonas Hanway from?|England|China|Egypt|In England, umbrellas were used only by women until the 1750s.
? The best title for this passage is ____.|The History of the Umbrella|How to Make an Umbrella|The Weather in England|القطعة كلها عن تاريخ المظلة من أول ما بدأت لليوم.
=A Lucky Escape|حادث ونجاة
- Last Thursday, Faisal was driving home from work. It was late at night, and he was drowsy, but he didn't stop to rest. Suddenly, a camel walked onto the road. Faisal swerved to avoid it, and his car went off the road and hit a big rock.
- The front of the car was badly damaged, but Faisal wasn't seriously hurt because he was wearing his seat belt. He only had a cut on his hand. A truck driver saw the accident and called an ambulance. The doctor told Faisal, "You were lucky. You should never drive when you are tired." Now Faisal always stops and drinks some coffee when he feels sleepy.
t The accident happened at night.|It was late at night.
f Faisal's car hit the camel.|He swerved to avoid it and hit a big rock.
f Faisal broke his arm.|He only had a cut on his hand.
t A truck driver called for help.|A truck driver saw the accident and called an ambulance.
? Why wasn't Faisal badly hurt?|He was wearing a seat belt.|He was driving slowly.|His car was new.|Because he was wearing his seat belt.
? The word "drowsy" means ____.|sleepy|angry|hungry|He was drowsy, but he didn't stop to rest.
? What does Faisal do now when he feels sleepy?|He stops and drinks coffee.|He drives faster.|He calls the doctor.|He always stops and drinks some coffee.
=Sleep and Your Grades|نصائح عن النوم
- Many students stay up late before an exam because they want to study more. However, doctors say this is a bad idea. When you sleep, your brain organizes the things you learned during the day. If you don't get enough sleep, you will forget many of them.
- Teenagers should sleep eight to ten hours every night. To sleep better, you ought to go to bed at the same time every day. You shouldn't drink coffee in the evening, and you had better put your phone in another room. If you can't sleep, don't look at the clock. Read a few pages of a book until you feel tired. A good night's sleep is one of the cheapest ways to improve your grades.
t Sleep helps the brain remember.|Your brain organizes the things you learned during the day.
f Doctors say students should stay up late before exams.|Doctors say this is a bad idea.
t It is better to sleep at the same time every day.|You ought to go to bed at the same time every day.
f You should look at the clock if you can't sleep.|Don't look at the clock.
? How long should teenagers sleep?|Eight to ten hours|Five to six hours|Twelve hours|Teenagers should sleep eight to ten hours every night.
? Where should you put your phone at night?|In another room|Under your pillow|Next to the clock|You had better put your phone in another room.
? What should you do if you can't sleep?|Read a book|Drink coffee|Play a game|Read a few pages of a book until you feel tired.
=The Boy and the Old Map|قصة قصيرة
- Omar was helping his grandfather clean an old room when he found a map inside a book. There was a small red circle on it, near a well outside the village. Omar was excited. "Maybe it's treasure!" he said. His grandfather smiled but said nothing.
- The next morning, they walked to the well and started to dig. After an hour, they found a metal box. It was covered in rust. Inside, there wasn't any gold. There were some old photos and a letter. The letter said, "If you are reading this, you are curious and patient, just like me." It was written by his grandfather when he was ten years old. Omar laughed, and he decided to bury a box for his own grandchildren.
f Omar found the map under his bed.|He found a map inside a book.
t The box was covered in rust.|It was covered in rust.
f There was gold in the box.|Inside, there wasn't any gold.
t Omar's grandfather wrote the letter.|It was written by his grandfather when he was ten years old.
? Where was the box buried?|Near a well|In the old room|Under a tree|There was a small red circle on it, near a well.
? How did Omar feel when he found the map?|Excited|Afraid|Bored|Omar was excited.
? What did Omar decide to do in the end?|Bury a box for his grandchildren|Sell the photos|Look for gold|He decided to bury a box for his own grandchildren.
=Plastic in the Sea|قضية عالمية
- Every year, millions of tons of plastic end up in the sea. Turtles and birds often eat small pieces because they look like food, and many of them die. Plastic also affects people, because we eat fish that have eaten plastic.
- Some countries have started to solve the problem. Many shops don't give free plastic bags anymore, so customers bring their own. In 2013, a young Dutch man called Boyan Slat started a project to clean the oceans. His team has built a system that collects plastic from the water, and the plastic is recycled. But he says that cleaning is not enough. "We must stop throwing plastic away in the first place," he explains.
t Some sea animals think plastic is food.|They look like food.
f Plastic in the sea doesn't affect people.|Plastic also affects people.
f All shops give free plastic bags today.|Many shops don't give free plastic bags anymore.
t The plastic that is collected is used again.|The plastic is recycled.
? What does Boyan Slat's project do?|It collects plastic from the ocean.|It makes plastic bags.|It sells fish.|A system that collects plastic from the water.
? When did the project start?|In 2013|In 2003|In 2023|In 2013, a young Dutch man started a project.
? What does Boyan Slat think is most important?|To stop throwing plastic away|To build more shops|To eat more fish|We must stop throwing plastic away in the first place.
=The Night Train|رحلة وصداقة
- Last summer, Majed took the night train to visit his uncle. He was bored to death because he forgot his phone at home. Then an old man sat next to him and opened a small box. Inside it was a chess set.
- "Do you play?" the man asked. They played for four hours, and Majed lost every game. Luckily, the man was patient, and he explained every mistake. When the train arrived, he gave Majed the chess set. "I have been playing with this for fifty years," he said. "Now it's your turn." Today, Majed is the captain of his school's chess team.
t Majed didn't have his phone on the train.|He forgot his phone at home.
f Majed won most of the games.|Majed lost every game.
t The old man helped Majed learn.|He explained every mistake.
f The old man kept the chess set.|He gave Majed the chess set.
? Why did Majed take the train?|To visit his uncle|To buy a chess set|To join a team|Majed took the night train to visit his uncle.
? How long did they play?|Four hours|One hour|Fifty hours|They played for four hours.
? The expression "bored to death" means ____.|very bored|very sick|very afraid|القطار كان ممل لأنه نسي جواله، فالمعنى طفشان لأبعد حد.
=An Ice Cream Scientist|وظيفة غريبة
- Nora has a job that many people dream of. She creates new ice cream flavors for a big company. Every morning, she experiments with fruit, nuts and spices in a lab. She has made more than two hundred flavors, but only thirty of them are sold in stores.
- "People think I just eat ice cream all day," says Nora. "In fact, it is challenging work." She studied chemistry for four years, and she has to write a report about every flavor. She must also be creative. Her most famous flavor is dates with coffee. Her worst one was fish and lemon. "Nobody finished it," she laughs.
t Nora works in a lab.|She experiments with fruit, nuts and spices in a lab.
f All of Nora's flavors are sold in stores.|Only thirty of them are sold in stores.
f Nora thinks her job is easy.|In fact, it is challenging work.
t Nora has to write reports.|She has to write a report about every flavor.
? What did Nora study?|Chemistry|Cooking|Business|She studied chemistry for four years.
? What is her most famous flavor?|Dates with coffee|Fish and lemon|Fruit and nuts|Her most famous flavor is dates with coffee.
? What does Nora mean by "Nobody finished it"?|People didn't like it.|It was too expensive.|It was very big.|النكهة كانت الأسوأ، فمحد قدر يكملها.
=The House That Cleans Itself|بيت المستقبل
- What will our homes be like in thirty years? Some scientists believe that robots will do most of the housework. They will wash the dishes, clean the floors and even cook simple meals. The refrigerator will order food when it is empty. The walls will change color when you are feeling down.
- Not everyone is happy about this. Dr. Salma Rashid, who studies family life, says that children should still help at home. "If a robot does everything, children won't learn to be responsible," she explains. She also thinks these houses will be expensive at first, so only a few families will buy them. "A smart house is useful," she says, "but it can't take the place of a family."
t In the future, robots may cook simple meals.|They will even cook simple meals.
f The refrigerator will cook the food.|The refrigerator will order food when it is empty.
f Dr. Salma thinks children shouldn't do housework.|Children should still help at home.
t Smart houses will cost a lot at first.|These houses will be expensive at first.
? What will the walls do?|Change color|Clean the floor|Order food|The walls will change color when you are feeling down.
? What does Dr. Salma study?|Family life|Robots|Buildings|Dr. Salma Rashid, who studies family life.
? This passage is mostly about ____.|homes in the future|children at school|cooking at home|السؤال الأول في القطعة: كيف بتكون بيوتنا بعد ثلاثين سنة؟
=From a Garage to the World|قصة منتج ناجح
- Khalid loved riding his bicycle, but his water bottle always became hot in the summer. He looked in many stores, but he couldn't find a good one. So he decided to design his own. He worked in his father's garage for eight months, and he made twenty bottles before he was happy with the result.
- The new bottle was light, and it kept water cold for twelve hours. It was made of steel, not plastic, so it lasted longer. At first, he sold it only to his friends. Then a famous cyclist used it in a race, and everyone wanted one. Now the bottles are made in a factory, and they are sold in fifteen countries. "Don't give up after the first try," Khalid says. "My first bottle was terrible!"
t Khalid had a problem with his water bottle.|His water bottle always became hot in the summer.
f Khalid's first bottle was excellent.|My first bottle was terrible!
t The bottle is made of steel.|It was made of steel, not plastic.
f The bottles are still made in the garage.|Now the bottles are made in a factory.
? How long did Khalid work in the garage?|Eight months|Twelve hours|Fifteen years|He worked in his father's garage for eight months.
? Why did the bottle become popular?|A famous cyclist used it.|It was free.|It was made of plastic.|A famous cyclist used it in a race, and everyone wanted one.
? What is Khalid's advice?|Keep trying|Buy a bicycle|Work with friends|Don't give up after the first try.
=Phones on the Road|سلامة السائق
- Every day, people are injured because a driver looked at a phone. It takes about five seconds to read a message. If you are driving at ninety kilometers an hour, your car travels the length of a football field in that time. It is like driving with your eyes closed.
- A school in Jubail wanted to teach students about this problem. The students sat in a car simulator, which is a machine that feels like a real car. They tried to drive and write a message at the same time. Most of them crashed in less than two minutes. "I thought I was a good driver," said one student. "I was wrong." After that day, the students made posters and put them near the school's parking lot.
t Reading a message takes about five seconds.|It takes about five seconds to read a message.
f The students drove real cars.|The students sat in a car simulator.
t Most of the students crashed in the simulator.|Most of them crashed in less than two minutes.
f The students put the posters in the library.|They put them near the school's parking lot.
? What is a simulator?|A machine that feels like a real car|A small phone|A kind of poster|A machine that feels like a real car.
? Reading a message while driving is like ____.|driving with your eyes closed|playing football|riding a bus|It is like driving with your eyes closed.
? What did the student learn?|He couldn't drive safely with a phone.|He was a great driver.|Posters are useless.|I thought I was a good driver. I was wrong.
=The Boy Who Said No|ضغط الأصحاب
- Yousef moved to a new school, and he wanted to fit in. A group of popular boys invited him to sit with them. He was happy at first, but they were often rude to younger students. One day, they told him to take a boy's bag and hide it. "It's only a joke," they said.
- Yousef felt that it was wrong. He knew he might lose his new friends, but he said no. The boys laughed and walked away. He sat alone for a week. Then the boy with the bag came to him and said thank you. His name was Rayan, and they have been best friends since then. The school counselor said, "Real friends don't ask you to hurt other people."
t Yousef was new at the school.|Yousef moved to a new school.
f The popular boys were kind to younger students.|They were often rude to younger students.
f Yousef hid the bag.|He said no.
t Yousef and Rayan became best friends.|They have been best friends since then.
? What did the boys ask Yousef to do?|Hide a bag|Buy lunch|Write a letter|They told him to take a boy's bag and hide it.
? How long did Yousef sit alone?|A week|A day|A year|He sat alone for a week.
? What does this story teach us?|Do the right thing.|Always follow the group.|Never change schools.|يوسف رفض الغلط مع إنه ممكن يخسر أصحابه.
=A City That Shares Cars|حل للزحمة
- Traffic was a big problem in the city of Greenport. People spent two hours in their cars every day, and pollution was getting worse. In 2019, the government started a new project. People who shared a car with two or more others could use a special fast lane.
- At first, only a few drivers were interested. Then the city launched a free app that helps people find neighbors who are going to the same place. Within a year, there were thirty percent fewer cars on the road in the morning. The air is cleaner, and people save money on gas. "I have also made new friends," says Linda, a nurse. "We used to live on the same street, but we never talked."
t People in Greenport spent a long time in traffic.|People spent two hours in their cars every day.
f The app is expensive.|The city launched a free app.
t The air in the city is better now.|The air is cleaner.
f Everyone liked the project from the beginning.|At first, only a few drivers were interested.
? Who can use the fast lane?|People who share a car|Only nurses|People with new cars|People who shared a car with two or more others could use a special fast lane.
? What does the app do?|It helps people find others to ride with.|It sells gas.|It teaches driving.|It helps people find neighbors who are going to the same place.
? What is Linda's job?|She is a nurse.|She is a driver.|She is an engineer.|Says Linda, a nurse.
=Eating Well at School|أكل صحي
- Mr. Tariq teaches science, and he noticed that his students were always tired after lunch. He asked them what they ate. Most of them had chips and soda. So he devised a simple plan. Every Monday, the class makes a healthy lunch together.
- The students learned that the body needs different kinds of food. Bread and rice give us energy, and eggs and fish help us grow. They also learned to cut down on sugar. "I used to drink three cans of soda a day," says Fahad. "Now I drink water, and I feel better in class." Mr. Tariq says that you don't have to give up your favorite food. "You can have a burger," he smiles, "but not every day."
t The students were tired after lunch.|His students were always tired after lunch.
f Mr. Tariq teaches English.|Mr. Tariq teaches science.
t Fish helps the body grow.|Eggs and fish help us grow.
f Fahad still drinks three cans of soda a day.|Now I drink water.
? When does the class make lunch together?|Every Monday|Every day|Once a year|Every Monday, the class makes a healthy lunch together.
? Bread and rice give us ____.|energy|sugar|water|Bread and rice give us energy.
? What does "cut down on" mean?|have less of|buy more of|stop forever|معناها يقلل من، مو يترك نهائيًا.
`;
const PASS=[];
for (const l of EXAM_RAW.trim().split('\n')) {
  const c=l[0],p=l.slice(1).trim().split('|');
  if(c==='='){PASS.push({t:p[0],ar:p[1],p:[],q:[]});continue}
  const P=PASS[PASS.length-1];
  if(c==='-'){P.p.push(p.join('|'));continue}
  const tf=c!=='?',ev=tf?p[1]:p[4],why=/[\u0600-\u06ff]/.test(ev)?ev:'الدليل من القطعة: `'+ev+'`';
  P.q.push({id:`k${PASS.length-1}q${P.q.length}`,tf,q:p[0],opts:tf?['True','False']:[p[1],p[2],p[3]],a:c==='f'?1:0,why});
}
