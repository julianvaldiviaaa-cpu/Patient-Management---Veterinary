import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import type { DraftPatient, Patient } from "./Types";

type PatientState = {
  Patients: Patient[];
  activeID: Patient["ID"];
  addPatient: (Data: DraftPatient) => void;
  deletePatient: (ID: Patient["ID"]) => void;
  getPatientByID: (ID: Patient["ID"]) => void;
  updatePatient: (Data: DraftPatient) => void;
};

const CreateNewPatient = (patient: DraftPatient): Patient => {
  return { ...patient, ID: uuidv4() };
};

export const usePatientStore = create<PatientState>()(
  devtools((set) => ({
    Patients: [],
    activeID: "",
    addPatient: (Data) => {
      const NewPatient = CreateNewPatient(Data);
      set((state) => ({
        Patients: [...state.Patients, NewPatient],
      }));
    },
    deletePatient: (ID) => {
      set((state) => ({
        Patients: state.Patients.filter((patient) => patient.ID !== ID),
      }));
    },
    getPatientByID: (ID) => {
      set(() => ({
        activeID: ID,
      }));
    },

    updatePatient: (Data) => {
      set((state) => ({
        Patients: state.Patients.map((patient) =>
          patient.ID === state.activeID
            ? { ID: state.activeID, ...Data }
            : patient,
        ),
        activeID: "",
      }));
    },
  })),
);
