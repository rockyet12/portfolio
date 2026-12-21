"use client";

import { useRef, type KeyboardEvent } from "react";

type Options<T extends string> = {
  ids: readonly T[];
  activeId: T;
  onChange: (id: T) => void;
  idPrefix: string;
  // true: un único tabpanel dinámico compartido por todos los tabs.
  // false: un tabpanel por tab (los inactivos quedan con hidden).
  singlePanel?: boolean;
};

export function useRovingTabs<T extends string>({
  ids,
  activeId,
  onChange,
  idPrefix,
  singlePanel = true,
}: Options<T>) {
  const refs = useRef<Partial<Record<T, HTMLButtonElement | null>>>({});
  const tabId = (id: T) => `${idPrefix}-tab-${id}`;
  const panelId = (id: T) =>
    singlePanel ? `${idPrefix}-panel` : `${idPrefix}-panel-${id}`;

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, id: T) => {
    const index = ids.indexOf(id);
    if (index < 0) return;

    let nextIndex: number | null = null;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (index + 1) % ids.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (index - 1 + ids.length) % ids.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = ids.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextId = ids[nextIndex];
    onChange(nextId);
    refs.current[nextId]?.focus();
  };

  const getTabProps = (id: T) => ({
    ref: (element: HTMLButtonElement | null) => {
      refs.current[id] = element;
    },
    id: tabId(id),
    role: "tab" as const,
    "aria-selected": id === activeId,
    "aria-controls": panelId(id),
    tabIndex: id === activeId ? 0 : -1,
    onClick: () => onChange(id),
    onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => onKeyDown(event, id),
  });

  const getPanelProps = (id: T = activeId) => ({
    id: panelId(id),
    role: "tabpanel" as const,
    "aria-labelledby": tabId(id),
    tabIndex: 0,
    ...(singlePanel ? {} : { hidden: id !== activeId }),
  });

  return { getTabProps, getPanelProps, tabId, panelIdFor: panelId };
}
