
const Student = require("../models/Student");

exports.get = async(req,res)=>res.render("index",{students: await Student.find()});
exports.add = async(req,res)=>{await Student.create(req.body); res.redirect("/students")};
exports.delete = async(req,res)=>{await Student.findByIdAndDelete(req.params.id); res.redirect("/students")};
