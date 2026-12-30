"use client";

import { Card, Tag } from "antd";
import { FC, Fragment, useEffect } from "react";

import { HabitatLink, ItemIcon, PageTitle, PokemonIconWithName } from "@/components";
import { DreamIslandData, ItemDataById, PokemonDataByName } from "@/data";
import { Link, useI18n } from "@/utils";

const DreamIslandsPage: FC = () => {
  const { t, locale, getItemDisplayName } = useI18n();

  useEffect(() => {
    document.title = `${t("dreamIslandList")} - ${t("siteTitle")}`;
  }, [t]);

  return (
    <Fragment key="dream-islands">
      <section>
        <PageTitle titleKey="dreamIslandList" />
        <p className="mb-4 text-sm text-gray-600">
          Pokopia 3.0.0 및 DLC 2에 등장하는 꿈의 섬 목록과 출현 전설 포켓몬·핵심 아이템·서식지 정보입니다.
        </p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {DreamIslandData.map((island) => (
            <Card
              key={island.id}
              title={
                <div className="flex items-center justify-between gap-2">
                  <span>{locale === "ko" ? island.korean : island.name}</span>
                  <Tag color="blue">#{island.id}</Tag>
                </div>
              }
            >
              {island.specialPokemon.length > 0 && (
                <div className="mb-3">
                  <div className="mb-1.5 text-xs font-semibold text-gray-500">특별 / 전설 포켓몬</div>
                  <div className="flex flex-wrap gap-3">
                    {island.specialPokemon.map((pName) => {
                      const pk = PokemonDataByName[pName];
                      return pk ? (
                        <PokemonIconWithName
                          key={pName}
                          pokemon={pk}
                          link
                        />
                      ) : (
                        <Tag key={pName}>{pName}</Tag>
                      );
                    })}
                  </div>
                </div>
              )}

              {island.keyItems.length > 0 && (
                <div className="mb-3">
                  <div className="mb-1.5 text-xs font-semibold text-gray-500">대표 아이템</div>
                  <div className="flex flex-wrap gap-2">
                    {island.keyItems.map((ki) => {
                      const item = ItemDataById[ki.hash];
                      return item ? (
                        <Link
                          key={ki.id}
                          href={`/i/${item.hash}`}
                          className="inline-flex items-center gap-1.5 rounded border border-gray-200 bg-gray-50 px-2 py-1 text-xs hover:border-blue-400"
                        >
                          <ItemIcon
                            item={item}
                            size={20}
                          />
                          <span>{getItemDisplayName(item)}</span>
                        </Link>
                      ) : (
                        <Tag key={ki.id}>{ki.name}</Tag>
                      );
                    })}
                  </div>
                </div>
              )}

              {island.habitatIds.length > 0 && (
                <div>
                  <div className="mb-1.5 text-xs font-semibold text-gray-500">
                    등장 서식지 ({island.habitatIds.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {island.habitatIds.slice(0, 12).map((hid) => (
                      <span
                        key={hid}
                        className="rounded border border-gray-200 bg-white px-2 py-0.5 text-xs"
                      >
                        <HabitatLink id={hid} />
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      </section>
    </Fragment>
  );
};

export default DreamIslandsPage;
