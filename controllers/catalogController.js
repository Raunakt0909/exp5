
const Catalog = require("../models/Catalog");

exports.get = async(req,res)=>res.json(await Catalog.find());

exports.aggregate = async(req,res)=>{
 const data = await Catalog.aggregate([
  {$project:{name:1, avgRating:{$avg:"$reviews.rating"}}}
 ]);
 res.json(data);
};
