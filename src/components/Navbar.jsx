import logo from "../assets/logo.png";
import profile from "../assets/profile.png";

export default function Navbar() {
  return (
    <div className="fixed top-5 left-0 w-full flex justify-center z-50">
      <nav
        className="flex items-center justify-between px-6 py-2 bg-[#f3f4f6] border border-gray-200 shadow-sm"
        style={{
          borderRadius: "999px",
          width: "fit-content",
          minWidth: "650px",
        }}
      >
        {/* Logo */}
        <img
          src={logo}
          alt="lemici logo"
          className="h-8 w-auto object-contain"
        />

        {/* Navigation */}
        <div className="flex items-center gap-8 mx-10">
          <a className="text-[15px] font-medium text-gray-600 hover:text-black">
            Offering
          </a>
          <a className="text-[15px] font-medium text-gray-600 hover:text-black">
            Pricing
          </a>
          <a className="text-[15px] font-medium text-gray-600 hover:text-black flex items-center gap-1">
            What we do
            <span className="text-xs">↓</span>
          </a>
          <a className="text-[15px] font-medium text-gray-600 hover:text-black">
            Connect
          </a>
          <a className="text-[15px] font-medium text-gray-600 hover:text-black">
            Resources
          </a>
        </div>

        {/* Profile */}
        <img
          src={profile}
          alt="profile"
          className="w-8 h-8 rounded-full object-cover"
        />
      </nav>
    </div>
  );
}