const express = require("express");

const app = express();
const connectDB = require("./src/config/database")
const User = require("./src/models/user")
app.use(express.json())
app.post("/signup", async (req, res) => {
  const user = new User(req.body)
  try {
    await user.save();
    res.send("data saved")
  }
  catch (err) {
    res.status(500).send(`error sending ${err.message}`)
  }
})

app.get("/user", async (req, res) => {
  const user = await User.findOne({ emailId: req.body.emailId });
  if (user.lenght === 0) {
    res.status(401).send("Not found")
  } else {
    res.send(user)
  }
})
app.get("/feed", async (req, res) => {
  const user = await User.find({});
  if (user.lenght === 0) {
    res.status(401).send("Not found")
  } else {
    res.send(user)
  }
})


app.delete("/user", async (req, res) => {
  const userId = req.body.userId
  try {
    await User.findByIdAndDelete(userId);
    res.send("user delted succesfully")
  }
  catch (err) {
    res.status(400).send(err.message)
  }

})


app.patch("/user", async (req, res) => {
  const userId = req.body.userId
  try {
    await User.findByIdAndUpdate(userId);
    res.send("user dupdated succesfully")
  }
  catch (err) {
    res.status(400).send(err.message)
  }

})
connectDB().then(() => {
  console.log("database connected");
  app.listen(3000, () => {
    console.log("server is running")
  })
}).catch((err) => {
  console.log("Database cannot be connected")
})

