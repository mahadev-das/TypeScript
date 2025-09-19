"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Shape_1 = require("./Shape");
var Circle_1 = require("./Circle");
var Rectangle_1 = require("./Rectangle");
var mySchape = new Shape_1.Shape(44, 22);
var myCircle = new Circle_1.Circle(44, 66, 33);
var myRectangle = new Rectangle_1.Rectangular(444, 555, 666, 999);
var myarr = [];
myarr.push(mySchape);
myarr.push(myCircle);
myarr.push(myRectangle);
for (var _i = 0, myarr_1 = myarr; _i < myarr_1.length; _i++) {
    var tempshape = myarr_1[_i];
    console.log(tempshape.getInfo());
}
