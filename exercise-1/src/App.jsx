import Header from "./components/Header";
import Scores from "./components/Scores";
import { JAVA_RESULTS, PYTHON_RESULTS, HTML_RESULTS, ENGLISH_RESULTS } from "./data";

function App() {
  return (
    <>
      <Header />
      <main className= "scores-container">
         {Object.entries({Java: JAVA_RESULTS, Python: PYTHON_RESULTS, HTML: HTML_RESULTS, English: ENGLISH_RESULTS}).map(([courseName, results]) => (
          <Scores key={courseName} courseName={courseName} results={results} />
        ))}
      </main>
    </>
  );
}

export default App;