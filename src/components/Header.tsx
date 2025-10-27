const Header = () => {
  return (
    <div className="text-center mb-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Re-render Comparison: Formik vs React Hook Form
      </h1>
      <p className="text-lg text-gray-600 max-w-3xl mx-auto">
        Type in the input fields below and watch the render counter. Notice how
        Formik re-renders on every keystroke, while React Hook Form doesn't
        re-render until you submit.
      </p>
    </div>
  );
};

export default Header;
