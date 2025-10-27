import { Formik, Form, Field } from "formik";
import RenderCounter from "../components/RenderCount";
import Header from "../components/Header";
import * as Yup from "yup";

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

interface IFormValues {
  name: string;
  email: string;
  phone: string;
}

const initialValues: IFormValues = {
  name: "",
  email: "",
  phone: "",
};

export default function FormikPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <Header />
      <div className="bg-white rounded-lg border border-gray-200 p-6 max-w-xl mx-auto">
        <Formik
          initialValues={initialValues}
          validationSchema={formValidation}
          onSubmit={(values) => console.log(values)}
        >
          {({ values, handleChange, errors, touched }) => (
            <Form className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">
                  Formik Pattern
                </h3>
                <RenderCounter name="Form" />
              </div>
              <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded text-sm text-blue-800">
                <strong>How it works:</strong> Uses controlled components. Each
                keystroke updates state, causing the entire form to re-render.
              </div>

              {/* form fields */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-gray-700 text-sm font-medium mb-2"
                >
                  Name
                </label>
                <Field
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Type here..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-blue-500"
                />
                {errors.name && touched.name && (
                  <span className="text-sm text-red-600">{errors.name}</span>
                )}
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
                  name="email"
                  type="email"
                  placeholder="Type here..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-blue-500"
                  value={values.email}
                  onChange={handleChange}
                />
                {errors.email && touched.email && (
                  <span className="text-sm text-red-600">{errors.email}</span>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-gray-700 text-sm font-medium mb-2"
                >
                  Phone
                </label>
                <Field
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Type here..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-blue-500"
                />
                {errors.phone && touched.phone && (
                  <span className="text-sm text-red-600">{errors.phone}</span>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
              >
                Submit
              </button>

              <div className="mt-4 p-3 bg-gray-50 rounded text-sm">
                <p className="font-medium text-gray-700">Current Values:</p>
                <pre className="mt-2 text-gray-600">
                  {JSON.stringify(values, null, 2)}
                </pre>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
