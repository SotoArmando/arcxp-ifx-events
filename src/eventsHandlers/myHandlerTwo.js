const resolveAfter2Seconds = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('Promise resolved.');
    }, 2000);
  });
}

const myHandlerTwo = async (event) => {
  // Customer logic
  const result = await resolveAfter2Seconds();
  console.log(event)
  console.log(result)
  console.log(`my logic two`);
}
  
module.exports = myHandlerTwo;