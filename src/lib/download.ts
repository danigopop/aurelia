// Save a file for the viewer: through the artifact `downloads` capability inside Claude, else a normal download.
type ClaudeWindow = Window & { claude?: { use: (name: string) => Promise<unknown> } }
type Downloads = { save(o: { filename: string; data: string | Blob }): Promise<unknown> }

export async function saveFile(filename: string, data: string, type = 'application/json'): Promise<boolean> {
  const w = window as ClaudeWindow
  if (w.claude?.use) {
    try {
      const dl = (await Promise.race([w.claude.use('downloads'), new Promise(r => setTimeout(() => r(null), 3000))])) as Downloads | null
      if (dl) { await dl.save({ filename, data: new Blob([data], { type }) }); return true }
    } catch { return false }
  }
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([data], { type }))
  a.download = filename
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 5000)
  return true
}
