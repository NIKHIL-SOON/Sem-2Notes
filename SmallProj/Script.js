// 1. Select the elements correctly
let grnt = document.querySelector('.GrandParent');
let prnt = document.querySelector('.Parent');
let chld = document.querySelector('.child');
let log = document.querySelector('.Output'); 


grnt.addEventListener("click", function() {
   let para = document.createElement('p');
   para.innerText = "GrandParent Capturing";
   log.appendChild(para);
   
}, true);


prnt.addEventListener("click", function() {
    let para2 = document.createElement('p');
    para2.innerText = "Parent Capturing";
    log.appendChild(para2);
}, true);

// 4. Child Listener
chld.addEventListener("click", function(e) {
   let para3 = document.createElement('p');
   para3.innerText = "Child Capturng";
   log.appendChild(para3);
  
}, true);

let clearBtn = document.querySelector('#btn');
clearBtn.addEventListener("click", function() {
    log.innerHTML = '';
});




grnt.addEventListener("click", function() {
   let para = document.createElement('p');
   para.innerText = "GrandParent Bubbling";
   log.appendChild(para);
}, false);


prnt.addEventListener("click", function() {
    let para2 = document.createElement('p');
    para2.innerText = "Parent Bubbling";
    log.appendChild(para2);
}, false);

// 4. Child Listener
chld.addEventListener("click", function(e) {
   let para3 = document.createElement('p');
   para3.innerText = "Child Bubbling";
   log.appendChild(para3);
  e.stopPropagation();
}, false);