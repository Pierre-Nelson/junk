export type Msg = { role: 'system' | 'user' | 'assistant'; content: string };

/** Remove any "filename.pdf#page=NN: " prefixes from lines. */
function stripPdfPagePrefixes(s: string): string {
  // matches start-of-line (or after newline) "....pdf#page=digits:" + spaces
  const re = /(^|\n)\s*[^:\n]+\.pdf#page=\d+:\s*/g;
  return s.replace(re, '$1');
}

/** Extract displayable text from a parsed JSON frame. */
function extractTextFromJson(obj: any): string | null {
  if (!obj || typeof obj !== 'object') return null;

  // Common fields first
  if (typeof obj.answer === 'string') return obj.answer;
  if (typeof obj.content === 'string') return obj.content;
  if (typeof obj.delta === 'string') return obj.delta;
  if (typeof obj.token === 'string') return obj.token;

  // OpenAI-style streaming
  if (Array.isArray(obj.choices) && obj.choices.length > 0) {
    const delta = obj.choices[0]?.delta;
    if (delta && typeof delta.content === 'string') return delta.content;
    const text = obj.choices[0]?.text;
    if (typeof text === 'string') return text;
  }

  // Your backend’s RAG wrapper:
  // { context: { data_points: { text: "...." , citations:[...] } , ... }, ... }
  const text = obj?.context?.data_points?.text;
  if (typeof text === 'string') {
    return stripPdfPagePrefixes(text);
  }

  // Some backends use { message: { content: "..." } }
  const msgContent = obj?.message?.content;
  if (typeof msgContent === 'string') return msgContent;

  return null;
}

/** Parse one SSE 'data:' line (or plain line) into displayable text. */
function extractTextFromSseDataLine(raw: string): string | null {
  const line = raw.trim();
  if (!line || line === '[DONE]') return null;

  const dataPrefix = 'data:';
  const payload = line.startsWith(dataPrefix) ? line.slice(dataPrefix.length).trim() : line;

  // Try JSON first
  try {
    const obj = JSON.parse(payload);
    const txt = extractTextFromJson(obj);
    return typeof txt === 'string' ? txt : null;
  } catch {
    // If it looks like JSON but failed parse, ignore (don’t render the blob)
    if (payload.startsWith('{') || payload.startsWith('[')) return null;
    // Otherwise treat as plain text (rare)
    return payload;
  }
}

/** Stream ONLY user-visible answer text from /chat. */
export async function* postChatStream(messages: Msg[]) {
  const res = await fetch('/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, stream: true })
  });

  const ct = res.headers.get('content-type') || '';
  if (!res.ok) throw new Error(`POST /chat failed: ${res.status}`);

  // Non-stream JSON response fallback
  if (ct.includes('application/json') && !res.body) {
    const obj = await res.json().catch(() => null);
    const once = extractTextFromJson(obj) ?? '';
    if (once) yield once;
    return;
  }

  // Streaming (SSE or chunked)
  if (!res.body) return;
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    // Process complete lines
    let nl: number;
    while ((nl = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, nl);
      buffer = buffer.slice(nl + 1);
      const piece = extractTextFromSseDataLine(line);
      if (piece) yield piece;
    }
  }

  // Any remaining data
  if (buffer.trim()) {
    const piece = extractTextFromSseDataLine(buffer);
    if (piece) yield piece;
  }
}
