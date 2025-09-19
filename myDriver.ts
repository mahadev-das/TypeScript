import {Circle} from './Circle.js'
import {Shape} from './Shape.js'
import { Rectangular } from './Rectangle.js';

let myCircle=new Circle(44,66,33);
console.log(myCircle.getInfo())

let mySchape=new Shape(44,66);
console.log(mySchape.getInfo());
console.log(mySchape.x);

let myRectangle=new Rectangular(444,555,666,999);
console.log(myRectangle.getInfo());



