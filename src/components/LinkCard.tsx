"use client";

import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  count: number;
  onClicked?: () => void;
};

export default function LinkCard({ link, count, onClicked }: Props) {
  const handleClick = () => {
    onClicked?.();
    // 페이지를 떠나도 전송되도록 sendBeacon 사용
    const payload = JSON.stringify({ id: link.id });
    const blob = new Blob([payload], { type: "application/json" });
    if (!navigator.sendBeacon?.("/api/clicks", blob)) {
      fetch("/api/clicks", { method: "POST", body: payload, keepalive: true });
    }
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="relative flex w-full items-center justify-center rounded-3xl border border-white/70 bg-white/45 px-14 py-[1.125rem] text-[0.975rem] font-semibold tracking-tight shadow-[0_8px_28px_-14px_rgba(150,80,40,0.35)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_12px_32px_-14px_rgba(150,80,40,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 active:translate-y-0 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_8px_28px_-14px_rgba(0,0,0,0.6)] dark:hover:bg-white/10"
    >
      {link.emoji && (
        <span aria-hidden="true" className="absolute left-5 text-xl">
          {link.emoji}
        </span>
      )}
      {link.title}
      <span className="absolute right-5 text-xs font-medium tabular-nums text-stone-400 dark:text-stone-500">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
