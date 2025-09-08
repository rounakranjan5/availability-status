const express=require('express')
const app=express()
const connectDb=require('./config/database')
const User=require('./models/User')

app.use(express.json())



app.post('/user',async (req,res)=>{
    const user=new User(req.body)
    await user.save()
    res.json(user)
})

app.get('/users',async (req,res)=>{
    const users=await User.find()
    res.json(users)
})

app.delete('/user/:id',async (req,res)=>{
    const {id}=req.params
    await User.findByIdAndDelete(id)
    res.json({message: 'User deleted successfully'})
})

connectDb()
.then(() => {
    console.log("Db connection successfull");
    app.listen(7777,()=>{
    console.log("Listening at PORT 7777");
})

})
.catch((err) => {
    console.log("Db connection failed :", err);
})