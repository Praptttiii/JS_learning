console.log("hello this is async await program")
const pr = new Promise((resolve,reject)=>  {
    setTimeout(()=> resolve("promise resolved"),5000)
})

async function getData(){
    const val = await pr;
    console.log("after async await")
    console.log(val)
}
getData()