const Category = require("../models/category");
const cloudinary = require("../Config/cloudinary");

const createCategory = async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "category",
    });
    const category = await Category.create({
      name: req.body.name,
      des: req.body.des,
      image: result.secure_url,
      public_id: result.public_id,
    });
    res.status(201).json({ msg: "Category Creted Successfully..." });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error", error });
  }
};

const getAllCategory = async (req, res) => {
  try {
    const category = await Category.find();
    res.status(200).json({ msg: "All Category", category });
  } catch (error) {
    console.log(error);
  }
};

const updateCategory = async (req, res) => {
  try {
    const data = await Category.findById(req.params.id)
    if(!data) {
          res.status(404).json({ msg: "Category Not Found" });
    }
    let {name,des} = req.body
    
     if(!req.file) {
        await cloudinary.uploader.destroy(data.public_id)
        const result = await cloudinary.upload(req.file.path,
            {
                folder : 'category'
            }
        )
        data.name = name || data.name
        data.des = des || data.des
        data.image = result.secure_url
        data.public_id = result.public_id
        await data.save()
        res.status(200).json({ msg: "Category Updated Successfully..." });

     }else{
        data.name = name || data.name
        data.des = des || data.des
        await data.save()
        res.status(200).json({ msg: "Category Updated Successfully..." });
     }

  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error", error });
  }
};


const deleteCategory = async (req, res) => {
    try {
        const data = await Category.findById(req.params.id)
        if(!data) {
          return  res.status(404).json({ msg: "Category Not Found" });
        }
        await cloudinary.uploader.destroy(data.public_id)
        await data.remove()
        res.status(200).json({ msg: "Category Deleted Successfully..." });
}catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error", error });
  }
}