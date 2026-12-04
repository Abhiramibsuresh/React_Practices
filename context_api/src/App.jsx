import UserContext from "./context/UserContext";
import Navbar from "./components/Navbar";

function App(){
  const username = "Lotus";
  return(
    <UserContext.Provider value={username}>
      <div>
        <Navbar />
        <h1> Lotus Is A Flower </h1>
      </div>
    </UserContext.Provider>
  );
}
export default App