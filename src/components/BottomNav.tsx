
import { NavLink } from 'react-router-dom';
import { House, CalendarDays, Ticket, UserRound } from 'lucide-react';

const navigation = [
  { path: '/', label: 'Главная', icon: House },
  { path: '/schedule', label: 'Расписание', icon: CalendarDays },
  { path: '/tickets', label: 'Мои билеты', icon: Ticket },
  { path: '/profile', label: 'Профиль', icon: UserRound },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {navigation.map(({ path, label, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          end={path === '/'}
          className={({ isActive }) =>
            `nav-item ${isActive ? 'active' : ''}`
          }
        >
          <Icon size={23} strokeWidth={1.8} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
