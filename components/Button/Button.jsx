import React from 'react'
import './Button.css'

const Button = (props) => {
    const {
        children,
        variant,
        className = '',
        ...prop
    } = props
  return (
    <button
      className={`button button-${variant} ${className}`} type="button" {...prop}
    >
        {children}
    </button>
  )
}

export default Button