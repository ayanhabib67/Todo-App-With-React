import React from 'react'
import styles from "./input.module.css"

function InputCmp({ onChange ,value ,placeholder}) {
  return (
    <>
      <input  placeholder={placeholder} className={styles.input} type="text" onChange={onChange} value={value} />
    </>
  )
}

export default InputCmp
