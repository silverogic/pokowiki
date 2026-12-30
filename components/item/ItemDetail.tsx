"use client";

import { Descriptions, DescriptionsProps, Tag } from "antd";
import { FC } from "react";

import { HabitatData, ItemData, ItemDataByName, ItemDataBySlug, ShopData } from "@/data";
import { Item } from "@/types";
import { DescriptionsCommonProps2, Link, SupportedLocale, TranslationKey, translateGameTerm, translateShopCondition, useI18n } from "@/utils";

import { ItemIcon } from "./ItemIcon";
import { ItemLink } from "./ItemLink";
import { HabitatTable } from "../habitat/HabitatTable";
import { ItemCollectButton } from "../user";

const getDescriptions = (
  item: Item,
  t: (k: TranslationKey) => string,
  getItemCategoryDisplayName: (cat: string) => string,
  getFavoriteDisplayName: (fav?: string | null) => string,
  getLocationDisplayName: (loc?: string | null) => string,
  locale: SupportedLocale,
): DescriptionsProps["items"] => [
  {
    key: "category",
    label: t("category"),
    children: getItemCategoryDisplayName(item.category) || "—",
  },
  {
    key: "tag",
    label: t("tag"),
    children: translateGameTerm(item.tag || item.label, locale) || "—",
  },
  {
    key: "value",
    label: t("tradeValue"),
    children: item.value ? (
      <>
        <div>
          {t("regular")}：{item.value}
        </div>
        <div>
          {t("favoriteValue")}：{Math.floor(item.value * 1.5)}
        </div>
      </>
    ) : (
      "—"
    ),
  },
  ...(item.hardness
    ? [
        {
          key: "hardness",
          label: t("itemHardness"),
          children: (
            <div className="flex flex-wrap gap-1.5 py-0.5 text-xs">
              <Tag color="blue">
                {t("durability")}: {item.hardness.durability}
              </Tag>
              {item.hardness.rockSmash ? (
                <Tag color="orange">
                  {t("rockSmash")}: {translateGameTerm(item.hardness.rockSmash, locale)}
                </Tag>
              ) : null}
              {item.hardness.cut ? (
                <Tag color="green">
                  {t("cutMove")}: {translateGameTerm(item.hardness.cut, locale)}
                </Tag>
              ) : null}
            </div>
          ),
        },
      ]
    : []),
  ...(item.contentSource && item.contentSource !== "base"
    ? [
        {
          key: "contentSource",
          label: t("contentSource"),
          children:
            item.contentSource === "expansion-pass"
              ? t("dlcBasin")
              : item.contentSource === "event"
                ? t("eventSource")
                : t("freeUpdate"),
        },
      ]
    : []),
  ...(locale === "ko" && item.koreanObtain
    ? [
        {
          key: "obtainMethod",
          label: t("obtainMethod"),
          children: item.koreanObtain,
          span: 2,
        },
      ]
    : item.obtains && item.obtains.length > 0
      ? [
          {
            key: "obtainMethod",
            label: t("obtainMethod"),
            children: (
              <div className="flex flex-wrap gap-1.5 py-0.5">
                {item.obtains.map((o, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center rounded border border-gray-200 bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700"
                  >
                    {o}
                  </span>
                ))}
              </div>
            ),
            span: 2,
          },
        ]
      : []),
  ...(item.locations && item.locations.length > 0
    ? [
        {
          key: "locations",
          label: t("locations"),
          children: (
            <div className="flex flex-col gap-1">
              {item.locations.map((loc, i) => (
                <div key={i}>{getLocationDisplayName(loc)}</div>
              ))}
            </div>
          ),
          span: 2,
        },
      ]
    : []),
  ...(item.favorites && item.favorites.length > 0
    ? [
        {
          key: "favorites",
          label: t("favorites"),
          children: (
            <div className="flex flex-wrap gap-1.5 py-0.5">
              {item.favorites.map((f, i) => (
                <span
                  key={i}
                  className="inline-flex items-center rounded border border-gray-200 bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700"
                >
                  {getFavoriteDisplayName(f)}
                </span>
              ))}
            </div>
          ),
        },
      ]
    : []),
];

interface IProps {
  item: Item;
}

