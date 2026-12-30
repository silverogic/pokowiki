"use client";

import { Input, Table, Tag } from "antd";
import type { TableColumnsType } from "antd";
import { FC, Fragment, useEffect, useMemo, useState } from "react";

import { ItemIcon, PageTitle } from "@/components";
import { ItemDataById, ShopData } from "@/data";
import { Link, TableCommonProps, useI18n } from "@/utils";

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
  const { t, getItemDisplayName, getLocationDisplayName } = useI18n();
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
        r.region,
        getLocationDisplayName(r.region),
        r.condition,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [rows, query, getItemDisplayName, getLocationDisplayName]);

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
      title: "지역 / 상점",
      dataIndex: "region",
      width: 180,
      render: (region: string, row) => (
        <div className="flex flex-col text-xs">
          <span className="font-medium">{getLocationDisplayName(region) || region}</span>
          <span className="text-gray-500">
            {row.shop} {row.isRandom ? <Tag color="orange">랜덤</Tag> : <Tag color="green">고정</Tag>}
          </span>
        </div>
      ),
    },
    {
      title: "가격",
      dataIndex: "price",
      width: 100,
      sorter: (a, b) => a.price - b.price,
      render: (price: number) => `${price.toLocaleString()}`,
    },
    {
      title: "수량 / 구매 제한",
      dataIndex: "quantity",
      width: 130,
      render: (qty: number, row) => `${qty}개${row.limit ? ` (제한 ${row.limit})` : ""}`,
    },
    {
      title: "해금 조건",
      dataIndex: "condition",
      width: 240,
      render: (cond: string) => <span className="text-xs text-gray-600">{cond || "—"}</span>,
    },
  ];

  return (
    <Fragment key="shop-list">
      <section>
        <PageTitle titleKey="shopList" />
        <p className="mb-4 text-sm text-gray-600">
          지역별 상점 판매 아이템, 가격, 구매 제한 및 해금 조건 목록입니다. (총 {rows.length.toLocaleString()}건)
        </p>
        <div className="mb-4 max-w-md">
          <Input.Search
            placeholder="아이템, 지역, 상점, 조건 검색..."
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
