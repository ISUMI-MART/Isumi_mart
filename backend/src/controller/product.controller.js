import { ProductService } from "../service/product.service.js";
import { catchAsync } from "../util/catchAsync.js";

const productService = new ProductService();

export class ProductController {
  create = catchAsync(async (req, res) => {
    const body = req.validated.body;
    const product = await productService.createProduct(body);
    res.status(201).json({ success: true, data: product });
  });

  getAll = catchAsync(async (req, res) => {
    const filters = req.validated.query;

    const result = await productService.getAllProduct(filters);

    res.status(200).json({
      success: true,
      data: result,
    });
  });

  getById = catchAsync(async (req, res) => {
    const id = req.validated.params.id;
    const product = await productService.getProductById(id);
    res.json({ success: true, data: product });
  });
  update = catchAsync(async (req, res) => {
    const id = req.validated.params.id;
    const body = req.validated.body;
    const product = await productService.updateProduct(id, body);
    res.json({ success: true, data: product });
  });

  async deleteProduct(req, res) {
    try {
      const id = Number(req.params.id);

      const product = await productService.deleteProduct(id);

      res.status(200).json({
        message: "Product deleted successfully",
        product,
      });
    } catch (error) {
      console.error("Delete product error:", error);

      res.status(500).json({
        message: error.message || "Failed to delete product",
      });
    }
  }
}
