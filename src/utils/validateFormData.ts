import { ref } from "vue";
import type { Field } from "../models/AddProduct";
const passwordMinLength: number = 11;
const passwordMaxLength: number = 24;
const passwordError = ref<Array<string>>([]);
const passwordErrorLabel = {
    minLenError : 'Password must be at least 10 characters long',
    maxLenError: 'Password must be at most 24 characters long',
    noSpaceError: 'Password cannot contain spaces',
    numberError: 'Password must contain at least one number',
    upperCharError: 'Password must contain at least one uppercase letter',
    lowerCharError: 'Password must contain at least one lowercase letter',
    specialCharError: 'Include a special character.',
}

const isValidLength = (minLength: number) => (maxLength: number) => (value: string) => {
  
  if(!value) return false ;
  if(value.includes(' '))   passwordError.value.push(passwordErrorLabel.noSpaceError);
  if(!(value?.length>=minLength))  passwordError.value.push(passwordErrorLabel.minLenError);
  if(!(value?.length<=maxLength))  passwordError.value.push(passwordErrorLabel.maxLenError);
  if(!/\d/.test(value))  passwordError.value.push(passwordErrorLabel.numberError);
  if(!/[A-Z]/.test(value)) passwordError.value.push(passwordErrorLabel.upperCharError);
  if(!/[a-z]/.test(value))  passwordError.value.push(passwordErrorLabel.lowerCharError);
  if (!/[!@#$%^&*]/.test(value)) passwordError.value.push(passwordErrorLabel.specialCharError);
}

export const useValidateFormData = (fields: Field[]) => {
    const formData =  ref<Record<string, any>>({});
    const errors = ref<Record<string, string>>({});
    // Initialize formData with field names and values
  fields.forEach(field => {
    formData.value[field.name] = field.value || '';
  });

    const validateField = (fieldName: string, fieldValue: any) => {
        if(fieldValue && errors.value[fieldName]) {
            delete errors.value[fieldName];
        } else {
            if(fieldName === 'password') {
                isValidLength(passwordMinLength)(passwordMaxLength)(fieldValue);
            }
            !errors.value.hasOwnProperty(fieldName) && (errors.value[fieldName] = `${fieldName} is required`);
        }
    }

    const validateForm = () => {
        for(const [key, value] of Object.entries(formData.value)) { 
            validateField(key, value);
        }
        return Boolean(Object.keys(errors.value).length == 0);
    }

    const handleChange = (fieldName: string, value: any) => {
        formData.value[fieldName] = value;
        validateField(fieldName, value);
    }

    return { 
        validateField, 
        validateForm, 
        handleChange, 
        errors, 
        formData
    };
    
}