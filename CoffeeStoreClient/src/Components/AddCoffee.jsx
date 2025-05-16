import React from "react";
import Swal from "sweetalert2";

const AddCoffee = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target); // ✅ fix here
    const newCoffee = Object.fromEntries(formData.entries());
    console.log(newCoffee);

    fetch("http://localhost:3000/coffee", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newCoffee),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            title: "Coffee added successfully!",
            icon: "success",
            draggable: true,
          });
        }
      });
  };
  return (
    <div className="w-4/5 mx-auto">
      <div className="text-center lg:text-left mt-20">
        <h1 className="text-5xl font-bold text-center">Adding New Coffee!</h1>
        <p className="py-6 text-center">
          Rich, aromatic coffee crafted from premium roasted beans. Each sip
          offers a bold flavor with smooth undertones of chocolate and caramel.
          Perfectly balanced for any time of day, it awakens the senses and
          provides a comforting warmth. Ideal for coffee lovers seeking quality,
          depth, and a satisfying caffeine boost.
        </p>

        <form
          onSubmit={handleSubmit}
          className="max-w-4xl mx-auto p-6 bg-gray-900 rounded-xl shadow-md"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Name
              </label>
              <input
                required
                type="text"
                id="name"
                name="name"
                placeholder="Coffee name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="chef"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Quantity
              </label>
              <input
              required
                type="text"
                id="chef"
                name="quantity"
                placeholder="Quantity "
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="supplier"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Supplier
              </label>
              <input
              required
                type="text"
                id="supplier"
                name="supplier"
                placeholder="Supplier name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="taste"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Taste
              </label>
              <input
              required
                type="text"
                id="taste"
                name="taste"
                placeholder="Taste name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="category"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Category
              </label>
              <input
              required
                type="text"
                id="category"
                name="category"
                placeholder="Category name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="details"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Details
              </label>
              <input
              required
                type="text"
                id="details"
                name="details"
                placeholder="Details name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="photo"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Photo URL
              </label>
              <input
              required
                type="text"
                id="photo"
                name="photo"
                placeholder="Photo URL"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-6 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCoffee;
