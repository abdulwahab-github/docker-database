const Category = require("../models/category");
const { sendResponse } = require("../utils/helper");

module.exports.createCategory = async (req, res) => {
  try {
    const category = await Category.create(req.body);
    res
      .status(201)
      .send(sendResponse(true, category, "Category created successfully"));
  } catch (error) {
    console.log(error);
    res.status(500).send(sendResponse(false, null, error.message));
  }
};

module.exports.getCategoryForFrontDisplay = async (req, res) => {
  try {
    const categories = await Category.aggregate([
      {
        $unwind: {
          path: "$subCategory",
          preserveNullAndEmptyArrays: true,
        },
      },

      {
        $group: {
          _id: "$category",
          subCategories: {
            $push: {
              title: "$subCategory.title",
              subCategoryName: "$subCategory.subCategoryType",
            },
          },
        },
      },

      {
        $project: {
          _id: 0,
          category: "$_id",
          subCategories: 1,
        },
      },
    ]);

    const processedCategories = categories.map((cat) => {
      const titleMap = {};

      cat.subCategories?.forEach((item) => {
        if (!item || !item.subCategoryName) return;

        const title = item.title || "";
        if (!titleMap[title]) {
          titleMap[title] = new Set();
        }
        titleMap[title].add(item.subCategoryName);
      });

      const subCategories = Object.entries(titleMap)
        .sort(([a], [b]) => a.localeCompare(b)) // Sort titles alphabetically
        .map(([title, nameSet]) => ({
          title,
          subCategoryNames: Array.from(nameSet).sort(), // Sort subcategory names
        }));

      return {
        category: cat.category,
        subCategories,
      };
    });

    // ✅ Sort final result list by category name
    const sortedCategories = processedCategories.sort((a, b) =>
      a.category.localeCompare(b.category)
    );

    const data = {
      status: true,
      data: sortedCategories,
      message: "Categories fetched successfully",
    };

    res
      .status(200)
      .send(sendResponse(true, data?.data, "Categories fetched successfully"));
  } catch (error) {
    console.error("Error in getCategoryForFrontDisplay:", error);
    res.status(500).send(sendResponse(false, null, error.message));
  }
};

module.exports.getCategory = async (req, res) => {
  try {
    const category = await Category.find({});
    res
      .status(200)
      .send(sendResponse(true, category, "Category fetched successfully"));
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};

module.exports.getCategoryById = async (req, res) => {
  const { id } = req.params;
  try {
    const category = await Category.findById(id);
    if (!category) {
      return res
        .status(404)
        .send(sendResponse(false, null, "Category not found"));
    }
    res
      .status(200)
      .send(sendResponse(true, category, "Category fetched successfully"));
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};

module.exports.updateCategory = async (req, res) => {
  const { id } = req.params;
  try {
    const category = await Category.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!category) {
      return res
        .status(404)
        .send(sendResponse(false, null, "Category not found"));
    }
    res
      .status(200)
      .send(sendResponse(true, category, "Category updated successfully"));
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};

module.exports.deleteCategory = async (req, res) => {
  const { id } = req.params;
  try {
    const category = await Category.findByIdAndDelete(id);
    if (!category) {
      return res
        .status(404)
        .send(sendResponse(false, null, "Category not found"));
    }
    res
      .status(200)
      .send(sendResponse(true, category, "Category deleted successfully"));
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};
