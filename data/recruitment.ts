// Recruitment timeline milestones for the Join Us page: one event per day,
// January 11 – 15, 2027. The two open events list attire and time, with their
// location TBD until the room is confirmed. The three invite-only events
// deliberately show none of those details publicly.

export interface RecruitmentMilestone {
  date: string;
  title: string;
  /** Omit any of these three to hide that field on the card. */
  attire?: string;
  time?: string;
  location?: string;
  inviteOnly?: boolean;
}

export const recruitmentMilestones: RecruitmentMilestone[] = [
  {
    date: "Monday, January 11",
    title: "Meet the Chapter",
    attire: "Casual",
    time: "7:00–9:00 PM",
    location: "TBD",
  },
  {
    date: "Tuesday, January 12",
    title: "Social Night",
    attire: "Casual",
    time: "7:00–9:00 PM",
    location: "TBD",
  },
  {
    date: "Wednesday, January 13",
    title: "Professional Night",
    inviteOnly: true,
  },
  {
    date: "Thursday, January 14",
    title: "Aftermath",
    inviteOnly: true,
  },
  {
    date: "Friday, January 15",
    title: "Bid Interviews",
    inviteOnly: true,
  },
];
