import React from "react";
import { FaSearch, FaBars } from "react-icons/fa";
import "../styles/header.css";

// Place your wide header image as /assets/header-bg.jpg

const Header = () => {
  return (
    <header className="nav-header">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-logo">
  <img src="/assets/ticketbon.png" alt="TicketBondhuRail Logo" className="logo-img" />
</div>

        <ul className="nav-menu">
          <li><a href="#home">Home</a></li>
          <li><a href="#confirm-book">Confirm Book</a></li>
          <li><a href="#tatkal-book">Tatkal Book</a></li>
          <li><a href="#quota-book">Quota Book</a></li>
          <li><a href="#contact">Contact Now</a></li>
         
        </ul>
        
      </nav>
    
    </header>
  );
};

export default Header;


// import React from "react";
// import { FaSearch, FaBars } from "react-icons/fa";
// import "../styles/header.css";

// const Header = () => {
//   return (
//     <header className="nav-header">
//       {/* Navbar */}
//       <nav className="navbar">
        
//         {/* Left: Logo */}
//         <div className="nav-logo">
//           <img src="/assets/TicketBodhu.png" alt="TicketBondhuRail Logo" className="logo-img" />
//         </div>

//         {/* Right: Menu & Icons */}
//         <div className="nav-right">
//           <ul className="nav-menu">
//             <li><a href="#home">Home</a></li>
//             <li><a href="#confirm-book">Confirm Book</a></li>
//             <li><a href="#tatkal-book">Tatkal Book</a></li>
//             <li><a href="#quota-book">Quota Book</a></li>
//             <li><a href="#contact">Contact Now</a></li>
//           </ul>
//           <div className="nav-icons">
//             <FaSearch size={18} className="nav-icon" />
//             <FaBars size={22} className="nav-icon mobile-menu-icon" />
//           </div>
//         </div>

//       </nav>
//     </header>
//   );
// };

// export default Header;

