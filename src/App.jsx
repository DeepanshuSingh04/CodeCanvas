import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Preview from "./components/Preview";

function App() {
  return (
    <div className="app">

      <Navbar />

      <div className="main">

        <Sidebar />

        <Preview />

      </div>

    </div>
  );
}

export default App;