import React from "react";

const Header: React.FC = () => {
  return (
    <nav className="navbar bg-black navbar-dark fixed-top  ">
      <div className="container-fluid d-flex justify-content-center align-items-center" style={{ height: '60px' }}>
        <span className="navbar-brand mb-0 h1">MY WALLET</span>
      </div>
    </nav>
  );
};

export default Header;
