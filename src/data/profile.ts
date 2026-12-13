export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  avatarUrl: string;
  links: LinkItem[];
};

// TODO: 보여주기용 더미 값입니다. 실제 내용으로 바꿔 주세요.
export const profile: Profile = {
  name: "HD.TAE",
  bio: "세계 최강 바이브코더",
  avatarUrl: "/avatar.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
    { id: "blog", title: "Blog", url: "https://velog.io" },
  ],
};
