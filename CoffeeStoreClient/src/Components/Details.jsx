// CoffeeDetails.jsx
import React from "react";
import { useLoaderData, useParams } from "react-router";

const Details = () => {

    const {id} = useParams();
    const products = useLoaderData();
    const product = products.find((coffee) => coffee._id == id);
 

  const { name, quantity, supplier, taste, category, details, photo } = product;

  return (
    <div className="max-w-4xl mx-auto mt-12 p-6 bg-white rounded-xl shadow-md">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <img
            src={photo}
            alt={name}
            className="w-full h-64 object-cover rounded-lg shadow"
          />
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">{name}</h1>
          <p className="text-gray-600">{details}</p>
          <ul className="space-y-2 text-gray-700">
            <li>
              <span className="font-semibold">Taste:</span> {taste}
            </li>
            <li>
              <span className="font-semibold">Category:</span> {category}
            </li>
            <li>
              <span className="font-semibold">Quantity:</span> {quantity}
            </li>
            <li>
              <span className="font-semibold">Supplier:</span> {supplier}
            </li>
          </ul>
          <button className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Back to List
          </button>
        </div>
      </div>
    </div>
  );
};

export default Details;
