import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import Header from "../components/Header";
import RenderCounter from "../components/RenderCount";
import { useRef } from "react";

interface IFormValues {
  name: string;
  email: string;
  phone: string;
}

const formValidation = Yup.object({
  name: Yup.string()
    .required("Name is required")
    .min(3, "Minimum 3 characters")
    .trim(),
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email is required"),
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]{10}$/, "Please enter a valid 10-digit phone number"),
});

const ReactHookForm = () => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<IFormValues>({
    resolver: yupResolver(formValidation),
  });

  const submittedValueRef = useRef<IFormValues>(null);

  const onSubmit: SubmitHandler<IFormValues> = (values: IFormValues) => {
    console.log("ReactHookForm: ", values);
    submittedValueRef.current = values;
  };

  console.log("ReactHookForm render");

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <Header />
      <div className="bg-white rounded-lg border border-gray-200 p-6 max-w-xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900">
            React Hook Form Pattern
          </h3>
          <RenderCounter name="Form" />
        </div>

        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded text-sm text-green-800">
          <strong>How it works:</strong> Uses uncontrolled components with refs.
          Typing doesn't cause re-renders because state isn't updated on each
          keystroke.
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="mb-4">
            <label
              htmlFor="name"
              className="block text-gray-700 text-sm font-medium mb-2"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Type here..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-blue-500"
              {...register("name", { required: true })}
            />

            <span className="text-red-600 text-sm">
              {errors?.name?.message}
            </span>
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-gray-700 text-sm font-medium mb-2"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Type here..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-blue-500"
              {...register("email", { required: true })}
            />

            <span className="text-red-600 text-sm">
              {errors.email?.message}
            </span>
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-gray-700 text-sm font-medium mb-2"
            >
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="Type here..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-blue-500"
              {...register("phone", { required: true })}
            />

            <span className="text-sm text-red-600">
              {errors.phone?.message}
            </span>
          </div>

          {/* Submit Button */}
          <button className="w-full bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition-colors">
            Get Values (This will re-render)
          </button>
        </form>

        {submittedValueRef.current && (
          <div className="mt-4 p-3 bg-gray-50 rounded text-sm">
            <p className="font-medium text-gray-700">Submitted Values:</p>
            <pre className="mt-2 text-gray-600">
              {JSON.stringify(submittedValueRef.current, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReactHookForm;