export const ItemDetail: FC<IProps> = ({ item }) => {
  const {
    t,
    getItemDisplayName,
    getItemDescription,
    getItemCategoryDisplayName,
    getFavoriteDisplayName,
    getLocationDisplayName,
    locale,
  } = useI18n();
  const displayName = getItemDisplayName(item);
  const description = getItemDescription(item);

  const availableHabitats = HabitatData.filter((h) => h.detail.some((d) => d.name === item.name));

  const canCraft = ItemData.filter((i) =>
    i.craftingRecipe?.some((m) => m.slug === item.slug || m.name.toLowerCase() === item.english?.toLowerCase()),
  );

  const shopListings = ShopData.flatMap((entry) =>
    entry.items
      .filter((s) => (item.upstreamId ? s.itemId === item.upstreamId : s.itemName === item.name))
      .map((s) => ({
        shop: entry.shop,
        region: entry.region,
        condition: entry.condition,
        isRandom: entry.isRandom,
        price: s.price,
        quantity: s.quantity,
        limit: s.limit,
      })),
  );

  return (
    <>
      <section>
        <p>
          <strong>{displayName}</strong> {t("itemIntro")}
          {description ? ` ${description}` : null}
        </p>
      </section>

      <section>
        <div className="flex items-center justify-center gap-3">
          <h2 className="my-0">{t("basicInfo")}</h2>
          <ItemCollectButton itemId={item.id || item.name} />
        </div>
        <Descriptions
          {...DescriptionsCommonProps2}
          items={getDescriptions(
            item,
            t,
            getItemCategoryDisplayName,
            getFavoriteDisplayName,
            getLocationDisplayName,
            locale,
          )}
        />
      </section>

      {item.craftingRecipe && item.craftingRecipe.length > 0 ? (
        <section>
          <h2>{item.category === "food" ? t("cookingRecipe") : t("craftingRecipe")}</h2>
          {item.category === "food" && (item.cookingUtensil || item.cookingTaste || item.cookingEffect) ? (
            <div className="mb-3 flex flex-wrap items-center gap-3 text-sm">
              {item.cookingUtensil
                ? (() => {
                    const utensilItem = ItemDataBySlug[item.cookingUtensil] || ItemDataByName[item.cookingUtensil];
                    return utensilItem ? (
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-gray-500">{t("cookingUtensil")}:</span>
                        <ItemLink name={utensilItem.name} />
                      </div>
                    ) : null;
                  })()
                : null}
              {item.cookingTaste ? (
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-gray-500">{t("cookingTaste")}:</span>
                  <span className="rounded border border-amber-200 bg-amber-50 px-2 py-0.5 font-medium text-amber-700">
                    {item.cookingTaste}
                  </span>
                </div>
              ) : null}
              {item.cookingEffect ? (
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-gray-500">{t("cookingEffect")}:</span>
                  <span className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 font-medium text-blue-700">
                    {item.cookingEffect}
                  </span>
                </div>
              ) : null}
            </div>
          ) : null}
          <div className="flex flex-wrap gap-3 py-2">
            {item.craftingRecipe.map((mat, i) => {
              const matItem = ItemDataBySlug[mat.slug] || ItemDataByName[mat.name];
              let matDisplayName = mat.name;
              if (locale === "ko" && mat.nameKo) matDisplayName = mat.nameKo;
              else if (locale === "zh" && mat.nameZh) matDisplayName = mat.nameZh;
              else if (locale === "ja" && mat.nameJa) matDisplayName = mat.nameJa;

              return (
                <div
                  key={i}
                  className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white p-2"
                >
                  {matItem ? (
                    <ItemLink
                      name={matItem.name}
                      count={mat.quantity}
                    />
                  ) : (
                    <span className="text-sm font-medium text-gray-700">
                      {matDisplayName} × {mat.quantity}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          {item.recipeLocation ? (
            <div className="mt-2 text-sm text-gray-500">
              {t("recipeLocation")}: {item.recipeLocation}
            </div>
          ) : null}
        </section>
      ) : null}

      {canCraft.length > 0 && (
        <section>
          <h2>{item.category === "food" ? t("canCook") : t("canCraft")}</h2>
          <div className="flex flex-wrap gap-3 py-2">
            {canCraft.slice(0, 30).map((crafted) => (
              <Link
                key={crafted.slug}
                href={`/i/${crafted.hash}`}
                className="hover:border-primary flex items-center gap-2 rounded-lg border border-gray-200 bg-white p-2 transition-colors"
              >
                <ItemIcon
                  item={crafted}
                  size={32}
                />
                <span className="text-sm font-medium">{getItemDisplayName(crafted)}</span>
              </Link>
            ))}
            {canCraft.length > 30 ? (
              <span className="self-center text-xs text-gray-400">
                {t("andMore").replace("{0}", String(canCraft.length))}
              </span>
            ) : null}
          </div>
        </section>
      )}

      {shopListings.length > 0 && (
        <section>
          <h2>{t("shopAvailability")}</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {shopListings.slice(0, 20).map((s, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-1 rounded-lg border border-gray-200 bg-white p-3 text-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-gray-800">
                    {getLocationDisplayName(s.region) || translateGameTerm(s.region, locale)} · {translateGameTerm(s.shop, locale)}
                  </span>
                  <Tag color={s.isRandom ? "orange" : "green"}>{s.price.toLocaleString()}</Tag>
                </div>
                {s.condition ? <div className="text-xs text-gray-500">{translateShopCondition(s.condition, locale)}</div> : null}
              </div>
            ))}
          </div>
        </section>
      )}

      {availableHabitats?.length ? (
        <section>
          <h2>{t("availableHabitats")}</h2>
          <HabitatTable data={availableHabitats} />
        </section>
      ) : null}
    </>
  );
};
