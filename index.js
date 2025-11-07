const express = require("express");
const users = require("./MOCK_DATA.json");
const fs = require("fs") ;
const app = express();
const PORT = 1233;

app.get("/api/user", (req, res) => {
  // send the users array (MOCK_DATA.json) as JSON
  return res.json(users);
});

app.get("/users", (req, res) => {
  const html = `
    <ul>
      ${users.map((user) => `<li>${user.first_name}</li>`).join('')}
    </ul>
  `;
  return res.send(html);
});

app.get("/api/users/:id", (req, res) => {   // <-- fixed here
  const id = Number(req.params.id);
  const user = users.find((user) => user.id === id);
  return res.json(user);
});
//grouping here done when same route is ;;;
app.route("/api/users/:id").get( (req, res) => {   // <-- fixed here
  const id = Number(req.params.id);
  const user = users.find((user) => user.id === id);
  return res.json(user);
}).put((req,res) =>{
     return res.json({ status : "pending"}) ;
})
//middle ware 
app.use((req, res ,next)=> {
  console.log("hello world") ;
  next() ;
})
app.post("/api/users", (req ,res)=>{
  const body = req.body ;
  users.push({...body , id: users.length+1}) ;
  fs.writeFile("./MOCK_DATA.json" , JSON.stringify(users) ,(err , data)=>{
    return res.json({status: "pending"}) ;
  }) ;
}) ;

app.listen(PORT, () => console.log('server is started'));
