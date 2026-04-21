
const r=require("express").Router();
const c=require("../controllers/catalogController");
r.get("/",c.get);
r.get("/aggregation",c.aggregate);
module.exports=r;
