import type { Meta, StoryObj } from '@storybook/react';
import DeepDive from './deepdive';
import { Info, Rocket, Link, Wrench, BookOpen } from 'lucide-react';

const meta = {
  title: 'Components/DeepDive',
  component: DeepDive,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'The main title of the deep dive section',
    },
    description: {
      control: 'text',
      description: 'Optional description text below the title',
    },
    variant: {
      control: 'radio',
      options: ['default', 'outlined', 'filled'],
      description: 'Visual style variant of the component',
    },
    icon: {
      control: false,
      description: 'Optional icon element to display',
    },
    children: {
      control: false,
      description: 'Additional content to display below the description',
    },
    className: {
      control: false,
      description: 'Additional CSS classes',
    },
  },
} satisfies Meta<typeof DeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Getting Started',
    description: 'Learn the fundamentals and core concepts to begin your journey with our platform.',
  },
};

export const WithIcon: Story = {
  args: {
    title: 'Advanced Features',
    description: 'Explore powerful capabilities that will enhance your workflow and productivity.',
    icon: <Rocket className="h-5 w-5" />,
  },
};

export const WithAdditionalContent: Story = {
  args: {
    title: 'Best Practices',
    description: 'Follow these guidelines to ensure optimal performance and maintainability.',
    children: (
      <ul className="space-y-1 text-sm text-muted-foreground">
        <li>• Use semantic HTML elements</li>
        <li>• Implement proper error handling</li>
        <li>• Follow accessibility guidelines</li>
      </ul>
    ),
  },
};

export const OutlinedVariant: Story = {
  args: {
    title: 'Integration Guide',
    description: 'Step-by-step instructions for integrating with third-party services and APIs.',
    variant: 'outlined',
    icon: <Link className="h-5 w-5" />,
  },
};

export const FilledVariant: Story = {
  args: {
    title: 'Troubleshooting',
    description: 'Common issues and their solutions to help you resolve problems quickly.',
    variant: 'filled',
    icon: <Wrench className="h-5 w-5" />,
  },
};

export const CompleteExample: Story = {
  args: {
    title: 'Complete Tutorial',
    description: 'A comprehensive guide covering everything you need to know from basics to advanced topics.',
    icon: <BookOpen className="h-5 w-5" />,
    children: (
      <div className="space-y-3 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">This tutorial includes:</p>
        <ul className="space-y-1">
          <li>• Interactive examples</li>
          <li>• Code snippets</li>
          <li>• Video demonstrations</li>
          <li>• Practice exercises</li>
        </ul>
      </div>
    ),
  },
};
