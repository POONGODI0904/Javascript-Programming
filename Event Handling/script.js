function showMessage()
{
    document.getElementById("msg").innerHTML="Button Clicked";
}

function changeColor()
{
    document.getElementById("title").style.color="red";
}

function changeBg()
{
    document.body.style.backgroundColor = "lightblue";
}

let box=document.getElementById("box");
box.addEventListener("mouseover",function()
{
    box.style.background = "yellow";
});

box.addEventListener("mouseout",function()
{
    box.style.background = "white";
});

document.getElementById("btn").addEventListener("dbclick",function()
{
    alert("Double Clicked");
});

document.getElementById("inputBox").addEventListener("keydown",function()
{
    console.log("Key Pressed");
});

let text=
document.getElementById("text");

text.addEventListener("keyup",function()

{
    document.getElementById("count").innerHTML=text.value.length;
});

document.getElementById("course").addEventListener("change",function()

{
    document.getElementById("result").innerHTML = this.value;
});

document.getElementById("myForm").addEventListener("submit",function(event)
{
    event.preventDefault();

    let name=
    document.getElementById("name").value;

    if(name === "")
    {
        alert("Name Required");
    }
});

document.getElementById("themeBtn").addEventListener("click",function()
{
    document.body.classList.toggle("dark");
});

document.getElementById("btn").addEventListener("click",function()
{
    let img=document.getElementById("img");
    
    if(img.style.display === "none")
    {
        img.style.disply = "block";
    }
    else
    {
        img.style.display = "none";
    }
});