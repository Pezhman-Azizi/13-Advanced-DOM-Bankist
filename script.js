'use strict';

///////////////////////////////////////
// Modal window

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');

const openModal = function (e) {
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
// ---------------------------------------------------- 198. Selecting, creating and deleting elements
/*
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


/////////////////////////////// before and after

// header.before(message);
// header.after(message);


/////////////////////////////// Delete Elements

document.querySelector('.btn--close-cookies').addEventListener('click', function(){
  // message.remove();

// back then it looked like the following:
  message.parentElement.removeChild(message);
})

*/
// ---------------------------------------------------- 199. Styles attributes and classes:
/*
// Styles:

message.style.backgroundColor = '#37373d';
message.style.width = '120%'
// above lines set the inline style property

// Now you might think that we are able to also READ styles using this,so using the style property,but let's see what's gonna happen. So message.style, and let's say we want to get the height.So let's see what we get. And we get, well, basically nothing.And that's because using the style property like this here only works for INLINE STYLES that we set ourselves also using the style property.

console.log(message.style.height); // logs => nothing

// But lets read the existing inline style:
console.log(message.style.backgroundColor); // logs => rgb(55, 55, 61)

// so the styles that are in CSS can't be read this way. it only works for `existing- inline` styles. for example color property on message element:

console.log(message.style.color) // logs => nothing

// Now we can still get the styles if we really want to. All we need to do is to use the getComputedStyle function.

console.log(getComputedStyle(message).color);
// since it is computed it also works for the styles that we did not declare it  manually in our CSS. for example height is no where to be found in the CSS:
console.log('computed height:', getComputedStyle(message).height); // it returns a sting tho

// lets amend the height
message.style.height = getComputedStyle(message).height + 40 + 'px' //since computed style return string we need to extract a number outta string. Down below sa ys how:
console.log(message.style.height); // returns nothing the value is string: but there is a way to fix it. using Number.parseFloat

message.style.height = Number.parseFloat(getComputedStyle(message).height, 10) + 30 + 'px';
console.log('calculated number data type:', message.style.height);

// CSS custom properties. CSS variables: very similar to variables in JS. meaning that if we can change them where they are in the css, and they all change in many places in the CSS respectfully.
//  lets manipulate them with JS. in the CSS file they are called root. On the other hand in JS the equivalent for the root element of DOM is HTML element or `document.documentElement`
document.documentElement.style.setProperty('--color-primary', 'orangered')
// what is does is that wherever we have used the `--color-primary` which was a greenish kinda color now turns to orangered.
// since it is a css property then we can not change it with `style.backgroundColor`! we would change it with setProperty the we pass the name of the property and then the value.



//--------------------------------------  Attributes:
// 1, Reading attributes

const logo = document.querySelector('.nav__logo')
console.log(logo);
console.log(logo.alt);
console.log(logo.src); //=>http://127.0.0.1:5500/img/logo.png is the absolute source. more about this later ;)

// it only works for standard attributes. for example it doesn't work for logo.designer, where designer is just a generative attribute.
console.log(logo.designer);
// there is a fix to that of course as follows:
console.log(logo.getAttribute('designer'));


// For class attribute we should do as follows:
console.log(logo.className);


// 2, Writing:

logo.alt = 'beautiful minimalist';//check the HTML from element dev tool

// there is a opposite of getAttribute:
logo.setAttribute('company', 'Bankist');

// we can get the relative address to the src attribute, which is relative to the folder where the HTMLfile is located.
console.log(logo.getAttribute('src')); //=> img/logo.png

// also works for the href attribute in the anchor element

const link = document.querySelector('.twitter-link')
console.log(link.href);
console.log(link.getAttribute('href'));
// since they are both absolute attributes then they are the same
// but different story for nor absolute ones
const link2 = document.querySelector('.nav__link--btn')
console.log(link2.href); // => http://127.0.0.1:5500/index.html#
console.log(link2.getAttribute('href')); //=> #

// -----------------------------------data attributes:

// We have special attributes that store the data from the user interface(in HTML code). they start with the keyword, data. And they are stored in an object called dataset.
console.log(logo.dataset.versionNumber);

// -----------------------------------classes
// Reading
logo.classList.add('c', 'j')
logo.classList.remove('c', 'j')
logo.classList.toggle('c', 'j')
logo.classList.contains('c', 'j')

// writing
// don't use: cuz it over writes the existing classes;
logo.className = 'jonas'
*/
//--------------------------------------------------------------------200-implementing smooth scrolling

const btnScrollTo = document.querySelector('.btn--scroll-to');
const section1 = document.querySelector('#section--1');

btnScrollTo.addEventListener('click', function(e){
  const s1coords = section1.getBoundingClientRect();
  console.log('s1coords', s1coords);
  console.log(e.target.getBoundingClientRect());
  //e.target shows the coordinates of the thing that we have attached the event to. In this case is the btn (learn more button)
  // getBoundingClientRect is relative to position of the element on the visible view port.

  console.log('current scroll position (x/y)', window.scrollX, window.scrollY);
  // x is The number of pixels the document has been scrolled horizontally from the very left edge.
  // y is The number of pixels the document has been scrolled vertically from the very top edge.
  // Browser starts at (0,0) when the page first loads and you’re at the top-left corner. Every time you scroll:
  // Moving right increases pageXOffset.
  // Moving down increases pageYOffset.

  console.log('height/width viewport',
    document.documentElement.clientHeight,
    document.documentElement.clientWidth
  );

  //scrolling
  window.scrollTo(s1coords.left + window.scrollX, s1coords.top + window.scrollY);

  // So to implement smooth scrolling like this, we need to specify an object with the left top and behavior properties.
  // window.scrollTo({
  //   left: s1coords.left + window.scrollX,
  //   top: s1coords.top + window.scrollY,
  //   behavior: 'smooth'
  // });



  // Modern way of doing scrolling. we need to pass an object as before (like the old way).
  section1.scrollIntoView({behavior: 'smooth'})
});


//--------------------------------------------------------------------201-types-of-events-and-event-handlers
/*
const h1 = document.querySelector('h1')

const alertH1 = function(e){
  alert('addEventListener: Great! You are reading the heading');

}

h1.addEventListener('mouseenter', alertH1)

setTimeout(() => {
  h1.removeEventListener('mouseenter', alertH1)
}, 3000);
*/
// ----------------------------------------------------------------202. Event Propagation: Bubbling and Capturing
// Summary
// When the browser loads an HTML (and CSS) file, it parses the HTML and creates the DOM — a live, tree-structured object model of the page stored in memory. Each element becomes a node in this tree, and these nodes are full JavaScript objects with:

// Properties describing the element (e.g., id, className, textContent).

// Methods to manipulate it (e.g., .append(), .remove()).

// Event capabilities so the element can respond to user actions and browser changes (e.g., clicks, input, scroll).

// Because the DOM is live, any changes made via JavaScript are instantly reflected in the rendered page.


// ----------------------------------------------------------------203. Event Propagation in practice

// rgb(255, 255, 255)
const randomInt = (min, max) => Math.floor(Math.random() * (max-min +1) + min)
const randomColor = () => `rgb(${randomInt(0, 255)}, ${randomInt(0, 255)}, ${randomInt(0, 255)})`
console.log(randomColor(0, 255));

document.querySelector('.nav__link').addEventListener('click', function(e){
  console.log('LINK');
  this.style.backgroundColor = randomColor();
  console.log(this);
});

document.querySelector('.nav__links').addEventListener('click', function(e){
  console.log('LINK');
  this.style.backgroundColor = randomColor();
  console.log(this);
});

document.querySelector('.nav').addEventListener('click', function(e){
  console.log('LINK');
  this.style.backgroundColor = randomColor();
  console.log(this);
});
