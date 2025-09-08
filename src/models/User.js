const mongoose=require('mongoose')

const userSchema=new mongoose.Schema({
  name: String,
  email: String,
  team: String,
  canDraft: { type: Boolean, default: false },
  active: { type: Boolean, default: true },
})

const userModel=mongoose.model('User',userSchema)

module.exports=userModel