import { useEffect, useState } from "react";
import {
  FaCheckCircle,
  FaRegCircle,
  FaTrash,
  FaPlus,
} from "react-icons/fa";
import {
  getGoals,
  addGoal,
  toggleGoal,
  deleteGoal,
} from "../../services/goalService";

function GoalsCard() {
  const [goals, setGoals] = useState([]);
  const [goalText, setGoalText] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const res = await getGoals();
      setGoals(res.data.goals);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddGoal = async () => {
    if (!goalText.trim()) return;

    try {
      await addGoal(goalText);
      setGoalText("");
      fetchGoals();
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggle = async (id) => {
    try {
      await toggleGoal(id);
      fetchGoals();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteGoal(id);
      fetchGoals();
    } catch (err) {
      console.error(err);
    }
  };

  const completed = goals.filter((g) => g.completed).length;
  const percentage =
    goals.length === 0
      ? 0
      : Math.round((completed / goals.length) * 100);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      {/* Header */}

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
          {completed}/{goals.length}
        </span>
      </div>

      {/* Progress */}

      <div className="mt-5">
        <div className="mb-2 flex justify-between text-sm text-gray-300">
          <span>Daily Progress</span>
          <span>{percentage}%</span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-pink-500 to-violet-600"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Add Goal */}

      <div className="mt-6 flex gap-3">
        <input
          type="text"
          placeholder="Enter today's goal..."
          value={goalText}
          onChange={(e) => setGoalText(e.target.value)}
          className="flex-1 rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-gray-400"
        />

        <button
          onClick={handleAddGoal}
          className="rounded-xl bg-pink-500 px-5 text-white hover:bg-pink-600"
        >
          <FaPlus />
        </button>
      </div>

      {/* Goals */}

      <div className="mt-6 space-y-3">

        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : goals.length === 0 ? (
          <p className="text-center text-gray-400">
            No goals added yet.
          </p>
        ) : (
          goals.map((goal) => (
            <div
              key={goal._id}
              className="flex items-center justify-between rounded-xl bg-white/5 p-4"
            >
              <button
                onClick={() => handleToggle(goal._id)}
                className="flex items-center gap-3"
              >
                {goal.completed ? (
                  <FaCheckCircle className="text-green-400 text-xl" />
                ) : (
                  <FaRegCircle className="text-gray-500 text-xl" />
                )}

                <span
                  className={
                    goal.completed
                      ? "line-through text-gray-400"
                      : "text-white"
                  }
                >
                  {goal.text}
                </span>
              </button>

              <button
                onClick={() => handleDelete(goal._id)}
                className="text-red-400 hover:text-red-500"
              >
                <FaTrash />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default GoalsCard;