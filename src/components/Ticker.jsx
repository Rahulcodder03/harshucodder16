export default function Ticker() {
  return (
    <div className="bg-white py-10 overflow-hidden border-y border-gray-200">

      <div className="ticker whitespace-nowrap flex gap-16 text-5xl font-semibold text-black">

        {/* Repeat text multiple times for infinite loop */}
        <span>Get amazing service from us</span>
        <span className="text-orange-500">GURUROBOS</span>

        <span>Get amazing service from us</span>
        <span className="text-orange-500">GURUROBOS</span>

        <span>Get amazing service from us</span>
        <span className="text-orange-500">GURUROBOS</span>

        <span>Get amazing service from us</span>
        <span className="text-orange-500">GURUROBOS</span>

      </div>
    </div>
  );
}