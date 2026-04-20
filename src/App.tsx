import { ToastContainer } from "react-toastify";
import PatientForm from "./Components/patientForm";
import PatientList from "./Components/PatientList";
import "react-toastify/ReactToastify.css"

function App() {
  return (
    <>
      <div className="container mx-auto mt-20">
        <h1 className="capitalize text-5xl text-center md:w-2/3 md:mx-auto tracking-tighter">
          seguimiento de pacientes{" "}
          <span className="text-indigo-700 font-black">Veterinaria</span>
        </h1>

        <div className="mt-12 md:flex">
          <PatientForm />
          <PatientList />
        </div>
      </div>

      <ToastContainer />
    </>
  );
}

export default App;
