"use client";

import { Table, Tag } from "antd";
import type { TableColumnsType } from "antd";
import { FC, Fragment, useEffect } from "react";

import { HabitatLink, PageTitle, PokemonIconWithName } from "@/components";
import { DittoMoveData, DittoMoveEntry, PokemonDataByName } from "@/data";
import { TableCommonProps, useI18n } from "@/utils";

const DittoMovesPage: FC = () => {
  const { t, locale } = useI18n();

  useEffect(() => {
    document.title = `${t("dittoMoves")} - ${t("siteTitle")}`;
  }, [t]);

  const columns: TableColumnsType<DittoMoveEntry> = [
    {
      title: t("name"),
      dataIndex: "name",
      width: 160,
      render: (_val, row) => (
        <div className="flex flex-col">
          <span className="font-semibold">{locale === "en" ? row.english : locale === "ja" ? row.japanese : row.name}</span>
          <span className="text-xs text-gray-500">
            {row.english} / {row.japanese}
          </span>
        </div>
      ),
    },
    {
      title: "분류",
      dataIndex: "category",
      width: 100,
      render: (cat: string) => <Tag color="geekblue">{cat}</Tag>,
    },
    {
      title: "전수 포켓몬",
      dataIndex: "tutor",
      width: 110,
      render: (tutor: string) => {
        const pk = PokemonDataByName[tutor];
        return pk ? (
          <PokemonIconWithName
            pokemon={pk}
            size={44}
            link
          />
        ) : (
          tutor || "—"
        );
      },
    },
    {
      title: "습득 조건",
      dataIndex: "unlockCondition",
      width: 240,
      render: (cond: string, row) => (
        <div className="space-y-1 text-xs">
          <div>{cond}</div>
          {row.habitatId ? (
            <div>
              <HabitatLink id={row.habitatId} />
            </div>
          ) : null}
        </div>
      ),
    },
    {
      title: "용도",
      dataIndex: "usage",
      width: 240,
      render: (usage: string) => <span className="text-xs">{usage}</span>,
    },
    {
      title: "요리 강화 효과",
      dataIndex: "boostEffect",
      width: 240,
      render: (eff: string) => <span className="text-xs text-indigo-700">{eff || "—"}</span>,
    },
  ];

  return (
    <Fragment key="ditto-moves">
      <section>
        <PageTitle titleKey="dittoMoves" />
        <p className="mb-4 text-sm text-gray-600">
          메타몽이 게임 진행 중 배울 수 있는 기술과 전수 포켓몬, 습득 조건, 요리 강화 효과 목록입니다.
        </p>
        <Table<DittoMoveEntry>
          {...TableCommonProps}
          rowKey={(r) => r.anchor}
          columns={columns}
          dataSource={DittoMoveData}
          pagination={false}
        />
      </section>
    </Fragment>
  );
};

export default DittoMovesPage;
