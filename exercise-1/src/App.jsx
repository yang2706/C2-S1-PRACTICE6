import Header from "./components/Header";
import Score from "./components/Score.jsx";
import {
  JAVA_RESULTS,
  PYTHON_RESULTS,
  HTML_RESULTS,
  ENGLISH_RESULTS,
} from "./data.js";

function getScoreStats(results) {
  const scores = results.map(item => item.score);

  const sum = scores.reduce((total, s) => total + s, 0);
  const avg = (sum / scores.length).toFixed(2);

  const min = Math.min(...scores);
  const max = Math.max(...scores);

  return { avg, min, max };
}

function Scores({ courseName, courseResults }) {
  const stats = getScoreStats(courseResults);

  return (
    <div className="scores">
      <h1>{courseName}</h1>

      <table>
        <thead>
          <tr>
            <th>First name</th>
            <th>Lastname</th>
            <th>Score</th>
          </tr>
        </thead>

        <tbody>
          {courseResults.map((item, index) => (
            <Score key={index} prop={item} />
          ))}
        </tbody>
      </table>

      <div className="stats">
        <p>Average: {stats.avg}</p>
        <p>Min: {stats.min}</p>
        <p>Max: {stats.max}</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <Header />

      <main className="scores-container">
        <Scores courseName="JAVA" courseResults={JAVA_RESULTS} />
        <Scores courseName="HTML" courseResults={HTML_RESULTS} />
        <Scores courseName="PYTHON" courseResults={PYTHON_RESULTS} />
        <Scores courseName="ENGLISH" courseResults={ENGLISH_RESULTS} />
      </main>
    </>
  );
}

export default App;