  const express = require("express");
  const app = express();
  app.use(express.urlencoded({ extended: true }))
  const mongoose = require("mongoose")
  const session = require("express-session")

  app.set("view engine", "ejs") 
  app.use("/public", express.static("public"))

  //Session
  app.use(session({
    secret: "secretKey",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 3600000 },
 }))

  //Connecting to MongoDB
  mongoose.connect("mongodb+srv://masahiro29:Kgit4pn1Kgit4pn1@cluster0.xrsayqt.mongodb.net/blogUserDatabase?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => {
        console.log("Success: Connected to MongoDB")
  })
  .catch((error) => {
        console.error("Failure: Unconnected to MongoDB")
  })

  //Defining Schema and Model
 const Schema = mongoose.Schema

 const BlogSchema = new Schema({
  title: String,
  summary: String,
  image: String,
  textBody: String,
 })

  const UserSchema = new Schema({
  name: {
   type: String,
   required: true
  },
  email: {
   type: String,
   required: true,
   unique: true
  },
  password: {
   type: String,
   required: true
 }
 })

const BlogModel = mongoose.model("Blog", BlogSchema)
const UserModel = mongoose.model("User", UserSchema)

//ブログ関係機能

//Create a blog
  // app.get("/blog/create", (req, res) => {
  //  
  //  res.render("blogCreate")
  // })

    app.get("/blog/create", (req, res) => {
   if(req.session.userId){
     res.render("blogCreate")
     //res.sendFile(__dirname + "/views/blogCreate.html")
   }else{
     res.redirect("/user/login")
   }
 })

  // app.post("/blog/create", (req, res) => {
  //  //console.log("POSTリクエストが実行されました")
  //  //console.log("reqの中身", req)
  //  console.log("reqの中身", req.body)

  //  BlogModel.create(req.body)
  //  .then(() => {
  //       console.log("データ書き込みが成功しました")
  //       res.send("ブログデータの投稿が成功しました")
  //   })
  //   .catch((error) => {
  //         console.log(error)
  //         console.log("データ書き込みが失敗しました")
  //   })
  // })
  app.post("/blog/create", (req, res) => {
   //console.log("reqの中身", req)
   console.log("reqの中身", req.body)

   BlogModel.create(req.body)
   .then(() => {
        res.redirect("/")
        //console.log("データ書き込みが成功しました")
        //res.send("ブログデータの投稿が成功しました")
    })
    .catch((error) => {
        res.render("error", {message: "/blog/createのエラー"})
        //console.log(error)
        //console.log("データ書き込みが失敗しました")
    })
  })


// Read All blogs
  // app.get("/", async(req, res) => {
  //   const allBlogs = await BlogModel.find()  
  //   console.log("reqの中身：", req)
  //   //console.log("allBlogsの中身：", allBlogs)
  //   //res.send("全ブログデータを読み取りました")
  //   res.render("index", {allBlogs})
  // })
  app.get("/", async(req, res) => {
    const allBlogs = await BlogModel.find()  
    res.render("index", {
       allBlogs: allBlogs,
       session: req.session.userId
     })
    //console.log("reqの中身：", req)
    //console.log("allBlogsの中身：", allBlogs)
    //res.send("全ブログデータを読み取りました")
    //res.render("index", {allBlogs})
  })

// Read Single blog
  // app.get("/blog/:id", async(req, res) => {
  //   //console.log(req.params.id)
  //   const singleBlog = await BlogModel.findById(req.params.id)
  //   console.log("singleBlogの中身：", singleBlog)
  //   //res.send("個別の記事ページ")
  //   res.render("blogRead", {singleBlog})
  // })
  //-----------
  // app.get("/blog/:id", async(req, res) => {
  //     const singleBlog = await BlogModel.findById(req.params.id) 
  //     res.render("blogRead", {
  //         singleBlog: singleBlog, 
  //         session: req.session.userId
  //     })
  // })   
  //------------
  app.get("/blog/:id", async(req, res) => {
    const singleBlog = await BlogModel.findById(req.params.id)
    res.render("blogRead", {
       singleBlog: singleBlog,
       session: req.session.userId
     })
  })

