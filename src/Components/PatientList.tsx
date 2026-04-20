import { usePatientStore } from "../store";
import PatientDetail from "./PatientDetail";

export default function PatientList() {
  const { Patients } = usePatientStore();
  return (
    <div className="md:w-1/2 lg:w-3/5 md:h-screen overflow-y-scroll">
      {Patients.length ? (
        <>
          <h2 className="text-3xl text-center capitalize tracking-tighter">
            listado de pacientes
          </h2>
          <p className="text-xl mt-5 mb-10 text-center tracking-tighter">
            Administra tus {""}
            <span className="text-indigo-600 font-bold">Pacientes y Citas</span>
          </p>
          {Patients.map((patient) => (
            <PatientDetail key={patient.ID} patient={patient} />
          ))}
        </>
      ) : (
        <>
          <h2 className="capitalize tracking-tighter text-3xl text-center">no hay pacientes</h2>
          <p className="text-xl mt-5 mb-10 text-center capitalize tracking-tighter">
            comienza agregando pacientes {""}
            <span className="text-indigo-600 font-bold">
              y apareceran en este lugar
            </span>
          </p>
        </>
      )}
    </div>
  );
}
