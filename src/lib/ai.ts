// AI integration layer. Aurelia talks to one interface; the provider depends on where it is running:
//  1. Inside Claude (the private artifact): the artifact runtime's `sample` capability, no key needed.
//  2. Otherwise (or if Claude is unavailable): an Anthropic (sk-ant-…) or OpenAI (sk-…) key Danielle pastes
//     into Settings, stored only in this browser's localStorage and never synced.
//  3. Neither: tutors explain that they're not connected. Nothing is ever faked.

export interface AiMessage { role: 'user' | 'assistant'; content: string }
export type AiProvider = 'claude-artifact' | 'api-key' | 'none'

interface SampleFn {
  (input: string | AiMessage[], opts?: { onText?: (u: { text: string }) => void; signal?: AbortSignal; cache?: boolean; modelTier?: 'quick' | 'default' | 'complex' }): Promise<{ text: string }>
}
type ClaudeWindow = Window & { claude?: { use: (name: string) => Promise<unknown> } }

let samplePromise: Promise<SampleFn | null> | null = null
function getSample(): Promise<SampleFn | null> {
  if (samplePromise) return samplePromise
  const w = window as ClaudeWindow
  if (!w.claude?.use) return (samplePromise = Promise.resolve(null))
  samplePromise = Promise.race([
    w.claude.use('sample').then(x => (x as SampleFn) ?? null).catch(() => null),
    new Promise<null>(r => setTimeout(() => r(null), 10000))
  ])
  return samplePromise
}

export async function detectProvider(apiKey: string): Promise<AiProvider> {
  if (await getSample()) return 'claude-artifact'
  if (apiKey.trim()) return 'api-key'
  return 'none'
}

export const keyKind = (k: string): 'anthropic' | 'openai' | null => { const t = k.trim(); return !t ? null : t.startsWith('sk-ant-') ? 'anthropic' : 'openai' }

export const providerLabel: Record<AiProvider, string> = {
  'claude-artifact': 'Connected through Claude',
  'api-key': 'Connected with your API key',
  none: 'Not connected'
}

async function errorText(res: Response) {
  let msg = `The AI service returned ${res.status}.`
  try { const j = await res.json(); if (j?.error?.message) msg += ` ${j.error.message}` } catch { /* ignore */ }
  return msg
}

async function askAnthropic(system: string, messages: AiMessage[], key: string, signal?: AbortSignal) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST', signal,
    headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
    body: JSON.stringify({ model: 'claude-sonnet-5-5', max_tokens: 2000, system, messages })
  })
  if (!res.ok) throw new Error(await errorText(res))
  const j = await res.json()
  return (j.content ?? []).filter((c: { type: string }) => c.type === 'text').map((c: { text: string }) => c.text).join('')
}

// Small, cheap models first; falls through if a model name isn't available on the account.
const openAiModels = ['gpt-4.1-mini', 'gpt-4o-mini', 'gpt-5-mini']
async function askOpenAi(system: string, messages: AiMessage[], key: string, signal?: AbortSignal) {
  let last = ''
  for (const model of openAiModels) {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST', signal,
      headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
      body: JSON.stringify({ model, messages: [{ role: 'system', content: system }, ...messages] })
    })
    if (res.ok) { const j = await res.json(); return j.choices?.[0]?.message?.content ?? '' }
    last = await errorText(res)
    if (res.status !== 404 && !/model/i.test(last)) break
  }
  throw new Error(last)
}

export async function askAi(system: string, messages: AiMessage[], apiKey: string, onText?: (text: string) => void, signal?: AbortSignal): Promise<string> {
  const key = apiKey.trim()
  const sample = await getSample()
  if (sample) {
    // sample is memoryless: put the instructions at the top of the first user turn.
    const msgs = messages.map((m, i) => (i === 0 ? { ...m, content: `${system}\n\n---\n\n${m.content}` } : m))
    try {
      const res = await sample(msgs, { onText: u => onText?.(u.text), signal, cache: false })
      return res.text
    } catch (e) {
      if (!key || signal?.aborted) throw e
      // Claude unavailable right now (e.g. a limit): fall back to the key below.
    }
  }
  if (!key) throw new Error('No AI connection. Open Aurelia inside Claude, or add an API key in Settings.')
  const text = keyKind(key) === 'anthropic' ? await askAnthropic(system, messages, key, signal) : await askOpenAi(system, messages, key, signal)
  onText?.(text)
  return text
}
