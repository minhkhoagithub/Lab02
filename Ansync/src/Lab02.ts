// A. Basics with Promises 
// 1. Create a Promise that returns the string "Hello Async" after 2 seconds.
const currentPromise = new Promise((resolve, reject) => {
  setTimeout(()=>{
    resolve("Hello Async");
},2000)
});

currentPromise.then((data)=>{
    // console.log("A.1")
    // console.log(data);
})
// 2. Write a function that returns a Promise resolving with the number 10 after 1 second.
const promise2 = new Promise((resolve, reject) => {
    setTimeout(()=>{
        resolve(10);
    },1000);
})

promise2.then((data)=>{
    // console.log("A.2")
    // console.log(data);
})

// 3. Write a function that rejects a Promise with the error "Something went wrong" after 1 second.
const promise3 = new Promise((resolve, reject)=>[
    setTimeout(()=>{
        reject("Something went wrong");
    },1000)
])

promise3.catch((error)=>{
    // console.log("A.3")
    // console.log(error);
})

// 4. Use .then() and .catch() to handle a Promise that returns a random number.
const promise4 = new Promise((resolve, reject)=>{
    // const condition = true;
    const num = Math.random();
    if(num!=null){
        resolve(num)
    } else{
        reject("err")
    }
})

promise4.then((data)=>{
    // console.log(data)
})
.catch((err)=>{
    // console.log(err)
})

// 5.Create a function simulateTask(time) that returns a Promise resolving with "Task done" after time ms.
function simulateTask(time: number):Promise<string>{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("Task done")
        },time)
    })
}

simulateTask(10000).then((data)=>{
    // console.log(data)
})

// 6. Use Promise.all() to run 3 simulated Promises in parallel and print the result.
// Promise.all() sẽ đợi tất cả các Promise thực hiên xong nếu 1 cái bị reject ngay lập tức chạy catch bỏ qua then và không quay lại
Promise.all([promise2,promise3,promise4])
    .then((result)=>{
        // console.log(result)
    })
    .catch((err)=>{
        // console.log(err)
    })

// 7. Use Promise.race() to return whichever Promise resolves first.
// Promise 3 chạy đầu tiên
Promise.race([promise2,promise3,promise4])
    .then((data)=>{
        // console.log(data)
    })
    .catch((err)=>{
        // console.log(err)
    })

// 8. Create a Promise chain: square the number 2, then double it, then add 5.
const promise8 = new Promise<number>((resolve,reject)=>{
    setTimeout(()=>{
        resolve(2*2)
    },2000)
})

promise8
    .then((data)=>{
        return data*2
    }) .then((data)=>{
        return data+5;
    }).then((data)=>{
        // console.log(data)
    }) .catch((err)=>{
        console.log(err)
    })

// 9. Write a Promise that reads an array after 1 second and filters even numbers.
const promise9 = new Promise <number[]> ((resolve, reject)=>{
    setTimeout(()=>{
        const arr: number[] = [];
        for (let i = 0; i < 10; i++) {
            const num = Math.floor(Math.random() * (50 - 5 + 1)) + 5;
            arr.push(num);
        }

        const arrEvenNum = arr.filter(num => num%2 === 0)
        if(arrEvenNum.length>0){
            resolve(arrEvenNum)
        } else{
            reject("Not found")
        }
    })
})

// promise9.then((data)=>{
//     console.log(data)
// }).catch((err)=>{
//     console.log(err)
// })
// 10. Use .finally() to log "Done" when a Promise finishes (success or failure).

const myPromise = new Promise<string>((resolve, reject) => {
  if (2 + 2 === 4) {
    resolve('Fulfilled');
  } else {
    reject('Rejected');
  }
});

// myPromise
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((err) => {
//     console.log(`${err.status} - ${err.errorType}: ${err.message}`);
//   })
//   .finally(() => console.log('Các thao tác đã kết thúc.'));

//   11. Convert Exercise 1 into async/await.
function convertEx1(): Promise<string>{
    return new Promise ((resolve, reject) => {
  setTimeout(()=>{
    resolve("Hello Async");
},2000)
});
}


async function run() {
   const result = await convertEx1()
    console.log(result)
}
//   run();
// 12. Write an async function that calls simulateTask(2000) and logs the result.

async function callSimulate() {
    const result = await simulateTask(2000);
    console.log(result)
}
// callSimulate()

// 13. Handle errors using try/catch with async/await.
function errPromise(): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject("Something went wrong!");
    }, 1000);
  });
}

async function runTask() {
  try {
    const result = await errPromise();
    console.log("Result:", result);
  } catch (error) {
    console.error("Caught an error:", error);
  } finally {
    console.log("Task finished (success or error).");
  }
}

// runTask();
// 14. Write an async function that takes a number, waits 1 second, and returns the number × 3.

async function takeNum(num:number) :Promise<number> {
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(num!=null){
                resolve(num*3)
            } else{
                reject("Num is null")
            }
        },1000)
    })  
}

async function runTakeNum() {
    const result = await takeNum(10);
    console.log(result)
}

runTakeNum();
