import { expect } from "chai";
import path from "path";
import { runLinkMLValidate, runPydanticValidate, ExecResult } from "../dist"; // from "../src/validate";

const success_message = "No issues found";

describe("Test basic schema validation for GeoJSON Objects", () => {
  it("shall successfully validate for a FeatureCollection against the FeatureCollection class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aFeatureCollection.json");
    const targetClass = "FeatureCollection";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a Feature with 2D bbox against the Feature class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aFeatureWith2Dbbox.json");
    const targetClass = "Feature";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a GeometryCollection against the GeometryCollection class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aGeometryCollection.json");
    const targetClass = "GeometryCollection";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a LineString against the LineString class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aLineString.json");
    const targetClass = "LineString";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a MultiLineString against the MultiLineString class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aMultiLineString.json");
    const targetClass = "MultiLineString";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a MultiLineString with antimeridian cutting against the MultiLineString class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(
      specDirPath,
      "aMultiLineStringWithAntimeridianCutting.json"
    );
    const targetClass = "MultiLineString";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a MultiPoint against the MultiPoint class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aMultiPoint.json");
    const targetClass = "MultiPoint";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a MultiPolygon against the MultiPolygon class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aMultiPolygon.json");
    const targetClass = "MultiPolygon";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a MultiPolygon with antimeridian cutting against the MultiPolygon class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(
      specDirPath,
      "aMultiPolygonWithAntimeridianCutting.json"
    );
    const targetClass = "MultiPolygon";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a Point against the Point class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aPoint.json");
    const targetClass = "Point";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a Polygon (no holes) against the Polygon class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aPolygonNoHoles.json");
    const targetClass = "Polygon";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a Polygon with holes against the Polygon class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aPolygonWithHoles.json");
    const targetClass = "Polygon";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
});

describe("Test basic schema invalidation for GeoJSON Objects", () => {
  it("shall invalidate for a FeatureCollection against the Feature class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aFeatureCollection.json");
    const targetClass = "Feature";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(1);

    const error_message =
      "Additional properties are not allowed ('features' was unexpected)";
    expect(results.stdout_lines[0]).to.include(error_message);
  });
  it("shall invalidate for a FeatureCollection against the GeometryCollection class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aFeatureCollection.json");
    const targetClass = "GeometryCollection";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(1);

    const error_message =
      "Additional properties are not allowed ('features' was unexpected)";
    expect(results.stdout_lines[0]).to.include(error_message);
  });
  it("shall invalidate for a FeatureCollection against the Point class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aFeatureCollection.json");
    const targetClass = "Point";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(1);

    const error_message =
      "Additional properties are not allowed ('features' was unexpected)";
    expect(results.stdout_lines[0]).to.include(error_message);
  });
  it("shall invalidate for a Feature against the FeatureCollection class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aFeatureWith2Dbbox.json");
    const targetClass = "FeatureCollection";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(1);

    const error_message =
      "Additional properties are not allowed ('geometry' was unexpected)";
    expect(results.stdout_lines[0]).to.include(error_message);
  });
  it("shall invalidate for a Feature against the GeometryCollection class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aFeatureWith2Dbbox.json");
    const targetClass = "GeometryCollection";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(1);

    const error_message =
      "Additional properties are not allowed ('bbox', 'geometry' were unexpected)";
    expect(results.stdout_lines[0]).to.include(error_message);
  });
  it("shall invalidate for a Feature against the Point class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aFeatureWith2Dbbox.json");
    const targetClass = "Point";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(1);

    const error_message =
      "Additional properties are not allowed ('bbox', 'geometry' were unexpected)";
    expect(results.stdout_lines[0]).to.include(error_message);
  });
  it("shall invalidate for a GeometryCollection against the Feature class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aGeometryCollection.json");
    const targetClass = "Feature";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(1);

    const error_message =
      "Additional properties are not allowed ('geometries' was unexpected)";
    expect(results.stdout_lines[0]).to.include(error_message);
  });
  it("shall invalidate for a GeometryCollection against the FeatureCollection class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aGeometryCollection.json");
    const targetClass = "FeatureCollection";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(1);

    const error_message =
      "Additional properties are not allowed ('geometries' was unexpected)";
    expect(results.stdout_lines[0]).to.include(error_message);
  });
  it("shall invalidate for a GeometryCollection against the Point class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aGeometryCollection.json");
    const targetClass = "Point";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(1);

    const error_message =
      "Additional properties are not allowed ('geometries' was unexpected)";
    expect(results.stdout_lines[0]).to.include(error_message);
  });
  it("shall invalidate for a Point against the Feature class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aPoint.json");
    const targetClass = "Feature";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(1);

    const error_message =
      "Additional properties are not allowed ('coordinates' was unexpected)";
    expect(results.stdout_lines[0]).to.include(error_message);
  });
  it("shall invalidate for a Point against the FeatureCollection class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aPoint.json");
    const targetClass = "FeatureCollection";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(1);

    const error_message =
      "Additional properties are not allowed ('coordinates' was unexpected)";
    expect(results.stdout_lines[0]).to.include(error_message);
  });
  it("shall invalidate for a Point against the GeometryCollection class", () => {
    const specDirPath = "test/spec/";
    const buildDirPath = "build/";
    const schemaPath = path.join(buildDirPath, "geojson_schema.yaml");
    const dataPath = path.join(specDirPath, "aPoint.json");
    const targetClass = "GeometryCollection";

    const results = runLinkMLValidate(schemaPath, dataPath, targetClass);

    expect(results.exitCode).to.equal(1);

    const error_message =
      "Additional properties are not allowed ('coordinates' was unexpected)";
    expect(results.stdout_lines[0]).to.include(error_message);
  });
});

