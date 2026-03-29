let x=document.getElementById("box1");
x.addEventListener("click",function()
{
    x.style.backgroundColor="red";
})
x.addEventListener("mousemove",function()
{
    x.style.backgroundColor="white";
})

let y=document.getElementById("box2");
y.addEventListener("click",function()
{
    y.style.backgroundColor="blue";
})
y.addEventListener("mousemove",function()
{
    y.style.backgroundColor="white";
})

let z=document.getElementById("box3");
z.addEventListener("click",function()
{
    z.style.transform="rotate(360deg)";
    z.style.backgroundColor="black";
})
z.addEventListener("mousemove",function()
{
    z.style.transform="rotate(-360deg)";
    z.style.backgroundColor="white";
})


let u=document.getElementById("box4");
u.addEventListener("click",function()
{
    u.style.transform="rotate(360deg)";
    u.style.backgroundColor="orange";
})
u.addEventListener("mousemove",function()
{
    u.style.transform="rotate(-360deg)";
    u.style.backgroundColor="white";
})
