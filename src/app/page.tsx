"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { schema } from "./schema";
import { useForm } from "react-hook-form";

export default function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-indigo-500 to-purple-500">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-gray-700">
          Register Form
        </h2>

        {/* Name */}
        <div>
          <input
            {...register("name")}
            placeholder="Name"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <p className="text-red-500 text-sm">{errors.name?.message}</p>
        </div>

        {/* Email */}
        <div>
          <input
            {...register("email")}
            placeholder="Email"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <p className="text-red-500 text-sm">{errors.email?.message}</p>
        </div>

        {/* Age */}
        <div>
          <input
            type="number"
            {...register("age")}
            placeholder="Age"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <p className="text-red-500 text-sm">{errors.age?.message}</p>
        </div>

        {/* Skills */}
        <div>
          <p className="text-gray-600 font-medium mb-1">Skills</p>
          <div className="flex gap-4">
            <label className="flex items-center gap-1">
              <input type="checkbox" value="JS" {...register("skills")} />
              JS
            </label>
            <label className="flex items-center gap-1">
              <input type="checkbox" value="React" {...register("skills")} />
              React
            </label>
          </div>
          <p className="text-red-500 text-sm">{errors.skills?.message}</p>
        </div>

        {/* City */}
        <div>
          <input
            {...register("address.city")}
            placeholder="City"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <p className="text-red-500 text-sm">
            {errors.address?.city?.message}
          </p>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition duration-200"
        >
          Submit
        </button>
      </form>
    </div>
  );
}