/**
 * Button component tests
 * Demonstrates React Native component testing best practices
 */

import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import {Button} from '../src/components/Button/Button';

describe('Button Component', () => {
  const defaultProps = {
    title: 'Test Button',
    onPress: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with default props', () => {
    const {getByText, getByTestId} = render(<Button {...defaultProps} />);

    expect(getByText('Test Button')).toBeTruthy();
    expect(getByTestId('button-text')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const {getByRole} = render(<Button {...defaultProps} />);
    const button = getByRole('button');

    fireEvent.press(button);

    expect(defaultProps.onPress).toHaveBeenCalledTimes(1);
  });

  it('shows loading indicator when loading', () => {
    const {getByTestId, queryByTestId} = render(
      <Button {...defaultProps} loading={true} />,
    );

    expect(getByTestId('button-loading-indicator')).toBeTruthy();
    expect(queryByTestId('button-text')).toBeFalsy();
  });

  it('is disabled when loading', () => {
    const {getByRole} = render(<Button {...defaultProps} loading={true} />);
    const button = getByRole('button');

    fireEvent.press(button);

    // Should not call onPress when loading
    expect(defaultProps.onPress).not.toHaveBeenCalled();
  });

  it('is disabled when disabled prop is true', () => {
    const {getByRole} = render(<Button {...defaultProps} disabled={true} />);
    const button = getByRole('button');

    fireEvent.press(button);

    expect(defaultProps.onPress).not.toHaveBeenCalled();
  });

  it('applies correct accessibility properties', () => {
    const accessibilityLabel = 'Custom button label';
    const {getByRole} = render(
      <Button
        {...defaultProps}
        accessibilityLabel={accessibilityLabel}
        disabled={true}
      />,
    );
    const button = getByRole('button');

    expect(button.props.accessibilityLabel).toBe(accessibilityLabel);
    expect(button.props.accessibilityState.disabled).toBe(true);
  });

  describe('variants', () => {
    it('renders primary variant correctly', () => {
      const {getByRole} = render(
        <Button {...defaultProps} variant="primary" />,
      );
      const button = getByRole('button');

      // Test that primary styling is applied
      expect(button.props.style).toEqual(
        expect.objectContaining({
          backgroundColor: expect.any(String),
        }),
      );
    });

    it('renders secondary variant correctly', () => {
      const {getByRole} = render(
        <Button {...defaultProps} variant="secondary" />,
      );
      const button = getByRole('button');

      // Test that secondary styling is applied
      expect(button.props.style).toEqual(
        expect.objectContaining({
          borderWidth: expect.any(Number),
        }),
      );
    });
  });

  describe('sizes', () => {
    const sizes = ['small', 'medium', 'large'] as const;

    sizes.forEach(size => {
      it(`renders ${size} size correctly`, () => {
        const {getByRole} = render(<Button {...defaultProps} size={size} />);
        const button = getByRole('button');

        expect(button.props.style).toEqual(
          expect.objectContaining({
            height: expect.any(Number),
          }),
        );
      });
    });
  });
});
