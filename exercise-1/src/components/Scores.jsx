function Scores({ courseName, results }) {
  return (
    <main className="scores-container">
      <div className="scores">
        <h1>{courseName}</h1>

        <table>
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {results.map((student, index) => (
              <tr key={index}>
                <td>{student.firstName}</td>
                <td>{student.lastName}</td>
                <td className={student.score < 50 ? "warning" : ""}>
                  {student.score}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="statistics">
          <p>
            <strong>Average:</strong>{" "}
            {(
              results.reduce((sum, s) => sum + s.score, 0) /
              results.length
            ).toFixed(2)}
          </p>
          <p>
            <strong>Minimum:</strong>{" "}
            {Math.min(...results.map((s) => s.score))}
          </p>
          <p>
            <strong>Maximum:</strong>{" "}
            {Math.max(...results.map((s) => s.score))}
          </p>
        </div>
      </div>
    </main>
  );
}

export default Scores;