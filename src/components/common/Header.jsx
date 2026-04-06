import React from "react";
import { menuData, memberData } from "../../data/headerData";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header id="header">
      <div className="header_inner">
        <div className="header_logo">
          <Link to="/">
            Dessert<em>site</em>
          </Link>
        </div>
        <div className="header_menu">
          <ul>
            {menuData.map((menu, index) => (
              <li key={index}>
                <Link to={menu.link}>{menu.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="header_member">
          {memberData.map((mem, index) => (
            <a href="/" key={index}>
              {mem}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
