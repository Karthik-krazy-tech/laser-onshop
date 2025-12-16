"use client";

import { useState } from "react";
import LoginModal from "@/components/Auth/LoginModal";
import styles from "./Header.module.css";
import Image from "next/image";
import { FiUser, FiShoppingCart } from "react-icons/fi";
import Link from "next/link";

export default function Header() {
  const [search, setSearch] = useState("");
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <>
      <header className={styles.headerContainer}>

        {/* LEFT MENU */}
        <nav className={styles.menuLeft}>
          <Link href="/corporate-gifts">Corporate Gifts</Link>
          <Link href="/blog">Personal Gifts</Link>
          <Link href="/contact">CO₂ Laser Job Works</Link>
        </nav>

        {/* LOGO */}
        <div className={styles.logoBox}>
          <Image
            src="/laseron.png"
            alt="LaserOn Logo"
            width={70}
            height={50}
            priority
          />
        </div>

        {/* RIGHT SIDE */}
        <div className={styles.rightSection}>
          <input
            className={styles.searchInput}
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* ACCOUNT → OPEN LOGIN MODAL */}
          <button onClick={() => setLoginOpen(true)}>
          <FiUser />
          <span>Account</span>
        </button>

          {/* CART */}
          <Link href="/cart" className={styles.iconButton}>
            <FiShoppingCart />
            <span>Cart</span>
          </Link>
        </div>
      </header>

      {/* LOGIN MODAL */}
      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
      />
    </>
  );
}
