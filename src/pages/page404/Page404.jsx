import GoHome from '@/components/goHome/GoHome';
import styles from './Page404.module.css'

function Page404() {
  return (
    <div className={styles.main_block}>
      <div className={styles.btn_block}>
        <GoHome />
      </div>
    </div>
  );
}

export default Page404;