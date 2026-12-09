
import { UserRound } from 'lucide-react';

export default function ProfilePage() {
  return (
    <main className="inner-page">
      <h1>Профиль</h1>

      <div className="empty-state">
        <UserRound size={48} strokeWidth={1.3} />
        <h2>Личный кабинет</h2>
        <p>Ваши данные и история путешествий</p>
      </div>
    </main>
  );
}
