import EmployeeCard from "./EmployeeCard";
import './App.css'
import Header from "./Header";

function App() {
  return (
    <div>
      <Header />
      <EmployeeCard name="Abhirami" designation="HR" salary="30000"/>
      <EmployeeCard name="Meharooba" designation="Developer" salary="30000"/>
      <EmployeeCard name="Ashik" designation="Engineer" salary="30000"/>
    </div>
  );
}
export default App;