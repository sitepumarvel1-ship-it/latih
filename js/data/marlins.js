/* Bank soal Marlins English Language Test for Seafarers (format: Listening, Grammar, Vocabulary, Pronunciation,
   Reading, Time & Numbers; skor persentase). Soal orisinal bertema maritim. plays: audio boleh diputar 2× seperti tes asli. */
window.TB = window.TB || {};
TB.marlins = {
  key: 'marlins',
  name: 'Marlins',
  full: 'Marlins English Test for Seafarers (%)',
  scale: 'marlins',
  sections: [
  {
    key: 'L', name: 'Listening Comprehension', perQ: 30, listening: true, plays: 2,
    real: '25 soal · audio boleh diputar 2×',
    parts: [
    {
      key: 'MC', name: 'Listening — Multiple choice',
      dir: 'Dengarkan percakapan di atas kapal atau di pelabuhan, lalu pilih jawaban yang benar. Audio boleh diputar dua kali.',
      groups: [
        { id:'ma-l-01', audio:[['M','Bosun, the pilot is boarding in twenty minutes. Can you rig the pilot ladder on the starboard side?'],['W','Starboard side, yes sir. Two metres above the water?'],['M','No, the pilot asked for one and a half metres.']],
          items:[{q:'Where must the pilot ladder be rigged?', o:['On the port side','On the starboard side','At the stern'], a:1, x:'"Rig the pilot ladder on the starboard side."', t:'detail'}, {q:'How high above the water should the ladder be?', o:['One metre','One and a half metres','Two metres'], a:1, x:'Bosun menyebut dua meter, tetapi perwira mengoreksi: 1,5 meter.', t:'detail'}] },
        { id:'ma-l-03', audio:[['W','Chief, the temperature on the number two generator is rising again.'],['M','Shut it down and start number three. I\'ll check the cooling water pump myself.']],
          items:[{q:'What does the chief engineer think may be the problem?', o:['The fuel filter','The cooling water pump','The number three generator'], a:1, x:'"I\'ll check the cooling water pump myself."', t:'inference'}] },
        { id:'ma-l-04', audio:[['M','Have you finished the fire drill report?'],['W','Almost. I just need the times from the bridge. The alarm sounded at fourteen ten and all crew were mustered by fourteen sixteen.']],
          items:[{q:'How long did it take for all crew to muster?', o:['Four minutes','Six minutes','Ten minutes'], a:1, x:'14:10 → 14:16 = enam menit.', t:'calculation'}] },
        { id:'ma-l-05', audio:[['W','Before you enter the cargo tank, you must have a permit signed by the chief officer, and the oxygen level must be tested.'],['M','And someone has to stand by at the entrance the whole time, right?'],['W','Exactly. Never enter alone.']],
          items:[{q:'What is the conversation mainly about?', o:['Cargo loading times','Safety rules for entering an enclosed space','Cleaning the deck'], a:1, x:'Izin, uji oksigen, petugas jaga di pintu masuk = prosedur masuk ruang tertutup.', t:'main idea'}] },
        { id:'ma-l-06', audio:[['M','The cook says we\'re running low on fresh water.'],['W','We can\'t take any in until we reach Rotterdam on Thursday, so tell everyone to keep showers short.']],
          items:[{q:'What does the woman ask the crew to do?', o:['Buy water in Rotterdam','Use less water','Clean the water tank'], a:1, x:'"Keep showers short" = hemat air.', t:'detail'}] },
        { id:'ma-l-07', audio:[['W','Vessel on my port bow, this is Sea Falcon. I intend to alter course to starboard. Over.'],['M','Sea Falcon, this is Nordic Star. Understood, you will alter course to starboard. I will maintain my course and speed. Over.']],
          items:[{q:'What will Nordic Star do?', o:['Alter course to starboard','Reduce speed','Keep the same course and speed'], a:2, x:'"I will maintain my course and speed." Bahasa SMCP baku.', t:'smcp'}] },
        { id:'ma-l-08', audio:[['M','Second officer, the new charts for the Malacca Strait have arrived. Please correct them before we sail tomorrow.'],['W','Will do. I\'ll also update the passage plan.']],
          items:[{q:'When should the charts be corrected?', o:['Before sailing','During the passage','After arrival in Malacca'], a:0, x:'"Correct them before we sail tomorrow."', t:'detail'}] }
      ]
    }]
  },
  {
    key: 'G', name: 'Grammar', perQ: 30,
    real: '30 soal (termasuk tenses, prepositions, question forms)',
    parts: [
    {
      key: 'G', name: 'Grammar — Choose the correct word(s)',
      dir: 'Pilih kata yang tepat untuk melengkapi kalimat.',
      groups: [
        { id:'ma-g-01', items:[{q:'We ______ the main engine now. We may need some spare parts.', o:['are repairing','repaired','have repair','repairs'], a:0, x:'"Now" → present continuous: are repairing.', t:'tense'}] },
        { id:'ma-g-02', items:[{q:'The ship ______ Singapore yesterday at 0800.', o:['leaves','has left','left','is leaving'], a:2, x:'"Yesterday" (waktu lampau spesifik) → past simple.', t:'tense'}] },
        { id:'ma-g-03', items:[{q:'I ______ on this vessel for three years.', o:['work','am working','have worked','worked'], a:2, x:'"For three years" sampai sekarang → present perfect.', t:'tense'}] },
        { id:'ma-g-04', items:[{q:'The cargo ______ before the ship arrived.', o:['had been loaded','has loaded','was loading','is loaded'], a:0, x:'Terjadi sebelum kejadian lampau lain, pasif → past perfect passive.', t:'tense'}] },
        { id:'ma-g-05', items:[{q:'If the weather ______ bad, we will stay in port.', o:['will be','is','would be','was'], a:1, x:'Conditional tipe 1: If + present, will + V1.', t:'conditional'}] },
        { id:'ma-g-06', items:[{q:'The life jackets are kept ______ each cabin.', o:['in','on','at','to'], a:0, x:'Di dalam kabin → in.', t:'preposition'}] },
        { id:'ma-g-07', items:[{q:'The crew change will take place ______ Monday.', o:['in','at','on','by the'], a:2, x:'Hari → on Monday.', t:'preposition'}] },
        { id:'ma-g-08', items:[{q:'______ is the next port of call?', o:['Who','What','Which of','Whose'], a:1, x:'Menanyakan nama pelabuhan → What.', t:'question'}] },
        { id:'ma-g-09', items:[{q:'How ______ crew members are on board?', o:['much','many','long','often'], a:1, x:'Crew members dapat dihitung → how many.', t:'question'}] },
        { id:'ma-g-10', items:[{q:'You ______ smoke on deck during loading. It is strictly prohibited.', o:['mustn\'t','don\'t have to','needn\'t','might not'], a:0, x:'Larangan keras → mustn\'t. "Don\'t have to" = tidak wajib.', t:'modal'}] },
        { id:'ma-g-11', items:[{q:'The engine room is ______ than the bridge.', o:['more hot','hotter','hottest','the hotter'], a:1, x:'Kata satu suku → -er: hotter (than).', t:'comparison'}] },
        { id:'ma-g-12', items:[{q:'The officer ______ is on watch now is the third officer.', o:['which','who','whom','whose'], a:1, x:'Orang sebagai subjek → who.', t:'clause'}] },
        { id:'ma-g-13', items:[{q:'There isn\'t ______ fuel left in the day tank.', o:['many','much','a few','several'], a:1, x:'Fuel tak terhitung → much (kalimat negatif).', t:'quantifier'}] },
        { id:'ma-g-14', items:[{q:'By the time we reach Busan, we ______ at sea for twelve days.', o:['will have been','are','have been','will be being'], a:0, x:'Durasi sampai titik di masa depan → future perfect.', t:'tense'}] },
        { id:'ma-g-15', items:[{q:'The hatch covers ______ every morning.', o:['check','are checked','checking','have check'], a:1, x:'Hatch covers diperiksa (pasif) → are checked.', t:'voice'}] }
      ]
    }]
  },
  {
    key: 'V', name: 'Vocabulary', perQ: 30,
    real: '15 soal',
    parts: [
    {
      key: 'V', name: 'Vocabulary — Maritime words',
      dir: 'Pilih kata atau arti yang paling tepat. Kosakata maritim dan Standard Marine Communication Phrases (SMCP).',
      groups: [
        { id:'ma-v-01', items:[{q:'The front part of a ship is called the ______.', o:['stern','bow','keel','hull'], a:1, x:'Bow = haluan; stern = buritan.', t:'maritime'}] },
        { id:'ma-v-02', items:[{q:'Looking forward, the left side of the ship is the ______ side.', o:['starboard','port','aft','windward'], a:1, x:'Port = kiri; starboard = kanan.', t:'maritime'}] },
        { id:'ma-v-03', items:[{q:'The place where the ship is steered and navigated from is the ______.', o:['galley','bridge','hold','mess room'], a:1, x:'Bridge = anjungan; galley = dapur.', t:'maritime'}] },
        { id:'ma-v-04', items:[{q:'A ______ is a heavy metal object dropped to the seabed to keep the ship in position.', o:['winch','anchor','bollard','fender'], a:1, x:'Anchor = jangkar.', t:'maritime'}] },
        { id:'ma-v-05', items:[{q:'Ropes used to secure a ship to the quay are called ______ lines.', o:['mooring','heaving','life','load'], a:0, x:'Mooring lines = tali tambat.', t:'maritime'}] },
        { id:'ma-v-06', items:[{q:'The ship\'s kitchen is called the ______.', o:['pantry','galley','store','laundry'], a:1, x:'Galley = dapur kapal.', t:'maritime'}] },
        { id:'ma-v-07', items:[{q:'In SMCP, "Mayday" is used to signal ______.', o:['a safety message','an urgency message','distress','a weather warning'], a:2, x:'Mayday = distress (bahaya serius & segera); PAN-PAN = urgency; SÉCURITÉ = safety.', t:'smcp'}] },
        { id:'ma-v-08', items:[{q:'"Abandon ship" means ______.', o:['leave the vessel','stop the engines','drop anchor','change course'], a:0, x:'Perintah meninggalkan kapal.', t:'smcp'}] },
        { id:'ma-v-09', items:[{q:'A ______ is a device used to measure the ship\'s heading.', o:['barometer','compass','sextant','echo sounder'], a:1, x:'Compass = haluan; echo sounder = kedalaman; sextant = sudut benda langit.', t:'maritime'}] },
        { id:'ma-v-10', items:[{q:'The person who guides a ship into or out of port is the ______.', o:['purser','pilot','bosun','cadet'], a:1, x:'Pilot = pandu.', t:'maritime'}] },
        { id:'ma-v-11', items:[{q:'"Muster" means to ______.', o:['gather at an assigned place','clean the deck','check the cargo','repair equipment'], a:0, x:'Muster station = tempat berkumpul saat darurat.', t:'smcp'}] },
        { id:'ma-v-12', items:[{q:'The bottom of a ship\'s hull, running from bow to stern, is the ______.', o:['deck','keel','mast','funnel'], a:1, x:'Keel = lunas.', t:'maritime'}] }
      ]
    }]
  },
  {
    key: 'P', name: 'Pronunciation', perQ: 30, listening: true, plays: 2,
    real: '9 soal · bedakan bunyi',
    parts: [
    {
      key: 'S', name: 'Different sounds — Which word do you hear?',
      dir: 'Dengarkan satu kata, lalu pilih kata yang Anda dengar. Perhatikan pasangan bunyi yang mirip.',
      groups: [
        { id:'ma-p-01', audio:[['N','ship']], items:[{q:'Which word do you hear?', o:['ship','sheep','chip'], a:0, x:'/ɪ/ pendek (ship) vs /iː/ panjang (sheep).', t:'sounds'}] },
        { id:'ma-p-02', audio:[['N','leave']], items:[{q:'Which word do you hear?', o:['live','leave','leaf'], a:1, x:'/iː/ panjang dan diakhiri bunyi /v/.', t:'sounds'}] },
        { id:'ma-p-03', audio:[['N','port']], items:[{q:'Which word do you hear?', o:['pot','port','part'], a:1, x:'/ɔː/ panjang: port.', t:'sounds'}] },
        { id:'ma-p-04', audio:[['N','fill']], items:[{q:'Which word do you hear?', o:['feel','fill','full'], a:1, x:'/ɪ/ pendek: fill.', t:'sounds'}] },
        { id:'ma-p-05', audio:[['N','thirty']], items:[{q:'Which word do you hear?', o:['thirteen','thirty','dirty'], a:1, x:'Thirty (30) tekanan di suku pertama; thirteen (13) tekanan di suku kedua. Sangat penting saat menyebut angka!', t:'sounds'}] },
        { id:'ma-p-06', audio:[['N','fifteen']], items:[{q:'Which word do you hear?', o:['fifty','fifteen','fifth'], a:1, x:'Fifteen: tekanan di -TEEN dengan /iː/ panjang.', t:'sounds'}] }
      ]
    }]
  },
  {
    key: 'R', name: 'Reading', perQ: 60, grouped: true,
    real: '1 teks · pilih kata untuk bagian kosong',
    parts: [
    {
      key: 'R', name: 'Reading — Complete the text',
      dir: 'Baca teks profesional, lalu pilih kata yang tepat untuk setiap bagian kosong.',
      groups: [
        { id:'ma-r-01', fixed:false, passage:
`GARBAGE MANAGEMENT ON BOARD

All crew members must follow the ship's Garbage Management Plan. Garbage must be ___(1)___ into the correct bins: plastics, food waste, cans, glass and paper are collected separately. It is ___(2)___ to throw plastics into the sea anywhere in the world.

Food waste may be discharged at sea only when the ship is more than twelve nautical miles ___(3)___ the nearest land and is en route. Every discharge must be ___(4)___ in the Garbage Record Book, together with the date, time and position of the ship.

If you are not sure which bin to use, ask the ___(5)___ officer before disposing of any waste. Failure to follow these rules can result in heavy fines for the company and ___(6)___ action against the crew members involved.`,
          items:[
            {q:'(1)', o:['separated','separating','separate','separation'], a:0, x:'Pasif: must be + V3 → separated.', t:'word form'},
            {q:'(2)', o:['allowed','prohibited','required','possible'], a:1, x:'Plastik dilarang dibuang ke laut (MARPOL Annex V) → prohibited.', t:'vocabulary'},
            {q:'(3)', o:['of','from','to','at'], a:1, x:'Distance from the nearest land.', t:'preposition'},
            {q:'(4)', o:['recorded','recording','record','to record'], a:0, x:'must be + V3 → recorded.', t:'word form'},
            {q:'(5)', o:['responsible','responsibility','responsibly','respond'], a:0, x:'Adjective sebelum noun "officer" → responsible.', t:'word form'},
            {q:'(6)', o:['disciplinary','discipline','disciplined','disciplining'], a:0, x:'Kolokasi: disciplinary action = tindakan disipliner.', t:'vocabulary'}] }
      ]
    }]
  },
  {
    key: 'T', name: 'Time and Numbers', perQ: 30, listening: true, plays: 2,
    real: '5 soal · ketik angka yang didengar',
    parts: [
    {
      key: 'T', name: 'Time and Numbers — Listen and type',
      dir: 'Dengarkan, lalu ketik angka yang Anda dengar (hanya angka). Audio boleh diputar dua kali.',
      groups: [
        { id:'ma-t-01', kind:'gap', audio:[['W','The ferry leaves at fifteen forty hours.']], items:[{q:'When does the ferry leave? ______ hrs', ans:['1540','15:40','15.40','15 40'], x:'Fifteen forty = 15:40 (format 24 jam).', t:'numbers'}] },
        { id:'ma-t-02', kind:'gap', audio:[['M','Each container weighs eight thousand, three hundred and seventy-seven pounds.']], items:[{q:'How heavy is each container? ______ lbs', ans:['8377','8,377','8 377'], x:'Eight thousand three hundred and seventy-seven = 8377.', t:'numbers'}] },
        { id:'ma-t-03', kind:'gap', audio:[['W','Steer course two one five degrees.']], items:[{q:'What course should be steered? ______ degrees', ans:['215','215°'], x:'Dalam SMCP haluan dibaca digit per digit: two-one-five = 215°.', t:'numbers'}] },
        { id:'ma-t-04', kind:'gap', audio:[['M','The ship is one hundred and ninety-seven miles from Cape Town.']], items:[{q:'How far is the ship from Cape Town? ______ miles', ans:['197'], x:'One hundred and ninety-seven = 197.', t:'numbers'}] },
        { id:'ma-t-05', kind:'gap', audio:[['W','About seventy-five percent of marine pollution comes from land.']], items:[{q:'What percentage of marine pollution comes from land? ______ %', ans:['75','75%'], x:'Seventy-five = 75 (bandingkan dengan fifty-seven = 57).', t:'numbers'}] },
        { id:'ma-t-06', kind:'gap', audio:[['M','The ticket costs fourteen euros fifty.']], items:[{q:'How much is the ticket? € ______', ans:['14.50','14,50','1450','14.5','14 50'], x:'Fourteen euros fifty = €14.50.', t:'numbers'}] }
      ]
    }]
  }]
};
