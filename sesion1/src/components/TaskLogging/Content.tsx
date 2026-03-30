import type { TaskItem } from './types';

type ContentProps = {
  items: TaskItem[];
};

export default function Content({ items }: ContentProps) {
  return (
    <div className="content">
      {items.map((item) => (
        <div key={item.id} className="item">
          <div className="avatar">
            {item.avatarSrc ? <img alt={item.userName} src={item.avatarSrc} /> : null}
          </div>
          <span className="time">{item.time}</span>
          <p>{item.action}</p>
        </div>
      ))}
    </div>
  );
}

