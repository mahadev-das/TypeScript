import { Shape } from "./Shape";
import { Circle } from "./Circle";
import { Rectangular } from "./Rectangle";


let mySchape=new Shape(44,22);
let myCircle=new Circle(44,66,33);
let myRectangle=new Rectangular(444,555,666,999);


let myarr:Shape[]=[];
myarr.push(mySchape);
myarr.push(myCircle)
myarr.push(myRectangle)

for(let tempshape of myarr){
    console.log(tempshape.getInfo())
}