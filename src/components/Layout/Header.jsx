export default function Header({ title }) {
  return (
    <div className="h-14 bg-black text-gold flex items-center justify-between px-6 border-b border-gold/30 shadow">
      <h1 className="text-lg font-semibold">{title}</h1>
      <div className="flex items-center gap-4">
        <span className="text-sm text-gold-light">Admin</span>
        <img
          src="https://ui-avatars.com/api/?name=Admin&background=D4AF37&color=000"
          alt="user avatar"
          className="w-8 h-8 rounded-full border border-gold"
        />
      </div>
    </div>
  );
}
