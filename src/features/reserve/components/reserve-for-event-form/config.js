import * as yup from "yup";

export const reserveForEventSchema = yup.object().shape({
  date: yup
    .date()
    .nullable()
    .required("Booking date is required"),

  from: yup
    .string()
    .required("Start time is required"),

  to: yup
    .string()
    .required("End time is required")
    .test(
      "is-after-start",
      "End time must be after start time",
      function (value) {
        const { from } = this.parent;
        if (!from || !value) return true;
        return value > from; // HH:mm
      }
    ),

  event: yup
    .string()
    .notOneOf(["Select Event"], "Please select an event")
    .required("Event is required"),

  decoration: yup
    .string()
    .notOneOf(["Select Decoration"], "Please select a decoration")
    .required("Decoration is required"),

  guests: yup
    .number()
    .typeError("Guests must be a number")
    .min(1, "Guests must be at least 1")
    .required("Guests is required"),

  notes: yup
    .string()
    .nullable(),
});
