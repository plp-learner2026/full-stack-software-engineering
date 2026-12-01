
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
  return `Hi, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
