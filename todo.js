 //Selecting 
 var ul = document.getElementById("list-container")
    var adding =document.getElementById("adding")
  function add()
  {
    var listitem= document.createElement("li")
    listitem.innerHTML= adding.value + "<button onclick='deleteitem(event)'>Delete</button>"
    ul.append(listitem)
  }

  function deleteitem(event)
  {
     event.target.parentElement.remove()
  }