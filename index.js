//alert("mammamamama")
fetch('https://countries.dev/countries')
  .then(response => response.json())
  .then(json =>{

    json.forEach(counteris => {

        let btn=document.createElement("button");
        btn.innerHTML=counteris.name;
        document.body.appendChild(btn);

        let img=document.createElement("img");
        img.src=counteris.flags.png;
        document.body.appendChild(img);

        let btn1= document.createElement("div");
        btn1.innerHTML=counteris.population;
        document.body.appendChild(btn1);


       const express =require("express");
       const app=express();
       app.use(express.static(__dirname));
       app.listen(process.env.PORT ||3000);       
        
    });

  })
