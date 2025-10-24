export default function Tile({ title, value, icon: Icon, onClick }) {
  return (
    <div
      onClick={onClick}
      className="
        bg-black border-2 border-gold/40 
        rounded-2xl p-6 flex flex-col justify-center items-center
        text-center shadow-lg cursor-pointer
        transition-all duration-300 ease-in-out 
        hover:scale-105 hover:border-gold hover:shadow-[0_0_20px_#D4AF37AA]
      "
    >
      {Icon && <Icon className="text-gold mb-3" size={36} />}
      <p className="text-gold text-xl font-semibold">{title}</p>
      {value && <p className="text-white text-3xl font-bold mt-1">{value}</p>}
    </div>
  );
}