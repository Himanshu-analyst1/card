var people=[
    { name:"Virat Kohli", added:false},
    {name:"Rohit Sharma", added:false},
    {name:"Ms Dhoni",added:false}
]

var h1=document.querySelector("h1")
var p= document.querySelector("p")
var add=document.querySelector(".add")
var next=document.querySelector(".next")


var i=0;







function updateUi(){
    h1.textContent = people[i].name

    if(people[i].added){
        p.textContent = "successfully added"
        p.style.color = "green"
        add.textContent = "Remove"
    } else {
        p.textContent = "Stranger"
        p.style.color = "white"
        add.textContent = "Add Friend"
    }
}

add.addEventListener("click", function(){

    people[i].added = !people[i].added

    updateUi()

})

next.addEventListener("click", function(){

    i++

    if(i >= people.length){
        i = 0
    }

    updateUi()

})







