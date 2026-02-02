import { MantineProvider, Container, Title, Text } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { BookingForm } from './components/BookingForm';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';

function App() {
  return (
    <MantineProvider>
      <Notifications />
      <Container size="xl" py="xl">
        <Title order={1} mb="xs" ta="center">
          New Booking Entry
        </Title>
        <Text c="dimmed" ta="center" mb="xl">
          Logistics ERP System - Shipment Management
        </Text>
        <BookingForm />
      </Container>
    </MantineProvider>
  );
}

export default App;