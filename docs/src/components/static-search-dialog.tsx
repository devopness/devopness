"use client";

import { useMemo } from "react";
import { useStaticSearch } from "fumadocs-core/search/client";
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogFooter,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
} from "fumadocs-ui/components/dialog/search";
import type { DefaultSearchDialogProps } from "fumadocs-ui/components/dialog/search-default";

export function StaticSearchDialog({
  links = [],
  footer,
  open,
  onOpenChange,
  dialogHandle,
}: DefaultSearchDialogProps) {
  const search = useStaticSearch({ from: "/docs/search.json" });

  const defaultItems = useMemo(() => {
    if (links.length === 0) return null;

    return links.map(([name, link]) => ({
      type: "page" as const,
      id: name,
      content: name,
      url: link,
    }));
  }, [links]);

  return (
    <SearchDialog {...search} open={open} onOpenChange={onOpenChange} dialogHandle={dialogHandle}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList defaultItems={defaultItems} />
        {footer ? <SearchDialogFooter>{footer}</SearchDialogFooter> : null}
      </SearchDialogContent>
    </SearchDialog>
  );
}
