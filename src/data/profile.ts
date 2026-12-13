export type LinkItem = {
  id: string;
  title: string;
  url: string;
  emoji?: string;
};

export type Profile = {
  name: string;
  bio: string;
  avatarUrl: string;
  links: LinkItem[];
};

// TODO: 보여주기용 더미 값입니다. 실제 내용으로 바꿔 주세요.
export const profile: Profile = {
  name: "태개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  avatarUrl: "/avatar.svg",
  links: [
    { id: "github", title: "깃허브", url: "https://github.com/Heedong1909", emoji: "🐙" },
    { id: "blog", title: "블로그", url: "https://velog.io", emoji: "✍️" },
    { id: "email", title: "이메일", url: "mailto:bnb1909@naver.com", emoji: "📮" },
  ],
};
