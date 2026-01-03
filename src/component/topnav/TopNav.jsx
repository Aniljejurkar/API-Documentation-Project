import logo from "../../assets/logo.svg";

export default function TopNav() {
  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center">
        
        {/* Logo + Text */}
        <div className="flex items-center gap-3">
          <img src={logo} alt="Delhivery" className="h-8" />
          <span className="text-sm text-gray-700 font-medium">
            API Platform
          </span>
        </div>

      </div>
    </header>
  );
}
