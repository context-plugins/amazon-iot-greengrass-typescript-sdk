import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentLoggerSchema, type ComponentLogger } from "./component-logger.js";
import { levelSchema, type Level } from "./level.js";
import { typeLoggerSchema, type TypeLogger } from "./type-logger.js";

export type LoggerModel = {
  /** The component that will be subject to logging. */
  component: ComponentLogger;
  /**
   * A descriptive or arbitrary ID for the logger. This value must be unique within the logger
   * definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.
   */
  id: string;
  /** The level of the logs. */
  level: Level;
  /**
   * The amount of file space, in KB, to use if the local file system is used for logging purposes.
   */
  space?: number;
  /** The type of log output which will be used. */
  type: TypeLogger;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loggerModelSchema: Schema<LoggerModel> = s.object<LoggerModel>(
  {
    component: componentLoggerSchema,
    id: s.string(),
    level: levelSchema,
    space: s.optional(s.int()),
    type: typeLoggerSchema,
    _keysMap: {
      component: "Component",
      id: "Id",
      level: "Level",
      space: "Space",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
