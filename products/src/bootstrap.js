import faker from 'faker';

const mount = (el) => {
  let products = '';
  for (let i = 0; i < 6; i++) {
    const name = faker.commerce.productName();
    products += `<div>${name}</div>`;
  }

  el.innerHTML = products;
}

if(process.env.NODE_ENV === 'development') {
  const elem = document.querySelector('#isolation-products')
  elem && mount(elem);
}

export {mount};