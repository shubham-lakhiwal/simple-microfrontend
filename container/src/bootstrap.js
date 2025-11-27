import faker from 'faker';
import { mount } from 'products/ProductsIndex';
import {mount as cartMount} from 'cart/CartIndex';

console.log(faker.random.number(20), "{{{{{{")
mount(document.querySelector('#dev-products'));
cartMount(document.querySelector('#devCart'))
console.log('Container!!!');
