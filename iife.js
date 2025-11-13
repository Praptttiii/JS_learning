// to immediatel call the function once declared to reduce the global pollution
//two iife in one single file 

//named iife
(function welcomeSpeech(){
    console.log("Hello Everyone Good Evening");
})();

//no named iife + parametered iife
(
   (name) => {
    console.log(name)
   }
)("Prapti")