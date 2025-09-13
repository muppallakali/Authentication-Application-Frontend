import React from 'react'
import MenuBar from '../Components/MenuBar'
import Header from '../Components/Header'

export default function Home() {
  return (
  <div className='flex felx-col items-center justify-content-center min-vh-100'>
    <  MenuBar/>
    <Header></Header>
  </div>
  )
}
