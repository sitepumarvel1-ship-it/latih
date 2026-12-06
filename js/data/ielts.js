/* Bank soal IELTS Academic (Listening 4 part, Reading 3 passage, Writing Task 1 & 2, Speaking Part 1–3). Soal orisinal.
   kind 'gap': jawaban diketik; ans = daftar jawaban yang diterima. fixed: urutan opsi tidak diacak (TFNG, matching headings). */
window.TB = window.TB || {};
TB.ielts = {
  key: 'ielts',
  name: 'IELTS',
  full: 'IELTS Academic (band 0–9)',
  scale: 'ielts',
  sections: [
  {
    key: 'L', name: 'Listening', perQ: 45, listening: true, grouped: true,
    real: '40 soal · ±30 menit',
    parts: [
    {
      key: '1', name: 'Part 1 — Form completion',
      dir: 'Anda mendengar percakapan sehari-hari. Lengkapi formulir. Tulis TIDAK LEBIH DARI DUA KATA DAN/ATAU SEBUAH ANGKA untuk setiap jawaban. Baca formulir sebelum audio diputar.',
      groups: [
        { id:'ie-l1-01', kind:'gap', audio:[
            ['W','Good morning, Harbourside Sailing School. How can I help you?'],
            ['M','Hi. I\'d like to book a place on the beginners\' sailing course, please.'],
            ['W','Of course. Could I have your surname?'],
            ['M','Yes, it\'s Okoro. That\'s O, K, O, R, O.'],
            ['W','Thank you, Mr Okoro. The next beginners\' course starts on the fourteenth of March. Is that all right?'],
            ['M','That\'s perfect. How long does it last?'],
            ['W','It runs for six weeks, every Saturday morning. The total cost is one hundred and eighty pounds, which includes the use of a life jacket.'],
            ['M','Great. Do I need to bring anything?'],
            ['W','Just a waterproof jacket and some shoes that can get wet. Oh, and on the first day, please meet your instructor at the east gate of the marina, not at the main office.']],
          items:[
            {q:'Surname: ______', ans:['Okoro'], x:'Nama dieja huruf demi huruf: O-K-O-R-O. Ejaan harus tepat.', t:'form'},
            {q:'Course start date: ______', ans:['14 March','14th March','March 14','March 14th','14 Mar','14/3','the 14th of March','14th of March'], x:'"The fourteenth of March". Tanggal boleh ditulis 14 March / March 14.', t:'form'},
            {q:'Length of course: ______ weeks', ans:['6','six'], x:'"It runs for six weeks."', t:'form'},
            {q:'Total cost: £______', ans:['180','£180','180 pounds'], x:'"One hundred and eighty pounds" = 180.', t:'form'},
            {q:'Bring: a waterproof ______ and shoes that can get wet', ans:['jacket'], x:'"A waterproof jacket" — jawaban satu kata karena "waterproof" sudah tertulis.', t:'form'},
            {q:'First day meeting point: the ______ of the marina', ans:['east gate'], x:'Pengecoh: "not at the main office". Jawaban: east gate.', t:'form'}] }
      ]
    },
    {
      key: '2', name: 'Part 2 — Monologue (multiple choice)',
      dir: 'Anda mendengar seorang pemandu berbicara tentang museum. Pilih jawaban yang benar A, B, atau C.',
      groups: [
        { id:'ie-l2-01', audio:[['M','Welcome to the Maritime Heritage Museum. Before we start, a few practical points. The museum is open every day except Monday, from nine thirty until five. The café on the ground floor is currently closed for renovation, so if you\'d like refreshments, there\'s a kiosk next to the ticket desk. Now, the highlight of our collection is the steam tug Brave, which was built in nineteen twenty-two. Unlike most vessels of that age, she still has her original engine, and on the first Sunday of each month our volunteers actually start it up for visitors. Upstairs, you\'ll find the navigation gallery. It used to display mainly charts, but last year we redesigned it so that most of the space is now given to hands-on instruments that you can touch and use. Finally, for those of you with children, the activity room on the second floor offers free model-making workshops, but you do need to reserve a place at the information desk, as numbers are limited.']],
          items:[
            {q:'On which day is the museum closed?', o:['Sunday','Monday','Saturday'], a:1, x:'"Open every day except Monday."', t:'detail'},
            {q:'Where can visitors buy refreshments at the moment?', o:['In the ground-floor café','At a kiosk near the ticket desk','In the activity room'], a:1, x:'Kafe tutup untuk renovasi; ada kiosk di dekat meja tiket.', t:'detail'},
            {q:'What is special about the tug Brave?', o:['It was the first steam tug ever built.','It still has its original engine.','It sails every Sunday.'], a:1, x:'"She still has her original engine." Pengecoh: mesinnya dihidupkan setiap Minggu pertama, bukan berlayar.', t:'detail'},
            {q:'What change was made to the navigation gallery?', o:['It now displays more charts.','It was moved upstairs.','It now focuses on interactive instruments.'], a:2, x:'"Hands-on instruments that you can touch and use" = interaktif.', t:'detail'},
            {q:'What must visitors do to join the model-making workshops?', o:['Pay a small fee','Book at the information desk','Arrive before nine thirty'], a:1, x:'"Reserve a place at the information desk." Workshop gratis.', t:'detail'}] }
      ]
    },
    {
      key: '3', name: 'Part 3 — Discussion (multiple choice)',
      dir: 'Dua mahasiswa dan dosen/teman berdiskusi tentang tugas akademik. Pilih jawaban yang benar.',
      groups: [
        { id:'ie-l3-01', audio:[
            ['W','So, Tom, have you decided how we\'re going to collect data for our project on plastic waste in the harbour?'],
            ['M','I was thinking we could just use the figures from the port authority\'s annual report.'],
            ['W','We could, but Dr Hassan said she wants us to gather at least some of our own data. What if we did a beach survey once a week?'],
            ['M','Once a week sounds like a lot, with our other assignments. How about every two weeks, but at three different beaches?'],
            ['W','That works. And I think we should focus on microplastics rather than larger items, because that\'s where the research gap is.'],
            ['M','Agreed. The tricky part will be the analysis. I\'m not confident with the statistics software.'],
            ['W','Neither am I, honestly. Let\'s book a session with the maths support centre before we start.']],
          items:[
            {q:'Why does the woman reject using only the port authority\'s figures?', o:['The figures are out of date.','Their tutor expects them to collect original data.','The report is difficult to obtain.'], a:1, x:'"Dr Hassan said she wants us to gather at least some of our own data."', t:'inference'},
            {q:'How often will they carry out the beach survey?', o:['Once a week','Every two weeks','Once a month'], a:1, x:'Pria mengusulkan setiap dua minggu dan wanita setuju ("That works").', t:'detail'},
            {q:'Why do they decide to focus on microplastics?', o:['They are easier to collect.','Little research has been done on them.','Their tutor suggested it.'], a:1, x:'"That\'s where the research gap is" = belum banyak diteliti.', t:'detail'},
            {q:'What will they do about the statistical analysis?', o:['Ask Dr Hassan for help','Get support from a specialist centre','Use simpler methods'], a:1, x:'Booking sesi di maths support centre.', t:'next action'}] }
      ]
    },
    {
      key: '4', name: 'Part 4 — Lecture (note completion)',
      dir: 'Anda mendengar kuliah akademik. Lengkapi catatan. Tulis SATU KATA SAJA untuk setiap jawaban.',
      groups: [
        { id:'ie-l4-01', kind:'gap', audio:[['W','Today I want to look at mangrove forests, which grow along tropical coastlines. Mangroves are remarkable because they can survive in salt water. Some species do this by filtering salt out at their roots, while others push it out through their leaves. Their tangled roots also slow down waves, which means mangroves protect the coast from erosion and reduce damage during storms. Another important function is that they act as a nursery: many species of fish lay their eggs among the roots, where young fish are safe from predators. From a climate point of view, mangroves are extremely efficient at storing carbon, much of it in the mud beneath them. Unfortunately, large areas have been cleared, mainly to make room for shrimp farms. However, restoration projects in countries such as Indonesia show that, if local communities are involved, replanted mangroves can survive and grow successfully.']],
          items:[
            {q:'Some species remove salt through their ______.', ans:['leaves','roots'], x:'Dua cara disebut: menyaring di akar (roots) atau mengeluarkan lewat daun (leaves). Keduanya diterima di latihan ini.', t:'note'},
            {q:'Roots slow down waves and protect the coast from ______.', ans:['erosion'], x:'"Protect the coast from erosion."', t:'note'},
            {q:'Mangroves act as a ______ for young fish.', ans:['nursery'], x:'"They act as a nursery."', t:'note'},
            {q:'Most carbon is stored in the ______ beneath the trees.', ans:['mud'], x:'"Much of it in the mud beneath them."', t:'note'},
            {q:'Large areas have been cleared for ______ farms.', ans:['shrimp'], x:'"To make room for shrimp farms."', t:'note'},
            {q:'Restoration succeeds when local ______ are involved.', ans:['communities','community'], x:'"If local communities are involved."', t:'note'}] }
      ]
    }]
  },
  {
    key: 'R', name: 'Reading', perQ: 90, grouped: true,
    real: '40 soal · 60 menit',
    parts: [
    {
      key: '1', name: 'Passage 1 — True / False / Not Given',
      dir: 'Apakah pernyataan sesuai dengan informasi dalam teks? TRUE jika sesuai, FALSE jika bertentangan, NOT GIVEN jika tidak ada informasinya.',
      groups: [
        { id:'ie-r1-01', fixed:true, passage:
`Forecasting the Weather at Sea

For most of maritime history, sailors predicted the weather by observing the sky and the sea. A ring around the moon, a sudden drop in temperature or a change in the colour of the water could all be signs of an approaching storm. Such knowledge was passed from experienced crew to younger sailors and was often expressed in short rhymes that were easy to remember.

The invention of the barometer in the seventeenth century gave mariners their first scientific instrument for forecasting. A rapid fall in air pressure usually signals bad weather, and by the nineteenth century most ocean-going ships carried a barometer. However, a single reading from one ship gave only a limited picture.

The real breakthrough came with the electric telegraph. In 1861, Robert FitzRoy, head of a new government weather department in Britain, began issuing storm warnings to ports based on reports telegraphed from coastal stations. FitzRoy is also credited with inventing the term "forecast". His warnings were controversial: some ship owners complained that they kept vessels in port unnecessarily and cost them money.

In the twentieth century, radio allowed forecasts to be sent directly to ships at sea, and satellites later provided images of entire weather systems. Today, ships receive detailed forecasts electronically, and many use routing services that recommend the safest and most fuel-efficient course. Nevertheless, experienced officers still value the ability to read the sky, particularly when electronic systems fail.`,
          items:[
            {q:'Traditional weather knowledge was sometimes passed on in the form of rhymes.', o:['TRUE','FALSE','NOT GIVEN'], a:0, x:'Paragraf 1: "often expressed in short rhymes".', t:'tfng'},
            {q:'The barometer was invented in the nineteenth century.', o:['TRUE','FALSE','NOT GIVEN'], a:1, x:'Teks: abad ke-17 (seventeenth century) — bertentangan → FALSE.', t:'tfng'},
            {q:'Readings from a single ship\'s barometer gave a complete picture of the weather.', o:['TRUE','FALSE','NOT GIVEN'], a:1, x:'"Gave only a limited picture" — bertentangan.', t:'tfng'},
            {q:'FitzRoy\'s storm warnings were based on information from coastal stations.', o:['TRUE','FALSE','NOT GIVEN'], a:0, x:'"Based on reports telegraphed from coastal stations."', t:'tfng'},
            {q:'FitzRoy had previously been the captain of a famous ship.', o:['TRUE','FALSE','NOT GIVEN'], a:2, x:'Teks tidak menyebut karier FitzRoy sebelumnya → NOT GIVEN (jangan pakai pengetahuan luar).', t:'tfng'},
            {q:'All ship owners welcomed FitzRoy\'s warnings.', o:['TRUE','FALSE','NOT GIVEN'], a:1, x:'"Some ship owners complained" → bertentangan dengan "all welcomed".', t:'tfng'},
            {q:'Routing services can help ships reduce fuel consumption.', o:['TRUE','FALSE','NOT GIVEN'], a:0, x:'"Recommend the safest and most fuel-efficient course."', t:'tfng'}] }
      ]
    },
    {
      key: '2', name: 'Passage 2 — Matching headings & sentence completion',
      dir: 'Pilih judul yang paling sesuai untuk setiap paragraf dari daftar judul. Lalu lengkapi kalimat dengan TIDAK LEBIH DARI DUA KATA dari teks.',
      groups: [
        { id:'ie-r2-01', fixed:true, passage:
`The Automated Port

A  At the world's busiest container terminals, it is increasingly common to see cranes and vehicles moving with no driver on board. Automated terminals use software to plan where each container should be stacked and to direct remote-controlled cranes and self-driving vehicles that carry boxes between the quay and the storage yard.

B  The main argument for automation is consistency. Human crane operators become tired during long shifts, and their speed varies, whereas machines can work at a steady rate around the clock. Automated terminals are also safer, because people are largely kept away from heavy moving equipment.

C  Yet the promised gains in speed have not always appeared. Several studies have found that automated terminals are not necessarily more productive than conventional ones, partly because the software struggles when ships arrive late or when containers are unloaded in an unexpected order.

D  The financial picture is also complex. Building an automated terminal requires an enormous initial investment, often several hundred million dollars, and the savings on labour may take decades to repay it.

E  For dockworkers, automation raises understandable concerns. Unions in several countries have organised strikes to protect jobs. Some ports have responded by retraining workers as remote operators, who control the cranes from an office using screens and joysticks.`,
          items:[
            {q:'Paragraph A', o:['i. How automated terminals operate','ii. Why speed has not always improved','iii. The costs and the long wait for returns','iv. Benefits of steady machines and safer workplaces','v. The reaction of workers and their representatives','vi. The history of the shipping container'], a:0, x:'Paragraf A menjelaskan cara kerja terminal otomatis.', t:'heading'},
            {q:'Paragraph B', o:['i. How automated terminals operate','ii. Why speed has not always improved','iii. The costs and the long wait for returns','iv. Benefits of steady machines and safer workplaces','v. The reaction of workers and their representatives','vi. The history of the shipping container'], a:3, x:'Konsistensi dan keselamatan = keuntungan.', t:'heading'},
            {q:'Paragraph C', o:['i. How automated terminals operate','ii. Why speed has not always improved','iii. The costs and the long wait for returns','iv. Benefits of steady machines and safer workplaces','v. The reaction of workers and their representatives','vi. The history of the shipping container'], a:1, x:'"Gains in speed have not always appeared."', t:'heading'},
            {q:'Paragraph D', o:['i. How automated terminals operate','ii. Why speed has not always improved','iii. The costs and the long wait for returns','iv. Benefits of steady machines and safer workplaces','v. The reaction of workers and their representatives','vi. The history of the shipping container'], a:2, x:'Investasi besar dan penghematan yang butuh puluhan tahun.', t:'heading'},
            {q:'Paragraph E', o:['i. How automated terminals operate','ii. Why speed has not always improved','iii. The costs and the long wait for returns','iv. Benefits of steady machines and safer workplaces','v. The reaction of workers and their representatives','vi. The history of the shipping container'], a:4, x:'Kekhawatiran pekerja dan serikat (unions). Judul vi adalah pengecoh — tidak ada paragraf tentang sejarah.', t:'heading'}] },
        { id:'ie-r2-02', kind:'gap', passage:'(Gunakan teks "The Automated Port" di atas.)',
          items:[
            {q:'Software in automated terminals decides where each container should be ______.', ans:['stacked'], x:'Paragraf A: "where each container should be stacked".', t:'sentence'},
            {q:'Software performs poorly when ships ______ or cargo comes off in an unexpected order.', ans:['arrive late'], x:'Paragraf C: "when ships arrive late".', t:'sentence'},
            {q:'Some former crane drivers now work as ______, using screens and joysticks.', ans:['remote operators'], x:'Paragraf E: "retraining workers as remote operators".', t:'sentence'}] }
      ]
    },
    {
      key: '3', name: 'Passage 3 — Multiple choice & summary',
      dir: 'Pilih jawaban yang benar, lalu lengkapi ringkasan dengan SATU KATA dari teks.',
      groups: [
        { id:'ie-r3-01', passage:
`Why Do We Forget Languages?

Many people who learn a foreign language at school find, years later, that they can remember only a handful of phrases. Researchers call this "language attrition", and its causes are more complicated than simple lack of use.

One influential idea is that forgetting is often a problem of access rather than storage. In experiments, adults who had studied a language decades earlier and believed they had forgotten it were able to relearn vocabulary far more quickly than people learning the same words for the first time. The knowledge, it seems, had not disappeared; it had become difficult to retrieve.

The age at which a language is learned also matters. Children who move abroad and stop using their first language before about the age of twelve can lose it almost entirely, whereas adults rarely forget a language they spoke fluently. Researchers believe that a language which is well established by adolescence becomes remarkably resistant to decay.

Emotion appears to play a role as well. In one study of people who had left their home country under difficult circumstances, those who associated their first language with painful experiences lost more of it than those who did not. The finding suggests that attitude, not only practice, influences what we retain.

For learners, the practical message is encouraging. Because forgotten knowledge is often hidden rather than lost, even brief, regular review can keep a language accessible, and returning to a language studied long ago is likely to be easier than expected.`,
          items:[
            {q:'According to the passage, what does the relearning experiment show?', o:['Adults learn new words faster than children.','Knowledge that seems forgotten may still be stored.','Most school learners never really learned the language.','Vocabulary is forgotten faster than grammar.'], a:1, x:'Paragraf 2: pengetahuan tidak hilang, hanya sulit diakses.', t:'detail'},
            {q:'What does the writer say about children who move abroad?', o:['They learn the new language more slowly.','They may lose their first language almost completely.','They never forget their first language.','They prefer to speak their first language.'], a:1, x:'"Can lose it almost entirely" jika sebelum ±12 tahun.', t:'detail'},
            {q:'The study described in paragraph 4 suggests that', o:['emotional associations can affect language loss.','practice is not important.','difficult experiences improve memory.','older people forget more.'], a:0, x:'"Attitude, not only practice, influences what we retain."', t:'inference'},
            {q:'What is the writer\'s overall attitude toward learners?', o:['Critical','Encouraging','Neutral','Doubtful'], a:1, x:'"The practical message is encouraging."', t:'attitude'}] },
        { id:'ie-r3-02', kind:'gap', passage:'(Gunakan teks "Why Do We Forget Languages?" di atas.)',
          items:[
            {q:'Summary: Researchers use the term language ______ for the gradual loss of a language.', ans:['attrition'], x:'Paragraf 1.', t:'summary'},
            {q:'Forgetting is often a problem of ______ rather than storage.', ans:['access'], x:'Paragraf 2: "access rather than storage".', t:'summary'},
            {q:'A language well established by ______ is resistant to decay.', ans:['adolescence'], x:'Paragraf 3.', t:'summary'}] }
      ]
    }]
  },
  {
    key: 'W', name: 'Writing', perQ: 60,
    real: '2 tugas · 60 menit',
    parts: [
    {
      key: 'T1', name: 'Task 1 — Describe a chart',
      dir: 'Ringkas informasi pada grafik dengan memilih dan melaporkan fitur utama, serta buat perbandingan yang relevan. Minimal 150 kata. Waktu yang disarankan 20 menit.',
      groups: [
        { id:'ie-w1-01', kind:'write', min:20, words:150, wk:{ kind:'report', formal:true },
          chart:{ type:'bar', title:'Container throughput at four ports, 2015 and 2025 (million TEU)', labels:['Port A','Port B','Port C','Port D'], series:[{ name:'2015', values:[12,8,5,3] },{ name:'2025', values:[15,7,11,4] }] },
          prompt:`The chart below shows the amount of container traffic handled by four ports in 2015 and 2025.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant.

Write at least 150 words.`,
          sample:`The bar chart compares the volume of containers, in million TEU, handled by four ports in 2015 and 2025.

Overall, three of the four ports handled more containers in 2025 than in 2015, with Port C showing by far the most dramatic growth, while Port B was the only one to decline. Port A remained the busiest port throughout the period.

In 2015, Port A handled 12 million TEU, considerably more than Port B (8 million) and well ahead of Port C and Port D, which processed 5 million and 3 million respectively.

Ten years later, Port A's throughput had risen to 15 million TEU. The most striking change was at Port C, where traffic more than doubled from 5 to 11 million TEU, allowing it to overtake Port B. In contrast, Port B fell slightly to 7 million. Port D grew only marginally, reaching 4 million TEU, and remained the smallest of the four.`,
          rubric:['Ada kalimat pembuka yang memparafrase soal','Ada overview (Overall…) berisi tren utama','Data penting disebut dengan angka yang akurat','Ada perbandingan (more than, while, in contrast)','≥150 kata, tanpa opini pribadi'] }
      ]
    },
    {
      key: 'T2', name: 'Task 2 — Essay',
      dir: 'Tulis esai menanggapi pendapat, argumen, atau masalah. Minimal 250 kata. Waktu yang disarankan 40 menit.',
      groups: [
        { id:'ie-w2-01', kind:'write', min:40, words:250, wk:{ kind:'essay', formal:true }, prompt:
`Some people believe that young people should be required to do unpaid community work as part of their education. Others think this would be a waste of their study time.

Discuss both views and give your own opinion.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.

Write at least 250 words.`,
          sample:`Whether community service should be a compulsory part of education is a widely debated question. While some argue that it takes valuable time away from academic study, I believe that a limited amount of required community work benefits both students and society.

Those who oppose the idea point out that students already face heavy workloads and intense competition for university places. In their view, every hour spent cleaning a beach or helping at a care home is an hour not spent preparing for examinations. Furthermore, forcing young people to volunteer may undermine the very spirit of volunteering, turning a generous act into another obligation.

On the other hand, community work teaches skills that classrooms rarely develop. Students learn to cooperate with people of different ages and backgrounds, to take responsibility and to solve practical problems. For example, cadets at many maritime academies take part in coastal clean-up programmes, which not only protect the environment but also build teamwork and discipline that are essential at sea. Such experiences can also help young people discover careers they had never considered.

In my opinion, the solution lies in balance. Schools could require a modest number of hours each year and allow students to choose activities connected to their interests, so that the work feels meaningful rather than imposed.

In conclusion, although concerns about study time are understandable, I believe that well-designed community service makes education more complete and prepares young people to contribute to society.`,
          rubric:['Membahas KEDUA pandangan','Opini pribadi jelas (di pendahuluan & kesimpulan)','Setiap paragraf punya ide utama + contoh','Ada kesimpulan (In conclusion…)','≥250 kata, kosakata & tata bahasa bervariasi'] },
        { id:'ie-w2-02', kind:'write', min:40, words:250, wk:{ kind:'essay', formal:true }, prompt:
`In many countries, an increasing number of goods are transported by sea. What problems does this cause, and what measures could be taken to solve them?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.

Write at least 250 words.`,
          sample:`International trade now depends heavily on shipping, with the great majority of goods crossing the oceans by vessel. Although this is generally an efficient method of transport, its rapid growth has created serious environmental and social problems, which can be addressed through stricter regulation and investment in new technology.

The most obvious problem is pollution. Large ships burn heavy fuel oil, releasing sulphur and carbon dioxide, and in busy straits such as the Strait of Malacca the air quality in nearby coastal towns can suffer. In addition, ballast water carried from one region to another can introduce invasive species that damage local ecosystems. A further issue is congestion: when ports cannot handle the volume of ships, vessels wait at anchor for days, wasting fuel and delaying supplies.

Several measures could reduce these effects. Firstly, governments and international bodies should continue to tighten emission limits and encourage cleaner fuels such as LNG, ammonia or methanol. Secondly, ballast water treatment systems, which are already required on many ships, should be strictly inspected to ensure they work effectively. Finally, ports could use digital booking systems so that ships arrive "just in time" rather than waiting offshore, which would cut both emissions and costs.

In conclusion, the growth of sea transport brings pollution, ecological risks and congestion. However, with stronger regulation, cleaner technology and smarter port management, shipping can remain the backbone of world trade while causing far less harm.`,
          rubric:['Menjawab kedua bagian (masalah DAN solusi)','Pendahuluan menyatakan arah esai','Contoh spesifik (selat, teknologi, regulasi)','Paragraf runtut dengan penghubung','≥250 kata, kosakata topik tepat'] }
      ]
    }]
  },
  {
    key: 'P', name: 'Speaking', perQ: 60,
    real: '3 bagian · 11–14 menit',
    parts: [
    {
      key: '1', name: 'Part 1 — Introduction & interview',
      dir: 'Penguji bertanya tentang topik sehari-hari. Jawab ±20–30 detik: jawaban langsung + alasan/contoh singkat.',
      groups: [
        { id:'ie-p1-01', kind:'interview', sec:30, audio:[['W','Let\'s talk about your studies. What are you studying at the moment, and why did you choose it?']],
          sample:'I\'m studying nautical science at a maritime academy in Jakarta. I chose it because I\'ve always been fascinated by the sea, and a career as a deck officer offers the chance to travel and take on real responsibility at a young age.',
          rubric:['Menjawab langsung','Memberi alasan','Kelancaran (tanpa jeda panjang)','Pengucapan jelas','Kosakata topik tepat'] },
        { id:'ie-p1-02', kind:'interview', sec:30, audio:[['W','Do you prefer to spend your free time indoors or outdoors?']],
          sample:'Mostly outdoors, to be honest. After spending all week in classes, I like to go running along the beach or play football with friends. It helps me clear my head, although on rainy days I\'m happy to stay in and watch films.',
          rubric:['Menjawab langsung','Alasan + contoh','Variasi tata bahasa','Pengucapan & intonasi','Panjang memadai'] },
        { id:'ie-p1-03', kind:'interview', sec:30, audio:[['W','How often do you use public transport in your city?']],
          sample:'Quite often, actually. I take the commuter train to campus almost every day because it\'s much faster than driving in Jakarta\'s traffic. It can be crowded during rush hour, but it\'s cheap and reliable.',
          rubric:['Menjawab langsung','Detail spesifik','Kelancaran','Pengucapan','Kosakata'] }
      ]
    },
    {
      key: '2', name: 'Part 2 — Long turn (cue card)',
      dir: 'Anda mendapat kartu topik. Ada 1 menit untuk persiapan (boleh mencatat), lalu bicara 1–2 menit. Bahas semua poin di kartu.',
      groups: [
        { id:'ie-p2-01', kind:'interview', prep:60, sec:120, audio:[['W','Now I\'m going to give you a topic, and I\'d like you to talk about it for one to two minutes. You have one minute to prepare. Here is your topic.']],
          card:'Describe a journey you made that you remember well.\n\nYou should say:\n• where you went\n• how you travelled\n• who you were with\n\nand explain why this journey was memorable for you.',
          sample:'I\'d like to talk about my first training voyage as a cadet, which took me from Tanjung Priok to Singapore on a container ship. I travelled with about twenty crew members, most of whom I had never met before... The journey was memorable because it was the first time I stood a real navigation watch. I remember the officer asking me to identify the lights of other vessels at night, and I was nervous, but by the end of the trip I felt confident. It showed me that the theory I had learned in class actually works at sea, and it confirmed that I had chosen the right career.',
          rubric:['Semua poin kartu dibahas','Bicara ±1,5–2 menit tanpa berhenti','Ada urutan cerita jelas (first, then, finally)','Menjelaskan "why" dengan detail','Tata bahasa lampau (past tense) tepat'] }
      ]
    },
    {
      key: '3', name: 'Part 3 — Discussion',
      dir: 'Penguji mengajukan pertanyaan abstrak terkait topik Part 2. Jawab ±45–60 detik: pendapat, alasan, contoh, dan pertimbangan sisi lain.',
      groups: [
        { id:'ie-p3-01', kind:'interview', sec:60, audio:[['W','Why do you think some people enjoy travelling to other countries, while others prefer to stay at home?']],
          sample:'I think it largely depends on personality and circumstances. People who are curious tend to enjoy experiencing new cultures, food and languages, and travel gives them stories and perspectives they can\'t get at home. On the other hand, travel can be expensive and tiring, and some people simply feel more comfortable in familiar surroundings, especially if they have family responsibilities. So it isn\'t that one group is right; they just value different things.',
          rubric:['Pendapat jelas','Alasan + contoh','Mempertimbangkan sisi lain','Kosakata abstrak','Kelancaran & koherensi'] },
        { id:'ie-p3-02', kind:'interview', sec:60, audio:[['W','How might international travel change in the next twenty years?']],
          sample:'I suspect travel will become more environmentally conscious. Airlines and shipping companies are already under pressure to cut emissions, so we may see more electric or hydrogen-powered transport, at least for shorter routes. At the same time, technology like real-time translation could make it easier to visit places where you don\'t speak the language. However, if costs rise because of environmental taxes, international travel might become less frequent for ordinary people.',
          rubric:['Prediksi dengan bentuk future/modal (might, will likely)','Alasan logis','Contoh spesifik','Mempertimbangkan dampak lain','Kelancaran'] }
      ]
    }]
  }]
};

/* Soal isian Reading memakai teks yang sama dengan grup sebelumnya */
(function () {
  const R = TB.ielts.sections[1].parts, find = id => R.flatMap(p => p.groups).find(g => g.id === id);
  find('ie-r2-02').passage = find('ie-r2-01').passage;
  find('ie-r3-02').passage = find('ie-r3-01').passage;
})();
