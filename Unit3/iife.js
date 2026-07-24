//sum of two numbers

(function add(a,b){
    console.log("sum is",a+b);
})(10,5);





















const appConfig = (function () {
    //  Private variables
    let apiKey = "123ABC";
    let version = "1.0";

    console.log("App configuration initialized");

    
    return {
        getApiKey: function () {
            return apiKey;
        },
        getVersion: function () {
            return version;
        }
    };
})();

console.log(appConfig.getApiKey());
console.log(appConfig.getVersion());

//IIFE + Closures → for data hiding (encapsulation)