describe("Test basic schema validation for GeoJSON Objects with Pydantic", () => {
  it("shall successfully validate for a FeatureCollection against the FeatureCollection class", () => {
    const specDirPath = "test/spec/";
    const dataPath = path.join(specDirPath, "aFeatureCollection.json");
    const targetClass = "FeatureCollection";

    const results = runPydanticValidate(dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a Feature with 2D bbox against the Feature class", () => {
    const specDirPath = "test/spec/";
    const dataPath = path.join(specDirPath, "aFeatureWith2Dbbox.json");
    const targetClass = "Feature";

    const results = runPydanticValidate(dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a GeometryCollection against the GeometryCollection class", () => {
    const specDirPath = "test/spec/";
    const dataPath = path.join(specDirPath, "aGeometryCollection.json");
    const targetClass = "GeometryCollection";

    const results = runPydanticValidate(dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a LineString against the LineString class", () => {
    const specDirPath = "test/spec/";
    const dataPath = path.join(specDirPath, "aLineString.json");
    const targetClass = "LineString";

    const results = runPydanticValidate(dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a MultiLineString against the MultiLineString class", () => {
    const specDirPath = "test/spec/";
    const dataPath = path.join(specDirPath, "aMultiLineString.json");
    const targetClass = "MultiLineString";

    const results = runPydanticValidate(dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a MultiLineString with antimeridian cutting against the MultiLineString class", () => {
    const specDirPath = "test/spec/";
    const dataPath = path.join(
      specDirPath,
      "aMultiLineStringWithAntimeridianCutting.json"
    );
    const targetClass = "MultiLineString";

    const results = runPydanticValidate(dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a MultiPoint against the MultiPoint class", () => {
    const specDirPath = "test/spec/";
    const dataPath = path.join(specDirPath, "aMultiPoint.json");
    const targetClass = "MultiPoint";

    const results = runPydanticValidate(dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a MultiPolygon against the MultiPolygon class", () => {
    const specDirPath = "test/spec/";
    const dataPath = path.join(specDirPath, "aMultiPolygon.json");
    const targetClass = "MultiPolygon";

    const results = runPydanticValidate(dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a MultiPolygon with antimeridian cutting against the MultiPolygon class", () => {
    const specDirPath = "test/spec/";
    const dataPath = path.join(
      specDirPath,
      "aMultiPolygonWithAntimeridianCutting.json"
    );
    const targetClass = "MultiPolygon";

    const results = runPydanticValidate(dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a Point against the Point class", () => {
    const specDirPath = "test/spec/";
    const dataPath = path.join(specDirPath, "aPoint.json");
    const targetClass = "Point";

    const results = runPydanticValidate(dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a Polygon (no holes) against the Polygon class", () => {
    const specDirPath = "test/spec/";
    const dataPath = path.join(specDirPath, "aPolygonNoHoles.json");
    const targetClass = "Polygon";

    const results = runPydanticValidate(dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
  it("shall successfully validate for a Polygon with holes against the Polygon class", () => {
    const specDirPath = "test/spec/";
    const dataPath = path.join(specDirPath, "aPolygonWithHoles.json");
    const targetClass = "Polygon";

    const results = runPydanticValidate(dataPath, targetClass);

    expect(results.exitCode).to.equal(0);
    expect(results.stdout_lines[0]).to.equal(success_message);
  });
});
