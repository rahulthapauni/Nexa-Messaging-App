
//this function check for if env is valie else throws an error
export const getEnv = (key: string, defaultValue: string = "") => {
    const val = process.env[key] ?? defaultValue;
    if (!val) throw new Error("Missing env variable: " + key);
    return val;

};
