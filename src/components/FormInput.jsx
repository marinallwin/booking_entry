import { TextInput, Textarea, NumberInput } from '@mantine/core';

export const FormInput = ({ 
  label, 
  type = 'text', 
  error, 
  onKeyPress,
  onPaste,
  onBlur,
  ...props 
}) => {
  if (type === 'textarea') {
    return (
      <Textarea
        label={label}
        error={error}
        onBlur={onBlur}
        styles={{
          label: { fontWeight: 500, marginBottom: 4 }
        }}
        {...props}
      />
    );
  }

  if (type === 'number') {
    return (
      <NumberInput
        label={label}
        error={error}
        onBlur={onBlur}
        styles={{
          label: { fontWeight: 500, marginBottom: 4 }
        }}
        {...props}
      />
    );
  }

  return (
    <TextInput
      label={label}
      type={type === 'email' ? 'email' : 'text'}
      error={error}
      onKeyPress={onKeyPress}
      onPaste={onPaste}
      onBlur={onBlur}
      styles={{
        label: { fontWeight: 500, marginBottom: 4 }
      }}
      {...props}
    />
  );
};
