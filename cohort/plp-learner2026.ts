
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Abdirisak Shire",
  location: "Kenya",
  goals: [
    "Become a skilled full-stack software engineer",
    "Improve my TypeScript and JavaScript skills",
    "Build real-world software applications",
    "Improve my database and web development skills"
  ],
  githubUrl: "https://github.com/plp-learner2026"
};

function introduce(member: CohortMember): string {
  const goals = member.goals;

  const goalList =
    goals.length === 1
      ? goals[0]
      : goals.length === 2
        ? goals.join(" and ")
        : `${goals.slice(0, -1).join(", ")}, and ${goals[goals.length - 1]}`;

  return `Hi, my name is ${member.name}, I am from ${member.location}, and my goals are to ${goalList}.`;
}

console.log(introduce(member));