// Update blog
  app.get("/blog/update/:id", async(req, res) => {
   const singleBlog = await BlogModel.findById(req.params.id)
   //console.log("singleBlogの中身：", singleBlog)
   //res.send("個別の記事編集ページ")
   res.render("blogUpdate", {singleBlog})
  })

  // app.post("/blog/update/:id", (req, res) => {
  //  BlogModel.updateOne({_id:req.params.id}, req.body)
  //  .then(() => {
  //       console.log("データ編集が成功しました")
  //       res.send("ブログデータ編集が成功しました")
  //   })
  //   .catch((error) => {
  //         console.log(error)
  //         console.log("ブログデータ編集が失敗しました")
  //   })
  // })
  app.post("/blog/update/:id", (req, res) => {
   BlogModel.updateOne({_id:req.params.id}, req.body)
   .then(() => {
        res.redirect("/")
    })
    .catch((error) => {
        res.render("error", {message: "/blog/updateのエラー"})
    })
  })

// Delete blog
  app.get("/blog/delete/:id", async(req, res) => {
   const singleBlog = await BlogModel.findById(req.params.id)
   //console.log("singleBlogの中身：", singleBlog)
   //res.send("個別の記事削除ページ")
   res.render("blogDelete", {singleBlog})
  })

  // app.post("/blog/delete/:id", (req, res) => {
  //  BlogModel.deleteOne({_id:req.params.id})
  //  .then(() => {
  //       console.log("データ削除が成功しました")
  //       res.send("ブログデータ削除が成功しました")
  //   })
  //   .catch((error) => {
  //         console.log(error)
  //         console.log("ブログデータ削除が失敗しました")
  //   })
  // })
  app.post("/blog/delete/:id", (req, res) => {
   BlogModel.deleteOne({_id:req.params.id})
   .then(() => {
        res.redirect("/")
        //console.log("データ削除が成功しました")
        //res.send("ブログデータ削除が成功しました")
    })
    .catch((error) => {
        res.render("error", {message: "/blog/deleteのエラー"})
        //console.log(error)
        //console.log("ブログデータ削除が失敗しました")
    })
  })

// Create User
app.get("/user/create", (req, res) => {
  res.render("userCreate")
})

  // app.post("/user/create", (req, res) => {
  //  UserModel.create(req.body)
  //  .then(() => {
  //       console.log("ユーザーデータ書き込みが成功しました")
  //       res.send("ユーザーデータの登録が成功しました")
  //   })
  //   .catch((error) => {
  //        console.log("ユーザーデータ書き込みが失敗しました")
  //        res.send("ユーザーデータ登録が失敗しました")
  //   })
  // })
  app.post("/user/create", (req, res) => {
   UserModel.create(req.body)
   .then(() => {
        res.redirect("/user/login")
        //console.log("ユーザーデータ書き込みが成功しました")
        //res.send("ユーザーデータの登録が成功しました")
    })
    .catch((error) => {
        res.render("error", {message: "/user/createのエラー"})
        //console.log("ユーザーデータ書き込みが失敗しました")
        //res.send("ユーザーデータ登録が失敗しました")
    })
  })

// Login
app.get("/user/login", (req, res) => {
  res.render("login")
})

// app.post("/user/login", (req, res) => {
//   UserModel.findOne({email: req.body.email})
//    .then((savedData) => {
//         //console.log(savedData)
//        if(savedData){
//          if(req.body.password === savedData.password){
//            req.session.userId = savedData._id.toString() 
//            res.send("ログイン成功")
//          } else {
//            res.send("パスワードが間違っています")
//          }
//        } else{
//         res.send("ユーザーが存在していません")
//       }
//     })
//     .catch((error) => {
//         res.send("エラーが発生しました")
//     })
// })
app.post("/user/login", (req, res) => {
  UserModel.findOne({email: req.body.email})
   .then((savedData) => {
        //console.log(savedData)
       if(savedData){
         if(req.body.password === savedData.password){
           req.session.userId = savedData._id.toString()
           res.redirect("/")
           //res.send("ログイン成功")
         } else {
           //res.send("パスワードが間違っています")
           res.render("error", {message: "/user/loginのエラー：パスワードが違います"})
         }
       } else{
        //res.send("ユーザーが存在していません")
          res.render("error", {message: "/user/loginのエラー：ユーザーが存在していません"})
      }
    })
    .catch((error) => {
        //res.send("エラーが発生しました")
        res.render("error", {message: "/user/loginのエラー：エラーが発生しました"})
    })
})

  // Connecting to port
  const port = process.env.PORT || 3000 

  app.listen(port, () => {  
    console.log(`Listening on ${port}`) ;
  })