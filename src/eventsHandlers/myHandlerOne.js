const myHandlerOne = (event) => {
  console.log(`Processing event ${event.key} in myHandlerOne.js`);
  console.log(event);
  return { "status": "event processed correctly" }
}

module.exports = myHandlerOne;