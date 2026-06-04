// EVENT LOOP COMPLETE LEARNING FILE

// SYNCHRONOUS CODE

function synchronousExample() {
  console.log("A");
  console.log("B");
  console.log("C");
}

// BASIC setTimeout

function basicSetTimeoutExample() {
  console.log("Start");

  setTimeout(() => {
    console.log("Timer Finished");
  }, 1000);

  console.log("End");
}

// setTimeout(0)

function setTimeoutZeroExample() {
  console.log("Start");

  setTimeout(() => {
    console.log("Timer");
  }, 0);

  console.log("End");
}

// MULTIPLE TIMERS

function multipleTimersExample() {
  console.log("Start");

  setTimeout(() => {
    console.log("Timer 1");
  }, 1000);

  setTimeout(() => {
    console.log("Timer 2");
  }, 0);

  console.log("End");
}

// BASIC PROMISE

function basicPromiseExample() {
  console.log("Start");

  Promise.resolve().then(() => {
    console.log("Promise");
  });

  console.log("End");
}

// PROMISE VS setTimeout

function promiseVsTimeoutExample() {
  console.log("Start");

  setTimeout(() => {
    console.log("Timeout");
  }, 0);

  Promise.resolve().then(() => {
    console.log("Promise");
  });

  console.log("End");
}

// MULTIPLE PROMISES

function multiplePromisesExample() {
  console.log("A");

  Promise.resolve().then(() => {
    console.log("B");
  });

  Promise.resolve().then(() => {
    console.log("C");
  });

  console.log("D");
}

// MULTIPLE PROMISES + TIMER

function multiplePromisesWithTimerExample() {
  console.log("A");

  setTimeout(() => {
    console.log("B");
  }, 0);

  Promise.resolve().then(() => {
    console.log("C");
  });

  Promise.resolve().then(() => {
    console.log("D");
  });

  console.log("E");
}

// PROMISE INSIDE TIMER

function promiseInsideTimerExample() {
  console.log(1);

  setTimeout(() => {
    console.log(2);

    Promise.resolve().then(() => {
      console.log(3);
    });
  }, 0);

  Promise.resolve().then(() => {
    console.log(4);
  });

  console.log(5);
}

// NESTED PROMISES

function nestedPromisesExample() {
  console.log("Start");

  Promise.resolve().then(() => {
    console.log("Promise 1");

    Promise.resolve().then(() => {
      console.log("Promise 2");
    });
  });

  console.log("End");
}

// BASIC ASYNC FUNCTION

async function basicAsyncFunctionExample() {
  console.log("Inside Async");
}

// ASYNC / AWAIT

async function asyncAwaitExample() {
  console.log("A");

  await Promise.resolve();

  console.log("B");
}

// ASYNC / AWAIT + TIMER

async function asyncAwaitWithTimerExample() {
  console.log("Start");

  setTimeout(() => {
    console.log("Timer");
  }, 0);

  console.log("A");

  await Promise.resolve();

  console.log("B");

  console.log("End");
}

// CALLBACK QUEUE ORDER

function callbackQueueOrderExample() {
  setTimeout(() => {
    console.log("First");
  }, 0);

  setTimeout(() => {
    console.log("Second");
  }, 0);

  setTimeout(() => {
    console.log("Third");
  }, 0);
}

// ADVANCED INTERVIEW QUESTION

function advancedInterviewQuestionExample() {
  console.log("1");

  setTimeout(() => {
    console.log("2");
  }, 0);

  Promise.resolve().then(() => {
    console.log("3");
  });

  Promise.resolve().then(() => {
    console.log("4");
  });

  console.log("5");
}

// ADVANCED EVENT LOOP

function advancedEventLoopExample() {
  console.log("A");

  setTimeout(() => {
    console.log("B");

    Promise.resolve().then(() => {
      console.log("C");
    });
  }, 0);

  Promise.resolve().then(() => {
    console.log("D");
  });

  console.log("E");
}

/*
HOW TO RUN

Uncomment ONLY ONE function call at a time.
*/

 synchronousExample();

 basicSetTimeoutExample();

// setTimeoutZeroExample();

// multipleTimersExample();

// basicPromiseExample();

// promiseVsTimeoutExample();

// multiplePromisesExample();

// multiplePromisesWithTimerExample();

// promiseInsideTimerExample();

// nestedPromisesExample();

// basicAsyncFunctionExample();

// asyncAwaitExample();

// asyncAwaitWithTimerExample();

// callbackQueueOrderExample();

// advancedInterviewQuestionExample();

// advancedEventLoopExample();