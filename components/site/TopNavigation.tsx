"use client";

import { DownOutlined } from "@ant-design/icons";
import { Dropdown } from "antd";
import type { MenuProps } from "antd";
import cn from "classnames";
import { usePathname } from "next/navigation";
import { FC } from "react";

import { NAVIGATION_ITEMS } from "@/data";
import { Icon, Link, useI18n } from "@/utils";

const GUIDE_PATHS = new Set(["/walkthrough", "/cooking", "/dream-islands", "/ditto-moves", "/shop-list"]);

interface ITopNavigationProps {
  className?: string;
  onClick?: () => void;
}

export const isNavActive = (pathname: string, path: string): boolean => {
  const clean = pathname === "" ? "/" : pathname;
  if (path === "/pokemon-list") {
    return (
      clean === "/" ||
      clean === "/pokowiki" ||
      clean === "/pokowiki/" ||
      clean.includes("/pokemon-list") ||
      clean.includes("/p/")
    );
  }
  if (path === "/") {
    return clean === "/" || clean === "/pokowiki" || clean === "/pokowiki/";
  }
  if (path === "/habitat-list") {
    return clean.includes("/habitat-list") || clean.includes("/h/");
  }
  if (path === "/item-list") {
    return clean.includes("/item-list") || clean.includes("/i/");
  }
  if (path === "/event-list") {
    return clean.includes("/event-list");
  }
  if (path === "/community") {
    return clean.includes("/community");
  }
  if (path === "/walkthrough") {
    return clean.includes("/walkthrough");
  }
  if (path === "/about") {
    return clean.includes("/about");
  }
  return decodeURIComponent(clean).includes(path);
};

export const TopNavigation: FC<ITopNavigationProps> = ({ className, onClick }) => {
  const pathname = usePathname();
  const { t } = useI18n();

  const getNavLabel = (path: string, fallback: string) => {
    switch (path) {
      case "/":
        return t("home");
      case "/pokemon-list":
        return t("pokemonList");
      case "/habitat-list":
        return t("habitatList");
      case "/item-list":
        return t("itemList");
      case "/cooking":
        return t("cookingList");
      case "/dream-islands":
        return t("dreamIslandList");
      case "/ditto-moves":
        return t("dittoMoves");
      case "/shop-list":
        return t("shopList");
      case "/event-list":
        return t("eventList");
      case "/community":
        return t("community");
      case "/walkthrough":
        return t("walkthrough");
      case "/about":
        return t("about");
      default:
        return fallback;
    }
  };

  const primaryItems = NAVIGATION_ITEMS.filter((item) => !GUIDE_PATHS.has(item.path));
  const guideItems = NAVIGATION_ITEMS.filter((item) => GUIDE_PATHS.has(item.path));
  const isGuideActive = guideItems.some((item) => isNavActive(pathname, item.path));

  const guideMenuItems: MenuProps["items"] = guideItems.map((item) => ({
    key: item.path,
    label: (
      <Link
        href={item.path}
        onClick={onClick}
        className={cn(
          "flex items-center gap-2 py-0.5 text-sm",
          isNavActive(pathname, item.path) ? "text-primary-dark font-bold" : "text-gray-700",
        )}
      >
        <span className="nav-item-icon text-base leading-none">
          <Icon name={item.icon} />
        </span>
        <span>{getNavLabel(item.path, item.label)}</span>
      </Link>
    ),
  }));

  return (
    <nav
      className={cn("top-navigation no-scrollbar flex h-11 items-center gap-1 overflow-x-auto py-1", className)}
      aria-label={t("siteNav")}
    >
      {primaryItems.slice(0, 3).map((item) => {
        const active = isNavActive(pathname, item.path);
        return (
          <Link
            key={item.path}
            href={item.path}
            onClick={onClick}
            className={cn(
              "top-nav-item flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors",
              active
                ? "top-nav-item-active bg-primary/20 text-primary-dark font-bold shadow-2xs"
                : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
            )}
            aria-current={active ? "page" : undefined}
          >
            <span className="nav-item-icon text-lg leading-none">
              <Icon name={item.icon} />
            </span>
            <span className="truncate">{getNavLabel(item.path, item.label)}</span>
          </Link>
        );
      })}

      <Dropdown
        menu={{ items: guideMenuItems }}
        trigger={["click", "hover"]}
        placement="bottomLeft"
      >
        <button
          type="button"
          className={cn(
            "top-nav-item flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors",
            isGuideActive
              ? "top-nav-item-active bg-primary/20 text-primary-dark font-bold shadow-2xs"
              : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
          )}
        >
          <span className="nav-item-icon text-lg leading-none">
            <Icon name="tutorial" />
          </span>
          <span className="truncate">{t("guideNavGroup")}</span>
          <DownOutlined className="text-[10px]" />
        </button>
      </Dropdown>

      {primaryItems.slice(3).map((item) => {
        const active = isNavActive(pathname, item.path);
        return (
          <Link
            key={item.path}
            href={item.path}
            onClick={onClick}
            className={cn(
              "top-nav-item flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors",
              active
                ? "top-nav-item-active bg-primary/20 text-primary-dark font-bold shadow-2xs"
                : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
            )}
            aria-current={active ? "page" : undefined}
          >
            <span className="nav-item-icon text-lg leading-none">
              <Icon name={item.icon} />
            </span>
            <span className="truncate">{getNavLabel(item.path, item.label)}</span>
          </Link>
        );
      })}
    </nav>
  );
};
