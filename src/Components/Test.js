import React from 'react'
import bitlogo from '../images/images.png'
import window from '../images/window.webp'

function Test() {
  return (
    <div>
      <h1>My Sample Page</h1>
      <p>Author Name is <mark>legend nayagan</mark></p>
      <img src={bitlogo} alt="img"></img>
      <img src={window} alt="windowimg"></img>
    </div>
  )
}

export default Test


