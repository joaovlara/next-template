"use client";

import React, { useState } from "react";
import Image from "next/image";
import { navigation } from "../../data/data";
import { FiMenu, FiX } from "react-icons/fi";

export const NavbarMobile = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar lg:hidden">
      <div className="container flex justify-between items-center">
        <Image src="/favicon.ico" alt="Logo" height={50} width={50} />

        <button
          onClick={toggleMenu}
          className="text-3xl text-brand-teal p-2 focus:outline-none"
          aria-label="Abrir Menu"
        >
          <FiMenu />
        </button>
      </div>

      {/* Overlay */}
      <div
        className={`drawer-overlay ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
        onClick={toggleMenu}
      />

      {/* Drawer Lateral */}
      <aside
        className={`drawer-panel ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          <div className="flex justify-end items-center mb-8 pb-4">
            <button
              onClick={toggleMenu}
              className="text-3xl text-brand-teal focus:outline-none"
              aria-label="Fechar Menu"
            >
              <FiX />
            </button>
          </div>

          <div className="flex flex-col gap-6">
            {navigation.map((item, index) => (
              <a
                key={index}
                href={item.href || "#"}
                className="item-nav uppercase"
                onClick={toggleMenu}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6">
          <a
            href="#contato"
            className="btn-cta-nav w-full uppercase"
            onClick={toggleMenu}
          >
            Fale Conosco
          </a>
        </div>
      </aside>
    </nav>
  );
};