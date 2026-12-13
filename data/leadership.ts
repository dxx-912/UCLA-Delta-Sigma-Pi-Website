// 2026-2027 Leadership, in two tiers:
//   - Executive Board: headshot + name/title + bio.
//   - Directors: headshot + name/title only (no bio).
// Order and titles follow the roster provided by the chapter. Photos and LinkedIn
// URLs are the same ones used for each person in data/actives.ts.
//
// An executive board member without a bio on file shows "Bio coming soon";
// add `bio` when the chapter supplies one.

export interface Officer {
  name: string;
  title: string;
  /** Executive Board only. Omit while the chapter hasn't supplied one. */
  bio?: string;
  /** Path under /Headshots/cropped. Undefined while placeholdered. */
  photo?: string;
  linkedin?: string;
}

/** Leadership term label — a one-line edit each term (see Section 8 / Note 14). */
export const currentTerm = "2026-2027";

export const executiveBoard: Officer[] = [
  {
    name: "Ryan Chao",
    title: "President",
    bio: "3rd-year student from Massachusetts studying Economics and Cognitive Science. Ryan interned at JPMorgan's Commercial and Investment Bank and will be joining BlackRock as a data analyst this summer. Ryan is the External Vice President for Bruin Strategy Network and the Manager for the UBS Technology Committee, and enjoys spicy foods, a crisp Diet Coke, and sharing stories with friends.",
    photo: "/Headshots/cropped/Ryan Chao.jpg",
    linkedin: "https://www.linkedin.com/in/ryan-chao06/",
  },
  {
    name: "Daniel Xing",
    title: "Executive Vice President",
    bio: "2nd-year student from Toronto studying Economics and Cognitive Science. Daniel will be joining American Express' ICS team as a product analyst this summer and is also the Director of Marketing for International Business for Bruins. Daniel enjoys lifting, running at Drake, and building projects with Claude.",
    photo: "/Headshots/cropped/Daniel Xing.jpg",
    linkedin: "https://www.linkedin.com/in/dxing01/",
  },
  {
    name: "Vikram Dawar",
    title: "Senior Vice President",
    bio: "2nd-year student from the Bay Area studying Business Economics and Cognitive Science. Vikram interned at Carrum Health and will be joining eBay as a finance intern this summer. Vikram is also a part of Bruin Strategy Network and Impact Investing Group. Vikram enjoys playing pickleball, hunting for the best dessert lattes, traveling, and trophy-farming on Brawl Stars.",
    photo: "/Headshots/cropped/Vikram Dawar.jpg",
    linkedin: "https://www.linkedin.com/in/vikramdawar/",
  },
  {
    name: "Dylan Loh",
    title: "VP Pledge Education",
    bio: "3rd-year Cognitive Science major from Fullerton, California. Dylan interned as a Business Management Analyst at Northrop Grumman and will join Boston Consulting Group this summer as a summer analyst. In his free time, Dylan likes working out, swimming, and self-improvement.",
    photo: "/Headshots/cropped/Dylan Loh.jpg",
    linkedin: "https://www.linkedin.com/in/dylan-loh1201/",
  },
  {
    name: "Andrew Jin",
    title: "VP Pledge Education",
    bio: "3rd-year Business Economics major from Toronto. Andrew is interning as an equity research analyst at Chapman and is also a sector lead at Bruin Value Investing. In his free time, Andrew likes working out, eating pepperoni pizza, and playing basketball.",
    photo: "/Headshots/cropped/Andrew Jin.jpg",
    linkedin: "https://www.linkedin.com/in/andrew-jin-/",
  },
  {
    name: "Cameron Loh",
    title: "VP Pledge Education",
    bio: "3rd-year Business Economics major from Fullerton, California. Cameron interned at Kaiser Permanente and will be joining EY-Parthenon this summer as a strategy summer associate. Cameron enjoys golfing, watching movies, and investing in athletic outcomes in his free time.",
    photo: "/Headshots/cropped/Cameron Loh.jpg",
    linkedin: "https://www.linkedin.com/in/cloh1201/",
  },
  {
    name: "Nikhil Vijay",
    title: "Chancellor",
    bio: "2nd-year Bay Area student studying Business Economics and interested in a career in banking. Nikhil is also a part of Bruin Consulting and Bruin Hedge Fund. Nikhil enjoys playing pickleball, soccer, and studying philosophy in his free time.",
    photo: "/Headshots/cropped/Nikhil Vijay.jpg",
    linkedin: "https://www.linkedin.com/in/nikhilvijay-/",
  },
];

