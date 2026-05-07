import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function Layout({ children }: Props) {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">{children}</main>
      <footer className="bg-white border-t border-gray-200 py-4 mt-8">
        <div className="max-w-6xl mx-auto px-6 text-xs text-gray-500 flex flex-wrap gap-3 justify-between">
          <span>AIPH2 Dashboard · zbudowane przez Paitera 🚀</span>
          <span>
            Powered by{' '}
            <a
              href="https://claude.ai"
              className="text-emerald-700 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              Claude
            </a>
          </span>
        </div>
      </footer>
    </div>
  )
}
