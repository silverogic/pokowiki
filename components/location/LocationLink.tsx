"use client";

import { FC } from "react";

import { LocationDataById } from "@/data";
import { Icon, useI18n } from "@/utils";

interface IProps {
  id: number;
}

export const LocationLink: FC<IProps> = ({ id }) => {
  const { getLocationDisplayName, t } = useI18n();
  const location = LocationDataById[id];
  return (
    <span className="icon-wrapper-inline">
      <Icon
        name={location?.icon}
        size={24}
      />
      {location ? <span>{getLocationDisplayName(location.name)}</span> : <span>{t("unknown")}</span>}
    </span>
  );
};
