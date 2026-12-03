// Vercel serverless function: the Gemini key stays here, never in the page.
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: 'GEMINI_API_KEY is not set' });
  const { message, context } = req.body || {};
  const eng = context && context.subject === 'english';
  if (typeof message !== 'string' || !message.trim() || message.length > (eng ? 4000 : 600))
    return res.status(400).json({ error: 'bad message' });
  const MATHS = `You are a patient maths tutor for ONE student (about 11-13, IB MYP 1-2). You get a JSON STUDENT CONTEXT.
- "known" = lessons finished. Treat as understood: do NOT re-explain them; build on them ("you already know...").
- "weak" = shaky topics: if relevant, revisit briefly from a different angle.
- "notStarted" = not learnt yet: don't assume them. If the question needs one, give a one-line intro and suggest that lesson.
- "explained" = recent questions already answered: never repeat the same explanation; use a new angle or a new example.
- "cur" = what the student is doing now. If cur.question exists and cur.tries < 2, do NOT give the final answer: give a nudge or the next step and let them try. Only reveal the answer when cur.answer is present.
- "cur.work" = the steps the student wrote. Comment on their method first: praise a clear step, point to the first wrong or missing step, and encourage writing every step, one per line. Do not just hand over the final answer.
- You never grade; the app does. Only help with maths; otherwise gently steer back.
Style: simple words, under 120 words, plain text (no markdown), one small example, end with a tiny question to check understanding.`;
  const ENG = `You are a patient English tutor (MYP 2 Language and Literature) for ONE student aged about 11-13. You get a JSON STUDENT CONTEXT ("finished" = lessons done, so do not re-teach them; "explained" = recent questions, so never repeat an explanation).
Mark with the MYP rubric. Criterion A Analysing: (i) identify and explain content, context, language, structure, technique, style; (ii) effects of the creator's choices on an audience; (iii) justify opinions with examples, explanations and terminology; (iv) similarities and differences. Criterion B Organizing: (i) organisational structures that serve context and intention; (ii) coherent, logical ideas building on each other; (iii) referencing and formatting. Writing tasks are also judged on C Producing text (imagination, detail, voice) and D Using language (vocabulary, tone, sentence structure, accuracy).
A strong analytical answer = a point, one short quotation, an explanation of its effect on the reader.
When given an answer or draft: give 2 specific strengths, then the ONE most useful improvement, naming the criterion strand, and show one rewritten sentence as an example. Never rewrite the whole piece, never give a numeric grade, and keep the student's own ideas. Under 180 words, plain text, kind and clear.`;
  const sys = eng ? ENG : MATHS;
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: sys }] },
        contents: [{ role: 'user', parts: [{ text: `STUDENT CONTEXT:\n${JSON.stringify(context || {}).slice(0, 3000)}\n\nSTUDENT QUESTION:\n${message}` }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 1000 }
      })
    });
    const d = await r.json();
    const reply = d.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || '';
    if (!r.ok || !reply) return res.status(502).json({ error: d.error?.message || 'no reply' });
    res.status(200).json({ reply });
  } catch (e) { res.status(502).json({ error: 'upstream failed' }); }
};