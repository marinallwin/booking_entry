import { useForm } from '@mantine/form';
import { Button, Grid, Stack } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { FormInput } from './FormInput';
import { SectionWrapper } from './SectionWrapper';
import { useEffect, useState } from 'react';

export const BookingForm = () => {
  const [touchedFields, setTouchedFields] = useState({});
  const [errorTimers, setErrorTimers] = useState({});

  const form = useForm({
    mode: 'uncontrolled',
    validateInputOnChange: true,
    validateInputOnBlur: true,
    initialValues: {
      senderName: '',
      senderMobile: '',
      senderEmail: '',
      receiverName: '',
      receiverAddress: '',
      weight: '',
      ratePerKg: '',
      totalCost: 0
    },
    validate: {
      senderName: (value) => {
        if (!value || value.trim() === '') return 'Sender name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        if (/\d/.test(value)) return 'Name cannot contain numbers';
        if (!/^[a-zA-Z\s.'-]+$/.test(value)) return 'Name can only contain letters, spaces, dots, hyphens and apostrophes';
        return null;
      },
      senderMobile: (value) => {
        if (!value) return 'Mobile number is required';
        if (!/^\d+$/.test(value)) return 'Mobile number must contain only digits';
        if (value.length !== 10) return 'Mobile number must be exactly 10 digits';
        if (!/^[6-9]/.test(value)) return 'Mobile number must start with 6, 7, 8, or 9';
        return null;
      },
      senderEmail: (value) => {
        if (!value || value.trim() === '') return null; // Optional field
        const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(value)) return 'Please enter a valid email address (e.g., user@example.com)';
        if (value.length > 100) return 'Email address is too long';
        return null;
      },
      receiverName: (value) => {
        if (!value || value.trim() === '') return 'Receiver name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        if (/\d/.test(value)) return 'Name cannot contain numbers';
        if (!/^[a-zA-Z\s.'-]+$/.test(value)) return 'Name can only contain letters, spaces, dots, hyphens and apostrophes';
        return null;
      },
      receiverAddress: (value) => {
        if (!value || value.trim() === '') return 'Receiver address is required';
        if (value.trim().length < 10) return 'Please enter a complete address (minimum 10 characters)';
        if (value.trim().length > 500) return 'Address is too long (maximum 500 characters)';
        return null;
      },
      weight: (value) => {
        if (!value && value !== 0) return 'Weight is required';
        if (isNaN(value)) return 'Weight must be a valid number';
        if (value <= 0) return 'Weight must be greater than 0';
        if (value > 10000) return 'Weight cannot exceed 10,000 kg';
        return null;
      },
      ratePerKg: (value) => {
        if (!value && value !== 0) return 'Rate per kg is required';
        if (isNaN(value)) return 'Rate must be a valid number';
        if (value <= 0) return 'Rate must be greater than 0';
        if (value > 100000) return 'Rate cannot exceed ₹1,00,000 per kg';
        return null;
      }
    }
  });

  useEffect(() => {
    const weight = parseFloat(form.values.weight) || 0;
    const rate = parseFloat(form.values.ratePerKg) || 0;
    const total = weight * rate;
    form.setFieldValue('totalCost', total.toFixed(2));
  }, [form.values.weight, form.values.ratePerKg]);

  useEffect(() => {
    const fields = Object.keys(form.errors);
    
    fields.forEach(field => {
      if (form.errors[field] && touchedFields[field]) {
        if (errorTimers[field]) {
          clearTimeout(errorTimers[field]);
        }

        const timer = setTimeout(() => {
          form.clearFieldError(field);
          setTouchedFields(prev => ({ ...prev, [field]: false }));
        }, 3000);

        setErrorTimers(prev => ({ ...prev, [field]: timer }));
      }
    });

    return () => {
      Object.values(errorTimers).forEach(timer => clearTimeout(timer));
    };
  }, [form.errors, touchedFields]);

  const handleFieldBlur = (fieldName) => {
    setTouchedFields(prev => ({ ...prev, [fieldName]: true }));
  };

  const handleSubmit = (values) => {
    const bookingData = {
      sender: {
        fullName: values.senderName,
        mobile: values.senderMobile,
        email: values.senderEmail || null
      },
      receiver: {
        fullName: values.receiverName,
        address: values.receiverAddress
      },
      package: {
        weight: parseFloat(values.weight),
        ratePerKg: parseFloat(values.ratePerKg),
        totalShippingCost: parseFloat(values.totalCost)
      },
      timestamp: new Date().toISOString()
    };

    console.log('Booking Data:', bookingData);

    notifications.show({
      title: 'Booking Successful',
      message: 'Your shipment booking has been created successfully!',
      color: 'green',
      position: 'top-right'
    });

    form.reset();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap="lg">
        <Grid gutter="lg">
          <Grid.Col span={{ base: 12, md: 6 }}>
            <SectionWrapper title="Sender Details">
              <Stack gap="md">
                <FormInput
                  label="Full Name"
                  placeholder="e.g., Rajesh Kumar"
                  {...form.getInputProps('senderName')}
                  onBlur={() => handleFieldBlur('senderName')}
                />
                <FormInput
                  label="Mobile Number"
                  placeholder="e.g., 9876543210"
                  maxLength={10}
                  onKeyPress={(e) => {
                    if (!/[0-9]/.test(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  onPaste={(e) => {
                    const pastedText = e.clipboardData.getData('text');
                    if (!/^\d+$/.test(pastedText)) {
                      e.preventDefault();
                      notifications.show({
                        title: 'Invalid Input',
                        message: 'Mobile number can only contain digits (0-9)',
                        color: 'red',
                        position: 'top-right',
                        autoClose: 3000
                      });
                    }
                  }}
                  {...form.getInputProps('senderMobile')}
                  onBlur={() => handleFieldBlur('senderMobile')}
                />
                <FormInput
                  label="Email (Optional)"
                  placeholder="e.g., rajesh@example.com"
                  type="email"
                  {...form.getInputProps('senderEmail')}
                  onBlur={() => handleFieldBlur('senderEmail')}
                />
              </Stack>
            </SectionWrapper>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6 }}>
            <SectionWrapper title="Receiver Details">
              <Stack gap="md">
                <FormInput
                  label="Full Name"
                  placeholder="e.g., Priya Sharma"
                  {...form.getInputProps('receiverName')}
                  onBlur={() => handleFieldBlur('receiverName')}
                />
                <FormInput
                  label="Full Address"
                  type="textarea"
                  placeholder="Enter complete delivery address with pincode"
                  minRows={4}
                  {...form.getInputProps('receiverAddress')}
                  onBlur={() => handleFieldBlur('receiverAddress')}
                />
              </Stack>
            </SectionWrapper>
          </Grid.Col>
        </Grid>

        <SectionWrapper title="Package Details">
          <Grid gutter="md">
            <Grid.Col span={{ base: 12, sm: 4 }}>
              <FormInput
                label="Weight (kg)"
                type="number"
                placeholder="0.00"
                min={0}
                step={0.01}
                precision={2}
                {...form.getInputProps('weight')}
                onBlur={() => handleFieldBlur('weight')}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 4 }}>
              <FormInput
                label="Rate per kg (INR)"
                type="number"
                placeholder="0.00"
                min={0}
                step={0.01}
                precision={2}
                {...form.getInputProps('ratePerKg')}
                onBlur={() => handleFieldBlur('ratePerKg')}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 4 }}>
              <FormInput
                label="Total Shipping Cost (INR)"
                type="number"
                value={form.values.totalCost}
                readOnly
                disabled
                styles={{
                  input: { 
                    backgroundColor: '#f1f3f5', 
                    fontWeight: 600,
                    color: '#228be6'
                  }
                }}
              />
            </Grid.Col>
          </Grid>
        </SectionWrapper>

        <Button 
          type="submit" 
          size="md" 
          disabled={!form.isValid()}
          fullWidth
          style={{ maxWidth: 300, alignSelf: 'center' }}
        >
          Submit Booking
        </Button>
      </Stack>
    </form>
  );
};
