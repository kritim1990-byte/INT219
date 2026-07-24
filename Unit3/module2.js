// Import functions
import { add, multiply,greet } from "./module1.js";

console.log(add(2, 3));       
console.log(multiply(2, 3));  
console.log(greet());

























//we exported one default object
//module1 is a variable name that stores the default export from module1.js

import module1 from "./module1.js";

console.log(module1.add(2, 3));       
console.log(module1.multiply(2, 3)); 
console.log(module1.greet()) ;





















// Import everything as a namespace object
import * as StringUtils from "./module1.js";

console.log(StringUtils.toUpper("hello"));      
console.log(StringUtils.toLower("WORLD"));      
console.log(StringUtils.capitalize("kriti"));  