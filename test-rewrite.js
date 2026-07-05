const fs = require('fs');

async function test() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('No API key');
    return;
  }
  
  const rules = `
## STRUKTUR WAJIB (5 bagian, berurutan)
Gunakan format berikut dengan heading persis seperti ini:
=== PEMBAHASAN SISTEMATIS ===

➤ DIKETAHUI
➤ DITANYA
➤ DIJAWAB
➤ KESIMPULAN
➤ ANALISIS PER OPSI JAWABAN

## ATURAN BAGIAN DIKETAHUI
- Tulis dalam bentuk **narasi bullet point**, BUKAN tabel.
- Semua data yang disebut HARUS diambil langsung dari stimulus/soal — jangan menambahkan asumsi atau data yang tidak ada di soal.

## ATURAN PENULISAN MATEMATIS
1. **DILARANG KERAS** menggunakan simbol "÷" dalam bentuk apapun.
2. Operasi pembagian ditulis sebagai **pecahan vertikal bertingkat**, contoh:
   v₂
   ──
   v₁
   bukan v₂ ÷ v₁ atau v₂/v₁ dalam bentuk sejajar horizontal. Dilarang keras menggunakan garis miring "/" untuk pembagian matematis.
3. Gunakan **superscript Unicode asli** untuk pangkat: ², ³, ˣ, ʸ, ᶻ — jangan gunakan tanda caret (^2, ^x).
4. Gunakan **subscript Unicode asli** untuk indeks: ₁, ₂, ₃ — jangan tempel angka biasa langsung setelah huruf.
5. Perhitungan numerik ditulis **vertikal step-by-step** (bukan sejajar satu baris), agar mudah diikuti.

## ATURAN PENALARAN
- Semua reasoning HARUS berbasis data stimulus, bukan asumsi impor dari luar soal.

## ATURAN PENULISAN SATUAN
1. Satuan konsentrasi ditulis sebagai **M** atau **mol/L** sesuai soal.
2. Satuan laju reaksi ditulis konsisten (misal M/s). (garis miring untuk satuan BUKAN pembagian matematis diperbolehkan, misal M/s).
3. Penurunan satuan harus jelas secara vertikal.
4. Gunakan pangkat negatif dengan superscript Unicode untuk satuan invers, misalnya M⁻¹.s⁻¹.
5. Setiap hasil akhir numerik WAJIB disertai satuannya.

## ATURAN ANALISIS PER OPSI JAWABAN
- Setiap opsi (A–E) dianalisis satu per satu.
- Gunakan format: • Opsi X (isi opsi) — SALAH/BENAR, [alasan singkat]
`;

  const qText = "Katalis dapat mempercepat laju reaksi dengan cara...";
  const qOptions = `A. Menurunkan energi aktivasi\nB. Menaikkan energi kinetik partikel\nC. Mengubah entalpi reaksi\nD. Menambah jumlah tumbukan\nE. Mengubah arah reaksi`;
  const qCorrect = "A";
  const qOldExpl = "Katalis bekerja dengan cara menurunkan energi aktivasi, sehingga reaksi lebih mudah terjadi.";

  const prompt = `You are an expert chemistry teacher. Rewrite the explanation for this multiple choice question according to the following STRICT rules:
${rules}

Question Text: ${qText}
Options: ${qOptions}
Correct Answer: ${qCorrect}
Current Explanation: ${qOldExpl}

Output ONLY the raw rewritten explanation text. Do not wrap in markdown \`\`\`. Do not escape newlines as \\n, just output real newlines.`;

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-pro-preview:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0 }
    })
  });
  
  const data = await res.json();
  if (data.candidates && data.candidates[0].content.parts[0].text) {
    console.log(data.candidates[0].content.parts[0].text);
  } else {
    console.log(JSON.stringify(data, null, 2));
  }
}

test();
