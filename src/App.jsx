import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import TopicPage from './pages/TopicPage.jsx'
import PillarPage from './pages/PillarPage.jsx'
import Vault from './pages/Vault.jsx'
import Passwords from './pages/Passwords.jsx'
import Contacts from './pages/Contacts.jsx'
import Duties from './pages/Duties.jsx'
import Tasks from './pages/Tasks.jsx'
import Settings from './pages/Settings.jsx'
import Messages from './pages/Messages.jsx'
import Profile from './pages/Profile.jsx'

const Private = ({ children }) => (localStorage.getItem('authed') === 'true' ? children : <Navigate to="/login" replace />)

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Private><Layout /></Private>}>
        <Route index element={<Dashboard />} />
        <Route path="topic/:topicId" element={<TopicPage />} />
        <Route path="pillar/:topicId/:pillarId" element={<PillarPage />} />
        <Route path="vault" element={<Vault />} />
        <Route path="passwords" element={<Passwords />} />
        <Route path="contacts" element={<Contacts />} />
        <Route path="duties" element={<Duties />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="settings" element={<Settings />} />
        <Route path="messages" element={<Messages />} />
        <Route path="profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
