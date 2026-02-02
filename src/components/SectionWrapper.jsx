import { Paper, Title } from '@mantine/core';

export const SectionWrapper = ({ title, children }) => {
  return (
    <Paper shadow="xs" p="md" radius="md" withBorder>
      <Title order={3} mb="md" size="h4" style={{ color: '#228be6' }}>
        {title}
      </Title>
      {children}
    </Paper>
  );
};
