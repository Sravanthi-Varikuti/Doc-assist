import React from 'react'
import SideNav from '../components/SideNav'

const Home = () => {
  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 70px)' }}>
      <SideNav />
      <main style={{ flex: 1, padding: '24px' }}>
        <h1>Welcome to DocAssist</h1>
        <p>Select an option from the left navigation to get started.</p>
      </main>
    </div>
  )
}

export default Home
