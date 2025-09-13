import React, { useEffect, useState } from "react";
import "../AdminStyles/ReviewsList.css";
import Navbar from "../components/Navbar.jsx";
import PageTitle from "../components/PageTitle.jsx";
import Footer from "../components/Footer.jsx";
import { Delete } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import {
  clearMessage,
  deleteReview,
  fetchAdminProducts,
  fetchProductReviews,
  removeErrors,
  removeSuccess,
} from "../features/admin/adminSlice.js";
import { toast } from "react-toastify";
import Loader from "../components/Loader.jsx";
import Product from "../components/Product.jsx";
import { useNavigate } from "react-router-dom";

function ReviewsList() {
  const { products, loading, error,reviews,success,message } = useSelector((state) => state.admin);
  const [selectedProduct, setSelectedProduct]=useState(null)

  const dispatch = useDispatch();
  const navigate=useNavigate();
  useEffect(() => {
    dispatch(fetchAdminProducts());
  }, [dispatch]);

  const handleViewReviews=(productId)=>{
    setSelectedProduct(productId)
    dispatch(fetchProductReviews(productId))
  }

    useEffect(() => {
    if (error) {
      toast.error(error, { position: "top-center", autoClose: 3000 });
      dispatch(removeErrors());
    }
    if(success){
      toast.success(message, { position: "top-center", autoClose: 3000 });
      dispatch(removeSuccess());
      dispatch(clearMessage());
      navigate('/admin/products')
    }
  }, [dispatch, error,success,message]);
  if(!products || products.length===0){
    return(
        <div className="reviews-list-container">
            <h1 className="reviews-list-title">Admin Reviews</h1>
            <p>No product found</p>
        </div>
    )
  }

  const handleDeleteReview=(productId,reviewId)=>{
    const confirm=window.confirm('Are you sure you want to delete this review?');
    if(confirm){
      dispatch(deleteReview({productId,reviewId}))
    }
  }
  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>
          <Navbar />
          <PageTitle title="All Reviews" />
          <div className="reviews-list-container">
            <h1 className="reviews-list-title">All Products</h1>
            <table className="reviews-table">
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Product Name</th>
                  <th>Product Image</th>
                  <th>Number of reviews</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((item,index)=>(<tr key={item._id}>
                  <td>{index+1}</td>
                  <td>{item.name}</td>
                  <td>
                    <img
                      src={item.image[0].url}
                      alt={item.name}
                      className="product-image"
                    />
                  </td>
                  <td>{item.numOfReviews}</td>
                  <td>
                    {item.numOfReviews>0 && (<button className="action-btn view-btn" onClick={()=>handleViewReviews(item._id)}> 
                      View Reviews
                    </button>)}
                  </td>
                </tr>))}
              </tbody>
            </table>

            {selectedProduct && reviews && reviews.length>0 && (<div className="reviews-details">
              <h2>Reviews for Product</h2>
              <table className="reviews-table">
                <thead>
                  <tr>
                    <th>Sl No</th>
                    <th>Reviewer Name</th>
                    <th>Rating</th>
                    <th>Comment</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {reviews.map((review,index)=>(<tr key={review._id}>
                    <td>{index+1}</td>
                    <td>{review.name}</td>
                    <td>{review.rating}</td>
                    <td>{review.comment}</td>
                    <td>
                      <button className="action-btn delete-btn" onClick={()=>handleDeleteReview(selectedProduct,review._id)}>
                        <Delete />
                      </button>
                    </td>
                  </tr>))}
                </tbody>
              </table>
            </div>)}
          </div>

          <Footer />
        </>
      )}
    </>
  );
}

export default ReviewsList;
