import * as yup from "yup";

export const reserveMultipleTablesSchema = yup.object().shape({
  date: yup
    .date()
    .nullable()
    .required("Booking date is required"),

  time: yup
    .string()
    .required("Booking time is required"),

  tables: yup
    .string()
    .notOneOf(["Select Number"], "Please select number of tables")
    .required("Tables number is required"),

  guests: yup
    .number()
    .typeError("Guests must be a number")
    .min(1, "Guests must be at least 1")
    .required("Guests is required"),

  notes: yup
    .string()
    .nullable(),
});
