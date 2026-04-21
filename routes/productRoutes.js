
const r=require("express").Router();
const c=require("../controllers/productController");
r.get("/",c.get);
r.post("/",c.create);
r.put("/:id",c.update);
r.delete("/:id",c.delete);
module.exports=r;
