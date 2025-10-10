"use client";
import Link from "next/link";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

export default function Header() {
  const count = Object.values(
    useSelector((s: RootState) => s.cart.items)
  ).reduce((a, i) => a + i.qty, 0);
  return (
    <header className="header">
      <Link href="/">React Shop</Link>
      <nav>
        <Link href="/products">Продукти</Link>
        <Link href="/cart">Кошница ({count})</Link>
      </nav>
    </header>
  );
}
