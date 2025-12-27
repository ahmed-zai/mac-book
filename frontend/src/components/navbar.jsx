import { FaApple, FaSearch, FaShoppingBag } from "react-icons/fa";

const Navbar = () => (
  <header>
    <nav className="flex items-center  px-6 h-14 text-white">

      {/* Left: Apple Logo */}
      <div className="flex items-center">
        <FaApple className="text-lg cursor-pointer" />
      </div>

      {/* Center: Menu */}
      <ul className="flex flex-1 justify-center gap-6">
        {[
          "Store",
          "Mac",
          "iPhone",
          "Vision",
          "Watch",
          "AirPods",
        ].map((label) => (
          <li key={label}>
            <a
              href={`/${label.toLowerCase()}`}
              className="text-sm hover:text-gray-300 transition"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      {/* Right: Icons */}
      <div className="flex items-center gap-6">
        <button aria-label="Search">
          <FaSearch className="text-sm hover:text-gray-300 transition" />
        </button>
        <button aria-label="Cart">
          <FaShoppingBag className="text-sm hover:text-gray-300 transition" />
        </button>
      </div>

    </nav>
  </header>
);

export default Navbar;


