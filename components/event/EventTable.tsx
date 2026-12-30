"use client";

import { Table, TableColumnsType } from "antd";
import Image from "next/image";

import { PokemonDataByName } from "@/data";
import { Event } from "@/types";
import { Link, TableCommonProps, TableTitle, translateGameTerm, useI18n } from "@/utils";

import { PokemonIconWithName } from "../pokemon";

const formatEventDate = (dateStr: string, locale: string) => {
  const [year, month, day] = dateStr.split("-").map((x) => parseInt(x, 10));
  if (locale === "ko") return `${year}년 ${month}월 ${day}일`;
  if (locale === "ja") return `${year}年${month}月${day}日`;
  if (locale === "zh") return `${year}年${month}月${day}日`;
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
};

const EventDatesCell = ({ dates }: { dates: Event["dates"] }) => {
  const { locale } = useI18n();
  if (!dates.length) return <span className="text-xs text-gray-400">TBA</span>;
  return (
    <div className="flex flex-wrap gap-4 text-center">
      {dates.map(([start, end], i) => (
        <div key={i}>
          {formatEventDate(start, locale)} ~ {formatEventDate(end, locale)}
        </div>
      ))}
    </div>
  );
};

const EventTitleCell = ({ row }: { row: Event }) => {
  const { locale } = useI18n();
  const displayName = locale === "ko" && row.korean ? row.korean : row.name;
  return (
    <div className="flex flex-col gap-1">
      {row.newsUrl ? (
        <Link
          href={row.newsUrl}
          target="_blank"
        >
          {displayName}
        </Link>
      ) : (
        <span>{displayName}</span>
      )}
      {row.collectible && (
        <span className="text-xs text-gray-500">
          {translateGameTerm(row.collectible, locale)}
          {row.exchangeCount ? ` · ${row.exchangeCount}` : ""}
        </span>
      )}
    </div>
  );
};

export const EventTableColumns: TableColumnsType<Event> = [
  {
    title: <TableTitle k="name" />,
    dataIndex: "name",
    fixed: "left",
    width: 180,
    render: (_name: string, row) => <EventTitleCell row={row} />,
  },
  {
    title: <TableTitle k="image" />,
    dataIndex: "imageUrl",
    fixed: "left",
    width: 180,
    render: (imageUrl: string, row) =>
      imageUrl ? (
        <Image
          src={imageUrl}
          alt={row.korean || row.name}
          width={160}
          height={90}
        />
      ) : null,
  },
  {
    title: <TableTitle k="eventDates" />,
    dataIndex: "dates",
    width: 220,
    render: (dates: Event["dates"]) => <EventDatesCell dates={dates} />,
  },
  {
    title: <TableTitle k="pokemon" />,
    dataIndex: "pokemon",
    width: 280,
    render: (pokemon: Event["pokemon"]) => (
      <div className="flex flex-wrap gap-4 text-center">
        {pokemon.map((p) => {
          const pk = PokemonDataByName[p];
          return pk ? (
            <PokemonIconWithName
              key={p}
              pokemon={pk}
              link
            />
          ) : (
            <div
              key={p}
              className="flex w-[72px] flex-col items-center text-center text-xs text-gray-500"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-400">?</div>
              <div className="mt-1 max-w-full truncate">{p}</div>
            </div>
          );
        })}
      </div>
    ),
  },
];

interface IEventTableProps {
  data?: Event[];
}

export const EventTable = ({ data }: IEventTableProps) => (
  <Table<Event>
    {...TableCommonProps}
    rowKey={(row) => row.id}
    columns={EventTableColumns}
    dataSource={data}
    pagination={false}
  />
);
