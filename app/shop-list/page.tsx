"use client";

import { Input, Table, Tag } from "antd";
import type { TableColumnsType } from "antd";
import { FC, Fragment, useEffect, useMemo, useState } from "react";

import { ItemIcon, PageTitle } from "@/components";
import { ItemDataById, ShopData } from "@/data";
import { Link, TableCommonProps, translateGameTerm, translateShopCondition, useI18n } from "@/utils";

interface FlatShopRow {
  key: string;
  shop: string;
  region: string;
  condition: string;
  isRandom: boolean;
  itemHash: string;
  itemName: string;
  quantity: number;
  price: number;
  limit: number;
}

const ShopListPage: FC = () => {
  const { t, locale, getItemDisplayName, getLocationDisplayName } = useI18n();
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.title = `${t("shopList")} - ${t("siteTitle")}`;
  }, [t]);

  const rows = useMemo<FlatShopRow[]>(() => {
    const out: FlatShopRow[] = [];
    ShopData.forEach((entry, sIdx) => {
      entry.items.forEach((it, iIdx) => {
        out.push({
          key: `${sIdx}-${iIdx}-${it.itemId}`,
          shop: entry.shop,
          region: entry.region,
          condition: entry.condition,
          isRandom: entry.isRandom,
          itemHash: it.itemHash,
          itemName: it.itemName,
          quantity: it.quantity,
          price: it.price,
          limit: it.limit,
        });
      });
    });
    return out;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) => {
      const item = ItemDataById[r.itemHash];
      return [
        r.itemName,
        item ? getItemDisplayName(item) : "",
        r.shop,
        translateGameTerm(r.shop, locale),
        r.region,
        getLocationDisplayName(r.region),
        r.condition,
        translateShopCondition(r.condition, locale),
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [rows, query, locale, getItemDisplayName, getLocationDisplayName]);

  const columns: TableColumnsType<FlatShopRow> = [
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
              size={28}
            />
            <span>{getItemDisplayName(item)}</span>
          </Link>
        );
      },
    },
    {
      title: t("locations"),
      dataIndex: "region",
      width: 190,
      render: (region: string, row) => (
        <div className="flex flex-col text-xs">
          <span className="font-medium">{getLocationDisplayName(region) || translateGameTerm(region, locale)}</span>
          <span className="text-gray-500">
            {translateGameTerm(row.shop, locale)}{" "}
            {row.isRandom ? <Tag color="orange">랜덤</Tag> : <Tag color="green">고정</Tag>}
          </span>
        </div>
      ),
    },
    {
      title: t("tradeValue"),
      dataIndex: "price",
      width: 100,
      sorter: (a, b) => a.price - b.price,
      render: (price: number) => `${price.toLocaleString()}`,
    },
    {
      title: "수량 / 제한",
      dataIndex: "quantity",
      width: 130,
      render: (qty: number, row) => `${qty}${row.limit ? ` (max ${row.limit})` : ""}`,
    },
    {
      title: t("claimCondition"),
      dataIndex: "condition",
      width: 260,
      render: (cond: string) => <span className="text-xs text-gray-600">{translateShopCondition(cond, locale)}</span>,
    },
  ];

  return (
    <Fragment key="shop-list">
      <section>
        <PageTitle titleKey="shopList" />
        <p className="mb-4 text-sm text-gray-600">
          {t("shopListPageDesc")} ({rows.length.toLocaleString()})
        </p>
        <div className="mb-4 max-w-md">
          <Input.Search
            placeholder={t("searchPlaceholder")}
            allowClear
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Table<FlatShopRow>
          {...TableCommonProps}
          rowKey="key"
          columns={columns}
          dataSource={filtered}
          pagination={{ pageSize: 100, pageSizeOptions: [100, 200, 500], showSizeChanger: true }}
        />
      </section>
    </Fragment>
  );
};

export default ShopListPage;
