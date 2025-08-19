import React from 'react'

import './Logo.css'

import logo from '../../images/heybobo_logo.png'
const Logo = () => {
    return (
        <div className='logo_container' >
            <img src={logo} alt="" className='logo'/>
        </div>
    )
}

export default Logo
