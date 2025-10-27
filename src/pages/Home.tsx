import { Link } from "react-router";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white border-b border-b-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h1 className="text-4xl font-bold text-gray-900 text-center mb-4">
            Formik vs React Hook Form
          </h1>
          <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
            Two popular React form libraries that simplify form state
            management, validation, and submission handling
          </p>
        </div>
      </div>

      {/* Comparison Section */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Formik */}
          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              <Link to={"/formik"}>Formik</Link>
            </h2>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 uppercase mb-2">
                What is it?
              </h3>
              <p className="text-gray-600">
                A component-based form library that provides a declarative
                approach to building forms using React components like Field,
                Form, and ErrorMessage.
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 uppercase mb-2">
                Key Features
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Component-based API (Field, Form, ErrorMessage)</li>
                <li>• Built-in Yup validation schema support</li>
                <li>• Manages form state through React context</li>
                <li>• Handles touched, errors, values automatically</li>
                <li>• Works with controlled components</li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 uppercase mb-2">
                Best For
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Developers who prefer component-based patterns</li>
                <li>• Forms requiring complex validation schemas</li>
                <li>• Teams already using Yup for validation</li>
                <li>• Projects valuing explicit, declarative code</li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-700 uppercase mb-2">
                Bundle Size
              </h3>
              <p className="text-gray-600">~13kb (minified + gzipped)</p>
            </div>
          </div>

          {/* React Hook Form */}
          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              <Link to={"/react-hook-form"}>React Hook Form</Link>
            </h2>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 uppercase mb-2">
                What is it?
              </h3>
              <p className="text-gray-600">
                A performant, hook-based form library that uses uncontrolled
                components and refs to minimize re-renders and provide excellent
                performance.
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 uppercase mb-2">
                Key Features
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Hook-based API (useForm)</li>
                <li>• Uses uncontrolled components with refs</li>
                <li>• Minimal re-renders for better performance</li>
                <li>• Native HTML validation support</li>
                <li>• Integration with validation libraries (Yup, Zod, Joi)</li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 uppercase mb-2">
                Best For
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Performance-critical applications</li>
                <li>• Developers who prefer hook-based patterns</li>
                <li>• Large forms with many fields</li>
                <li>• Projects prioritizing bundle size</li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-700 uppercase mb-2">
                Bundle Size
              </h3>
              <p className="text-gray-600">~8kb (minified + gzipped)</p>
            </div>
          </div>
        </div>

        {/* Key Differences */}
        <div className="mt-12 bg-white rounded-lg border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Key Differences
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-b-gray-200">
                  <th className="text-left py-3 px-4 text-gray-700 font-semibold">
                    Aspect
                  </th>
                  <th className="text-left py-3 px-4 text-gray-700 font-semibold">
                    Formik
                  </th>
                  <th className="text-left py-3 px-4 text-gray-700 font-semibold">
                    React Hook Form
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                <tr className="border-b border-b-gray-200">
                  <td className="py-3 px-4 font-medium">Approach</td>
                  <td className="py-3 px-4">Component-based</td>
                  <td className="py-3 px-4">Hook-based</td>
                </tr>
                <tr className="border-b border-b-gray-200">
                  <td className="py-3 px-4 font-medium">Form Control</td>
                  <td className="py-3 px-4">Controlled components</td>
                  <td className="py-3 px-4">Uncontrolled components (refs)</td>
                </tr>
                <tr className="border-b border-b-gray-200">
                  <td className="py-3 px-4 font-medium">Re-renders</td>
                  <td className="py-3 px-4">More frequent</td>
                  <td className="py-3 px-4">Minimal</td>
                </tr>
                <tr className="border-b border-b-gray-200">
                  <td className="py-3 px-4 font-medium">Learning Curve</td>
                  <td className="py-3 px-4">Moderate</td>
                  <td className="py-3 px-4">Steeper initially</td>
                </tr>
                <tr className="border-b border-b-gray-200">
                  <td className="py-3 px-4 font-medium">Validation</td>
                  <td className="py-3 px-4">Built-in Yup support</td>
                  <td className="py-3 px-4">
                    Flexible (HTML, Yup, Zod, custom)
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Performance</td>
                  <td className="py-3 px-4">Good</td>
                  <td className="py-3 px-4">Excellent</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
