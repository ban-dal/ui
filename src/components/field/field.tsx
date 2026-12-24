import { Field as Base } from "@base-ui/react/field"
import { Fieldset } from "@base-ui/react/fieldset"
import { Form as BaseForm } from "@base-ui/react/form"
import type { ComponentPropsWithRef } from "react"
import { mergeClassName } from "../shared/class-name"
import { part } from "../shared/part"
import { fieldStyles as css } from "./styles"

export const Form = part(BaseForm, "form")
export const Field = part(Base.Root, "field", css.root)
export const FieldLabel = part(Base.Label, "field-label", css.label)
export const FieldControl = part(Base.Control, "field-control", css.control)
export const FieldDescription = part(Base.Description, "field-description", css.description)
export const FieldError = part(Base.Error, "field-error", css.error)
export const FieldItem = part(Base.Item, "field-item")
export const FieldValidity = Base.Validity
export const FieldSet = part(Fieldset.Root, "field-set", css.set)
export const FieldLegend = part(Fieldset.Legend, "field-legend", css.legend)

export function FieldGroup(props: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="field-group"
      {...props}
      className={mergeClassName(css.group, props.className)}
    />
  )
}
