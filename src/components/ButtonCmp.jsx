import React from 'react'
import styles from"./button.module.css"

function ButtonCmp({ title  ="Button" ,onClick ,style}) {
  return (
    <>
      
      <button className={styles.btn} style={style} onClick={onClick}>{title}</button>
    </>
  )
}

export default ButtonCmp
