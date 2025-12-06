function fetchSequently(urls) {
  const bodies = [];

  function fetchOne(url) {
    return fetch(url)
      .then((res) => res.json())
      .then((body) => {
        bodies.push(body);
      });
  }

  let p = Promise.resolve(undefined);

  for (const url of urls) {
    p = p.then(() => fetchOne(url));
  }

  return p.then(() => bodies);
}

function fetchParallel(urls) {
  return Promise.all(
    urls.map((url) =>
      fetch(url)
        .then((res) => res.json())
        .then((body) => body)
    )
  );
}

function main() {
  console.log("start");

  fetchSequently(["https://api.github.com/users/user"]).then((users) => {
    console.log(
      "data from seq: ",
      users.map((user) => ({
        login: user.login,
        id: user.id,
        publicRepos: user.public_repos,
      }))
    );
  });

  fetchParallel(["https://api.github.com/users/user"]).then((users) => {
    console.log(
      "data from parallel: ",
      users.map((user) => ({
        login: user.login,
        id: user.id,
        publicRepos: user.public_repos,
      }))
    );
  });

  console.log("end");
}

main();
