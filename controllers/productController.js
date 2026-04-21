
const Product = require("../models/Product");

exports.get = async(req,res)=>res.json(await Product.find());
exports.create = async(req,res)=>res.json(await Product.create(req.body));
exports.update = async(req,res)=>res.json(await Product.findByIdAndUpdate(req.params.id,req.body,{new:true}));
exports.delete = async(req,res)=>{await Product.findByIdAndDelete(req.params.id); res.json({msg:"deleted"})};
