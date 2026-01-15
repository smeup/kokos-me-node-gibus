/**
 * This is a rule that throws an error.
 * It can be used to test error handling in the application.
 *
 * @param data The input value for the rule.
 * @returns The output value after applying the rule.
 */
export const ERR = (data: any) => {
  throw new Error("This is a rule that throws an error.");
};
