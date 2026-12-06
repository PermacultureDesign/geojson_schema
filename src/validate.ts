import { execSync } from "child_process";

export class ExecResult {
  private _exitCode: number;
  private _stdout: string;
  private _stderr: string;
  private _stdout_lines: string[];
  private _stderr_lines: string[];

  constructor(exitCode: number, stdout: string, stderr: string = "") {
    this._exitCode = exitCode;
    this._stdout = stdout;
    this._stderr = stderr;

    // parse stdout (split on newline and set split results to _stdout_lines)
    this._stdout_lines = stdout.split("\n");

    // parse stderr (split on newline and set split results to _stderr_lines)
    this._stderr_lines = stderr.split("\n");
  }

  public get exitCode() {
    return this._exitCode;
  }

  public get stdout() {
    return this._stdout;
  }

  public get stderr() {
    return this._stderr;
  }

  public get stdout_lines() {
    return this._stdout_lines;
  }

  public get stderr_lines() {
    return this._stderr_lines;
  }
}

export function runLinkMLValidate(
  schemaPath: string,
  dataPath: string,
  targetClass: string = ""
): ExecResult {
  let command;
  if (targetClass !== "") {
    command =
      "linkml-validate -s " +
      schemaPath +
      " " +
      dataPath +
      " --target-class " +
      targetClass;
  } else {
    command = "linkml-validate -s " + schemaPath + " " + dataPath;
  }
  try {
    const stdout = execSync(command).toString();
    return new ExecResult(0, stdout);
  } catch (error: any) {
    return new ExecResult(
      error.status,
      error.stdout.toString(),
      error.stderr.toString()
    );
  }
}
