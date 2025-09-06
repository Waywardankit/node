const express=require("express")
const app =express();
const path=require("path");
const userModel=require('./models/user');
const user = require("./models/user");
app.set("view engine","ejs")
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));

app.get("/read",async (req,res)=>{
  let users = await userModel.find();
  res.render("read",{users});
})
app.get("/index",(req,res)=>{
  res.render("index")
})

app.get("/delete/:id",async (req,res)=>{
  let users = await userModel.findOneAndDelete({_id: req.params.id});
  res.redirect("/read");
})
// app.get("/edit/:userid",async (req,res)=>{
//   let user = await userModel.findOne({id: req.params.userid});
//   res.render("edit",{user});
// })

app.post("/create",async (req,res)=>{
  let{name,email,image_url}=req.body;
  let createdUser =await userModel.create({
    name,
    email,
    image_url
  });

  res.redirect("/read");
})
app.listen(2000,()=>{
 console.log("hey man chal gya");
})