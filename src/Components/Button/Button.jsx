import React from "react"
import styles from "./Button.module.css"

function Button({ label }) {
    return (
      <div>
        <button className={styles.feedbackButton}>{label}</button>
      </div>  
    )
}

export default Button;