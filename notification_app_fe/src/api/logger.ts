import { Log, Stack, Level, Package } from "../../../logging_middleware/index";

export const logToService = async (stack: Stack, level: Level, pkg: Package, message: string) => {
  try {
    return await Log(stack, level, pkg, message);
  } catch (error) {
    console.error("Failed to log:", error);
  }
};
