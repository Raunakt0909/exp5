
const r=require("express").Router();
const c=require("../controllers/studentController");
r.get("/",c.get);
r.post("/",c.add);
r.get("/delete/:id",c.delete);
module.exports=r;
