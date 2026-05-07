import { useState } from 'react'
import Layout from './components/Layout'
import Header from './components/Header'
import AlertToday from './components/AlertToday'
import TabNav from './components/TabNav'
import LinksTab from './components/tabs/LinksTab'
import QuestsTab from './components/tabs/QuestsTab'
import SessionsTab from './components/tabs/SessionsTab'
import ToolsTab from './components/tabs/ToolsTab'
import CertTab from './components/tabs/CertTab'
import ChatBot from './components/bot/ChatBot'
import type { TabKey } from './types'

export default function App() {
  const [tab, setTab] = useState<TabKey>('links')

  return (
    <Layout>
      <AlertToday />
      <Header />
      <TabNav active={tab} onChange={setTab} />
      <div className="max-w-6xl mx-auto px-6 py-6">
        {tab === 'links'    && <LinksTab />}
        {tab === 'quests'   && <QuestsTab />}
        {tab === 'sessions' && <SessionsTab />}
        {tab === 'tools'    && <ToolsTab />}
        {tab === 'cert'     && <CertTab />}
      </div>
      <ChatBot />
    </Layout>
  )
}
