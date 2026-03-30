type HeaderProps = {
  title: string;
};

export default function Header({ title }: HeaderProps) {
  return (
    <div className="header">
      <h1>{title}</h1>
      <input type="text" className="searchInput" placeholder="Buscar ..." aria-label="Buscar" />
    </div>
  );
}

