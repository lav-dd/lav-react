"use client";

import { createContext, useContext } from "react";

/** FormControlLabelが、中の入力欄に渡す値 */
export interface FormControl {
  /** ラベルと結び付けるid。選択肢のグループでは使わない */
  id: string | undefined;
  /** 補足とエラーのid。選択肢のグループでは、fieldsetが読み上げるので使わない */
  describedby: string | undefined;
  labelId: string;
  name: string;
  invalid: boolean;
}

export const FormControlContext = createContext<FormControl | undefined>(undefined);
export const useFormControl = () => useContext(FormControlContext);
