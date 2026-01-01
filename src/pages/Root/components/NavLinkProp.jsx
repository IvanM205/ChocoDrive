import { NavLink } from "react-router";

function NavLinkProp(props) {
  const { children, to } = props;
  return (
    <>
      <NavLink
        to={to}
        className={({ isActive }) => 
          isActive ? "underline underline-offset-2" : ""
        }
      >
        {children}
      </NavLink>  
    </>
  );
}

export default NavLinkProp;