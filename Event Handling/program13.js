document.getElementById("btn").addEventListener("click",function()
{
    let colors=
    ["red","green","blue","orange"];

    let random=
    Math.floor(Math.random() * colors.length);

    document.body.style.background=colors[random];
});

e.target.value;
