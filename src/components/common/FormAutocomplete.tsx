import { Autocomplete, TextField } from '@mui/material'
import type { SelectOption } from '../../types/common.types'

type FormAutocompleteProps = {
  label: string
  options: SelectOption[]
  value: SelectOption | null
  onChange: (value: SelectOption | null) => void
  disabled?: boolean
  error?: boolean
  helperText?: string
}

export function FormAutocomplete({
  label,
  options,
  value,
  onChange,
  disabled = false,
  error = false,
  helperText,
}: FormAutocompleteProps) {
  return (
    <Autocomplete
      options={options}
      value={value}
      disabled={disabled}
      getOptionLabel={(option) => option.label}
      isOptionEqualToValue={(option, selectedOption) =>
        option.value === selectedOption.value
      }
      onChange={(_event, selectedOption) => onChange(selectedOption)}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          error={error}
          helperText={helperText}
        />
      )}
    />
  )
}
