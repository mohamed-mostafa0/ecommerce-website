import React, { useContext, useEffect } from 'react'
import { wishlistContext } from '../../context/WishlistContext'
import { BounceLoader } from 'react-spinners'
import { Link } from 'react-router-dom'
import { IoHeartDislikeOutline } from "react-icons/io5";
import { IoMdHeartDislike } from "react-icons/io";
import { IoHeartDislike } from "react-icons/io5";
import toast from 'react-hot-toast';

export default function Wishlist() {
  const { getUserWishlist, wishlistProducts ,numOfWishlistItems , removeProductFromWishlist , wishlistProductsId} = useContext(wishlistContext)

  useEffect(() => {
    getUserWishlist()
  }, [wishlistProductsId])

  function handleRemoveFromWishlist(id){
    removeProductFromWishlist(id)
    toast.success("Removed from Wishlist", {
      duration: 2000,
      position: "top-right",
    });
  }

  return (
    <>
      <div className="mt-30">
        <div className="container">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-1">Wishlist ( {numOfWishlistItems} )</h1>
          </div>

          <div>
            {wishlistProducts ? (
              wishlistProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {wishlistProducts.map((product) => (
                    <div
                      key={product._id}
                      className="relative w-full bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 flex flex-col overflow-hidden group" 
                    >
                      <IoHeartDislike   className='absolute border-1 p-2 text-4xl rounded-full bg-black text-white -right-10 group-hover:right-3 duration-200 z-10' 
                        onClick={()=>handleRemoveFromWishlist(product._id)}
                      />
                     
                      <Link to={`/productDetails/${product._id}`}>
                        <img
                          className=" rounded-t-lg w-full h-full object-cover"
                          src={product.imageCover}
                          alt={product.title}
                        />
                      </Link>

                     
                      <div className="px-5 pb-5 flex flex-col flex-grow justify-between">
                        <Link to={`/productDetails/${product._id}`}>
                          <h5 className="text-lg font-semibold tracking-tight text-gray-900 dark:text-white mb-3 line-clamp-2">
                            {product.title}
                          </h5>
                        </Link>

                       
                        <span className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                          {product.price} EGP
                        </span>

                       
                        <div className="flex justify-between gap-2 mt-auto">
                          <button className="flex-1 text-white bg-black hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm px-4 py-2 transition">
                            Add to Cart
                          </button>
                          <Link
                            to={`/productDetails/${product._id}`}
                            className="flex-1 text-black bg-white border border-black hover:bg-black hover:text-white font-medium rounded-lg text-sm px-4 py-2 text-center transition"
                          >
                            View
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className='p-10 shadow-xl'>
                    <div className="flex flex-col justify-center items-center h-[60vh] text-gray-500">
                  <p className="text-xl font-semibold mb-4">
                     Your wishlist is empty
                  </p>
                  <Link
                    to="/allProducts"
                    className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition duration-300"
                  >
                    Browse Products
                  </Link>
                </div>
                </div>
                
              )
            ) : (
             
              <div className="flex justify-center items-center h-[60vh]">
                <BounceLoader color="#070708" />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
