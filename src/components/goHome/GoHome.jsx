import { Link } from 'react-router';
import styles from './GoHome.module.css'

function GoHome() {
  return (
    <>
      <Link className={styles.gohome__link} to={'/'}>Home</Link>
    </>
  );
}

export default GoHome;