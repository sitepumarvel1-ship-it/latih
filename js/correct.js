/* LatihUji — mesin koreksi.
   1) Pemeriksa tulisan berbasis aturan (offline): grammar umum pelajar Indonesia, ejaan, tanda baca, gaya, kelengkapan tugas.
   2) Koreksi soal pilihan ganda: kalimat Anda vs kalimat benar, perbaikan Written Expression.
   3) Diff ucapan untuk Listen and Repeat.
   4) Strategi perbaikan per pola kesalahan. */
window.KOREKSI = (function () {
  'use strict';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const cap = (src, out) => src[0] && src[0] === src[0].toUpperCase() && src[0] !== src[0].toLowerCase() ? out[0].toUpperCase() + out.slice(1) : out;

  /* ---------- kamus ---------- */
  const SPELL = { recieve:'receive', recieved:'received', definately:'definitely', definetly:'definitely', seperate:'separate', untill:'until', alot:'a lot',
    wich:'which', becouse:'because', becuase:'because', beleive:'believe', belive:'believe', goverment:'government', enviroment:'environment', tommorow:'tomorrow',
    tommorrow:'tomorrow', tomorow:'tomorrow', occured:'occurred', accomodate:'accommodate', adress:'address', begining:'beginning', comming:'coming', writting:'writing',
    wether:'whether', thier:'their', freind:'friend', freinds:'friends', truely:'truly', usefull:'useful', succesful:'successful', sucessful:'successful', successfull:'successful',
    neccessary:'necessary', necesary:'necessary', experiance:'experience', knowlege:'knowledge', respons:'response', studing:'studying', recomend:'recommend', reccomend:'recommend',
    oppurtunity:'opportunity', oportunity:'opportunity', acheive:'achieve', arguement:'argument', calender:'calendar', collegue:'colleague', comittee:'committee',
    concious:'conscious', embarass:'embarrass', existance:'existence', finaly:'finally', foward:'forward', grammer:'grammar', happend:'happened', independant:'independent',
    interupt:'interrupt', libary:'library', millenium:'millennium', noticable:'noticeable', persue:'pursue', posible:'possible', prefered:'preferred', publically:'publicly',
    realy:'really', reffer:'refer', remeber:'remember', resturant:'restaurant', schedual:'schedule', shedule:'schedule', sincerly:'sincerely', sincerelly:'sincerely',
    tecnology:'technology', technolgy:'technology', transfered:'transferred', vacum:'vacuum', wierd:'weird', writen:'written', unfortunatly:'unfortunately',
    unfortunetly:'unfortunately', becames:'becomes', importent:'important', diffrent:'different', diferent:'different', enviromental:'environmental', studens:'students',
    teached:'taught', buyed:'bought', thinked:'thought', goed:'went', catched:'caught', brang:'brought', bringed:'brought', speaked:'spoke', writed:'wrote', choosed:'chose', losed:'lost' };
  const UNCOUNT = { informations:'information', advices:'advice', equipments:'equipment', furnitures:'furniture', knowledges:'knowledge', homeworks:'homework',
    luggages:'luggage', baggages:'baggage', feedbacks:'feedback', vocabularies:'vocabulary', sceneries:'scenery', jewelries:'jewelry', machineries:'machinery' };
  const PHRASE = [
    [/\bdiscuss about\b/gi, 'discuss', '"Discuss" langsung diikuti objek, tanpa "about".'],
    [/\bdespite of\b/gi, 'despite', '"Despite" tidak memakai "of" (atau gunakan "in spite of").'],
    [/\breturn back\b/gi, 'return', '"Return" sudah berarti kembali; "back" berlebihan.'],
    [/\baccording to me\b/gi, 'in my opinion', 'Untuk pendapat pribadi gunakan "In my opinion" / "I believe".'],
    [/\bin the other hand\b/gi, 'on the other hand', 'Ungkapan yang benar: "on the other hand".'],
    [/\bbeside that\b/gi, 'besides that', '"Besides" = selain itu; "beside" = di samping.'],
    [/\bfor example like\b/gi, 'for example', 'Cukup salah satu: "for example" atau "like".'],
    [/\bmake a research\b/gi, 'do research', 'Kolokasi: "do research" (research tidak dapat dihitung).'],
    [/\bdo a mistake\b/gi, 'make a mistake', 'Kolokasi: "make a mistake".'],
    [/\bmore better\b/gi, 'better', 'Jangan menggabungkan "more" dengan bentuk -er.'],
    [/\bmore worse\b/gi, 'worse', 'Jangan menggabungkan "more" dengan bentuk komparatif.'],
    [/\bmore good\b/gi, 'better', 'Komparatif "good" adalah "better".'],
    [/\bmore bad\b/gi, 'worse', 'Komparatif "bad" adalah "worse".'],
    [/\bthe most best\b/gi, 'the best', 'Superlatif "good" sudah "best".'],
    [/\bcan able to\b/gi, 'can', 'Pilih salah satu: "can" atau "be able to".'],
    [/\bvery like\b/gi, 'really like', '"Very" tidak memodifikasi kata kerja; gunakan "really like" / "like ... very much".'],
    [/\bI am agree\b/gi, 'I agree', '"Agree" adalah kata kerja: "I agree", bukan "I am agree".'],
    [/\bI am disagree\b/gi, 'I disagree', '"Disagree" adalah kata kerja: "I disagree".'],
    [/\bmany people thinks\b/gi, 'many people think', '"People" jamak → "think".'],
    [/\bgonna\b/gi, 'going to', 'Bahasa informal; tulis "going to".'],
    [/\bwanna\b/gi, 'want to', 'Bahasa informal; tulis "want to".'],
    [/\bgotta\b/gi, 'have to', 'Bahasa informal; tulis "have to".'],
    [/\bkinda\b/gi, 'kind of', 'Bahasa informal; tulis "kind of" atau "somewhat".'],
    [/\b(pls|plz)\b/gi, 'please', 'Singkatan chat; tulis "please".'],
    [/\b(thx|tnx)\b/gi, 'thanks', 'Singkatan chat; tulis "thanks".'],
    [/\bu\b(?=\s)/g, 'you', 'Singkatan chat; tulis "you".']
  ];
  const IRREG = { went:'go', did:'do', was:'be', were:'be', had:'have', made:'make', saw:'see', took:'take', came:'come', got:'get', gave:'give', bought:'buy',
    thought:'think', wrote:'write', ate:'eat', ran:'run', met:'meet', found:'find', told:'tell', left:'leave', felt:'feel', knew:'know', said:'say', spoke:'speak',
    taught:'teach', brought:'bring', chose:'choose', began:'begin', forgot:'forget', lost:'lose', paid:'pay', sent:'send', spent:'spend', understood:'understand', became:'become' };
  const THIRD = { goes:'go', does:'do', has:'have', makes:'make', wants:'want', needs:'need', likes:'like', takes:'take', thinks:'think', knows:'know', gets:'get', says:'say', works:'work', studies:'study', tries:'try', comes:'come', feels:'feel', seems:'seem', gives:'give', uses:'use' };
  const BASE3 = { go:'goes', do:'does', have:'has', want:'wants', need:'needs', like:'likes', make:'makes', think:'thinks', know:'knows', live:'lives', work:'works',
    study:'studies', play:'plays', feel:'feels', take:'takes', try:'tries', say:'says', get:'gets', come:'comes', seem:'seems', use:'uses', give:'gives', help:'helps', believe:'believes', agree:'agrees', prefer:'prefers' };
  const AUX = new Set(['can','could','will','would','should','must','may','might','does','did','do','let','lets','make','makes','made','help','helps','helped','watch','see','saw','hear','heard','to','why','where','when','what','how','if']);
  const BASE_ED = /(eed|^shed|^wed|^bed|^red|^embed|^shred|^bleed)$/i;
  const CONTR = { "don't":'do not', "doesn't":'does not', "didn't":'did not', "can't":'cannot', "won't":'will not', "isn't":'is not', "aren't":'are not', "wasn't":'was not',
    "weren't":'were not', "haven't":'have not', "hasn't":'has not', "couldn't":'could not', "wouldn't":'would not', "shouldn't":'should not', "i'm":'I am', "it's":'it is',
    "i've":'I have', "i'll":'I will', "i'd":'I would', "we're":'we are', "they're":'they are', "you're":'you are', "that's":'that is', "there's":'there is', "let's":'let us' };
  const OVERUSE = { very:'extremely, highly, particularly', good:'beneficial, effective, valuable', bad:'harmful, poor, problematic', thing:'aspect, factor, issue',
    things:'aspects, factors, issues', really:'truly, genuinely', 'a lot':'many, a great deal of, considerably', big:'significant, substantial, major', important:'crucial, essential, vital', get:'obtain, receive, gain' };
  const TRANS = /\b(however|for example|for instance|therefore|in addition|moreover|furthermore|because|although|on the other hand|as a result|first|second|finally|in conclusion|consequently|while|whereas|instead|overall|in my experience|for this reason|similarly|nevertheless)\b/gi;

  const vowelSound = w => {
    const x = w.toLowerCase();
    if (/^(hour|honest|honou?r|heir|herb\b)/.test(x)) return true;
    if (/^(uni|use|usu|uti|eu|ewe|one|once|ur[aio]|u[bcfgklmnprst][aeiou]e)/.test(x) && !/^(un[^i]|umb|ugl|upp|ups|us\b|ult|urg|urb)/.test(x)) return false;
    if (/^[A-Z]{2,}/.test(w)) return /^[AEFHILMNORSX]/.test(w); // singkatan dibaca huruf: an MBA, a USB
    return /^[aeiou]/.test(x);
  };

  /* ---------- pemeriksa tulisan ---------- */
  function check(text, opt = {}) {
    text = String(text || '');
    const out = [];
    const add = (i, len, kind, msg, fix) => out.push({ i, len, kind, msg, fix });
    const each = (re, fn) => { re.lastIndex = 0; let m; while ((m = re.exec(text))) { fn(m); if (m[0] === '') re.lastIndex++; } };
    const words = (text.match(/[A-Za-z’']+/g) || []);
    const wc = (text.trim().match(/\S+/g) || []).length;

    // kata ganti "i"
    each(/(^|[\s("'“])i(?=['’](m|ve|ll|d)\b|[\s,.!?;:)]|$)/g, m => /^i\.e\./.test(text.slice(m.index + m[1].length, m.index + m[1].length + 4)) || add(m.index + m[1].length, 1, 'grammar', 'Kata ganti "I" selalu huruf kapital.', 'I'));
    // awal kalimat
    each(/(^\s*|[.!?]["”']?\s+)([a-z])/g, m => { const pre = text.slice(Math.max(0, m.index - 4), m.index + m[1].length); if (/\b(e\.g|i\.e|etc|vs|a\.m|p\.m)\.\s*$/i.test(pre)) return; add(m.index + m[1].length, 1, 'grammar', 'Awal kalimat harus diawali huruf kapital.', m[2].toUpperCase()); out[out.length - 1].pri = 1; });
    // kata berulang
    each(/\b([A-Za-z]+)\s+\1\b/gi, m => { if (/^(that|had|is|bye|so|very)$/i.test(m[1])) return; add(m.index, m[0].length, 'grammar', `Kata "${m[1]}" ditulis dua kali.`, m[1]); });
    // ejaan
    each(/\b[A-Za-z]+\b/g, m => { const w = m[0], lw = w.toLowerCase();
      if (SPELL[lw]) add(m.index, w.length, 'spelling', `Ejaan: "${w}" → "${SPELL[lw]}".`, cap(w, SPELL[lw]));
      else if (UNCOUNT[lw]) add(m.index, w.length, 'grammar', `"${UNCOUNT[lw]}" adalah kata benda tak terhitung — tidak memakai -s.`, cap(w, UNCOUNT[lw])); });
    // a / an
    each(/\b(a|an)\s+([A-Za-z][\w-]*)/gi, m => { const art = m[1].toLowerCase(), v = vowelSound(m[2]);
      if (/^(of|is|and|or|to|in|on|at|the|was|were|are|for|with|as|by|from|has|had|be)$/i.test(m[2])) return;
      if (m[1][0] === 'A' && !/(^|[.!?:"“]\s*)$/.test(text.slice(0, m.index))) return;
      if (art === 'a' && v) add(m.index, m[1].length, 'grammar', `Gunakan "an" sebelum bunyi vokal ("an ${m[2]}").`, cap(m[1], 'an'));
      else if (art === 'an' && !v) add(m.index, m[1].length, 'grammar', `Gunakan "a" sebelum bunyi konsonan ("a ${m[2]}").`, cap(m[1], 'a')); });
    // frasa
    for (const [re, fix, msg] of PHRASE) each(new RegExp(re.source, re.flags), m => add(m.index, m[0].length, /informal|chat/i.test(msg) ? 'style' : 'grammar', msg, cap(m[0], fix)));
    // subject-verb agreement
    const prevWord = i => { const s = text.slice(0, i).match(/([A-Za-z']+)\W*$/); return s ? s[1].toLowerCase() : ''; };
    each(/\b(he|she|it|everyone|everybody|someone|somebody|nobody|this person)\s+(have|do|are|don't)\b/gi, m => {
      if (AUX.has(prevWord(m.index)) && m[2].toLowerCase() !== "don't") return;
      const f = { have:'has', do:'does', are:'is', "don't":"doesn't" }[m[2].toLowerCase()], j = m.index + m[0].length - m[2].length;
      add(j, m[2].length, 'grammar', `Subjek tunggal "${m[1]}" → "${f}".`, f); });
    each(/\b(he|she|it)\s+(go|want|need|like|make|think|know|live|work|study|play|feel|take|try|say|get|come|seem|use|give|help|believe|agree|prefer)\b/gi, m => {
      if (AUX.has(prevWord(m.index))) return; const j = m.index + m[0].length - m[2].length, f = BASE3[m[2].toLowerCase()];
      add(j, m[2].length, 'grammar', `Present simple dengan subjek "${m[1]}" memakai -s/-es: "${f}".`, f); });
    each(/\b(they|we|you|people|students|many people)\s+(is|has|was|does|doesn't)\b/gi, m => {
      const f = { is:'are', has:'have', was:'were', does:'do', "doesn't":"don't" }[m[2].toLowerCase()], j = m.index + m[0].length - m[2].length;
      add(j, m[2].length, 'grammar', `Subjek jamak "${m[1]}" → "${f}".`, f); });
    each(/\bI\s+(is|are|has)\b/g, m => { const f = { is:'am', are:'am', has:'have' }[m[1]]; add(m.index + 2, m[1].length, 'grammar', `Dengan "I" gunakan "${f}".`, f); });
    // modal / do-support + bentuk salah
    each(/\b(can|could|will|would|should|must|may|might|did|didn't|does|doesn't|do|don't|to)\s+(not\s+)?([A-Za-z]+)\b/gi, m => {
      const w = m[3], lw = w.toLowerCase(), j = m.index + m[0].length - w.length, aux = m[1].toLowerCase();
      let f = null, msg = null;
      if (aux === 'to') { if (['went','came','got','took','made','saw','gave','bought','thought','wrote','did','was','were'].includes(lw)) f = IRREG[lw]; }
      else if (IRREG[lw]) f = IRREG[lw];
      else if (THIRD[lw]) f = THIRD[lw];
      else if (/ed$/.test(lw) && lw.length > 4 && !BASE_ED.test(lw) && !/^(need|feed|seed|speed|proceed|succeed|exceed|indeed|embed|shred)$/.test(lw)) { msg = `Setelah "${m[1]}" gunakan kata kerja bentuk dasar (tanpa -ed).`; add(j, w.length, 'grammar', msg, null); return; }
      if (f && f !== lw) add(j, w.length, 'grammar', `Setelah "${m[1]}" gunakan kata kerja bentuk dasar: "${f}".`, cap(w, f)); });
    // nama hari, bulan, bahasa, tempat
    each(/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|april|june|july|august|september|october|november|december|english|indonesian|indonesia|jakarta|toefl|toeic)\b/g, m =>
      add(m.index, m[0].length, 'grammar', 'Nama hari, bulan, bahasa, dan tempat diawali huruf kapital.', /^(toefl|toeic)$/.test(m[0]) ? m[0].toUpperCase() : m[0][0].toUpperCase() + m[0].slice(1)));
    // thank you for + V-ing
    each(/\b(thank you|thanks|thank) for ([a-z]+)\b/gi, m => { const v = m[2].toLowerCase();
      if (/(ing|tion|ment|ness|ance|ence|ship)$/.test(v) || ['your','the','a','an','this','that','all','everything','it','me','him','her','us','them','being','coming','my','our','his','their','its'].includes(v)) return;
      if (!/^(lend|help|give|send|share|make|take|come|invite|explain|listen|read|reply|support|teach|show|let|bring|answer|join|visit|call|wait|check|review|consider|understand|choose|offer|accept)$/.test(v)) return;
      const ing = v === 'let' ? 'letting' : /[^aeiou]e$/.test(v) ? v.slice(0, -1) + 'ing' : /^(visit|offer|answer|listen|consider)$/.test(v) ? v + 'ing' : /^[^aeiou]*[aeiou][bdgmnpt]$/.test(v) ? v + v.slice(-1) + 'ing' : v + 'ing';
      add(m.index + m[0].length - m[2].length, m[2].length, 'grammar', `Setelah preposisi "for" gunakan V-ing: "${ing}".`, ing); });
    // tanda baca
    each(/[ \t]+([,.!?;:])/g, m => add(m.index, m[0].length, 'punct', 'Tidak ada spasi sebelum tanda baca.', m[1]));
    each(/([a-z]{2,})([,;:!?])([A-Za-z])/g, m => add(m.index + m[1].length, 1, 'punct', 'Beri spasi setelah tanda baca.', m[2] + ' '));
    each(/([a-z]{2,})\.([A-Z][a-z])/g, m => add(m.index + m[1].length, 1, 'punct', 'Beri spasi setelah titik.', '. '));
    each(/ {2,}/g, m => add(m.index, m[0].length, 'punct', 'Spasi ganda.', ' '));
    each(/([!?])\1+/g, m => add(m.index, m[0].length, 'style', 'Hindari tanda seru/tanya berulang dalam tulisan akademik.', m[1]));
    // gaya formal
    if (opt.formal) each(/\b[A-Za-z]+['’](t|m|re|ve|ll|d|s)\b/g, m => { const k = m[0].toLowerCase().replace('’', "'"); if (CONTR[k] && k !== "let's") add(m.index, m[0].length, 'style', 'Tulisan formal sebaiknya tanpa singkatan (contraction).', cap(m[0], CONTR[k])); });
    // kalimat terlalu panjang
    const sents = (text.match(/[^.!?]+[.!?]*/g) || []).filter(s => s.trim());
    let pos = 0; for (const s of sents) { const i = text.indexOf(s, pos); pos = i + s.length; const n = (s.match(/\S+/g) || []).length; if (n > 40) add(i, Math.min(s.length, 60), 'style', `Kalimat ini ${n} kata — pertimbangkan memecahnya agar lebih jelas.`, null); }
    // kata berlebihan
    for (const [w, syn] of Object.entries(OVERUSE)) { const re = new RegExp('\\b' + w + '\\b', 'gi'), ms = [...text.matchAll(re)]; if (ms.length >= 3) add(ms[2].index, ms[2][0].length, 'style', `"${w}" dipakai ${ms.length}× — variasikan: ${syn}.`, null); }

    // buang tumpang tindih (prioritas: grammar/spelling > punct > style)
    const pr = { spelling:0, grammar:1, punct:2, style:3 };
    out.sort((a, b) => a.i - b.i || pr[a.kind] - pr[b.kind] || (a.pri || 0) - (b.pri || 0));
    const issues = []; let end = -1;
    for (const x of out) { if (x.i < end) continue; issues.push(x); end = x.i + x.len; }
    for (const x of issues) if (x.fix && /^[a-z]/.test(x.fix) && /(^\s*|[.!?]["”']?\s+)$/.test(text.slice(0, x.i))) x.fix = x.fix[0].toUpperCase() + x.fix.slice(1);

    // kelengkapan tugas
    const task = [];
    const tw = opt.target || 0;
    if (tw) task.push({ ok: wc >= tw * .9, msg: `Panjang: ${wc} kata (target ±${tw}).` + (wc < tw * .9 ? ' Tambahkan alasan atau contoh spesifik.' : wc > tw * 2 ? ' Terlalu panjang bisa menambah risiko salah; fokus pada kualitas.' : '') });
    if (opt.kind === 'email') {
      task.push({ ok: /^\s*(dear|hi|hello|good (morning|afternoon|evening))\b/i.test(text), msg: 'Salam pembuka (Dear …, / Hi …,).' });
      task.push({ ok: /\b(best|regards|sincerely|thank you|thanks|cheers|yours|warmly)\b/i.test(text.trim().split('\n').filter(x => x.trim()).slice(-3).join(' ')), msg: 'Penutup e-mail + nama (Best regards, / Sincerely, …).' });
      if (opt.points) task.push({ ok: null, msg: `Pastikan ketiga poin tugas terjawab: ${opt.points.join(' · ')}` });
    }
    if (opt.kind === 'discussion') {
      const names = opt.names || [];
      task.push({ ok: names.some(n => new RegExp('\\b' + n + '\\b', 'i').test(text)), msg: `Tanggapi pendapat mahasiswa lain dengan menyebut nama (${names.join(' / ') || 'nama mahasiswa'}).` });
      task.push({ ok: /\b(i (strongly )?(believe|think|agree|disagree|feel)|in my (opinion|view|experience)|i would argue|from my perspective)\b/i.test(text), msg: 'Nyatakan posisi Anda dengan jelas (I believe / In my opinion …).' });
      task.push({ ok: /\b(for example|for instance|in my experience|when i|such as)\b/i.test(text), msg: 'Sertakan contoh konkret atau pengalaman pribadi.' });
    }
    if (opt.kind === 'essay') {
      const paras = text.split(/\n\s*\n/).filter(p => p.trim()).length;
      task.push({ ok: /\b(i (strongly )?(believe|think|agree|disagree|feel)|in my (opinion|view)|this essay will|i would argue|personally)\b/i.test(text), msg: 'Posisi/opini Anda jelas (Task 2 selalu meminta jawaban yang tegas).' });
      task.push({ ok: paras >= 4, msg: `Struktur paragraf: ${paras} paragraf (ideal 4–5: pendahuluan, 2–3 isi, kesimpulan).` });
      task.push({ ok: /\b(in conclusion|to conclude|to sum up|in summary|overall,)/i.test(text), msg: 'Ada paragraf kesimpulan (In conclusion…).' });
      task.push({ ok: /\b(for example|for instance|such as|in my experience)\b/i.test(text), msg: 'Ada contoh spesifik untuk mendukung argumen.' });
    }
    if (opt.kind === 'report') {
      task.push({ ok: /\b(overall|in general|it is clear that|generally)\b/i.test(text), msg: 'Ada overview tren utama (Overall, …) — wajib untuk band 6+.' });
      task.push({ ok: (text.match(/\d+(\.\d+)?/g) || []).length >= 4, msg: 'Data angka disebut untuk mendukung deskripsi (minimal beberapa angka kunci).' });
      task.push({ ok: /\b(while|whereas|compared|than|in contrast|by contrast|respectively|similarly)\b/i.test(text), msg: 'Ada perbandingan (while, whereas, compared with, than).' });
      task.push({ ok: !/\b(i think|i believe|in my opinion|i feel)\b/i.test(text), msg: 'Tanpa opini pribadi — Task 1 hanya melaporkan data.' });
    }
    const tr = new Set((text.match(TRANS) || []).map(x => x.toLowerCase()));
    if (wc >= 30) task.push({ ok: tr.size >= 2, msg: `Kata penghubung: ${tr.size ? [...tr].join(', ') : 'belum ada'}.` + (tr.size < 2 ? ' Tambahkan "however", "for example", "therefore".' : '') });

    // estimasi skor 0–5
    const errs = issues.filter(x => (x.kind === 'grammar' || x.kind === 'spelling')).reduce((n, x) => n + (x.pri ? .5 : 1), 0), per100 = wc ? errs / wc * 100 : 0;
    let sc = 5;
    if (!wc) sc = 0; else {
      if (tw) { const r = wc / tw; sc -= r < .4 ? 3 : r < .6 ? 2 : r < .9 ? 1 : 0; }
      sc -= per100 > 8 ? 2 : per100 > 4 ? 1.5 : per100 > 2 ? 1 : per100 > 0 ? .5 : 0;
      sc -= Math.min(1.5, task.filter(t => t.ok === false).length * .5);
      if (issues.filter(x => x.kind === 'punct').length > 3) sc -= .5;
    }
    sc = Math.max(wc ? 1 : 0, Math.min(5, Math.round(sc * 2) / 2));
    // teks terkoreksi
    let fixed = text; for (const x of [...issues].reverse()) if (x.fix != null) fixed = fixed.slice(0, x.i) + x.fix + fixed.slice(x.i + x.len);
    return { issues, task, wc, errs: Math.ceil(errs), score: sc, fixed, counts: { grammar: issues.filter(x => x.kind === 'grammar').length, spelling: issues.filter(x => x.kind === 'spelling').length, punct: issues.filter(x => x.kind === 'punct').length, style: issues.filter(x => x.kind === 'style').length } };
  }

  const KL = { grammar:'Tata bahasa', spelling:'Ejaan', punct:'Tanda baca', style:'Gaya' };
  function render(text, r, { id = 'wk' } = {}) {
    let html = '', p = 0;
    r.issues.forEach((x, n) => { html += esc(text.slice(p, x.i)) + `<mark class="er ${x.kind}" title="${esc(x.msg)}">${esc(text.slice(x.i, x.i + x.len)) || '·'}<sup>${n + 1}</sup></mark>`; p = x.i + x.len; });
    html += esc(text.slice(p));
    const list = r.issues.map((x, n) => `<li><span class="tag ${x.kind === 'style' ? 'warn' : x.kind === 'punct' ? 'g' : ''}">${n + 1} · ${KL[x.kind]}</span> ${x.fix != null ? `<s>${esc(text.slice(x.i, x.i + x.len)) || '␣'}</s> → <b>${esc(x.fix.trim() || '␣')}</b> — ` : ''}${esc(x.msg)}</li>`).join('');
    const task = r.task.map(t => `<li class="${t.ok === true ? 'ok' : t.ok === false ? 'no' : ''}">${t.ok === true ? '✓' : t.ok === false ? '✗' : '•'} ${esc(t.msg)}</li>`).join('');
    return `<div class="wk" id="${id}">
      <div class="wk-head"><div class="wk-score"><b class="n">${r.score}</b><span>/5 estimasi otomatis</span></div>
        <div class="wk-counts">${Object.entries(r.counts).map(([k, v]) => `<span class="tag ${v ? (k === 'style' ? 'warn' : k === 'punct' ? 'g' : '') : 'ok'}">${KL[k]}: ${v}</span>`).join('')}<span class="tag g">${r.wc} kata</span></div></div>
      ${r.issues.length ? `<div class="wk-text">${html}</div><ol class="wk-list">${list}</ol>` : `<p class="expl">Tidak ditemukan kesalahan otomatis. Tetap periksa isi, logika, dan kelengkapan poin tugas.</p>`}
      ${task ? `<h4>Kelengkapan tugas</h4><ul class="wk-task">${task}</ul>` : ''}
      ${r.fixed !== text ? `<details class="trans"><summary><b>Teks setelah koreksi otomatis</b></summary><div style="white-space:pre-wrap">${esc(r.fixed)}</div><button class="btn sm mt" data-act="copyfix" data-t="${esc(r.fixed)}">Salin teks terkoreksi</button></details>` : ''}
      <p class="small">Pemeriksa otomatis berbasis aturan menangkap kesalahan umum, bukan semua kesalahan. Bandingkan juga dengan contoh jawaban.</p></div>`;
  }

  /* ---------- koreksi soal pilihan ganda ---------- */
  const segs = q => [...q.matchAll(/\[\[(.+?)\|([A-D])\]\]/g)].map(m => ({ t: m[1], l: m[2] }));
  const plain = (q, rep) => esc(q).replace(/\[\[(.+?)\|([A-D])\]\]/g, (m, t, l) => rep(t, l));
  function mcq(e, a) {
    const it = e.it, L = ['A','B','C','D'], none = a == null || a < 0;
    if (e.part.we) {
      const ss = segs(it.q), right = ss[it.a];
      const yours = none ? '' : a === it.a ? '' : `<div class="kx no"><span class="lab">Pilihan Anda (${L[a]})</span><p>${plain(it.q, (t, l) => l === L[a] ? `<u class="pick">${t}</u>` : t)}</p><p class="small">Bagian <b>“${esc(ss[a].t)}”</b> sebenarnya sudah benar.</p></div>`;
      return yours + `<div class="kx ok"><span class="lab">Kalimat yang benar</span><p>${plain(it.q, (t, l) => l === L[it.a] ? `<s>${t}</s> <b>${esc(it.fix || '')}</b>` : t)}</p><p class="small">Kesalahan ada di bagian ${L[it.a]}: “${esc(right.t)}” → “${esc(it.fix || '…')}”.</p></div>`;
    }
    if (/_{4,}/.test(it.q)) {
      const fill = (o, cls) => esc(it.q).replace(/_{4,}/, `<span class="${cls}">${esc(o)}</span>`);
      return (none ? `<div class="kx no"><span class="lab">Tidak dijawab</span></div>` : `<div class="kx no"><span class="lab">Kalimat Anda</span><p>${fill(it.o[a], 'pick')}</p></div>`)
        + `<div class="kx ok"><span class="lab">Kalimat yang benar</span><p>${fill(it.o[it.a], 'good')}</p></div>`;
    }
    return `<div class="kx no"><span class="lab">Jawaban Anda</span><p>${none ? 'Tidak dijawab' : `${L[a]}. ${esc(it.o[a])}`}</p></div><div class="kx ok"><span class="lab">Jawaban benar</span><p>${L[it.a]}. ${esc(it.o[it.a])}</p></div>`;
  }

  /* ---------- diff ucapan ---------- */
  function speech(target, heard) {
    const n = s => String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean);
    const T = String(target).split(/\s+/), t = n(target), h = n(heard);
    const dp = Array(t.length + 1).fill(0).map(() => Array(h.length + 1).fill(0));
    for (let i = t.length - 1; i >= 0; i--) for (let j = h.length - 1; j >= 0; j--) dp[i][j] = t[i] === h[j] ? dp[i+1][j+1] + 1 : Math.max(dp[i+1][j], dp[i][j+1]);
    const hit = new Set(); let i = 0, j = 0; while (i < t.length && j < h.length) { if (t[i] === h[j]) { hit.add(i); i++; j++; } else if (dp[i+1][j] >= dp[i][j+1]) i++; else j++; }
    const miss = t.filter((_, k) => !hit.has(k));
    return { html: T.map((w, k) => `<span class="${hit.has(k) ? 'w-ok' : 'w-no'}">${esc(w)}</span>`).join(' '), miss, pct: t.length ? hit.size / t.length : 0 };
  }

  /* ---------- strategi per pola kesalahan ---------- */
  const TIP = {
    'main idea':'Gagasan utama mencakup SELURUH teks, bukan satu paragraf. Baca kalimat pertama tiap paragraf dan kalimat terakhir teks; buang opsi yang terlalu sempit atau terlalu luas.',
    'detail':'Cari kata kunci pertanyaan di teks/transkrip, lalu baca 1–2 kalimat di sekitarnya. Jawaban benar biasanya parafrase, bukan kata yang sama persis.',
    'inference':'Inferensi = kesimpulan yang PASTI benar berdasarkan teks, bukan tebakan. Buang opsi yang memerlukan asumsi di luar informasi yang ada.',
    'vocabulary':'Substitusikan setiap opsi ke kalimat aslinya dan baca ulang. Makna kata mengikuti konteks, bukan arti kamus pertama.',
    'reference':'Kata ganti (it, they, this) merujuk ke kata benda sebelumnya yang cocok jumlah (tunggal/jamak) dan maknanya. Coba ganti kata ganti dengan setiap opsi.',
    'negative':'Soal NOT/EXCEPT: cari tiga opsi yang DISEBUT di teks dan coret; sisa satu yang tidak disebut adalah jawabannya. Tulis "NOT" di catatan agar tidak lupa.',
    'purpose':'Tanyakan "MENGAPA penulis/pembicara menyebut ini?" — biasanya untuk memberi contoh, menjelaskan, membandingkan, atau mendukung argumen di sekitarnya.',
    'attitude':'Perhatikan kata sifat dan keterangan penilaian (fortunately, unfortunately, can only, nevertheless). Sikap penulis akademik jarang ekstrem.',
    'idiom':'Hafalkan idiom umum listening: "You can say that again" (setuju), "Not at all" (tidak keberatan), "I couldn\'t agree more". Arti idiom ≠ arti kata per kata.',
    'suggestion':'Kenali pola saran: Why don\'t you…, How about…, You\'d better…, Have you thought of…. Jawaban adalah tindakan yang disarankan.',
    'conditional':'Kalimat pengandaian menyatakan KEBALIKAN fakta: "If I had time, I would go" = faktanya tidak punya waktu dan tidak pergi.',
    'negative listening':'',
    'photo':'Part 1: cek SUBJEK dan AKSI. Waspadai opsi yang menyebut benda yang ada di foto dengan aksi yang salah, dan kata kerja pasif "is being" (sedang dikerjakan orang).',
    'wh':'Part 2: dengarkan KATA TANYA pertama (who/when/where/why/how). Satu kata itu menentukan jenis jawaban — buang opsi yang tidak cocok tipenya.',
    'indirect':'Respons TOEIC sering tidak langsung ("I\'m still waiting for…", "Let me check"). Jangan langsung mencari jawaban ya/tidak.',
    'tag':'Tag question dijawab seperti pertanyaan ya/tidak biasa; respons yang memberi informasi baru yang relevan sering benar.',
    'choice':'Pertanyaan pilihan (A or B?) tidak dijawab "yes/no". Cari opsi yang memilih salah satu atau menawarkan alternatif.',
    'statement':'Pernyataan (bukan pertanyaan) dijawab dengan reaksi wajar: solusi, setuju, atau tindak lanjut.',
    'offer':'Tawaran (Would you like…? Shall I…?) dijawab menerima/menolak dengan sopan.',
    'request':'Permintaan (Can you…? Could you…?) dijawab setuju, menolak dengan alasan, atau syarat.',
    'next action':'Jawaban "apa yang akan dilakukan" biasanya ada di AKHIR percakapan (I\'ll…, Let me…, I\'m going to…).',
    'implication':'Soal implikasi menanyakan konsekuensi yang tersirat. Hubungkan informasi (jadwal, harga, waktu) dengan akibatnya.',
    'location':'Cari kata khas tempat (menu, ticket, receipt, shelf, platform) di awal percakapan.',
    'audience':'Tentukan siapa pendengar dari sapaan dan konteks (Welcome to your first day = karyawan baru).',
    'sequence':'Perhatikan penanda urutan: first, after that, then, before you leave.',
    'sentence insertion':'Kalimat sisipan harus nyambung dengan kalimat SEBELUM dan SESUDAH bagian kosong — cek kata ganti dan topik.',
    'transition':'Tentukan hubungan dua kalimat: kontras (however), tambahan (moreover), sebab-akibat (as a result), contoh (for example).',
    'intent':'Soal "What does X mean when he writes…": baca pesan sebelumnya. Maknanya bergantung pada konteks chat, bukan arti harfiah.',
    'cross-reference':'Soal dua teks: info penting tersebar. Tandai angka, tanggal, dan syarat (minimum, diskon, batas waktu) di kedua teks lalu gabungkan.',
    'calculation':'Tulis angka dari teks dan hitung pelan-pelan. Periksa syarat seperti "gratis 90 menit pertama".',
    'response':'Tentukan fungsi kalimat yang didengar (tanya, minta, keluhan, ajakan) lalu pilih respons yang sesuai fungsinya.',
    'ctw':'Complete the Words: baca seluruh kalimat dulu. Tentukan jenis kata (kata benda/kerja/sifat) dan bentuknya (jamak, -ing, -ed) dari tata bahasa di sekitarnya.',
    'bas':'Build a Sentence: tentukan dulu subjek dan kata kerja utama, lalu letakkan keterangan. Kalimat tanya tidak langsung ("what time it closes") memakai urutan pernyataan.',
    'repeat':'Listen and Repeat: ulangi per potongan makna (chunk), pertahankan kata fungsi kecil (the, to, at) dan akhiran -s/-ed.',
    'sva':'Temukan subjek UTAMA (abaikan frasa "of …", "with …"). Subjek tunggal → kata kerja -s/is/has/was.',
    'clause':'Who = orang, which = benda (boleh setelah koma), that = tidak setelah koma, whose = kepemilikan.',
    'inversion':'Kata negatif/pembatas di awal kalimat (Never, Rarely, Not only, Only after) → urutan tanya: auxiliary + subjek.',
    'participle':'V-ing = aktif (melakukan), V3 = pasif (dikenai). Tanyakan: subjeknya melakukan atau dikenai?',
    'parallel':'Unsur yang dihubungkan and/or/but harus sejenis: adjective, adjective, and adjective.',
    'comparison':'than → comparative; the + superlative; "the more…, the better…"; "of the two" → the + comparative.',
    'verbal':'Preposisi + V-ing; to + V1 untuk tujuan; used to + V1; spend time + V-ing.',
    'conjunction':'Although/because + klausa (S+V); despite/because of + frasa benda.',
    'word form':'Tentukan fungsi kata di kalimat: setelah the/adjective → noun; memodifikasi verb → adverb; setelah be → adjective.',
    'subjunctive':'insist/suggest/require/it is essential that + subjek + V1 (tanpa -s).',
    'article':'Benda unik memakai "the"; uncountable tanpa a/an dan tanpa -s.',
    'noun':'Information, equipment, advice, furniture tidak pernah memakai -s.',
    'pronoun':'Kata ganti harus cocok dengan kata benda yang dirujuk (jumlah dan fungsi subjek/objek/possessive).',
    'preposition':'Hafalkan pasangan: by (tenggat), for (durasi), since (titik waktu), impressed with, depend on.',
    'word order':'Enough setelah adjective (deep enough); adjective sebelum noun; adverb frekuensi sebelum verb utama.',
    'word choice':'Countable → number/many/few; uncountable → amount/much/little.',
    'verb form':'had/has/have + V3; modal + V1; be + V-ing/V3.',
    'subject':'Kalimat bahasa Inggris wajib punya subjek — gunakan dummy subject "It" atau "There" bila perlu.',
    'voice':'Subjek dikenai tindakan → pasif (be + V3); subjek melakukan → aktif.',
    'form':'Isian formulir: perhatikan ejaan nama yang dieja huruf per huruf, format tanggal/angka, dan batas kata. Pembicara sering mengoreksi diri — tulis informasi TERAKHIR.',
    'note':'Isian catatan kuliah: prediksi jenis kata (benda/angka/sifat) sebelum audio; jawaban muncul berurutan sesuai catatan.',
    'sentence':'Lengkapi kalimat dengan kata PERSIS dari teks dan patuhi batas kata. Pastikan kalimat hasilnya benar secara tata bahasa.',
    'summary':'Ringkasan: cari bagian teks yang diparafrasekan ringkasan, lalu ambil kata yang cocok secara makna dan tata bahasa.',
    'tfng':'TRUE = teks menyatakan hal yang sama; FALSE = teks menyatakan kebalikannya; NOT GIVEN = teks tidak membahasnya. Waspadai kata mutlak (all, never, always).',
    'heading':'Baca kalimat pertama dan terakhir paragraf untuk ide utama. Judul harus mencakup seluruh paragraf, bukan satu detail.',
    'tense':'Cari penanda waktu: now → continuous; yesterday/ago → past simple; for/since → present perfect; by the time … → perfect.',
    'modal':'mustn\'t = dilarang; don\'t have to/needn\'t = tidak wajib; should = sebaiknya; must = wajib.',
    'question':'What = benda/nama; Which = pilihan terbatas; How many = terhitung; How much = tak terhitung/harga; Whose = kepemilikan.',
    'quantifier':'many/few = terhitung; much/little = tak terhitung; some (positif), any (negatif & tanya).',
    'maritime':'Hafalkan bagian kapal & posisi: bow/stern, port/starboard, forward/aft, bridge, galley, hold, keel.',
    'smcp':'Pelajari IMO Standard Marine Communication Phrases: Mayday (distress), PAN-PAN (urgency), Sécurité (safety); jawaban SMCP mengulang informasi untuk konfirmasi.',
    'sounds':'Latih pasangan minimal: ship/sheep, full/fool, thirteen/thirty. Bunyi panjang /iː/ dan tekanan suku kata adalah kuncinya.',
    'numbers':'Dengarkan unit (hrs, degrees, %, €) dan pola angka: haluan dibaca digit per digit (two-one-five = 215); "fourteen fifty" bisa berarti 14.50 atau 14:50 tergantung konteks.'
  };
  const tip = t => TIP[t] || 'Baca ulang pembahasan, lalu kerjakan ulang soal sejenis tanpa melihat kunci.';
  return { check, render, mcq, speech, tip, esc };
})();
