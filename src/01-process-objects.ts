import process = require("node:process");

const command = process.argv[2] ?? "start";

const shouldFail = process.argv.includes("--fail");
const shouldCrash = process.argv.includes("--crash");

process.on("exit", (Code) => {
  console.log(`process finished with exit code ${Code}`);
});

const runApp = (): void => {
  console.log({ command });
  if (shouldFail) {
    console.error("process failed with a fail flag --fail");
    process.exit(1);
  }
  if (shouldCrash) {
    console.error("process crashed with a crash flag --crash");

    process.exit(1);
  }
};

runApp();
