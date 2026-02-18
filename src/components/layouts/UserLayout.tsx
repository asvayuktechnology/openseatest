"use client";
import React, { ReactNode } from "react";
import HomeHeader from "../header/HomeHeader";
import HomeFooter from "../footer/HomeFooter";
// import Header from "../Header";
// import Footer from "../Footer";

interface UserLayoutProps {
  children: ReactNode;
}

export default function UserLayout({ children }: UserLayoutProps) {
  return (
    <>
      <HomeHeader />
      <main>{children}</main> 
      <HomeFooter />
    </>
  );
}
