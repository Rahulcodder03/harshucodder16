export default function Badge() {
  return (
    <div className="hidden md:flex absolute right-28 top-1/2 -translate-y-1/2 items-center gap-3">
      <div className="w-14 h-14 rounded-full bg-orange-600 flex items-center justify-center text-white">
        ✦
      </div>
      <div className="text-white text-sm leading-tight">
        Latest<br/>Works
      </div>
    </div>
  );
}