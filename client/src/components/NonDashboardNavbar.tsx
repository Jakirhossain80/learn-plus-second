"use client";

import { SignedIn, SignedOut, UserButton, useUser } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { Bell, BookOpen } from "lucide-react";
import Link from "next/link";
import React from "react";

const NonDashboardNavbar = () => {
  const { user } = useUser();
  const userRole = user?.publicMetadata?.userType as "student" | "teacher";

  return (
    <nav
      className={[
        "nondashboard-navbar",
        "sticky top-0 z-50 w-full backdrop-blur bg-background/80 supports-[backdrop-filter]:bg-background/60",
        "border-b border-border",
      ].join(" ")}
    >
      <div
        className={[
          "nondashboard-navbar__container",
          "mx-auto w-11/12 max-w-7xl",
          "min-h-[80px] py-5 md:py-6",
          "flex items-center justify-between",
        ].join(" ")}
      >
        {/* Left: Brand + Search */}
        <div
          className={[
            "nondashboard-navbar__search",
            "flex items-center gap-6 sm:gap-8",
          ].join(" ")}
        >
          <Link
            href="/"
            scroll={false}
            className={[
              "nondashboard-navbar__brand",
              "text-2xl sm:text-3xl font-extrabold tracking-tight",
              "text-foreground hover:text-primary-700 transition-colors",
              "flex items-center gap-3",
            ].join(" ")}
            aria-label="Go to homepage"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-primary-700" />
            EDROH
          </Link>

          {/* Search (desktop) */}
          <div className="relative group hidden sm:block">
            <Link
              href="/search"
              scroll={false}
              className={[
                "nondashboard-navbar__search-input",
                "relative inline-flex items-center gap-2",
                "pl-10 pr-5 py-3 rounded-xl",
                "bg-white/5 text-muted-foreground",
                "ring-1 ring-border",
                "hover:bg-white/10 hover:text-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                "transition-colors",
              ].join(" ")}
              aria-label="Search courses"
            >
              <span>Search Courses</span>
            </Link>
            <BookOpen
              size={20}
              className={[
                "nondashboard-navbar__search-icon",
                "absolute left-3 top-1/2 -translate-y-1/2",
                "text-muted-foreground group-hover:text-foreground transition-colors",
              ].join(" ")}
            />
          </div>

          {/* Search (mobile) */}
          <div className="relative group sm:hidden">
            <Link
              href="/search"
              scroll={false}
              className={[
                "nondashboard-navbar__search-input",
                "inline-flex items-center gap-2",
                "pl-10 pr-4 py-3 rounded-xl",
                "bg-white/5 text-muted-foreground",
                "ring-1 ring-border",
                "hover:bg-white/10 hover:text-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                "transition-colors text-sm",
              ].join(" ")}
              aria-label="Search"
            >
              <span>Search</span>
            </Link>
            <BookOpen
              size={20}
              className={[
                "nondashboard-navbar__search-icon",
                "absolute left-3 top-1/2 -translate-y-1/2",
                "text-muted-foreground group-hover:text-foreground transition-colors",
              ].join(" ")}
            />
          </div>
        </div>

        {/* Right: Notifications + Auth */}
        <div
          className={[
            "nondashboard-navbar__actions",
            // increased horizontal spacing between nav links/actions
            "flex items-center gap-6 sm:gap-8 md:gap-10 lg:gap-12",
          ].join(" ")}
        >
          {/* Notifications */}
          <button
            type="button"
            aria-label="Notifications"
            className={[
              "nondashboard-navbar__notification-button",
              "relative w-10 h-10 rounded-full",
              "bg-background/80 ring-1 ring-border",
              "hover:bg-white/5 hover:ring-white/20",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              "transition-all",
              "grid place-items-center",
            ].join(" ")}
          >
            <span
              className={[
                "nondashboard-navbar__notification-indicator",
                "absolute top-1.5 right-1.5 h-2 w-2 rounded-full",
                "bg-primary-700 ring-2 ring-background",
              ].join(" ")}
            />
            <Bell
              className={[
                "nondashboard-navbar__notification-icon",
                "text-muted-foreground",
              ].join(" ")}
              size={20}
              aria-hidden
            />
          </button>

          {/* Auth / User */}
          <SignedIn>
            <UserButton
              appearance={{
                baseTheme: dark,
                elements: {
                  userButtonOuterIdentifier: "text-customgreys-dirtyGrey",
                  userButtonBox:
                    "scale-95 sm:scale-100 hover:brightness-110 transition",
                },
              }}
              showName={true}
              userProfileMode="navigation"
              userProfileUrl={
                userRole === "teacher" ? "/teacher/profile" : "/user/profile"
              }
            />
          </SignedIn>

          <SignedOut>
            <Link
              href="/signin"
              scroll={false}
              className={[
                "nondashboard-navbar__auth-button--login",
                "px-4 py-2.5 text-sm rounded-md",
                "border border-border text-muted-foreground",
                "hover:text-foreground hover:bg-white/5",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                "transition-colors",
              ].join(" ")}
            >
              Log in
            </Link>
            <Link
              href="/signup"
              scroll={false}
              className={[
                "nondashboard-navbar__auth-button--signup",
                "px-4 py-2.5 text-sm rounded-md",
                "bg-primary-700 text-white hover:bg-primary-600",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                "transition-colors",
              ].join(" ")}
            >
              Sign up
            </Link>
          </SignedOut>
        </div>
      </div>
    </nav>
  );
};

export default NonDashboardNavbar;
