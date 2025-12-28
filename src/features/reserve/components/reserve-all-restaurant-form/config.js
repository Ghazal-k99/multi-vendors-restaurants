import * as yup from "yup";

export const reserveAllRestaurantSchema = yup.object().shape({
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

        return value > from; 
      }
    ),

  guests: yup
    .number()
    .typeError("Guests must be a number")
    .min(1, "Guests must be at least 1")
    .required("Guests is required"),

  notes: yup
    .string()
    .nullable(),
});
