"use client";

import cn from "classnames";
import { usePathname } from "next/navigation";
import { FC } from "react";

import { NAVIGATION_ITEMS } from "@/data";
import { Icon, Link, useI18n } from "@/utils";

import { isNavActive } from "./TopNavigation";

interface INavigationProps {
  onClick?: () => void;
}

export const Navigation: FC<INavigationProps> = ({ onClick }) => {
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

  return (
    <div className="nav-content">
      {NAVIGATION_ITEMS.map((item) => (
        <Link
          key={item.path}
          href={item.path}
          onClick={onClick}
          className={cn("nav-item", isNavActive(pathname, item.path) ? "nav-item-active" : "")}
        >
          <span className="nav-item-icon">
            <Icon name={item.icon} />
          </span>
          <span className="nav-item-label">{getNavLabel(item.path, item.label)}</span>
        </Link>
      ))}
    </div>
  );
};
