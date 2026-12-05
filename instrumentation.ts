// On purpose: the server process exits as soon as it starts inside the function runtime.
// The build itself succeeds, so this exercises "deployed but never came up".
export function register() {
  if (process.env.AWS_LAMBDA_HTTP_ENDPOINT) {
    console.error('fixture: exiting at startup on purpose (broken-start branch)')
    process.exit(1)
  }
}
