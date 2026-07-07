import * as Yup from "yup";

export const schema = Yup.object({
  name: Yup.string().required("Name required").min(3, "Min 3 characters"),

  email: Yup.string().email("Invalid email").required("Email required"),

  age: Yup.number().required("Age required").min(18, "Minimum age 18"),

  skills: Yup.array().min(1, "At least 1 skill select korte hobe"),

  address: Yup.object({
    city: Yup.string().required("City required"),
  }),
});