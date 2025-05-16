// Product.jsx
import React from "react";
import { Link } from "react-router";
import Swal from "sweetalert2";

const Product = ({ coffee, coffees, setCoffees }) => {
  const { _id, name, quantity, supplier, taste, category, details, photo } =
    coffee;

  const handleDelete = (_id) => {
    console.log(_id);

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/coffee/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "YOur product bas been deleted",
                icon: "success",
              });

              const remainingCoffees = coffees.filter(cof => cof._id !== _id)
              setCoffees(remainingCoffees)
            }
          });
      }
    });
  };

  return (
    <div className="card card-side bg-base-100 shadow-sm">
      <figure>
        <img
          className="w-72 bg-cover bg-contain bg-center"
          src={photo}
          alt="Movie"
        />
      </figure>
      <div className="card-body">
        <div className="p-4 space-y-2">
          <h2 className="text-xl font-semibold">{name}</h2>
          <p className="text-sm text-gray-600">{details}</p>
          <p className="text-sm text-gray-500">Taste: {taste}</p>
          <p className="text-sm text-gray-500">Category: {category}</p>
          <p className="text-sm text-gray-500">Supplier: {supplier}</p>
          <p className="text-sm text-gray-500">Quantity: {quantity}</p>
        </div>
        <div className="card-actions justify-end">
          <button onClick={() => handleDelete(_id)} className="btn btn-primary">
            Delete
          </button>
          <Link className="btn btn-primary" to={`/coffee/${_id}`}>View</Link>
          <Link className="btn btn-primary" to={`/updatecoffee/${_id}`}>Update</Link>
        </div>
      </div>
    </div>
  );
};

export default Product;
