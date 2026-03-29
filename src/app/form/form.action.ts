import { createAction, props } from "@ngrx/store";

export const updateFormField= createAction(
    '[Form] update Field',
    props<{field:'name' | 'email'; value:string}>()
)

export const resetForm =createAction('[Form] Reset')
