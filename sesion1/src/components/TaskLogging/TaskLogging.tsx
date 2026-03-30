import Content from './Content';
import Header from './Header';
import type { TaskItem } from './types';
import './taskLogging.css';

const ITEMS: TaskItem[] = [
  { id: '1', userName: 'Francisca', time: 'Hace una hora', action: 'Fui a comer con amigos', avatarSrc: '/assets/images/francisca.jpg' },
  { id: '2', userName: 'Paco', time: '10:00 am', action: 'Leí un artículo sobre tecnología', avatarSrc: '/assets/images/paco.jpg' },
  { id: '3', userName: 'Quica', time: '10:00 am', action: 'Escribí notas sobre un proyecto importante', avatarSrc: '/assets/images/quica.jpg' },
  { id: '4', userName: 'Curro', time: '2:21 pm', action: 'Preparé la presentación para la reunión de mañana', avatarSrc: '/assets/images/curro.jpg' },
];

export default function TaskLogging() {
  return (
    <div className="notificationsFrame">
      <div className="panel">
        <Header title="Registro de Tareas" />
        <Content items={ITEMS} />
      </div>
    </div>
  );
}
