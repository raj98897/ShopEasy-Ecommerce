import express from 'express';
import {roleBasedAccess,verifyUserAuth} from '../middleware/userAuth.js';
import { createProducts, createReviewForProduct, deleteProduct, deleteReview, getAdminProducts,
     getAllProducts, getProductReviews, getSingleProduct, updateProduct } from '../controller/productController.js';
const router = express.Router();


router.route('/products').get(getAllProducts);
router.route('/admin/products').get(verifyUserAuth,roleBasedAccess("admin"),getAdminProducts);



router.route('/admin/product/create').post(verifyUserAuth,roleBasedAccess("admin"),createProducts);

router.route("/admin/product/:id")
.put(verifyUserAuth,roleBasedAccess("admin"),updateProduct)
.delete(verifyUserAuth,roleBasedAccess("admin"),deleteProduct);
router.route("/product/:id").get(getSingleProduct);
router.route("/review").put(verifyUserAuth,createReviewForProduct);
router.route("/admin/reviews").get(verifyUserAuth,getProductReviews,roleBasedAccess("admin")).delete(verifyUserAuth,roleBasedAccess("admin"),deleteReview);

export default router;