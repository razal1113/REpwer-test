import React from 'react'

const Button = ({ styles, text }) => {
  return (
    <button type="button" className={`py-4 px-6 bg-blue-gradient font-inter font-medium text-[18px] text-primary outline-none rounded-md ${styles}`}>
      {text || "Get Started"}
    </button>
  )
}

export default Button