import { useState } from "react";
import {
  FaCheckCircle,
  FaRegCircle,
} from "react-icons/fa";

function GoalsCard() {
  const [goals, setGoals] = useState([
    {
      id: 1,
      text: "Solve 2 LeetCode Problems",
      completed: false,
    },
    {
      id: 2,
      text: "Revise Arrays",
      completed: true,
    },
    {
      id: 3,
      text: "Update Resume",
      completed: false,
    },
    {
      id: 4,
      text: "Apply for Internship",
      completed: false,
    },
  ]);

  const toggleGoal = (id) => {
    setGoals((prev) =>
      prev.map((goal) =>
        goal.id === id
          ? { ...goal, completed: !goal.completed }
          : goal
      )
    );
  };

  const completedGoals = goals.filter(
    (goal) => goal.completed
  ).length;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold text-white">
            Today's Goals
          </h2>

          <p className="mt-1 text-gray-400">
            Stay consistent every day.
          </p>

        </div>

        <span className="rounded-full bg-pink-500/20 px-4 py-2 text-sm font-semibold text-pink-300">
          {completedGoals}/{goals.length} Completed
        </span>

      </div>

      <div className="mt-6 space-y-4">

        {goals.map((goal) => (
          <button
            key={goal.id}
            onClick={() => toggleGoal(goal.id)}
            className="flex w-full items-center gap-4 rounded-xl bg-white/5 p-4 transition hover:bg-white/10"
          >
            {goal.completed ? (
              <FaCheckCircle className="text-xl text-green-400" />
            ) : (
              <FaRegCircle className="text-xl text-gray-500" />
            )}

            <span
              className={`text-left ${
                goal.completed
                  ? "text-gray-400 line-through"
                  : "text-white"
              }`}
            >
              {goal.text}
            </span>

          </button>
        ))}

      </div>

    </div>
  );
}

export default GoalsCard;