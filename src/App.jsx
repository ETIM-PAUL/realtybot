import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import RealtyBotApp from './pages/BotChat';
import ReplicaAdminDashboard from './pages/AdminPage';


const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RealtyBotApp />} />
          <Route path="/admin" element={<ReplicaAdminDashboard />} />
          {/* <Route path="*" element={<NotFoundPage />} /> */}
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
