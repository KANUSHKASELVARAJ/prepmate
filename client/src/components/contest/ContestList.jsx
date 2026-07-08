import ContestCard from "./ContestCard";

const contests = [
  {
    id: 1,
    name: "Weekly Contest 462",
    platform: "LeetCode",
    date: "12 Jul 2026",
    rank: "#845",
    solved: "3 / 4",
    rating: "+18",
    status: "Completed",
  },
  {
    id: 2,
    name: "Weekly Contest 463",
    platform: "LeetCode",
    date: "19 Jul 2026",
    rank: "-",
    solved: "-",
    rating: "-",
    status: "Upcoming",
  },
];

function ContestList() {
  return (
    <div className="grid gap-6">

      {contests.map((contest) => (
        <ContestCard
          key={contest.id}
          contest={contest}
        />
      ))}

    </div>
  );
}

export default ContestList;