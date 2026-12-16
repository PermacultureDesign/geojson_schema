import { execSync } from "child_process";

const pydanticValidatePath = "build/pydantic_validate_geojson_schema.py";

export class ExecResult {
  private _exitCode: number;
  private _stdout: string;
  private _stderr: string;
  private _stdout_lines: string[];
  private _stderr_lines: string[];

  constructor(
    exitCode: number,
    stdout: string,
    stderr: string = "",
    stdout_lines: any = "",
    stderr_lines: any = ""
  ) {
    this._exitCode = exitCode;
    this._stdout = stdout;
    this._stderr = stderr;
    this._stdout_lines = stdout_lines;
    this._stderr_lines = stderr_lines;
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
    return new ExecResult(
      0,
      stdout.toString(),
      "",
      stdout.toString().split("\n"),
      []
    );
  } catch (error: any) {
    return new ExecResult(
      error.status,
      error.stdout.toString(),
      error.stderr.toString(),
      error.stdout.toString().split("\n"),
      error.stderr.toString().split("\n")
    );
  }
}

export function runPydanticValidate(
  dataPath: string,
  targetClass: string = ""
): ExecResult {
  let command;
  if (targetClass !== "") {
    command =
      "python " +
      pydanticValidatePath +
      " -t " +
      targetClass +
      " -v " +
      dataPath;
    " " + dataPath;
  } else {
    command = "python " + pydanticValidatePath + " -t " + " -v " + dataPath;
  }
  try {
    const stdout = execSync(command).toString();
    return new ExecResult(
      0,
      stdout.toString(),
      "",
      stdout.toString().split("\n"),
      []
    );
  } catch (error: any) {
    // parse then stringify stderr as formatted JSON string for stderr_lines
    const stderr_as_obj = JSON.parse(error.stderr.toString());
    const stderr_as_pretty_json_string = JSON.stringify(stderr_as_obj, null, 2);
    return new ExecResult(
      error.status,
      error.stdout.toString(),
      error.stderr.toString(),
      error.stdout.toString().split("\n"),
      stderr_as_pretty_json_string
    );
  }
}
