'use strict';

///////////////////////////////////////
// Modal window

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');

const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

btnsOpenModal.forEach(btn =>{
  btn.addEventListener('click', openModal)
})

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

// ---------------------------------------------------- How the DOM really works
// ---------------------------------------------------- Selecting, creating and deleting elements

// selecting elements:
console.log(document.documentElement);
console.log(document.head);
console.log(document.body);

document.querySelector('.header')
const allSection = document.querySelectorAll('.section')
console.log(allSection);

console.log(document.getElementById('section--1'));

const allButtons = document.getElementsByTagName('button')
console.log(allButtons);

console.log(document.getElementsByClassName('btn'));


// creating and inserting elements
// .insertAdjacentHTML

const message = document.createElement('div');

// creates a DOM element
// And then here we need to pass in the string of basically the tag name. So I want to create a div here now. And so this (.createElement) will return a DOM element that we can then save somewhere. Now that element is not yet anywhere in our DOM. All this is is a DOM object that we can now use to do something on it but it is not yet in the DOM itself. So it's nowhere to be found on our webpage here, okay? If we want it on the page then we need to manually insert it into the page. But first let's actually do something with it. So for example, we can add classes.And so now this is like any other selection that we have, okay?
//  So if we have an element in our DOM and select it for example, using query selector here like this then the result is also a DOM object that we can use in our code. so here message is an object that represent a DOM element. so we can just like before use classList (method ) on it.
message.classList.add('cookie-message');
console.log(message);

// we can add text to it
// message.textContent = 'we use cookies for improved functionality and analytics.'


message.innerHTML =
  'we use cookies for improved functionality and analytics. <button class="btn btn--close-cookies"> Got it!</button>'
  console.log(message);

  // Now we have the element and we need to insert it to the DOM:

const header = document.querySelector('.header')
header.prepend(message);
// prepend adds the first child of header element here
header.append(message);
// append: last child

// doing prepend and append together causes to message to move, meaning the DOM element can only exist once!

// what happens if we actually wanna inset multiple copy of the same element: In that case we should copy the first element
// header.append(message.cloneNode(true))

header.before(message);
header.after(message);


// Delete Elements

document.querySelector('.btn--close-cookies').addEventListener('click', function(){
  message.remove();
})
