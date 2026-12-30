"use client";

import { Input, Table, Tag } from "antd";
import type { TableColumnsType } from "antd";
import { FC, Fragment, useEffect, useMemo, useState } from "react";

import { ItemIcon, PageTitle } from "@/components";
import { CookingData, CookingEntry, ItemDataById } from "@/data";
import { Link, TableCommonProps, translateGameTerm, useI18n } from "@/utils";

const CookingPage: FC = () => {
  const { t, locale, getItemDisplayName, getFavoriteDisplayName } = useI18n();
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.title = `${t("cookingList")} - ${t("siteTitle")}`;
  }, [t]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CookingData;
    return CookingData.filter((row) => {
      const item = ItemDataById[row.itemHash];
      const utensil = ItemDataById[row.utensilHash];
      const text = [
        row.itemName,
        item ? getItemDisplayName(item) : "",
        row.utensilName,
        utensil ? getItemDisplayName(utensil) : "",
        row.taste,
        getFavoriteDisplayName(row.taste),
        row.boostMove,
        translateGameTerm(row.boostMove, locale),
      ]
        .join(" ")
        .toLowerCase();
      return text.includes(q);
    });
  }, [query, locale, getItemDisplayName, getFavoriteDisplayName]);

  const columns: TableColumnsType<CookingEntry> = [
    {
      title: t("name"),
      dataIndex: "itemName",
      width: 220,
      render: (_val, row) => {
        const item = ItemDataById[row.itemHash];
        if (!item) return row.itemName;
        return (
          <Link
            href={`/i/${item.hash}`}
            className="inline-flex items-center gap-2 font-medium"
          >
            <ItemIcon
              item={item}
              size={32}
            />
            <span>{getItemDisplayName(item)}</span>
          </Link>
        );
      },
    },
    {
      title: t("cookingUtensil"),
      dataIndex: "utensilName",
      width: 170,
      render: (_val, row) => {
        const utensil = ItemDataById[row.utensilHash];
        if (!utensil) return row.utensilName;
        return (
          <Link
            href={`/i/${utensil.hash}`}
            className="inline-flex items-center gap-1.5"
          >
            <ItemIcon
              item={utensil}
              size={24}
            />
            <span>{getItemDisplayName(utensil)}</span>
          </Link>
        );
      },
    },
    {
      title: t("cookingTaste"),
      dataIndex: "taste",
      width: 120,
      render: (taste: string) => (taste ? <Tag color="gold">{getFavoriteDisplayName(taste)}</Tag> : "—"),
    },
    {
      title: t("cookingEffect"),
      dataIndex: "boostMove",
      width: 180,
      render: (move: string, row) => (
        <div className="flex flex-wrap items-center gap-1">
          {move ? <Tag color="blue">{translateGameTerm(move, locale)}</Tag> : null}
          {row.boostLevel ? <Tag color="purple">{translateGameTerm(row.boostLevel, locale)}</Tag> : null}
          {row.boostCount ? <span className="text-xs text-gray-500">×{row.boostCount}</span> : null}
          {row.surfMinutes ? <span className="text-xs text-gray-500">{row.surfMinutes}m</span> : null}
        </div>
      ),
    },
    {
      title: "PP 회복",
      dataIndex: "restorePP",
      width: 100,
      sorter: (a, b) => a.restorePP - b.restorePP,
      render: (pp: number) => (pp ? `+${pp}` : "—"),
    },
    {
      title: "레시피 조합",
      dataIndex: "recipeCount",
      width: 110,
      render: (count: number) => `${count}종`,
    },
  ];

  return (
    <Fragment key="cooking">
      <section>
        <PageTitle titleKey="cookingList" />
        <p className="text-sm text-gray-600">{t("cookingPageDesc")}</p>
        <div className="mb-4 max-w-md">
          <Input.Search
            placeholder={t("searchPlaceholder")}
            allowClear
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Table<CookingEntry>
          {...TableCommonProps}
          rowKey={(r) => r.itemId}
          columns={columns}
          dataSource={filtered}
          pagination={{ pageSize: 50, showSizeChanger: true }}
        />
      </section>
    </Fragment>
  );
};

export default CookingPage;
