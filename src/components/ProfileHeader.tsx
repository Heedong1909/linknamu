import Image from "next/image";

type Props = { name: string; bio: string; avatarUrl: string };

export default function ProfileHeader({ name, bio, avatarUrl }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 밝은 테두리 + 따뜻한 그림자로 살짝 떠 있는 입체감 */}
      <div className="rounded-full bg-gradient-to-br from-white to-orange-100 p-1 shadow-[0_18px_40px_-14px_rgba(180,100,60,0.45)] dark:from-stone-700 dark:to-stone-900 dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.7)]">
        <Image
          src={avatarUrl}
          alt={`${name} 프로필 사진`}
          width={112}
          height={112}
          priority
          className="h-28 w-28 rounded-full object-cover"
        />
      </div>
      <h1 className="mt-6 text-[1.625rem] font-bold tracking-tight">{name}</h1>
      <p className="mt-2 max-w-xs text-[0.9375rem] leading-relaxed text-stone-500 dark:text-stone-400">
        {bio}
      </p>
    </header>
  );
}
