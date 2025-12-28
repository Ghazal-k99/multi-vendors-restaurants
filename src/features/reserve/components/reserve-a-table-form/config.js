import * as yup from "yup";

export const reserveSingleTableSchema = yup.object().shape({
  date: yup
    .date()
    .nullable()
    .required("Booking date is required"),

  from: yup
    .string()
    .required("Booking time is required"),

  guests: yup
    .number()
    .typeError("Guests must be a number")
    .min(1, "Guests must be at least 1")
    .required("Guests is required"),

  notes: yup
    .string()
    .nullable(),
});
