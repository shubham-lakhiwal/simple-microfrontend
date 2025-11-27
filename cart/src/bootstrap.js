import faker from 'faker';

const mount = (el) => {
  let cartText = `<div>You have ${faker.random.number(20)} items in cart</div>`
  el.innerHTML = cartText;
}

if(process.env.NODE_ENV === 'development') {
  const elem = document.querySelector('#isolation-cart')
  elem && mount(elem);
}

export { mount }