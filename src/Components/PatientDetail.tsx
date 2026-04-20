import { usePatientStore } from "../store";
import type { Patient } from "../Types";
import PatientDetailItem from "./PatientDetailItem";
import { toast } from "react-toastify";

type PatientDetailProps = {
  patient: Patient;
};

export default function PatientDetail({ patient }: PatientDetailProps) {
  const { deletePatient, getPatientByID } = usePatientStore();

  const handleClick = () => {
    deletePatient(patient.ID);
    toast.error("Paciente Eliminado Correctamente");
  };

  return (
    <div className="mx-5 my-10 px-5 py-10 bg-white shadow-md rounded-xl ">
      <PatientDetailItem label="ID" data={patient.ID} />
      <PatientDetailItem label="Nombre" data={patient.name} />
      <PatientDetailItem label="Propietario" data={patient.caretaker} />
      <PatientDetailItem label="Email" data={patient.email} />
      <PatientDetailItem
        label="Fecha Alta"
        data={new Date(patient.date).toDateString()}
      />
      <PatientDetailItem label="Sintomas" data={patient.symptoms} />

      <div className="flex flex-col lg:flex-row gap-3 justify-between mt-10">
        <button
          onClick={() => getPatientByID(patient.ID)}
          type="button"
          className="py-2 px-10 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase rounded-lg"
        >
          editar
        </button>

        <button
          onClick={handleClick}
          type="button"
          className="py-2 px-10 bg-red-600 hover:bg-red-700 text-white font-bold uppercase rounded-lg"
        >
          eliminar
        </button>
      </div>
    </div>
  );
}
