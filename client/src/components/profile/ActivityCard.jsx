function ActivityCard() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">

      <h2 className="text-2xl font-bold text-white">
        Recent Activity
      </h2>

      <ul className="mt-5 space-y-4 text-gray-300">

        <li>✅ Solved 5 DSA problems</li>

        <li>📄 Updated Resume</li>

        <li>🏆 Completed Weekly Contest</li>

        <li>💼 Added Internship</li>

        <li>📚 Finished DBMS Notes</li>

      </ul>

    </div>
  );
}

export default ActivityCard;