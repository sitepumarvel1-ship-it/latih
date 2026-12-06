/* Bank soal TOEFL iBT format baru (mulai 21 Jan 2026): Reading, Listening, Writing, Speaking, skor band 1–6.
   kind: 'mcq' (default) | 'ctw' Complete the Words | 'bas' Build a Sentence | 'write' | 'repeat' | 'interview'
   d: tingkat kesulitan 1–3 (dipakai untuk simulasi adaptif 2 modul). Soal orisinal. */
window.TB = window.TB || {};
TB.ibt = {
  key: 'ibt',
  name: 'TOEFL iBT',
  full: 'TOEFL iBT format 2026 (band 1–6)',
  scale: 'ibt',
  adaptive: true,
  sections: [
  {
    key: 'R', name: 'Reading', perQ: 36, real: '±50 item · 30 menit (adaptif)',
    parts: [
    {
      key: 'CW', name: 'Complete the Words',
      dir: 'Lengkapi huruf yang hilang pada kata-kata di dalam paragraf. Huruf awal setiap kata sudah diberikan. Gunakan konteks dan tata bahasa.',
      groups: [
        { id:'ibt-cw-01', kind:'ctw', d:1, text:
'Migration is one of the most remarkable {{beha|viors}} in the animal world. Every year, {{mil|lions}} of birds travel thousands of kilometers {{bet|ween}} their breeding grounds and {{th|eir}} winter homes. Scientists {{bel|ieve}} that many species use the {{Ea|rth\'s}} magnetic field to find {{th|eir}} way, while others rely {{o|n}} the position of the sun {{a|nd}} stars.' },
        { id:'ibt-cw-02', kind:'ctw', d:2, text:
'Urban heat islands form when cities {{repl|ace}} natural land with pavement and buildings {{th|at}} absorb and retain heat. As a {{res|ult}}, city centers can be {{sev|eral}} degrees warmer than nearby rural {{are|as}}, especially at night. Planting trees and {{inst|alling}} reflective roofs are two {{strat|egies}} that can {{red|uce}} this effect, {{alth|ough}} they require long-term {{inves|tment}}.' },
        { id:'ibt-cw-03', kind:'ctw', d:3, text:
'The printing press did not merely {{acce|lerate}} the production of books; it {{fundam|entally}} altered how knowledge {{circ|ulated}}. Before its {{inve|ntion}}, texts were copied by hand, a {{pro|cess}} that was slow and prone {{t|o}} error. Standardized editions {{ena|bled}} scholars in distant cities to {{ref|er}} to identical pages, {{ther|eby}} encouraging debate and {{coll|aboration}}.' }
      ]
    },
    {
      key: 'DL', name: 'Read in Daily Life',
      dir: 'Baca teks sehari-hari yang pendek (e-mail, pengumuman, iklan, jadwal) lalu jawab pertanyaannya.',
      groups: [
        { id:'ibt-dl-01', d:1, passage:
`CAMPUS BIKE SHARE — UPDATE
Starting Monday, all bikes must be returned to a docking station within 90 minutes. Rides longer than 90 minutes will be charged $2 for each additional 30 minutes. Students can ride free for the first 90 minutes by scanning their student ID at any station. Report damaged bikes using the "Repair" button in the app.`,
          items:[
            {q:'What is the main purpose of the notice?', o:['To introduce a new time limit','To announce that bikes will be sold','To recruit repair staff','To close the docking stations'], a:0, x:'Batas 90 menit adalah aturan baru.', t:'purpose'},
            {q:'How much would a student pay for a 2-hour ride?', o:['Nothing','$2','$4','$6'], a:1, x:'90 menit gratis + 30 menit tambahan = $2.', t:'calculation'},
            {q:'What should a rider do if a bike is damaged?', o:['Call campus security','Return it to the shop','Use a button in the app','Leave it at the station'], a:2, x:'"Report damaged bikes using the \'Repair\' button in the app."', t:'detail'}] },
        { id:'ibt-dl-02', d:2, passage:
`From: Dr. Amelia Novak
To: BIO 210 students
Subject: Lab change this week

Hi all — Because the microscopes in Room 114 are being recalibrated, Thursday's lab will meet in Room 302 instead. We'll still start at 2:00, but please arrive ten minutes early to collect safety goggles, since Room 302 doesn't have its own supply. If you missed last week's session, read Chapter 6 before Thursday; otherwise, the procedure won't make sense.`,
          items:[
            {q:'Why is the lab moving?', o:['Room 114 is too small.','Equipment in Room 114 is being adjusted.','Dr. Novak is traveling.','The time has changed.'], a:1, x:'Mikroskop sedang dikalibrasi ulang.', t:'detail'},
            {q:'Why should students arrive early?', o:['To read Chapter 6','To pick up safety goggles','To find a seat','To meet a new instructor'], a:1, x:'Room 302 tidak punya kacamata pengaman sendiri.', t:'detail'},
            {q:'What can be inferred about students who missed last week\'s session?', o:['They will fail the course.','They may have difficulty with Thursday\'s procedure unless they prepare.','They must go to Room 114.','They do not need to attend Thursday.'], a:1, x:'"Otherwise, the procedure won\'t make sense."', t:'inference'}] }
      ]
    },
    {
      key: 'AP', name: 'Read an Academic Passage',
      dir: 'Baca teks akademik pendek lalu jawab pertanyaan tentang gagasan utama, detail, kosakata, dan inferensi.',
      groups: [
        { id:'ibt-ap-01', d:2, passage:
`Bioluminescence—the production of light by living organisms—is surprisingly common in the ocean. By some estimates, roughly three quarters of animals living in the open sea between the surface and a depth of four kilometers can produce light. The light results from a chemical reaction in which a molecule called luciferin reacts with oxygen, a process controlled by an enzyme.

Marine animals use this light in diverse ways. Some deep-sea anglerfish dangle a glowing lure in front of their mouths to attract prey. Many small shrimp and squid use "counterillumination": they emit faint light from their undersides that matches the dim sunlight filtering down from above, which erases their silhouettes and makes them nearly invisible to predators looking up. Other species release clouds of glowing fluid to startle attackers.

Interestingly, most bioluminescent light in the ocean is blue-green. This is not a coincidence. Blue-green wavelengths travel farthest through seawater, and many deep-sea animals have eyes that are sensitive only to these colors. A few fish, however, have evolved the ability to produce and see red light, which allows them to illuminate prey without being noticed.`,
          items:[
            {q:'What is the passage mainly about?', o:['How sunlight reaches the deep sea','The uses and characteristics of bioluminescence in the ocean','The diet of anglerfish','Why seawater is blue'], a:1, x:'Membahas apa itu bioluminesensi, kegunaannya, dan warnanya.', t:'main idea'},
            {q:'The word "diverse" in paragraph 2 is closest in meaning to', o:['varied','dangerous','unusual','limited'], a:0, x:'Diverse = beragam.', t:'vocabulary'},
            {q:'According to paragraph 2, how does counterillumination protect an animal?', o:['It blinds predators.','It hides the animal\'s outline from below.','It attracts prey.','It produces a warning color.'], a:1, x:'Cahaya dari bagian bawah menghapus siluet bagi predator yang melihat ke atas.', t:'detail'},
            {q:'Why is most ocean bioluminescence blue-green?', o:['Luciferin is naturally green.','These colors travel farthest in seawater.','Predators cannot see blue.','Red light is too expensive to produce.'], a:1, x:'Panjang gelombang biru-hijau menempuh jarak terjauh di air laut.', t:'detail'},
            {q:'What can be inferred about fish that produce red light?', o:['Their prey probably cannot see red light.','They live near the surface.','They cannot see blue light.','They are larger than anglerfish.'], a:0, x:'Mereka menerangi mangsa "without being noticed" → mangsa tidak bisa melihat merah.', t:'inference'}] },
        { id:'ibt-ap-02', d:3, passage:
`For much of the twentieth century, economists assumed that people make decisions rationally, carefully weighing costs and benefits. Behavioral economics challenged this assumption by documenting systematic patterns in which human choices depart from purely rational calculation.

One well-known pattern is "loss aversion": losing a sum of money tends to feel roughly twice as painful as gaining the same amount feels pleasant. As a result, people may refuse a fair bet or hold on to a declining investment simply to avoid admitting a loss. Another pattern is the power of defaults. When employees are automatically enrolled in a retirement savings plan and must actively choose to leave it, participation rates are dramatically higher than when they must actively choose to join—even though the options are identical.

Critics argue that these findings are sometimes overstated and that laboratory experiments do not always reflect real-world behavior. Nevertheless, governments in several countries have created "nudge units" that apply behavioral insights to policy, for example by redesigning tax letters to encourage on-time payment.`,
          items:[
            {q:'According to the passage, what assumption did behavioral economics challenge?', o:['That markets always grow','That people decide in a purely rational way','That governments should not intervene','That saving money is difficult'], a:1, x:'Paragraf 1.', t:'detail'},
            {q:'The word "depart" in paragraph 1 is closest in meaning to', o:['differ','arrive','benefit','travel'], a:0, x:'Depart from = menyimpang dari / berbeda dari.', t:'vocabulary'},
            {q:'Why does the author mention retirement savings plans?', o:['To illustrate the effect of defaults','To criticize employers','To explain loss aversion','To describe tax policy'], a:0, x:'Contoh kekuatan pilihan default.', t:'purpose'},
            {q:'Which statement about loss aversion is supported by the passage?', o:['People enjoy gains more than they dislike losses.','Losses feel about twice as strong as equal gains.','It only appears in laboratory experiments.','It encourages people to sell declining investments.'], a:1, x:'"Roughly twice as painful".', t:'detail'},
            {q:'What is the author\'s attitude toward behavioral economics?', o:['Entirely dismissive','Balanced: notes criticism but also practical use','Strongly opposed to nudge units','Uninterested'], a:1, x:'Menyebut kritik ("Critics argue…") namun juga penerapannya ("Nevertheless…").', t:'attitude'}] }
      ]
    }]
  },
  {
    key: 'L', name: 'Listening', perQ: 37, listening: true, real: '±47 item · 29 menit (adaptif)',
    parts: [
    {
      key: 'CR', name: 'Listen and Choose a Response',
      dir: 'Dengarkan satu kalimat singkat, lalu pilih respons yang paling tepat.',
      groups: [
        { id:'ibt-cr-01', d:1, audio:[['W','Do you know if the library is open on Sunday?']], items:[{q:'Choose the best response.', o:['Yes, but only in the afternoon.','I returned the book yesterday.','It\'s on the second floor.','No, I don\'t like reading.'], a:0, x:'Pertanyaan ya/tidak tentang jam buka.', t:'response'}] },
        { id:'ibt-cr-02', d:1, audio:[['M','I can\'t find my calculator anywhere.']], items:[{q:'Choose the best response.', o:['You can borrow mine for the exam.','The exam was really hard.','It costs about twenty dollars.','I calculated it twice.'], a:0, x:'Masalah → tawaran solusi.', t:'response'}] },
        { id:'ibt-cr-03', d:2, audio:[['W','Weren\'t you supposed to present your project today?']], items:[{q:'Choose the best response.', o:['The professor moved it to next week.','Yes, I\'ll present it today.','I have a lot of projects.','It was a nice present.'], a:0, x:'Negative question → jelaskan mengapa tidak terjadi. Opsi "a nice present" adalah jebakan makna ganda kata present.', t:'response'}] },
        { id:'ibt-cr-04', d:2, audio:[['M','How about we split the reading list between us?']], items:[{q:'Choose the best response.', o:['Good idea — I\'ll take the first five articles.','The list is on the website.','I\'ve never been there.','Because it\'s too long.'], a:0, x:'Ajakan → setuju & ambil bagian.', t:'response'}] },
        { id:'ibt-cr-05', d:3, audio:[['W','I\'d have joined the debate team if the meetings weren\'t so late.']], items:[{q:'Choose the best response.', o:['Maybe they\'d consider an earlier time.','I\'m glad you joined.','The debate was yesterday.','They meet too early for me.'], a:0, x:'Faktanya ia tidak bergabung karena jadwal terlalu malam → saran jadwal lebih awal.', t:'response'}] },
        { id:'ibt-cr-06', d:3, audio:[['M','You don\'t happen to have the lab manual with you, do you?']], items:[{q:'Choose the best response.', o:['Sorry, I left it in my dorm.','I happened to see him.','The lab is closed.','Yes, I don\'t.'], a:0, x:'Permintaan sopan → jawab apakah punya.', t:'response'}] }
      ]
    },
    {
      key: 'CV', name: 'Listen to a Conversation',
      dir: 'Dengarkan percakapan di kampus lalu jawab pertanyaannya.',
      groups: [
        { id:'ibt-cv-01', d:2, audio:[
            ['M','Hi, Professor Diaz. Do you have a minute? It\'s about my research paper.'],
            ['W','Sure, Ethan. What\'s on your mind?'],
            ['M','I chose to write about plastic pollution in harbors, but I\'m finding way too many sources. I don\'t know where to start.'],
            ['W','That\'s a common problem. The topic is just too broad. What if you focused on one harbor—say, Jakarta Bay—and one type of plastic, like microplastics?'],
            ['M','That makes sense. But would that still be enough for twelve pages?'],
            ['W','Definitely. A narrow topic lets you go deeper. Bring me a revised outline by Friday, and we\'ll look at it together.']],
          items:[
            {q:'Why does the student visit the professor?', o:['To ask for an extension','To get help narrowing a research topic','To change his major','To report a missing source'], a:1, x:'Terlalu banyak sumber karena topik terlalu luas.', t:'purpose'},
            {q:'What does the professor suggest?', o:['Choosing a completely new topic','Focusing on one place and one type of plastic','Writing fewer pages','Working with a partner'], a:1, x:'Satu pelabuhan dan satu jenis plastik.', t:'detail'},
            {q:'What will the student probably do next?', o:['Write the final paper by Friday','Prepare a revised outline','Visit Jakarta Bay','Drop the course'], a:1, x:'"Bring me a revised outline by Friday."', t:'next action'}] }
      ]
    },
    {
      key: 'AN', name: 'Listen to an Announcement',
      dir: 'Dengarkan pengumuman kampus lalu jawab pertanyaannya.',
      groups: [
        { id:'ibt-an-01', d:1, audio:[['W','Good afternoon, students. Due to the heavy rain forecast for tomorrow, the outdoor career fair has been moved indoors to the sports hall. The fair will still run from ten to four. Please bring several printed copies of your résumé, as some employers will be conducting short interviews on the spot.']],
          items:[
            {q:'What change is announced?', o:['The date of the fair','The location of the fair','The list of employers','The time of the fair'], a:1, x:'Dipindah ke sports hall.', t:'detail'},
            {q:'Why should students bring copies of their résumé?', o:['To register for the fair','Because some employers may interview them','To enter the sports hall','To win a prize'], a:1, x:'Wawancara singkat di tempat.', t:'detail'}] }
      ]
    },
    {
      key: 'AT', name: 'Listen to an Academic Talk',
      dir: 'Dengarkan kuliah singkat lalu jawab pertanyaannya.',
      groups: [
        { id:'ibt-at-01', d:3, audio:[
            ['M','Let\'s turn to a puzzle in psychology called the "spacing effect." Imagine two students who each study a list of vocabulary words for a total of one hour. The first student studies for one continuous hour the night before the test. The second studies for fifteen minutes on four different days.'],
            ['M','Decades of experiments show that the second student will usually remember far more, especially weeks later. Why? One explanation is that when we return to information after a delay, we have partly forgotten it, so our brains must work harder to retrieve it—and that effort strengthens the memory.'],
            ['M','Now, here\'s the interesting part: students who cram often feel more confident, because the material seems familiar right after studying. That feeling of fluency can be misleading. So, if you take one thing from today: spread out your study sessions, and test yourself rather than just rereading.']],
          items:[
            {q:'What is the talk mainly about?', o:['Why vocabulary is hard to learn','The benefits of spacing study sessions','How to prepare for one-hour exams','The history of psychology experiments'], a:1, x:'Topik: spacing effect.', t:'main idea'},
            {q:'According to the professor, why does spacing strengthen memory?', o:['It reduces stress.','Retrieving partly forgotten information requires more effort.','It allows students to sleep more.','It makes material feel familiar.'], a:1, x:'Usaha mengingat kembali memperkuat memori.', t:'detail'},
            {q:'Why does the professor mention students who cram feeling confident?', o:['To show that cramming is effective','To warn that familiarity can be misleading','To praise their study habits','To explain test anxiety'], a:1, x:'"That feeling of fluency can be misleading."', t:'purpose'},
            {q:'What does the professor recommend?', o:['Rereading notes many times','Studying in one long session','Spacing sessions and testing oneself','Studying only the night before'], a:2, x:'Kalimat penutup.', t:'detail'}] }
      ]
    }]
  },
  {
    key: 'W', name: 'Writing', perQ: 45, real: '12 item · ±23 menit',
    parts: [
    {
      key: 'BS', name: 'Build a Sentence',
      dir: 'Susun potongan kata menjadi kalimat balasan yang benar secara tata bahasa. Ketuk potongan untuk menyusunnya; ketuk lagi untuk melepas.',
      groups: [
        { id:'ibt-bs-01', kind:'bas', d:1, ctx:'Did you finish the chemistry assignment?', ans:['Not yet,','I still','need to','write','the conclusion.'] },
        { id:'ibt-bs-02', kind:'bas', d:1, ctx:'Where are you going this weekend?', ans:['I\'m planning','to visit','my grandparents','in Bandung.'] },
        { id:'ibt-bs-03', kind:'bas', d:2, ctx:'Why was the seminar canceled?', ans:['The speaker','could not','attend','because her flight','was delayed.'] },
        { id:'ibt-bs-04', kind:'bas', d:2, ctx:'What did the advisor tell you?', ans:['She asked me','whether I','had considered','taking','a statistics course.'] },
        { id:'ibt-bs-05', kind:'bas', d:2, ctx:'Is the new café on campus any good?', ans:['It\'s','the best place','I have found','to study','so far.'] },
        { id:'ibt-bs-06', kind:'bas', d:3, ctx:'Could you tell me when the library closes?', ans:['I\'m not sure','what time','it closes','on','holidays.'] },
        { id:'ibt-bs-07', kind:'bas', d:3, ctx:'How was your internship at the port?', ans:['I learned','more than','I had expected','about','cargo planning.'] },
        { id:'ibt-bs-08', kind:'bas', d:3, ctx:'Have you decided on a research topic?', ans:['Not only','have I chosen','a topic,','but I have also','found a supervisor.'] }
      ]
    },
    {
      key: 'EM', name: 'Write an Email',
      dir: 'Tulis e-mail yang menanggapi situasi. Penuhi ketiga poin yang diminta. Waktu: 7 menit. Target ±100–150 kata.',
      groups: [
        { id:'ibt-em-01', kind:'write', min:7, words:120, prompt:
`You borrowed a camera from your classmate, Rina, for a photography project. While you were using it, the lens cap got lost.

Write an email to Rina. In your email:
• Explain what happened
• Apologize and offer a solution
• Thank her for lending you the camera`,
          sample:
`Hi Rina,

I hope you're doing well. I wanted to let you know that I lost the lens cap of your camera while I was taking photos at the harbor on Saturday. I think it fell out of my bag when I was changing lenses, and I couldn't find it even though I went back to look.

I'm really sorry about this. I've already checked online, and the same lens cap is available at the camera store near campus. I'll buy one this week and bring it to you with the camera on Friday, if that's convenient.

Thank you so much for lending me your camera. My project turned out great because of it!

Best,
Dimas`,
          rubric:['Ketiga poin tugas terjawab dengan jelas','Pembuka & penutup e-mail sesuai (salam, tanda tangan)','Nada sopan dan sesuai hubungan (teman sekelas)','Kalimat bervariasi dan sebagian besar bebas kesalahan','Ide tersusun logis dengan penghubung (I think, because, if…)'] },
        { id:'ibt-em-02', kind:'write', min:7, words:120, prompt:
`Your university's student services office has started closing the study rooms at 8 p.m. instead of 11 p.m.

Write an email to the director of student services. In your email:
• Describe how the change affects you
• Explain why the later hours are important
• Suggest a possible compromise`,
          sample:
`Dear Director,

I am a third-year student, and I am writing about the new closing time for the study rooms. Since the change, I have had difficulty finding a quiet place to work in the evening, because I attend classes and part-time work until 6 p.m.

Many students rely on the study rooms late at night, especially before exams, when libraries and cafés are crowded. The rooms also provide reliable internet, which some of us do not have at home.

As a compromise, would it be possible to keep at least one or two rooms open until 11 p.m., perhaps with student ID access? This would reduce costs while still supporting students who need them.

Thank you for considering this request.

Sincerely,
Dimas Aziz Maulana`,
          rubric:['Ketiga poin tugas terjawab','Register formal sesuai penerima (director)','Alasan didukung contoh/detail','Kompromi jelas dan masuk akal','Tata bahasa & ejaan akurat'] }
      ]
    },
    {
      key: 'AD', name: 'Write for an Academic Discussion',
      dir: 'Baca pertanyaan dosen dan dua tanggapan mahasiswa, lalu tulis kontribusi Anda. Waktu: 10 menit. Target minimal 100 kata.',
      groups: [
        { id:'ibt-ad-01', kind:'write', min:10, words:100, prompt:
`Professor Lin (Education): Many universities now record lectures and post them online. Some people believe that attending lectures in person is no longer necessary. Do you think students should still be required to attend lectures in person? Why or why not?

Kevin: I don't think attendance should be required. Recorded lectures let students pause, rewind, and learn at their own speed. Requiring attendance just wastes time for students who commute.

Aisha: I disagree. When students are in the room, they can ask questions immediately and discuss ideas with classmates. Those interactions are hard to replace online.`,
          sample:
`Both Kevin and Aisha make good points, but I believe universities should require in-person attendance for at least part of each course. Kevin is right that recordings are useful for reviewing difficult material; I often rewatch explanations before exams. However, recordings work best as a supplement, not a replacement. In my experience, students who only watch online tend to postpone the videos until the night before a test, and then they cannot ask questions at all. A balanced solution would be to require attendance for discussion sessions or labs, where interaction matters most, while making lecture recordings available for review. This approach keeps the flexibility Kevin values and the engagement Aisha describes.`,
          rubric:['Posisi/pendapat jelas sejak awal','Menanggapi (menyebut) pendapat mahasiswa lain','Ada alasan + contoh pribadi yang spesifik','Menambah ide baru, tidak hanya mengulang','≥100 kata, tata bahasa & kosakata bervariasi'] },
        { id:'ibt-ad-02', kind:'write', min:10, words:100, prompt:
`Professor Grant (Environmental Science): Cities around the world are trying to reduce traffic and pollution. Some propose making public transportation completely free, while others prefer charging drivers a fee to enter the city center. Which policy do you think would be more effective, and why?

Maya: Free public transport is the best option. If buses and trains cost nothing, many people would leave their cars at home.

Leo: Charging drivers is more effective. Free transport is expensive for the government, but a fee both reduces traffic and raises money to improve buses.`,
          sample:
`I agree with Leo that charging drivers to enter the city center would be more effective, although Maya's idea is attractive. The main problem with free public transport is that it does not discourage driving directly. In Jakarta, for example, many people drive not because buses are expensive, but because they are crowded or do not reach their neighborhood. Making them free would not solve those issues and could even make them more crowded. A congestion fee, on the other hand, gives drivers a clear reason to change their habits, and the money can be invested in more routes and better stations. Over time, this would make public transport a genuinely better choice than driving.`,
          rubric:['Memilih salah satu kebijakan dengan tegas','Merujuk argumen Maya/Leo','Contoh konkret (kota, pengalaman)','Struktur: posisi → alasan → contoh → penutup','≥100 kata, kosakata akademik tepat'] }
      ]
    }]
  },
  {
    key: 'P', name: 'Speaking', perQ: 60, real: '11 item · ±8 menit',
    parts: [
    {
      key: 'LR', name: 'Listen and Repeat',
      dir: 'Dengarkan kalimat, lalu ulangi persis sama. Tekan "Rekam" untuk menjawab (pengenalan suara otomatis jika browser mendukung — Chrome/Edge disarankan).',
      groups: [
        { id:'ibt-lr-01', kind:'repeat', d:1, audio:[['W','Welcome to the campus library.']] },
        { id:'ibt-lr-02', kind:'repeat', d:1, audio:[['W','Please show your student card at the front desk.']] },
        { id:'ibt-lr-03', kind:'repeat', d:2, audio:[['M','Books on the reserve shelf can be borrowed for three hours.']] },
        { id:'ibt-lr-04', kind:'repeat', d:2, audio:[['W','Group study rooms must be booked at least one day in advance.']] },
        { id:'ibt-lr-05', kind:'repeat', d:2, audio:[['M','The printers on the second floor accept both cash and card payments.']] },
        { id:'ibt-lr-06', kind:'repeat', d:3, audio:[['W','If you need help finding academic journals, our research librarians are available until six.']] },
        { id:'ibt-lr-07', kind:'repeat', d:3, audio:[['M','Remember that food is not permitted in the reading room, although covered drinks are allowed.']] }
      ]
    },
    {
      key: 'IV', name: 'Take an Interview',
      dir: 'Pewawancara mengajukan pertanyaan. Jawab langsung tanpa waktu persiapan, ±45 detik per jawaban. Anda bisa merekam lalu menilai diri dengan rubrik.',
      groups: [
        { id:'ibt-iv-01', kind:'interview', sec:45, audio:[['W','Thanks for taking part in our study about student life. First, can you describe a place on campus or in your city where you like to study, and explain why?']],
          sample:'I usually study at a small café near my campus. It\'s quiet in the morning, the internet is reliable, and the large windows give me natural light, which helps me stay focused. Also, being outside my dorm room keeps me away from distractions like my bed or my phone charger, so I can finish more work in less time.',
          rubric:['Menjawab pertanyaan langsung','Alasan + detail/contoh','Lancar tanpa jeda panjang','Pengucapan jelas','Tata bahasa & kosakata tepat'] },
        { id:'ibt-iv-02', kind:'interview', sec:45, audio:[['W','Some students prefer to work in groups, while others prefer to work alone. Which do you prefer, and why?']],
          sample:'I generally prefer working in groups, especially for big projects. Each member brings different strengths—one person might be good at research while another is better at presenting. In my navigation class, for example, our group shared the work of plotting routes, and we caught each other\'s mistakes. Working alone is faster for small tasks, but groups usually produce better results.',
          rubric:['Posisi jelas','Alasan didukung contoh','Membandingkan dua pilihan','Kohesi (for example, but, usually)','Pengucapan & intonasi'] },
        { id:'ibt-iv-03', kind:'interview', sec:45, audio:[['W','Think about technology that has changed how students learn. What is one example, and has the change been mostly positive or negative?']],
          sample:'One example is online video platforms. Students can now watch explanations from experts around the world for free. I think the change is mostly positive, because if I don\'t understand a topic in class, I can find another explanation immediately. The negative side is that it\'s easy to get distracted, so students need self-discipline.',
          rubric:['Contoh teknologi spesifik','Penilaian positif/negatif jelas','Mengakui sisi lain','Kosakata bervariasi','Durasi memadai (±45 detik)'] },
        { id:'ibt-iv-04', kind:'interview', sec:45, audio:[['W','Finally, if your university could improve one service for students, what should it be and how would it help?']],
          sample:'I think the university should improve its career counseling service. Many students, including me, are unsure how to prepare for job interviews or international certifications. If counselors offered regular workshops and mock interviews, students would graduate more confident and better prepared for employers, which would also improve the university\'s reputation.',
          rubric:['Usulan jelas','Menjelaskan manfaat','Contoh/detail pendukung','Struktur jawaban runtut','Kelancaran'] }
      ]
    }]
  }]
};