export const directors: Officer[] = [
  {
    name: "Ashley Chang",
    title: "Director of Marketing",
    photo: "/Headshots/cropped/Ashley Chang.jpg",
    linkedin: "https://www.linkedin.com/in/ashley-chang-512566436",
  },
  {
    name: "Caroline Wang",
    title: "Director of Marketing",
    photo: "/Headshots/cropped/Caroline Wang.jpg",
    linkedin: "https://www.linkedin.com/in/carolinewang08",
  },
  {
    name: "Evelyn Paik",
    title: "Director of Marketing",
    photo: "/Headshots/cropped/Evelyn Paik.jpg",
    linkedin: "https://www.linkedin.com/in/evelyn-paik/",
  },
  {
    name: "Kiera Wang",
    title: "Director of Marketing",
    photo: "/Headshots/cropped/Kiera Wang.jpg",
    linkedin: "https://www.linkedin.com/in/kierawang/",
  },
  {
    name: "Evan Hsu",
    title: "Director of Finance",
    photo: "/Headshots/cropped/Evan Hsu.jpg",
    linkedin: "https://www.linkedin.com/in/evan-hsu2006/",
  },
  {
    name: "Salaj Bajaj",
    title: "Director of Finance",
    photo: "/Headshots/cropped/Salaj Bajaj.jpg",
    linkedin: "https://www.linkedin.com/in/salajbajaj/",
  },
  {
    name: "Frank Wang",
    title: "Director of Brotherhood",
    photo: "/Headshots/cropped/Frank Wang.jpg",
    linkedin: "https://www.linkedin.com/in/frank-wang-5b05b0278/",
  },
  {
    name: "Inesh Kumaravel",
    title: "Director of Brotherhood",
    photo: "/Headshots/cropped/Inesh Kumaravel.jpg",
    linkedin: "https://www.linkedin.com/in/inesh-kumaravel-694316231",
  },
  {
    name: "Zoe Lai",
    title: "Director of Brotherhood",
    photo: "/Headshots/cropped/Zoe Lai.jpg",
    linkedin: "https://www.linkedin.com/in/zoelai15",
  },
  {
    name: "George Pang",
    title: "Director of Professional Activities",
    photo: "/Headshots/cropped/George Pang.jpg",
    linkedin: "https://www.linkedin.com/in/georgecpang",
  },
  {
    name: "King California",
    title: "Director of Professional Activities",
    photo: "/Headshots/cropped/King California.jpg",
    linkedin: "https://www.linkedin.com/in/kingcalifornia/",
  },
  {
    name: "James Liu",
    title: "Director of Community Service",
    photo: "/Headshots/cropped/James Liu.jpg",
    linkedin: "https://www.linkedin.com/in/james-liu-94b41a438",
  },
  {
    name: "Joshua Niu",
    title: "Director of Community Service",
    photo: "/Headshots/cropped/Joshua Niu.jpg",
    linkedin: "https://www.linkedin.com/in/joshua-niu-77a07a375",
  },
  {
    name: "Claudia Do",
    title: "Director of Alumni Relations",
    photo: "/Headshots/cropped/Claudia Do.jpg",
    linkedin: "https://www.linkedin.com/in/claudia-n-do",
  },
  {
    name: "Neria Abbimutt",
    title: "Director of Alumni Relations",
    photo: "/Headshots/cropped/Neria Abbimutt.jpg",
    linkedin: "https://www.linkedin.com/in/neria-abbimutt-40131a2aa/",
  },
];
