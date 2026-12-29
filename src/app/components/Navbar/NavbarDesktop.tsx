import React from "react";
import { navigation } from "../../data/data";
import Image from "next/image";

export const NavbarDesktop = () => {
  return (
    <nav className="navbar hidden lg:flex">
      <div className="container flex justify-between items-center">
        <Image src="/favicon.ico" alt="Logo" height={60} width={60} />

        <div className="flex gap-12">
          {navigation.map((item, index) => (
            <a key={index} href={item.href || "#"} className="item-nav">
              {item.name}
            </a>
          ))}
        </div>

        <a href="#contato" className="btn-cta-nav">
          Fale Conosco
        </a>
      </div>
    </nav>
  );
};