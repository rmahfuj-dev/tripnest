import React from "react";
import Container from "./Container";

const Navbar = () => {
  const links = [
    {
      name: "Home",
      route: "/",
    },
    {
      name: "About",
      route: "/about",
    },
    {
      name: "Pricing",
      route: "/pricing",
    },
    {
      name: "Contact",
      route: "/contact",
    },
    {
      name: "Blog",
      route: "/blog",
    },
  ];
  return (
    <nav>
      <Container></Container>
    </nav>
  );
};

export default Navbar;
