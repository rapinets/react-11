import { routes } from '@/routes/routes';
import styles from './MainMenu.module.css'
import { NavLink } from 'react-router';

function MainMenu() {
  const rootRoute = routes[0]
  const children = rootRoute?.children || []
  return (
    <nav>
      <div className={styles.menu__body}>
        <ul className={styles.menu__list}>
          {
            children.map((child, i) => (
              child.handler ?
                <li key={i}>
                  <NavLink className={({ isActive }) => (isActive ? styles.menu__link_active : styles.menu__link)} to={child.path ?? ''}>{child.handler?.title}</NavLink>
                </li>
                : null
            ))
          }
        </ul>
      </div>
    </nav>
  );
}

export default MainMenu;