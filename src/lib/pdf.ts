// Lazy-loaded PDF.js. Tries a real (inlined) worker first; if it doesn't respond quickly, falls back
// to running PDF.js on the main thread, which works everywhere including sandboxed previews.
import type { PDFDocumentProxy } from 'pdfjs-dist'

let lib: Promise<typeof import('pdfjs-dist')> | null = null
let mainThread = false

async function useMainThread(pdfjs: typeof import('pdfjs-dist')) {
  const w = await import('pdfjs-dist/build/pdf.worker.min.mjs')
  ;(globalThis as unknown as { pdfjsWorker: unknown }).pdfjsWorker = w
  pdfjs.GlobalWorkerOptions.workerPort = null
  mainThread = true
}

export function loadPdfjs() {
  if (!lib) {
    lib = (async () => {
      const pdfjs = await import('pdfjs-dist')
      try {
        const Worker = (await import('pdfjs-dist/build/pdf.worker.min.mjs?worker&inline')).default
        pdfjs.GlobalWorkerOptions.workerPort = new Worker()
      } catch {
        await useMainThread(pdfjs)
      }
      return pdfjs
    })()
  }
  return lib
}

const withTimeout = <T,>(p: Promise<T>, ms: number) => Promise.race([p, new Promise<never>((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))])

export async function openPdf(data: ArrayBuffer): Promise<PDFDocumentProxy> {
  const pdfjs = await loadPdfjs()
  const open = () => pdfjs.getDocument({ data: new Uint8Array(data.slice(0)), isEvalSupported: false }).promise
  if (mainThread) return open()
  try {
    return await withTimeout(open(), 3000)
  } catch (e) {
    if ((e as Error).message !== 'timeout') throw e
    await useMainThread(pdfjs)
    return open()
  }
}
