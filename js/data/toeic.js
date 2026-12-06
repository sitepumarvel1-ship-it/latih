/* Bank soal TOEIC Listening & Reading (Part 1–7). Soal orisinal untuk latihan.
   pic: nama ilustrasi (digambar oleh app.js), spokenOpts: opsi dibacakan lewat audio (Part 1 & 2). */
window.TB = window.TB || {};
TB.toeic = {
  key: 'toeic',
  name: 'TOEIC L&R',
  full: 'TOEIC Listening & Reading (10–990)',
  scale: 'toeic',
  sections: [
  {
    key: 'L', name: 'Listening', perQ: 35, listening: true,
    real: '100 soal · ±45 menit',
    parts: [
    {
      key: '1', name: 'Part 1 — Photographs',
      dir: 'Lihat gambar. Anda akan mendengar empat pernyataan (A–D) yang tidak tercetak. Pilih pernyataan yang paling tepat menggambarkan foto.',
      spokenOpts: true,
      groups: [
        { id:'te-p1-01', pic:'laptop', items:[{q:'', o:['She\'s closing the window.','She\'s typing on a laptop.','She\'s drinking from a cup.','She\'s hanging a picture.'], a:1, x:'Gambar: seorang wanita mengetik di laptop. Hati-hati dengan benda yang ada di gambar (cup) tapi tidak sedang dipakai.', t:'photo'}] },
        { id:'te-p1-02', pic:'crane', items:[{q:'', o:['A ship is sailing under a bridge.','Some containers are being lifted by a crane.','Workers are painting a ship.','A truck is parked inside a warehouse.'], a:1, x:'Present continuous passive "are being lifted" = sedang diangkat — sesuai crane yang mengangkat kontainer.', t:'photo'}] },
        { id:'te-p1-03', pic:'meeting', items:[{q:'', o:['People are seated around a table.','People are standing in line.','A man is giving out tickets.','The chairs are stacked in a corner.'], a:0, x:'Beberapa orang duduk mengelilingi meja.', t:'photo'}] },
        { id:'te-p1-04', pic:'shelves', items:[{q:'', o:['A man is opening a door.','A man is reading a label.','A man is placing a box on a shelf.','Boxes have fallen on the floor.'], a:2, x:'Pria sedang menaruh kotak di rak.', t:'photo'}] },
        { id:'te-p1-05', pic:'cafe', items:[{q:'', o:['Customers are ordering food.','Chairs have been placed upside down on the tables.','A waiter is clearing the tables.','The café is crowded.'], a:1, x:'Tidak ada orang; kursi diletakkan terbalik di atas meja (present perfect passive = keadaan).', t:'photo'}] },
        { id:'te-p1-06', pic:'bikes', items:[{q:'', o:['Some bicycles are parked in a row.','A cyclist is riding up a hill.','Bicycles are being repaired.','A man is locking a gate.'], a:0, x:'Sepeda diparkir berjajar; tidak ada orang di gambar.', t:'photo'}] }
      ]
    },
    {
      key: '2', name: 'Part 2 — Question-Response',
      dir: 'Anda akan mendengar pertanyaan atau pernyataan dan tiga respons (A–C). Tidak ada yang tercetak. Pilih respons yang paling tepat.',
      spokenOpts: true,
      groups: [
        { id:'te-p2-01', audio:[['W','When does the quarterly meeting start?']], items:[{q:'When does the quarterly meeting start?', o:['In conference room B.','At ten thirty.','Yes, it was very long.'], a:1, x:'"When" → jawaban waktu.', t:'wh'}] },
        { id:'te-p2-02', audio:[['M','Who\'s in charge of ordering office supplies?']], items:[{q:'Who\'s in charge of ordering office supplies?', o:['Ms. Tanaka handles that.','On the second shelf.','I ordered the soup.'], a:0, x:'"Who" → nama orang. Opsi "I ordered the soup" hanya jebakan bunyi.', t:'wh'}] },
        { id:'te-p2-03', audio:[['W','Where should I put these brochures?']], items:[{q:'Where should I put these brochures?', o:['Yesterday afternoon.','On the reception desk, please.','They\'re very colorful.'], a:1, x:'"Where" → tempat.', t:'wh'}] },
        { id:'te-p2-04', audio:[['M','Why was the flight to Singapore delayed?']], items:[{q:'Why was the flight to Singapore delayed?', o:['Because of the heavy fog.','About two hours.','Gate fourteen.'], a:0, x:'"Why" → alasan (because of).', t:'wh'}] },
        { id:'te-p2-05', audio:[['W','Would you like me to print the report for you?']], items:[{q:'Would you like me to print the report for you?', o:['The printer is new.','That would be great, thanks.','He reported it last week.'], a:1, x:'Tawaran → terima/tolak dengan sopan.', t:'offer'}] },
        { id:'te-p2-06', audio:[['M','You\'ve met our new sales director, haven\'t you?']], items:[{q:'You\'ve met our new sales director, haven\'t you?', o:['Yes, at the training session.','The sales were higher.','I\'ll meet you there.'], a:0, x:'Tag question → konfirmasi ya/tidak + detail.', t:'tag'}] },
        { id:'te-p2-07', audio:[['W','Should we take a taxi or the subway to the airport?']], items:[{q:'Should we take a taxi or the subway to the airport?', o:['Yes, we should.','The subway is faster at this hour.','It lands at six.'], a:1, x:'Pertanyaan pilihan (or) TIDAK dijawab yes/no.', t:'choice'}] },
        { id:'te-p2-08', audio:[['M','The copier on the third floor is out of order again.']], items:[{q:'The copier on the third floor is out of order again.', o:['I\'ll call the repair service.','Three copies, please.','In alphabetical order.'], a:0, x:'Pernyataan masalah → respons solusi. Opsi "copies" dan "order" hanya jebakan kata mirip.', t:'statement'}] },
        { id:'te-p2-09', audio:[['W','How long has Mr. Okafor worked here?']], items:[{q:'How long has Mr. Okafor worked here?', o:['About six years.','He works very hard.','It\'s quite long.'], a:0, x:'"How long" → durasi.', t:'wh'}] },
        { id:'te-p2-10', audio:[['M','Didn\'t you send the invoice to the client yesterday?']], items:[{q:'Didn\'t you send the invoice to the client yesterday?', o:['I\'m still waiting for the final numbers.','The client is in Osaka.','Yes, send it tomorrow.'], a:0, x:'Jawaban tidak langsung: belum dikirim karena menunggu angka final — pola khas TOEIC.', t:'indirect'}] },
        { id:'te-p2-11', audio:[['W','Which hotel are the conference guests staying at?']], items:[{q:'Which hotel are the conference guests staying at?', o:['The one near the convention center.','For three nights.','Yes, they are.'], a:0, x:'"Which" → menyebut pilihan.', t:'wh'}] },
        { id:'te-p2-12', audio:[['M','Can you help me move these boxes after lunch?']], items:[{q:'Can you help me move these boxes after lunch?', o:['I had a sandwich.','Sorry, I have a client call then.','They\'re in the box.'], a:1, x:'Permintaan → setuju/menolak dengan alasan.', t:'request'}] },
        { id:'te-p2-13', audio:[['W','The new branch is opening next month, isn\'t it?']], items:[{q:'The new branch is opening next month, isn\'t it?', o:['It\'s been postponed until spring.','A tree branch fell.','Open the window, please.'], a:0, x:'Informasi baru (ditunda) adalah respons yang wajar. Opsi "tree branch" adalah jebakan makna ganda.', t:'tag'}] },
        { id:'te-p2-14', audio:[['M','What did you think of the candidate we interviewed?']], items:[{q:'What did you think of the candidate we interviewed?', o:['She seemed very well prepared.','In the main office.','I think so too.'], a:0, x:'Meminta pendapat → memberi penilaian.', t:'wh'}] },
        { id:'te-p2-15', audio:[['W','Why don\'t we review the budget on Thursday?']], items:[{q:'Why don\'t we review the budget on Thursday?', o:['Because it was too high.','Thursday works for me.','I didn\'t view it.'], a:1, x:'"Why don\'t we…" = ajakan, bukan pertanyaan alasan.', t:'suggestion'}] }
      ]
    },
    {
      key: '3', name: 'Part 3 — Conversations',
      dir: 'Dengarkan percakapan dua atau tiga orang. Jawab tiga pertanyaan tercetak untuk setiap percakapan. Baca pertanyaan lebih dulu sebelum audio diputar.',
      groups: [
        { id:'te-p3-01', audio:[
            ['W','Hi, I\'m calling about the conference room I booked for Friday. We\'re expecting more people than planned—about thirty instead of fifteen.'],
            ['M','Let me check. Room 2A only holds twenty, but the Harbor Room is free on Friday and seats forty. It costs an extra fifty dollars, though.'],
            ['W','That\'s fine. Could you also arrange coffee and pastries for the morning break?'],
            ['M','Of course. I\'ll send you an updated confirmation by e-mail within the hour.']],
          items:[
            {q:'Why is the woman calling?', o:['To cancel a booking','To change a room reservation','To complain about a service','To order office furniture'], a:1, x:'Jumlah peserta naik, perlu ruangan lebih besar.', t:'purpose'},
            {q:'What does the man say about the Harbor Room?', o:['It is already booked.','It costs more.','It holds twenty people.','It is being renovated.'], a:1, x:'"It costs an extra fifty dollars."', t:'detail'},
            {q:'What will the man probably do next?', o:['Send an e-mail','Visit the woman\'s office','Call a catering company','Print a map'], a:0, x:'"I\'ll send you an updated confirmation by e-mail within the hour."', t:'next action'}] },
        { id:'te-p3-02', audio:[
            ['M','Ana, have the shipping documents for the Rotterdam order been approved?'],
            ['W','Not yet. Customs needs a signed certificate of origin, and our supplier hasn\'t sent it.'],
            ['M','The vessel departs on Wednesday. If we miss it, the next one isn\'t until the twentieth.'],
            ['W','I\'ll call the supplier right now and ask them to scan and e-mail it today.']],
          items:[
            {q:'What are the speakers mainly discussing?', o:['A delayed shipment\'s paperwork','A new supplier contract','Travel plans to Rotterdam','A customs officer\'s visit'], a:0, x:'Dokumen pengapalan belum disetujui.', t:'main idea'},
            {q:'What document is missing?', o:['An invoice','A bill of lading','A certificate of origin','A packing list'], a:2, x:'"Signed certificate of origin".', t:'detail'},
            {q:'What does the man imply about missing Wednesday\'s vessel?', o:['It would cause a long delay.','It would reduce costs.','It is impossible to miss.','The customer would cancel.'], a:0, x:'Kapal berikutnya baru tanggal 20 → keterlambatan lama.', t:'implication'}] },
        { id:'te-p3-03', audio:[
            ['W','Welcome to Greenleaf Electronics. Can I help you find something?'],
            ['M','Yes. I bought these headphones last week, but the left side stopped working.'],
            ['W','I\'m sorry to hear that. Do you have your receipt?'],
            ['M','Right here. I\'d prefer an exchange rather than a refund, if possible.'],
            ['W','No problem. We have the same model in stock. I\'ll just need you to sign this return form.']],
          items:[
            {q:'Where most likely are the speakers?', o:['At a repair shop','At an electronics store','At a music school','At a post office'], a:1, x:'"Welcome to Greenleaf Electronics."', t:'location'},
            {q:'What problem does the man mention?', o:['He lost his receipt.','Part of a product does not work.','A product is the wrong color.','He was charged twice.'], a:1, x:'Sisi kiri headphone mati.', t:'detail'},
            {q:'What does the man want?', o:['A refund','A discount','An exchange','A repair estimate'], a:2, x:'"I\'d prefer an exchange rather than a refund."', t:'detail'}] },
        { id:'te-p3-04', audio:[
            ['M','Lisa, Kenji, do you have a minute? Management wants to move our team to the fifth floor next month.'],
            ['W','Really? Will we still be near the design department?'],
            ['M','Actually, closer. They\'ll be right across the hall.'],
            ['M2','That\'s good news. But who\'s going to pack all of our equipment?'],
            ['M','A moving company will handle it. We just need to label our boxes by the fifteenth.']],
          items:[
            {q:'What is the main topic of the conversation?', o:['An office relocation','A hiring decision','A design project deadline','A company merger'], a:0, x:'Tim pindah ke lantai lima.', t:'main idea'},
            {q:'What does the woman ask about?', o:['The cost of the move','The location of another department','The size of the new office','The moving date'], a:1, x:'Apakah masih dekat departemen desain.', t:'detail'},
            {q:'What must the employees do by the fifteenth?', o:['Pack their equipment','Hire a moving company','Label their boxes','Visit the fifth floor'], a:2, x:'"We just need to label our boxes by the fifteenth."', t:'detail'}] }
      ]
    },
    {
      key: '4', name: 'Part 4 — Talks',
      dir: 'Dengarkan monolog (pengumuman, pesan telepon, siaran, dll). Jawab tiga pertanyaan tercetak.',
      groups: [
        { id:'te-p4-01', audio:[['W','Attention passengers. The 4:15 ferry to Pulau Seribu has been delayed due to strong winds in the bay. We now expect departure at approximately 5:30. Passengers holding tickets for the 4:15 service may use them on the later ferry, or exchange them for a full refund at the ticket counter. Light refreshments are available free of charge in the waiting lounge. We apologize for the inconvenience.']],
          items:[
            {q:'Why has the ferry been delayed?', o:['Engine repairs','Strong winds','A staff shortage','Heavy traffic'], a:1, x:'"Due to strong winds in the bay."', t:'detail'},
            {q:'What can passengers do at the ticket counter?', o:['Upgrade their seats','Get a full refund','Buy snacks','Check their luggage'], a:1, x:'Tukar tiket untuk refund penuh.', t:'detail'},
            {q:'What is offered in the waiting lounge?', o:['Free refreshments','Discount coupons','Internet access','Travel insurance'], a:0, x:'"Light refreshments… free of charge."', t:'detail'}] },
        { id:'te-p4-02', audio:[['M','Hello, this is David Chen from Apex Logistics returning your call about the warehouse space. I\'m happy to tell you that the unit you asked about is still available from the first of next month. The monthly rent includes security and electricity, but not cleaning. I\'d suggest that you come and see the space before signing the lease. I\'m free Thursday morning or any time on Friday. Please call me back at 555-0187 to arrange a visit.']],
          items:[
            {q:'Why is the speaker calling?', o:['To respond to an inquiry about a rental','To request a payment','To advertise a new service','To cancel an appointment'], a:0, x:'"Returning your call about the warehouse space."', t:'purpose'},
            {q:'What is NOT included in the rent?', o:['Security','Electricity','Cleaning','Parking'], a:2, x:'"…but not cleaning." (Parking tidak disebut sama sekali; yang dinyatakan tidak termasuk adalah cleaning.)', t:'detail'},
            {q:'What does the speaker recommend?', o:['Signing the lease quickly','Visiting the space first','Paying a deposit','Calling a different office'], a:1, x:'"I\'d suggest that you come and see the space before signing."', t:'suggestion'}] },
        { id:'te-p4-03', audio:[['W','Good morning, everyone, and welcome to your first day at Meridian Hotels. This morning you\'ll attend a two-hour orientation on our guest service standards. After a short break, your supervisors will give you a tour of the building, including the kitchen and the laundry facilities. Lunch will be served in the staff cafeteria at twelve thirty. Before you leave today, please stop by the human resources office to pick up your uniform and employee badge.']],
          items:[
            {q:'Who is the audience?', o:['Hotel guests','New employees','Tour guides','Kitchen inspectors'], a:1, x:'"Welcome to your first day."', t:'audience'},
            {q:'What will happen after the break?', o:['A building tour','Lunch','A uniform fitting','A written test'], a:0, x:'Supervisor memberi tur gedung.', t:'sequence'},
            {q:'What should listeners do before leaving?', o:['Return their badges','Visit the human resources office','Meet the hotel manager','Clean the laundry room'], a:1, x:'Ambil seragam & badge di kantor HR.', t:'detail'}] }
      ]
    }]
  },
  {
    key: 'R', name: 'Reading', perQ: 45,
    real: '100 soal · 75 menit',
    parts: [
    {
      key: '5', name: 'Part 5 — Incomplete Sentences',
      dir: 'Pilih kata atau frasa yang paling tepat untuk melengkapi kalimat.',
      groups: [
        { id:'te-p5-01', items:[{q:'All employees are required to submit their expense reports ______ the end of the month.', o:['by','until','since','within'], a:0, x:'"By" = paling lambat (tenggat). "Until" = berlangsung terus sampai.', t:'preposition'}] },
        { id:'te-p5-02', items:[{q:'The new software has significantly improved the ______ of our customer service team.', o:['efficient','efficiently','efficiency','more efficient'], a:2, x:'Setelah "the" dan sebelum "of" → noun: efficiency.', t:'word form'}] },
        { id:'te-p5-03', items:[{q:'Ms. Ramirez will be out of the office next week, so please contact ______ assistant with any questions.', o:['she','her','hers','herself'], a:1, x:'Possessive adjective sebelum noun: "her assistant".', t:'pronoun'}] },
        { id:'te-p5-04', items:[{q:'The marketing proposal was ______ approved by the board of directors.', o:['unanimity','unanimous','unanimously','unanimousness'], a:2, x:'Memodifikasi verb "approved" → adverb.', t:'word form'}] },
        { id:'te-p5-05', items:[{q:'______ the heavy rain, the outdoor product launch went ahead as planned.', o:['Although','Despite','Because','However'], a:1, x:'Diikuti frasa benda → "Despite".', t:'conjunction'}] },
        { id:'te-p5-06', items:[{q:'Applicants who ______ an interview will be notified by e-mail within two weeks.', o:['select','are selecting','are selected for','selection'], a:2, x:'Pelamar dipilih → pasif "are selected for".', t:'voice'}] },
        { id:'te-p5-07', items:[{q:'The shipment arrived two days ______ than expected, so the production schedule was not affected.', o:['early','earlier','earliest','more early'], a:1, x:'"than" → comparative "earlier".', t:'comparison'}] },
        { id:'te-p5-08', items:[{q:'Please make sure that the conference room is ______ before the clients arrive.', o:['prepare','preparing','prepared','preparation'], a:2, x:'be + adjective/past participle: "is prepared".', t:'word form'}] },
        { id:'te-p5-09', items:[{q:'Our company has ______ its operations to three new countries this year.', o:['expanded','extended out','increased up','grown'], a:0, x:'Kolokasi: expand operations to…', t:'vocabulary'}] },
        { id:'te-p5-10', items:[{q:'The manager asked that all reports ______ reviewed by Thursday.', o:['are','be','will be','being'], a:1, x:'Subjunctive: asked that + subjek + be + V3.', t:'subjunctive'}] },
        { id:'te-p5-11', items:[{q:'Mr. Han has worked at the firm ______ more than fifteen years.', o:['since','during','for','while'], a:2, x:'Durasi → "for".', t:'preposition'}] },
        { id:'te-p5-12', items:[{q:'The hotel offers a free shuttle service ______ guests to and from the airport.', o:['transport','to transport','transported','transports'], a:1, x:'Tujuan → to-infinitive.', t:'verbal'}] },
        { id:'te-p5-13', items:[{q:'Customers can return items within 30 days ______ they keep the original receipt.', o:['as long as','in case of','so that','even'], a:0, x:'Syarat → "as long as".', t:'conjunction'}] },
        { id:'te-p5-14', items:[{q:'The technician was able to ______ the problem with the network in less than an hour.', o:['resolve','resolution','resolved','resolving'], a:0, x:'Setelah "to" → base verb.', t:'word form'}] },
        { id:'te-p5-15', items:[{q:'Neither the director ______ the vice president was available for comment.', o:['or','and','nor','but'], a:2, x:'Neither … nor.', t:'conjunction'}] },
        { id:'te-p5-16', items:[{q:'The annual report contains ______ information about the company\'s financial performance.', o:['detail','detailed','details','detailing'], a:1, x:'Adjective sebelum noun "information".', t:'word form'}] },
        { id:'te-p5-17', items:[{q:'The CEO thanked the staff for their hard work and ______ to the project.', o:['dedicate','dedicated','dedication','dedicating'], a:2, x:'Paralel dengan noun "hard work" → "dedication".', t:'parallel'}] },
        { id:'te-p5-18', items:[{q:'______ you need further assistance, please do not hesitate to contact us.', o:['Should','Would','Unless','Whether'], a:0, x:'Inversi kondisional formal: "Should you need…" = If you need…', t:'inversion'}] },
        { id:'te-p5-19', items:[{q:'The cargo must be ______ inspected before it is loaded onto the vessel.', o:['thorough','thoroughly','thoroughness','more thorough'], a:1, x:'Memodifikasi "inspected" → adverb.', t:'word form'}] },
        { id:'te-p5-20', items:[{q:'This position requires a candidate ______ can communicate clearly in both English and Japanese.', o:['which','whom','who','whose'], a:2, x:'Orang, fungsi subjek → "who".', t:'clause'}] }
      ]
    },
    {
      key: '6', name: 'Part 6 — Text Completion',
      dir: 'Baca teks. Setiap teks memiliki empat bagian kosong. Salah satu soal meminta Anda memilih kalimat yang paling tepat.',
      groups: [
        { id:'te-p6-01', passage:
`To: All Staff
From: Facilities Management
Subject: Parking Lot Resurfacing

Please be advised that the east parking lot will be closed from Monday, 10 June, to Wednesday, 12 June, ___(1)___ resurfacing work. During this period, employees may park in the west lot or in the public garage on Ellis Street. ___(2)___. Parking fees at the garage will be ___(3)___ by the company; simply show your employee badge to the attendant.

We expect the work to be completed on schedule. ___(4)___, if there is heavy rain, the reopening may be delayed by one or two days. Thank you for your patience.`,
          items:[
            {q:'(1)', o:['because','due to','so that','therefore'], a:1, x:'Diikuti frasa benda → "due to".', t:'conjunction'},
            {q:'(2)', o:['The east lot was built in 1998.','Spaces in the west lot are limited, so please arrive early.','Our cafeteria menu has also changed.','Please submit your timesheets on Friday.'], a:1, x:'Kalimat yang nyambung dengan topik alternatif parkir.', t:'sentence insertion'},
            {q:'(3)', o:['covered','covering','cover','coverage'], a:0, x:'Pasif: will be + V3 → "covered".', t:'voice'},
            {q:'(4)', o:['Similarly','For example','However','As a result'], a:2, x:'Kontras: diharapkan tepat waktu, NAMUN bila hujan bisa tertunda.', t:'transition'}] },
        { id:'te-p6-02', passage:
`Dear Ms. Wulandari,

Thank you for your interest in the Assistant Port Operations Officer position at Samudra Terminal. We were very impressed ___(1)___ your experience in cargo planning.

We would like to invite you to an interview on 18 July at 10:00 A.M. at our main office. The interview will last approximately ninety minutes and ___(2)___ a short written test on safety regulations. ___(3)___.

Please ___(4)___ your attendance by replying to this e-mail no later than 12 July.

Sincerely,
Rudi Hartono, Human Resources`,
          items:[
            {q:'(1)', o:['at','with','on','for'], a:1, x:'Kolokasi: impressed with/by.', t:'preposition'},
            {q:'(2)', o:['include','includes','will include','including'], a:2, x:'Paralel dengan "will last" → "will include".', t:'parallel'},
            {q:'(3)', o:['Please bring a copy of your seafarer\'s certificate and a valid ID.','Our terminal handles over a million containers a year.','The position was advertised last month.','We regret to inform you that the position has been filled.'], a:0, x:'Instruksi persiapan wawancara paling logis setelah info tes.', t:'sentence insertion'},
            {q:'(4)', o:['confirm','confirmation','confirmed','confirming'], a:0, x:'Setelah "Please" → base verb.', t:'word form'}] }
      ]
    },
    {
      key: '7', name: 'Part 7 — Reading Comprehension',
      dir: 'Baca teks tunggal atau ganda (e-mail, iklan, artikel, chat) lalu jawab pertanyaannya.',
      groups: [
        { id:'te-p7-01', passage:
`NOTICE — Riverside Fitness Center

Starting 1 September, our opening hours will change:
• Monday–Friday: 6:00 A.M. – 10:00 P.M. (previously 7:00 A.M. – 9:00 P.M.)
• Saturday–Sunday: 8:00 A.M. – 6:00 P.M. (no change)

The swimming pool will be closed for maintenance from 1 to 14 September. Members with a Premium membership will receive a free two-week extension to compensate. Questions? Speak to any staff member at the front desk.`,
          items:[
            {q:'What is the main purpose of the notice?', o:['To announce new opening hours','To advertise a new pool','To recruit staff','To raise membership fees'], a:0, x:'Fokus utama: perubahan jam buka.', t:'purpose'},
            {q:'How will weekday hours change?', o:['They will be shorter.','The center will open earlier and close later.','The center will close on Mondays.','They will match weekend hours.'], a:1, x:'6:00–22:00 dibanding sebelumnya 7:00–21:00.', t:'detail'},
            {q:'Who will receive a membership extension?', o:['All members','New members','Premium members','Weekend members'], a:2, x:'"Members with a Premium membership".', t:'detail'}] },
        { id:'te-p7-02', passage:
`Mira Santoso [9:12 A.M.]
Hi Joel, the client from Busan just asked if we can move tomorrow's video call to the afternoon.

Joel Park [9:14 A.M.]
I have a site inspection at the port until 2. Would 3:00 work?

Mira Santoso [9:15 A.M.]
They're two hours ahead of us, so 3:00 here is 5:00 for them. That's the end of their workday.

Joel Park [9:16 A.M.]
Fair point. I could join from my phone at 1:00 during the inspection break.

Mira Santoso [9:18 A.M.]
Perfect. I'll send the updated invitation now.`,
          items:[
            {q:'Why does Ms. Santoso contact Mr. Park?', o:['To reschedule a call','To arrange a port inspection','To book a flight to Busan','To ask for a document'], a:0, x:'Klien meminta pindah waktu video call.', t:'purpose'},
            {q:'At 9:16 A.M., what does Mr. Park mean when he writes, "Fair point"?', o:['He thinks the price is reasonable.','He agrees that 3:00 is inconvenient for the client.','He wants to cancel the meeting.','He disagrees with Ms. Santoso.'], a:1, x:'Ia menerima argumen bahwa jam 3 terlalu sore bagi klien.', t:'intent'},
            {q:'What time will the call most likely take place (local time)?', o:['9:00 A.M.','1:00 P.M.','3:00 P.M.','5:00 P.M.'], a:1, x:'Joel bisa ikut jam 1:00 dan Mira menyetujui.', t:'inference'}] },
        { id:'te-p7-03', passage:
`[Text 1 — Advertisement]
HARBORVIEW CATERING
Corporate lunches, receptions, and conferences.
• Standard buffet: $18 per person (minimum 20 guests)
• Deluxe buffet: $26 per person (includes dessert station)
• 10% discount for orders placed at least 30 days in advance
Free delivery within the city. Call 021-555-0142.

[Text 2 — E-mail]
To: orders@harborviewcatering.com
From: Dewi Lestari
Date: 2 May
Subject: Order for 14 May

Hello,
I would like to order the deluxe buffet for 40 guests for our annual shareholders' meeting on 14 May at the Grand Pelabuhan Hotel, which is in the city center. Several guests are vegetarian, so please include at least three vegetarian main dishes. Could you also confirm whether you provide tables and tablecloths?
Dewi Lestari`,
          items:[
            {q:'What is suggested about Harborview Catering?', o:['It serves only private parties.','It requires a minimum number of guests for the standard buffet.','It charges for all deliveries.','It is located inside a hotel.'], a:1, x:'"Minimum 20 guests" untuk standard buffet.', t:'inference'},
            {q:'Why is Ms. Lestari placing an order?', o:['For a wedding reception','For a shareholders\' meeting','For a staff training day','For a product launch'], a:1, x:'"Annual shareholders\' meeting".', t:'detail'},
            {q:'How much will Ms. Lestari most likely pay before any other fees?', o:['$720','$936','$1,040','$1,120'], a:2, x:'Deluxe $26 × 40 = $1,040. Ia memesan 2 Mei untuk 14 Mei (12 hari) → tidak dapat diskon 10% (butuh ≥30 hari). Soal double passage selalu menuntut menggabungkan info.', t:'cross-reference'},
            {q:'What will Ms. Lestari\'s order include?', o:['A dessert station','Free tablecloths','A 10% discount','Only vegetarian food'], a:0, x:'Deluxe buffet sudah termasuk dessert station (teks 1).', t:'cross-reference'},
            {q:'Will Ms. Lestari be charged for delivery?', o:['Yes, because the order is large.','No, because the hotel is in the city.','Yes, because it is a weekend.','It is not possible to tell.'], a:1, x:'Hotel di pusat kota; pengiriman gratis dalam kota.', t:'cross-reference'}] }
      ]
    }]
  }]
};
