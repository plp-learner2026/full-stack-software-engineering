
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Abdirisak Shire",
  location: "Kenya",
  goals: [
    "Improve my software engineering skills",
    "Build real-world applications",
    "Become a professional developer"
  ],
  githubUrl: "https://github.com/plp-learner2026",
};

function introduce(member: CohortMember): string {
  if (member.goals.length === 0) {
    return `I'm ${member.name} from ${member.location}. I am currently exploring new goals.`;
  }

  const goalList =
    member.goals.length === 1
      ? member.goals[0]
      : member.goals.length === 2
      ? member.goals.join(" and ")
      : member.goals.slice(0, -1).join(", ") +
        " and " +
        member.goals[member.goals.length - 1];

  return `I'm ${member.name} from ${member.location}. I want to ${goalList}.`;
}

console.log(introduce(me));
