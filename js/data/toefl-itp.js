/* Bank soal TOEFL ITP (format PBT/ITP: Listening, Structure & Written Expression, Reading).
   Semua soal orisinal, ditulis untuk latihan. Tambah soal baru dengan pola yang sama.
   Format grup:
     id, audio:[[pembicara,'teks'],...] (M=pria, W=wanita, N=narator), passage:'teks bacaan',
     items:[{q:'pertanyaan', o:['A','B','C','D'], a:indeks_jawaban, x:'pembahasan', t:'tag skill'}]
   Written Expression: tandai 4 bagian bergaris bawah dengan [[teks|A]] ... [[teks|D]].
*/
window.TB = window.TB || {};
TB.itp = {
  key: 'itp',
  name: 'TOEFL ITP',
  full: 'TOEFL ITP / PBT (310–677)',
  scale: 'itp',
  sections: [
  {
    key: 'L', name: 'Listening Comprehension', perQ: 42, listening: true,
    real: '50 soal · ±35 menit',
    parts: [
    {
      key: 'A', name: 'Part A — Short Conversations',
      dir: 'Anda akan mendengar percakapan singkat antara dua orang. Setelah percakapan, narator mengajukan satu pertanyaan. Pertanyaan TIDAK tercetak di ujian asli dan hanya diputar sekali. Pilih jawaban terbaik.',
      qSpoken: true,
      groups: [
        { id:'itp-la-01', audio:[['W','Did you manage to get the tickets for the concert on Saturday?'],['M','By the time I got to the box office, there wasn\'t a single seat left.']],
          items:[{q:'What does the man mean?', o:['He bought the last two seats.','The concert was sold out.','He forgot to go to the box office.','The concert was moved to Saturday.'], a:1, x:'"There wasn\'t a single seat left" = tiketnya habis terjual (sold out). Ungkapan negatif + "single" menegaskan tidak ada sisa sama sekali.', t:'idiom'}] },
        { id:'itp-la-02', audio:[['M','I can\'t believe how hard that chemistry exam was.'],['W','You can say that again. I barely finished half of it.']],
          items:[{q:'What does the woman mean?', o:['She wants the man to repeat himself.','She agrees that the exam was difficult.','She finished the exam early.','She did not take the exam.'], a:1, x:'"You can say that again" adalah idiom untuk menyatakan setuju sepenuhnya, bukan meminta mengulang.', t:'idiom'}] },
        { id:'itp-la-03', audio:[['W','Professor Lee wants our research proposals by Friday.'],['M','Friday? I thought we had until next month!']],
          items:[{q:'What can be inferred about the man?', o:['He has already submitted his proposal.','He is surprised by the deadline.','He prefers to submit it next week.','He does not know Professor Lee.'], a:1, x:'Nada kaget "Friday? I thought…" menunjukkan ia mengira tenggatnya lebih lama — ia terkejut.', t:'inference'}] },
        { id:'itp-la-04', audio:[['M','Should I bring anything to the study group tonight?'],['W','Just your notes. Maria is taking care of the snacks.']],
          items:[{q:'What does the woman imply?', o:['The man should buy snacks.','The study group has been canceled.','The man only needs to bring his notes.','Maria will not attend tonight.'], a:2, x:'"Just your notes" — cukup catatan; camilan sudah diurus Maria.', t:'detail'}] },
        { id:'itp-la-05', audio:[['W','The library is so crowded today. I can\'t find a place to sit.'],['M','Why don\'t you try the reading room on the fourth floor?']],
          items:[{q:'What does the man suggest?', o:['Studying at home','Going to another floor','Leaving the library early','Reserving a seat for tomorrow'], a:1, x:'"Why don\'t you…" = saran. Ia menyarankan ruang baca di lantai empat.', t:'suggestion'}] },
        { id:'itp-la-06', audio:[['M','Have you finished reading the novel for our literature class?'],['W','I\'ve hardly started it.']],
          items:[{q:'What does the woman mean?', o:['She read the novel quickly.','She found the novel hard to understand.','She has read very little of the novel.','She has finished the novel twice.'], a:2, x:'"Hardly" bermakna negatif = hampir tidak. Jebakan: opsi yang memakai kata "hard" hanya mirip bunyinya.', t:'negative'}] },
        { id:'itp-la-07', audio:[['W','Do you mind if I open the window? It\'s rather warm in here.'],['M','Not at all. Go right ahead.']],
          items:[{q:'What does the man mean?', o:['He wants the window closed.','The woman may open the window.','He feels cold.','He minds the noise outside.'], a:1, x:'"Do you mind…?" dijawab "Not at all" = tidak keberatan, jadi boleh dibuka.', t:'idiom'}] },
        { id:'itp-la-08', audio:[['M','I heard the campus bookstore is having a sale.'],['W','Yes, but only on used textbooks, not on new ones.']],
          items:[{q:'What does the woman say about the sale?', o:['It applies to all books.','It ended yesterday.','It is limited to used textbooks.','It is only for new students.'], a:2, x:'"Only on used textbooks" — diskon terbatas pada buku bekas.', t:'detail'}] },
        { id:'itp-la-09', audio:[['W','Is Tom coming to the meeting this afternoon?'],['M','He would if he didn\'t have to work.']],
          items:[{q:'What does the man say about Tom?', o:['He will come after work.','He has to work, so he will not come.','He does not like meetings.','He forgot about the meeting.'], a:1, x:'Kalimat pengandaian (conditional type 2) menyatakan kebalikan fakta: faktanya Tom harus bekerja, jadi tidak datang.', t:'conditional'}] },
        { id:'itp-la-10', audio:[['M','This printer jammed again. That\'s the third time today!'],['W','Maybe it\'s time we reported it to the technician.']],
          items:[{q:'What does the woman suggest?', o:['Buying a new printer','Using a different paper size','Contacting someone to fix the printer','Printing the documents later'], a:2, x:'Melaporkan ke teknisi = menghubungi orang untuk memperbaikinya.', t:'suggestion'}] },
        { id:'itp-la-11', audio:[['W','I\'m thinking of dropping my statistics course.'],['M','Have you talked to your advisor about it yet?']],
          items:[{q:'What does the man imply?', o:['The woman should consult her advisor first.','Statistics is an easy course.','He has already dropped the course.','The advisor teaches statistics.'], a:0, x:'Pertanyaan "Have you talked to…yet?" menyiratkan saran untuk berkonsultasi dulu.', t:'inference'}] },
        { id:'itp-la-12', audio:[['M','The ferry to the island leaves at seven, doesn\'t it?'],['W','It used to, but the schedule changed last month. Now it\'s at half past seven.']],
          items:[{q:'When does the ferry leave now?', o:['At 7:00','At 7:15','At 7:30','At 8:30'], a:2, x:'"Half past seven" = 7:30. "Used to" menunjukkan jadwal lama (7:00) yang tidak berlaku lagi.', t:'detail'}] }
      ]
    },
    {
      key: 'B', name: 'Part B — Longer Conversations',
      dir: 'Anda akan mendengar percakapan yang lebih panjang. Setelah percakapan, beberapa pertanyaan akan diputar. Jangan mencatat di ujian asli.',
      qSpoken: true,
      groups: [
        { id:'itp-lb-01', audio:[
            ['M','Hi, Sarah. Are you going on the field trip to the harbor museum next week?'],
            ['W','I want to, but I\'m not sure I can. I have a lab report due on the same day.'],
            ['M','Didn\'t Professor Hart say we could hand in the report a day late if we joined the trip?'],
            ['W','Really? I must have missed that announcement. Then I\'ll definitely sign up.'],
            ['M','Great. The bus leaves from the main gate at eight in the morning, and we\'ll spend most of the day looking at the old navigation instruments.'],
            ['W','That sounds perfect for my project on early compasses. Do we need to bring anything?'],
            ['M','Just a notebook and some lunch money. The museum café is supposed to be pretty good.']],
          items:[
            {q:'Why was the woman unsure about joining the trip?', o:['She does not like museums.','She had a report due that day.','She had to work at the café.','She missed the bus last time.'], a:1, x:'Ia menyebut ada lab report yang tenggatnya hari yang sama.', t:'detail'},
            {q:'What did Professor Hart allow students on the trip to do?', o:['Skip the final exam','Submit the report one day late','Bring a friend','Use the museum library'], a:1, x:'"Hand in the report a day late" = mengumpulkan terlambat satu hari.', t:'detail'},
            {q:'What will the students mainly look at in the museum?', o:['Old ships\' engines','Paintings of the harbor','Old navigation instruments','Maps of the city'], a:2, x:'Disebut eksplisit: "old navigation instruments".', t:'detail'},
            {q:'What does the man advise the woman to bring?', o:['A camera and a map','A notebook and lunch money','Her lab report','A compass'], a:1, x:'"Just a notebook and some lunch money."', t:'detail'}] },
        { id:'itp-lb-02', audio:[
            ['W','Excuse me, is this the housing office? I need to change my dormitory room.'],
            ['M','Yes, it is. May I ask why you want to move?'],
            ['W','My room is right next to the elevator, and the noise keeps me awake until after midnight.'],
            ['M','I see. We do have a few rooms available in Baker Hall, but they\'re a little more expensive—about forty dollars more per month.'],
            ['W','That\'s fine, as long as it\'s quiet. When could I move?'],
            ['M','If you fill out this form today, you could move in by Monday. You\'ll also need to return your current key to the front desk.']],
          items:[
            {q:'What is the woman\'s problem?', o:['Her room is too small.','Her room is too noisy.','Her roommate is unfriendly.','Her rent is too high.'], a:1, x:'Kamar dekat elevator, berisik sampai lewat tengah malam.', t:'main idea'},
            {q:'What is true about the rooms in Baker Hall?', o:['They cost more each month.','They are all occupied.','They are next to the elevator.','They are free for first-year students.'], a:0, x:'"About forty dollars more per month."', t:'detail'},
            {q:'What must the woman do first to move?', o:['Pay a deposit','Talk to her roommate','Fill out a form','Wait until next semester'], a:2, x:'"If you fill out this form today…"', t:'detail'},
            {q:'Where must the woman return her current key?', o:['To the housing office','To Baker Hall','To the front desk','To her advisor'], a:2, x:'"Return your current key to the front desk."', t:'detail'}] }
      ]
    },
    {
      key: 'C', name: 'Part C — Talks',
      dir: 'Anda akan mendengar ceramah atau pengumuman. Setelah itu beberapa pertanyaan diputar. Fokus pada gagasan utama dan detail penting.',
      qSpoken: true,
      groups: [
        { id:'itp-lc-01', audio:[
            ['N','Listen to a lecture in an oceanography class.'],
            ['W','Today I\'d like to talk about rogue waves. For centuries, sailors told stories of enormous walls of water that appeared suddenly in calm seas, and for a long time scientists dismissed these stories as exaggerations. That changed in 1995, when instruments on an oil platform in the North Sea recorded a single wave nearly twenty-six meters high, while the waves around it were only about twelve meters.'],
            ['W','Rogue waves are defined as waves more than twice the height of the surrounding waves. One explanation is that smaller waves traveling at different speeds can overlap and combine their energy at a single point. Strong ocean currents flowing against the wind can also squeeze waves together and make them taller.'],
            ['W','Today, satellites help researchers locate areas where rogue waves are most likely, and this information is being used to design stronger ships.']],
          items:[
            {q:'What is the lecture mainly about?', o:['The history of oil platforms','The causes and study of rogue waves','How satellites are launched','Why sailors exaggerate stories'], a:1, x:'Seluruh ceramah membahas rogue waves: definisi, penyebab, dan cara meneliti.', t:'main idea'},
            {q:'What happened in 1995?', o:['A ship was destroyed by a wave.','A rogue wave was measured by instruments.','Satellites were first used at sea.','A new oil platform was built.'], a:1, x:'Instrumen di platform minyak mencatat gelombang ±26 m.', t:'detail'},
            {q:'How does the professor define a rogue wave?', o:['Any wave taller than ten meters','A wave caused only by wind','A wave more than twice the height of nearby waves','A wave that appears near the coast'], a:2, x:'"More than twice the height of the surrounding waves."', t:'detail'},
            {q:'According to the professor, how is information about rogue waves being used?', o:['To predict earthquakes','To design stronger ships','To train new sailors','To build oil platforms'], a:1, x:'Kalimat terakhir: dipakai untuk merancang kapal yang lebih kuat.', t:'detail'}] },
        { id:'itp-lc-02', audio:[
            ['N','Listen to a talk given to new students.'],
            ['M','Welcome to the university writing center. I\'d like to explain how our services work. First, the center is open from nine in the morning until nine at night, Monday through Thursday, and until five on Fridays. We\'re closed on weekends.'],
            ['M','Each student may book up to two forty-five-minute sessions per week with a tutor. Please remember that tutors will not proofread or correct your paper for you. Instead, they\'ll help you organize your ideas and show you how to find and fix your own errors.'],
            ['M','You can book a session on our website. If you need to cancel, please do so at least twenty-four hours in advance so another student can take your place.']],
          items:[
            {q:'What is the purpose of the talk?', o:['To recruit new tutors','To explain how the writing center works','To announce a writing contest','To describe a new website'], a:1, x:'Pembicara menjelaskan layanan writing center.', t:'main idea'},
            {q:'When does the center close on Fridays?', o:['At 5:00 p.m.','At 9:00 p.m.','At noon','It is closed on Fridays.'], a:0, x:'"Until five on Fridays."', t:'detail'},
            {q:'What will tutors NOT do?', o:['Help organize ideas','Proofread students\' papers','Show how to find errors','Meet with students weekly'], a:1, x:'"Tutors will not proofread or correct your paper."', t:'negative'},
            {q:'Why should students cancel 24 hours in advance?', o:['To avoid paying a fee','So another student can use the time','Because the website closes','To keep their tutor'], a:1, x:'"So another student can take your place."', t:'detail'}] }
      ]
    }]
  },
  {
    key: 'S', name: 'Structure & Written Expression', perQ: 37,
    real: '40 soal · 25 menit',
    parts: [
    {
      key: 'S', name: 'Structure',
      dir: 'Pilih kata atau frasa yang paling tepat untuk melengkapi kalimat.',
      groups: [
        { id:'itp-s-01', items:[{q:'The Pacific Ocean, ______ covers about one third of the Earth\'s surface, is the largest ocean in the world.', o:['it','which','that it','what'], a:1, x:'Butuh relative pronoun untuk non-defining clause setelah koma: "which". "That" tidak boleh setelah koma.', t:'clause'}] },
        { id:'itp-s-02', items:[{q:'______ the invention of the marine chronometer, sailors could not accurately determine longitude.', o:['Before','Because','Since it was','When was'], a:0, x:'Butuh preposisi sebelum frasa benda "the invention…". "Before" sesuai makna.', t:'preposition'}] },
        { id:'itp-s-03', items:[{q:'Not only ______ the coastline, but it also provides shelter for many species of fish.', o:['mangroves protect','do mangroves protect','mangroves protecting','protect mangroves'], a:1, x:'"Not only" di awal kalimat → inversi: auxiliary + subjek + verb ("do mangroves protect").', t:'inversion'}] },
        { id:'itp-s-04', items:[{q:'The number of students who apply to maritime academies ______ every year.', o:['increase','are increasing','increases','have increased'], a:2, x:'"The number of…" = tunggal → "increases". (Bandingkan "A number of…" = jamak.)', t:'sva'}] },
        { id:'itp-s-05', items:[{q:'Lighthouses were built ______ ships away from dangerous rocks.', o:['to guide','guiding','for guide','guided'], a:0, x:'Infinitive of purpose: "to + verb" untuk menyatakan tujuan.', t:'verbal'}] },
        { id:'itp-s-06', items:[{q:'______ in 1912, the Titanic was considered unsinkable.', o:['Launching','It was launched','Launched','To launch'], a:2, x:'Reduced passive clause: "(Having been) launched in 1912" — kapal diluncurkan (pasif), jadi past participle.', t:'participle'}] },
        { id:'itp-s-07', items:[{q:'Coral reefs grow best in water that is warm, clear, and ______.', o:['shallowly','shallow','shallowness','the shallow'], a:1, x:'Paralelisme: warm, clear, and shallow — semua adjective.', t:'parallel'}] },
        { id:'itp-s-08', items:[{q:'If the crew ______ the warning earlier, the accident could have been avoided.', o:['received','had received','has received','would receive'], a:1, x:'Conditional type 3: If + had + V3, … could have + V3.', t:'conditional'}] },
        { id:'itp-s-09', items:[{q:'______ is a well-known fact that salt water freezes at a lower temperature than fresh water.', o:['That','There','It','What'], a:2, x:'Dummy subject "It is a fact that…".', t:'subject'}] },
        { id:'itp-s-10', items:[{q:'The captain insisted that every crew member ______ a life jacket during the drill.', o:['wears','wear','wore','is wearing'], a:1, x:'Subjunctive setelah insist/suggest/recommend that + subjek + base verb ("wear").', t:'subjunctive'}] },
        { id:'itp-s-11', items:[{q:'Of all the planets in our solar system, Jupiter is ______.', o:['the largest','larger','the most large','largest than'], a:0, x:'"Of all…" → superlative: "the largest".', t:'comparison'}] },
        { id:'itp-s-12', items:[{q:'Seldom ______ such a powerful storm in this region.', o:['we have seen','have we seen','we saw','seen we have'], a:1, x:'Adverbia negatif (seldom, rarely, never) di awal → inversi: "have we seen".', t:'inversion'}] },
        { id:'itp-s-13', items:[{q:'The research vessel, ______ by a team of thirty scientists, will explore the deep sea for six months.', o:['operating','operated','operates','which operating'], a:1, x:'Kapal dioperasikan (pasif) → "operated by". Reduced relative clause.', t:'participle'}] },
        { id:'itp-s-14', items:[{q:'Dolphins communicate with one another ______ a complex system of clicks and whistles.', o:['by using','they use','used','to using'], a:0, x:'Preposisi "by" + gerund menyatakan cara.', t:'verbal'}] },
        { id:'itp-s-15', items:[{q:'Scarcely had the ship left the port ______ the engine failed.', o:['than','when','then','that'], a:1, x:'Pasangan tetap: "Scarcely/Hardly … when"; "No sooner … than".', t:'conjunction'}] }
      ]
    },
    {
      key: 'W', name: 'Written Expression',
      dir: 'Setiap kalimat memiliki empat bagian bergaris bawah (A–D). Pilih SATU bagian yang salah dan harus diperbaiki.',
      we: true,
      groups: [
        { id:'itp-w-01', items:[{q:'The [[earliest|A]] compasses [[was made|B]] from magnetized [[iron|C]] needles floating [[in water|D]].', fix:'were made', o:['A','B','C','D'], a:1, x:'Subjek "compasses" jamak → "were made".', t:'sva'}] },
        { id:'itp-w-02', items:[{q:'Each of the [[students|A]] in the navigation class [[have|B]] to [[complete|C]] a practical exam [[on board|D]].', fix:'has', o:['A','B','C','D'], a:1, x:'"Each of…" tunggal → "has".', t:'sva'}] },
        { id:'itp-w-03', items:[{q:'Whales [[are|A]] mammals that [[breathes|B]] air [[through|C]] blowholes on top of [[their|D]] heads.', fix:'breathe', o:['A','B','C','D'], a:1, x:'"That" merujuk ke "mammals" (jamak) → "breathe".', t:'sva'}] },
        { id:'itp-w-04', items:[{q:'The harbor [[was|A]] [[enough deep|B]] for [[large|C]] cargo ships to [[enter|D]].', fix:'deep enough', o:['A','B','C','D'], a:1, x:'"Enough" diletakkan SETELAH adjective: "deep enough".', t:'word order'}] },
        { id:'itp-w-05', items:[{q:'Modern ships rely on satellites, radar, and [[electronically|A]] charts [[to|B]] navigate [[safely|C]] [[across|D]] the ocean.', fix:'electronic', o:['A','B','C','D'], a:0, x:'Memodifikasi kata benda "charts" → adjective "electronic".', t:'word form'}] },
        { id:'itp-w-06', items:[{q:'[[Despite|A]] the storm was [[severe|B]], the crew [[managed|C]] to reach the port [[safely|D]].', fix:'Although', o:['A','B','C','D'], a:0, x:'"Despite" diikuti frasa benda. Di depan klausa (subjek+verb) gunakan "Although".', t:'conjunction'}] },
        { id:'itp-w-07', items:[{q:'The [[amount|A]] of ships [[passing|B]] through the strait [[has grown|C]] [[steadily|D]].', fix:'number', o:['A','B','C','D'], a:0, x:'"Ships" dapat dihitung → "number", bukan "amount".', t:'word choice'}] },
        { id:'itp-w-08', items:[{q:'Sea turtles [[return|A]] to the [[same|B]] beach [[where|C]] [[it|D]] were born to lay eggs.', fix:'they', o:['A','B','C','D'], a:3, x:'Kata ganti untuk "sea turtles" (jamak) → "they".', t:'pronoun'}] },
        { id:'itp-w-09', items:[{q:'The professor [[asked|A]] the students [[whether|B]] they [[had|C]] [[finish|D]] the assignment.', fix:'finished', o:['A','B','C','D'], a:3, x:'Past perfect: had + V3 → "had finished".', t:'verb form'}] },
        { id:'itp-w-10', items:[{q:'[[Much|A]] of the [[informations|B]] about deep-sea creatures [[comes|C]] from [[robotic|D]] submarines.', fix:'information', o:['A','B','C','D'], a:1, x:'"Information" uncountable, tidak boleh diberi -s → "information".', t:'noun'}] },
        { id:'itp-w-11', items:[{q:'Benjamin Franklin was [[among|A]] the [[first|B]] to map the Gulf Stream, a [[warmth|C]] ocean current [[in|D]] the Atlantic.', fix:'warm', o:['A','B','C','D'], a:2, x:'Butuh adjective sebelum "ocean current" → "warm".', t:'word form'}] },
        { id:'itp-w-12', items:[{q:'The [[more|A]] you practice listening, the [[easiest|B]] it [[becomes|C]] to understand [[native|D]] speakers.', fix:'easier', o:['A','B','C','D'], a:1, x:'Pola "the + comparative…, the + comparative" → "the easier", bukan superlative.', t:'comparison'}] },
        { id:'itp-w-13', items:[{q:'Oxygen is [[produced|A]] by phytoplankton, [[who|B]] are tiny plants [[that|C]] live [[near|D]] the ocean surface.', fix:'which', o:['A','B','C','D'], a:1, x:'"Who" hanya untuk manusia. Untuk tumbuhan → "which".', t:'clause'}] },
        { id:'itp-w-14', items:[{q:'The crew [[spent|A]] three weeks [[to repair|B]] the damaged hull [[before|C]] the ship [[could sail|D]] again.', fix:'repairing', o:['A','B','C','D'], a:1, x:'Pola "spend + waktu + V-ing" → "repairing".', t:'verbal'}] },
        { id:'itp-w-15', items:[{q:'Neither the captain [[nor|A]] the officers [[was|B]] [[aware|C]] of the [[approaching|D]] storm.', fix:'were', o:['A','B','C','D'], a:1, x:'"Neither…nor": kata kerja mengikuti subjek terdekat ("the officers", jamak) → "were".', t:'sva'}] },
        { id:'itp-w-16', items:[{q:'Tides are [[caused|A]] [[mainly|B]] by the [[gravitational|C]] pull of the moon and [[sun|D]].', fix:'the sun', o:['A','B','C','D'], a:3, x:'Benda unik perlu artikel: "the sun" (paralel dengan "the moon").', t:'article'}] },
        { id:'itp-w-17', items:[{q:'The old port, [[which|A]] was built [[in|B]] the 17th century, [[have|C]] been [[carefully|D]] restored.', fix:'has', o:['A','B','C','D'], a:2, x:'Subjek "The old port" tunggal → "has been".', t:'sva'}] },
        { id:'itp-w-18', items:[{q:'Sailors in the past [[used to|A]] [[navigating|B]] by [[observing|C]] the position of the [[stars|D]].', fix:'navigate', o:['A','B','C','D'], a:1, x:'"Used to + base verb" → "used to navigate". (Bedakan dengan "be used to + V-ing".)', t:'verbal'}] },
        { id:'itp-w-19', items:[{q:'Salmon are [[able|A]] to swim [[upstream|B]] [[because of|C]] they have [[powerful|D]] muscles.', fix:'because', o:['A','B','C','D'], a:2, x:'"Because of" + frasa benda. Di depan klausa → "because".', t:'conjunction'}] },
        { id:'itp-w-20', items:[{q:'The [[economy|A]] of many island nations [[depend|B]] heavily on fishing and [[tourism|C]], [[which|D]] are both seasonal.', fix:'depends', o:['A','B','C','D'], a:1, x:'Subjek "The economy" tunggal → "depends".', t:'sva'}] }
      ]
    }]
  },
  {
    key: 'R', name: 'Reading Comprehension', perQ: 66,
    real: '50 soal · 55 menit',
    parts: [
    {
      key: 'R', name: 'Reading',
      dir: 'Baca setiap teks lalu jawab pertanyaannya berdasarkan apa yang dinyatakan atau tersirat dalam teks.',
      groups: [
        { id:'itp-r-01', passage:
`Long before satellites and electronic charts, Polynesian navigators crossed thousands of kilometers of open Pacific Ocean using only their knowledge of nature. Between roughly 1000 BCE and 1200 CE, they settled islands spread across an area larger than any other region colonized by humans before the modern era.

These navigators read the sky as a map. They memorized the points on the horizon where particular stars rose and set, and they used this "star compass" to hold a course through the night. During the day, the sun served a similar purpose, although it was harder to use at midday when it stood almost directly overhead.

The ocean itself also carried information. Experienced navigators could feel the long, regular swells generated by distant weather systems, and they detected changes in these swells caused by islands that lay beyond the horizon. Clouds were another clue: a cloud that remained stationary while others drifted often marked land below it, and the underside of a cloud above a shallow lagoon could appear faintly green.

Birds offered perhaps the most reliable sign. Certain species, such as terns and noddies, fish at sea during the day but return to land each night. By watching the direction in which these birds flew at dusk, a navigator could estimate the location of an island up to about forty kilometers away.

For centuries, many European scholars doubted that such voyages had been intentional. In 1976, however, a double-hulled canoe named Hokule'a sailed from Hawaii to Tahiti without instruments, guided by traditional methods alone. The voyage demonstrated that the ancient techniques were not only possible but remarkably precise.`,
          items:[
            {q:'What is the passage mainly about?', o:['The history of European exploration','Traditional methods of Polynesian navigation','The construction of double-hulled canoes','The migration patterns of sea birds'], a:1, x:'Tiap paragraf menjelaskan cara navigasi tradisional Polinesia.', t:'main idea'},
            {q:'The word "spread" in paragraph 1 is closest in meaning to', o:['divided','scattered','hidden','reduced'], a:1, x:'"Spread across an area" = tersebar → scattered.', t:'vocabulary'},
            {q:'According to the passage, why was the sun harder to use at midday?', o:['It was hidden by clouds.','It was almost directly overhead.','It moved too quickly.','It was too bright to look at.'], a:1, x:'Paragraf 2: matahari hampir tepat di atas kepala.', t:'detail'},
            {q:'The word "it" in paragraph 2 refers to', o:['the night','the star compass','the sun','the course'], a:2, x:'"…although it was harder to use at midday when it stood…" → the sun.', t:'reference'},
            {q:'Which of the following is NOT mentioned as a sign of nearby land?', o:['A stationary cloud','Greenish light under a cloud','Changes in ocean swells','The color of the sea floor'], a:3, x:'Warna dasar laut tidak disebut; tiga lainnya ada di paragraf 3.', t:'negative'},
            {q:'It can be inferred from paragraph 4 that terns and noddies', o:['are found only in Hawaii','sleep on land','cannot fly long distances','fish only at night'], a:1, x:'Mereka kembali ke daratan setiap malam → tidur/bermalam di darat.', t:'inference'},
            {q:'Why does the author mention the voyage of Hokule\'a?', o:['To show that traditional navigation was effective','To describe modern canoe designs','To criticize European scholars\' instruments','To explain how Hawaii was first discovered'], a:0, x:'Pelayaran 1976 membuktikan teknik kuno itu mungkin dan presisi.', t:'purpose'},
            {q:'The word "remarkably" in the last paragraph is closest in meaning to', o:['occasionally','surprisingly','slightly','officially'], a:1, x:'Remarkably = luar biasa / mengejutkan.', t:'vocabulary'}] },
        { id:'itp-r-02', passage:
`Coral reefs cover less than one percent of the ocean floor, yet they support roughly a quarter of all marine species. For this reason they are often called the "rainforests of the sea." A reef is built by tiny animals called polyps, which take calcium carbonate from seawater and use it to form hard skeletons. Over thousands of years, these skeletons accumulate into massive structures.

The success of reef-building corals depends on a partnership with microscopic algae that live inside the polyps' tissues. The algae use sunlight to produce food through photosynthesis and share much of it with their hosts. In return, the corals provide the algae with shelter and with compounds they need for photosynthesis. The algae also give corals their brilliant colors.

This partnership is sensitive to temperature. When water becomes even one or two degrees warmer than normal for several weeks, the corals expel the algae. Without them, the corals lose their color and appear white, a process known as bleaching. Bleached corals are not dead, but they are starving, and if normal conditions do not return quickly, they may die.

Scientists are exploring several ways to help reefs survive. Some are breeding corals that tolerate higher temperatures, while others are growing fragments of coral in underwater nurseries and transplanting them onto damaged reefs. Most researchers agree, however, that such efforts can only buy time; the long-term survival of reefs depends on limiting the warming of the oceans.`,
          items:[
            {q:'Why are coral reefs called the "rainforests of the sea"?', o:['They grow in rainy regions.','They support a large variety of species.','They are made of plants.','They cover most of the ocean floor.'], a:1, x:'Mendukung sekitar seperempat spesies laut → keanekaragaman tinggi.', t:'detail'},
            {q:'The word "accumulate" in paragraph 1 is closest in meaning to', o:['build up','break down','spread out','dissolve'], a:0, x:'Accumulate = menumpuk / build up.', t:'vocabulary'},
            {q:'What do the algae provide to the corals?', o:['Shelter','Calcium carbonate','Food and color','Protection from warm water'], a:2, x:'Alga berbagi makanan hasil fotosintesis dan memberi warna.', t:'detail'},
            {q:'The word "they" in paragraph 2 ("compounds they need") refers to', o:['corals','algae','colors','polyps\' skeletons'], a:1, x:'Senyawa yang dibutuhkan alga untuk fotosintesis.', t:'reference'},
            {q:'According to paragraph 3, what causes coral bleaching?', o:['Pollution from ships','Water that is warmer than normal','A lack of sunlight','Too many algae'], a:1, x:'Air lebih hangat 1–2 derajat selama beberapa minggu.', t:'detail'},
            {q:'Which of the following can be inferred about bleached corals?', o:['They are already dead.','They can recover if conditions improve.','They grow faster than other corals.','They produce more algae.'], a:1, x:'"Not dead… if normal conditions do not return quickly, they may die" → bisa pulih bila kondisi membaik.', t:'inference'},
            {q:'The author mentions underwater nurseries as an example of', o:['a cause of bleaching','a way to restore damaged reefs','a natural reef habitat','a method of measuring temperature'], a:1, x:'Fragmen karang ditumbuhkan lalu dipindahkan ke terumbu rusak.', t:'purpose'},
            {q:'What is the author\'s attitude toward current restoration efforts?', o:['They are a complete solution.','They are useless.','They are helpful but limited.','They are too expensive.'], a:2, x:'"Can only buy time" → membantu tetapi terbatas.', t:'attitude'}] },
        { id:'itp-r-03', passage:
`The container ship has quietly transformed the global economy. Before the 1950s, cargo was loaded onto ships piece by piece: sacks, barrels, and crates were carried by teams of dockworkers in a process called break-bulk shipping. Loading a single vessel could take a week or more, and theft and damage were common.

In 1956, an American trucking entrepreneur named Malcom McLean loaded fifty-eight metal truck containers onto a converted tanker in New Jersey. His idea was simple: rather than unpacking goods at the dock, why not move the entire box from truck to ship and from ship to train? Standardized containers could be stacked, sealed, and transferred by cranes in a fraction of the time.

The results were dramatic. Loading costs fell by more than ninety percent, and ships that once spent days in port could now leave within hours. Because goods were sealed inside containers, losses from theft dropped sharply. Ports had to be redesigned with huge cranes and storage yards, and many old harbor districts in city centers fell silent as shipping moved to larger, more distant terminals.

Today, roughly ninety percent of the world's traded goods travel by sea, most of them in containers measured in "twenty-foot equivalent units," or TEUs. The largest modern vessels can carry more than twenty-four thousand TEUs—enough boxes, if placed end to end, to stretch well over one hundred kilometers.`,
          items:[
            {q:'What does the passage mainly discuss?', o:['The life of Malcom McLean','The impact of container shipping','Problems faced by dockworkers today','The design of modern ports'], a:1, x:'Fokus pada bagaimana kontainer mengubah ekonomi dan pelabuhan.', t:'main idea'},
            {q:'According to paragraph 1, what was a problem with break-bulk shipping?', o:['It required special cranes.','It was slow and goods were often stolen.','It could only be used for liquids.','It was not allowed in New Jersey.'], a:1, x:'Bisa seminggu lebih; pencurian & kerusakan umum.', t:'detail'},
            {q:'The word "converted" in paragraph 2 is closest in meaning to', o:['modified','purchased','damaged','rented'], a:0, x:'Converted tanker = tanker yang dimodifikasi.', t:'vocabulary'},
            {q:'What was McLean\'s main idea?', o:['To build larger trucks','To move entire boxes between vehicles without unpacking','To hire more dockworkers','To ship goods only by train'], a:1, x:'Memindahkan seluruh kotak dari truk ke kapal ke kereta.', t:'detail'},
            {q:'Which effect of containerization is NOT mentioned?', o:['Lower loading costs','Less theft','Shorter time in port','Higher wages for dockworkers'], a:3, x:'Upah buruh pelabuhan tidak disebut.', t:'negative'},
            {q:'It can be inferred from paragraph 3 that old harbor districts became quiet because', o:['they were damaged by storms','shipping activity moved elsewhere','containers were banned there','workers went on strike'], a:1, x:'Pengapalan pindah ke terminal yang lebih besar dan jauh.', t:'inference'},
            {q:'The phrase "a fraction of the time" in paragraph 2 means', o:['much less time','twice the time','the same time','an unknown time'], a:0, x:'Sebagian kecil waktu = jauh lebih cepat.', t:'vocabulary'},
            {q:'Why does the author mention "one hundred kilometers" in the last paragraph?', o:['To give the length of a large port','To illustrate the huge capacity of modern ships','To describe a shipping route','To compare trucks and trains'], a:1, x:'Ilustrasi kapasitas kapal terbesar (24.000+ TEU).', t:'purpose'}] }
      ]
    }]
  }]
};

