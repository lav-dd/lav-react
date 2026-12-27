"use client";
import { createContext, useContext } from "react";
export const FormControlContext = createContext(undefined);
export const useFormControl = () => useContext(FormControlContext);
