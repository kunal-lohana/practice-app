export interface PasswordError {
    minLenError: string;
    maxLenError: string;
    noSpaceError: string;
    numberError: string;
    upperCharError: string;
    lowerCharError: string;
}

export interface Field {
    name: string;
    value? : string | number;
    type?: string;
    required?: boolean;
    options?: Array<string>;
}

export interface ErrorData {
    Username?: string;
    Password?: string;
    Category?: string;
    Price?: string;
}