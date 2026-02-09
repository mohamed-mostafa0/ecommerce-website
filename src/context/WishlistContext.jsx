import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react'


export const wishlistContext = createContext()

export default function WishlistContext({children}) {

    const [wishlistProducts, setwishlistProducts] = useState(null)
    const [numOfWishlistItems, setnumOfWishlistItems] = useState(0)
    const [wishlistProductsId, setwishlistProductsId] = useState([])


    async function addProductToWishlist(productId){
       await axios.post('https://ecommerce.routemisr.com/api/v1/wishlist' , {
            productId
        },
        {
            headers:{
                token:localStorage.getItem('token')
            }
        }
    ).then((res)=>{
        setwishlistProductsId(res.data.data)
        console.log(res);
        
    }).catch((err)=>{
        console.log(err);
        
    })

}



  async function getUserWishlist (){
        await axios.get('https://ecommerce.routemisr.com/api/v1/wishlist' , {
            headers:{
                token:localStorage.getItem('token')
            }
        }).then((res)=>{
            console.log(res.data);
            setwishlistProducts(res.data.data)
            setnumOfWishlistItems(res.data.count)
            setwishlistProductsId(res.data.data.map((p) => p._id));
            
        }).catch((err)=>{
            console.log(err);   
        })
    }


    function removeProductFromWishlist(productId){
        axios.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}` , {
            headers:{
                token:localStorage.getItem('token')
            }
        }).then((res)=>{

            console.log(res.data.data);
            setwishlistProductsId(res.data.data)
        }).catch((err)=>{
            console.log(err);
            
        })
    } 


    

  return <>
    <wishlistContext.Provider value={{addProductToWishlist , getUserWishlist ,wishlistProducts , numOfWishlistItems ,removeProductFromWishlist , wishlistProductsId}}>

    {children}
    </wishlistContext.Provider>
  </>
}
