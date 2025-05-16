import React, { useState } from 'react'
import { useLoaderData } from 'react-router'
import Product from './Product'

const Products = () => {
    const initialCoffee = useLoaderData()
    const [coffees, setCoffees] = useState(initialCoffee)
  return (
    <div className="w-11/12 mx-auto my-10">
      <h1 className="text-3xl font-bold text-center mb-6">Our Coffees</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {coffees.map((coffee, index) => (
          <Product key={index} coffees={coffees} setCoffees={setCoffees} coffee={coffee} />
        ))}
      </div>
    </div>
  )
}

export default Products
