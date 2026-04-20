export type Patient = {
  ID: string;
  name: string;
  caretaker: string;
  email: string;
  date: Date;
  symptoms: string;
};

export type DraftPatient = Omit<Patient, "ID">;
