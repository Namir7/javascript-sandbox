function displayProfile(profile) {
  console.log(`
    Profle:
      name: ${profile.name}
      followers: ${profile.followers}
      following: ${profile.following}
  `);
}

function main() {
  console.log("start");

  const url = "https://api.github.com/users/user";
  const random = () => Math.round(Math.random());
  const p = fetch(url)
    .then((data) => {
      return data.json();
    })
    .then((body) => {
      displayProfile(body);
      return "hello";
    })
    .then(() => {
      throw new Error("err");
    })
    .catch(() => "_handled")
    .then((data) => {
      console.log("data: ", data);
      return 10;
    });
  const p_1 = Promise.resolve(15);
  const p_2 = new Promise((resolve, reject) => {
    const predicate = random();
    console.log("predicate: ", predicate);
    let result;
    if (predicate) {
      result = resolve(25);
    } else {
      result = resolve(-1);
    }
    console.log("end of p_2 constructor");
    console.log("result from p_2: ", result);
  });
  const p_3 = new Promise((resolve) => {
    console.log("from p_3 constructor");
    resolve(50);
  });
  console.log("p_1: ", p_1);
  console.log("p_2: ", p_2);
  console.log("p_3: ", p_3);
  Promise.allSettled([p, p_1, 100]).then((data) => {
    console.log("data: ", data);
  });
  console.log(Object.getOwnPropertyNames(Promise));
  //     "all",
  //     "allSettled",
  //     "any",
  //     "race",
  //   ----------------------------------------------------------------------

  Promise.reject(false).catch(() => {});
  new Promise((resolve) => {
    resolve();
    console.log("from p_1, task 1");
  })
    .then(() => {
      console.log("from p_1, callback_1");
    })
    .then(() => {
      console.log("from p_1, callback_2");
    });
  new Promise((resolve) => {
    resolve();
    console.log("from p_2, task 1");
  })
    .then(() => {
      console.log("from p_2, callback_1");
    })
    .then(() => {
      console.log("from p_2, callback_2");
    });
  Promise.resolve(() => {
    console.log("from .resolve");
  });

  console.log("end");
}
