"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "@/components/LinkCard";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 서버에서 받은 클릭 수 (받기 전에는 비어 있어 0회로 표시)
  const [baseCounts, setBaseCounts] = useState<Counts>({});
  // 이 페이지에서 누른 횟수 (응답 전에 눌러도 사라지지 않도록 따로 보관)
  const [localClicks, setLocalClicks] = useState<Counts>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져오기
  useEffect(() => {
    let cancelled = false;
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { counts?: Counts } | null) => {
        if (cancelled || !data?.counts) return;
        setBaseCounts(data.counts);
      })
      .catch(() => {
        // 조회 실패 시 0회 표시 유지
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // 클릭 즉시 화면의 숫자를 1 올리기 (서버 기록은 LinkCard가 전송)
  const handleClicked = (id: string) => {
    setLocalClicks((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const countOf = (id: string) => (baseCounts[id] ?? 0) + (localClicks[id] ?? 0);

  return (
    <ul className="mt-12 flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={countOf(link.id)}
            onClicked={() => handleClicked(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
