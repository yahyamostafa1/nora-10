 
function changeImg(img) {
 
  document.getElementById("mainImg").src = img.src;

 
  let items = document.querySelectorAll(".img-list li");
  items.forEach(function(item){
    item.classList.remove("active");
  });

  
  img.parentElement.classList.add("active");

}


 
function changeByDot(index){

  let imgs = document.querySelectorAll(".img-list img");
  let dots = document.querySelectorAll(".dot");

  
  document.getElementById("mainImg").src = imgs[index].src;

 
  dots.forEach(function(dot){
    dot.classList.remove("active");
  });
 
  dots[index].classList.add("active");

}


 
function selectColor(color){

  let colors = document.querySelectorAll(".color");

  colors.forEach(function(c){
    c.classList.remove("active");
  });

  color.classList.add("active");

}

 
function selectSize(size){

  let sizes = document.querySelectorAll(".size-list li");

  sizes.forEach(function(s){
    s.classList.remove("active");
  });

  size.classList.add("active");

}