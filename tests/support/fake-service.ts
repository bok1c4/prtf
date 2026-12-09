// Test support, not a requirement: starts the fake of the ask-boris service
// that ask-boris keeps (its R-046; C-006, "Conformance"), from the copy in
// the fixture workspace, on a free port. Python's standard library only.
import { spawn } from "node:child_process";
import { join } from "node:path";

export const FAKE_DIR = join(process.cwd(), "tests/fixtures/workspace/ask-boris");

export type Fake = { url: string; stop: () => Promise<void> };

/** `args`: for example `--origin https://bok1c4.com` or `--question-delay 2`. */
export function startFake(args: string[] = []): Promise<Fake> {
  const child = spawn("python3", ["-u", "-m", "ask_boris.fake_service", "--port", "0", ...args], { cwd: FAKE_DIR, stdio: ["ignore", "pipe", "pipe"] });
  const stop = () =>
    new Promise<void>((done) => {
      if (child.exitCode !== null) return done();
      child.once("exit", () => done());
      child.kill();
    });
  return new Promise((resolve, reject) => {
    let out = "";
    const timer = setTimeout(() => reject(new Error(`the fake did not start: ${out}`)), 10_000);
    child.stdout.on("data", (chunk) => {
      out += chunk;
      const url = out.match(/on (http:\/\/127\.0\.0\.1:\d+)/)?.[1];
      if (url) {
        clearTimeout(timer);
        resolve({ url, stop });
      }
    });
    child.stderr.on("data", (chunk) => (out += chunk));
    child.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`the fake stopped (${code}): ${out}`));
    });
  });
}
