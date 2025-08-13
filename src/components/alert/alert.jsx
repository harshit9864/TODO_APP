import styles from './alert.module.css'

export function Alert({children,onclear}){
  return <div className={styles.Alert}>
    {children}
    <span onClick={onclear}>x</span>
  </div>
}